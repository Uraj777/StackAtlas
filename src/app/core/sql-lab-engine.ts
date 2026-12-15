import type { Database, SqlJsStatic, SqlValue } from 'sql.js';
import {
  SqlChallenge,
  SqlExecutionResult,
  SqlVerificationResult,
} from './models';
import { SQL_LAB_SCHEMA_SQL } from '../data/sql-lab-challenges';

function parseIsoDayMs(dateStr: unknown): number | null {
  if (typeof dateStr !== 'string') return null;
  const trimmed = dateStr.trim().slice(0, 10);
  const parts = trimmed.split('-');
  if (parts.length !== 3) return null;
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  if (!Number.isFinite(year) || !Number.isFinite(month) || !Number.isFinite(day)) {
    return null;
  }
  return Date.UTC(year, month - 1, day);
}

/**
 * Creates a fresh, isolated in-memory SQL database pre-seeded with the 4 interview
 * tables and MySQL-compatible helper functions (DATEDIFF, YEAR, MONTH, CONCAT).
 */
export function createSeededSqlDatabase(SQL: SqlJsStatic): Database {
  const db = new SQL.Database();

  db.create_function('DATEDIFF', (d1: SqlValue, d2: SqlValue) => {
    const t1 = parseIsoDayMs(d1);
    const t2 = parseIsoDayMs(d2);
    if (t1 === null || t2 === null) return null;
    return Math.round((t1 - t2) / 86_400_000);
  });

  db.create_function('YEAR', (d: SqlValue) => {
    if (typeof d !== 'string' || d.length < 4) return null;
    const yr = Number(d.slice(0, 4));
    return Number.isFinite(yr) ? yr : null;
  });

  db.create_function('MONTH', (d: SqlValue) => {
    if (typeof d !== 'string' || d.length < 7) return null;
    const mo = Number(d.slice(5, 7));
    return Number.isFinite(mo) ? mo : null;
  });

  db.create_function('CONCAT', (...args: SqlValue[]) => {
    if (args.some((a) => a === null || a === undefined)) return null;
    return args.map((a) => String(a)).join('');
  });

  db.run(SQL_LAB_SCHEMA_SQL);
  return db;
}

function normalizeCell(cell: SqlValue): string | number | null {
  if (cell === null || cell === undefined) return null;
  if (typeof cell === 'number') {
    return Number.isInteger(cell) ? cell : Math.round(cell * 100) / 100;
  }
  if (cell instanceof Uint8Array) {
    return `[BLOB ${cell.byteLength}B]`;
  }
  return String(cell);
}

function canonicalCellKey(cell: string | number | null): string {
  if (cell === null) return '__NULL__';
  if (typeof cell === 'number') {
    return `N:${(Math.round(cell * 100) / 100).toFixed(2)}`;
  }
  const asNum = Number(cell);
  if (cell.trim() !== '' && Number.isFinite(asNum) && /^-?\d+(\.\d+)?$/.test(cell.trim())) {
    return `N:${(Math.round(asNum * 100) / 100).toFixed(2)}`;
  }
  return `S:${cell.trim()}`;
}

function rowSignature(row: (string | number | null)[]): string {
  return row.map(canonicalCellKey).join('||');
}

/**
 * Executes a SQL statement on a freshly seeded, isolated database so user queries
 * can never corrupt the shared dataset.
 */
export function executeSqlOnFreshDb(SQL: SqlJsStatic, rawSql: string): SqlExecutionResult {
  const sql = rawSql.trim();
  if (!sql) {
    return {
      columns: [],
      rows: [],
      rowCount: 0,
      durationMs: 0,
      error: 'Write a SQL SELECT query before running.',
    };
  }

  const db = createSeededSqlDatabase(SQL);
  const start = typeof performance !== 'undefined' ? performance.now() : Date.now();
  try {
    const sets = db.exec(sql);
    const end = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const durationMs = Math.max(0.1, Math.round((end - start) * 10) / 10);

    if (sets.length === 0) {
      return {
        columns: [],
        rows: [],
        rowCount: 0,
        durationMs,
      };
    }

    const lastResult = sets[sets.length - 1];
    const rows = lastResult.values.map((row) => row.map(normalizeCell));
    return {
      columns: lastResult.columns,
      rows,
      rowCount: rows.length,
      durationMs,
    };
  } catch (err) {
    const end = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const durationMs = Math.max(0.1, Math.round((end - start) * 10) / 10);
    const message = err instanceof Error ? err.message : 'SQL execution failed.';
    return {
      columns: [],
      rows: [],
      rowCount: 0,
      durationMs,
      error: message,
    };
  } finally {
    db.close();
  }
}

/**
 * Runs both the user's SQL and the canonical reference SQL on fresh isolated
 * databases and compares columns, row count, and row values (respecting orderMatters).
 */
export function verifyChallengeSql(
  SQL: SqlJsStatic,
  challenge: SqlChallenge,
  userSql: string
): { execution: SqlExecutionResult; verification: SqlVerificationResult } {
  const execution = executeSqlOnFreshDb(SQL, userSql);
  const expected = executeSqlOnFreshDb(SQL, challenge.solutionSql);

  if (execution.error) {
    return {
      execution,
      verification: {
        passed: false,
        message: `SQL syntax or runtime error: ${execution.error}`,
        expectedPreview: {
          columns: expected.columns,
          rows: expected.rows.slice(0, 6),
        },
      },
    };
  }

  if (expected.error) {
    return {
      execution,
      verification: {
        passed: false,
        message: `Reference solution error: ${expected.error}`,
      },
    };
  }

  if (execution.columns.length !== expected.columns.length) {
    return {
      execution,
      verification: {
        passed: false,
        message: `Expected ${expected.columns.length} column(s) (${expected.columns.join(', ')}), but your query returned ${execution.columns.length} (${execution.columns.join(', ') || 'none'}).`,
        expectedPreview: {
          columns: expected.columns,
          rows: expected.rows.slice(0, 6),
        },
      },
    };
  }

  if (execution.rows.length !== expected.rows.length) {
    return {
      execution,
      verification: {
        passed: false,
        message: `Expected ${expected.rows.length} row(s), but your query returned ${execution.rows.length} row(s). Check your WHERE, JOIN, or HAVING filters.`,
        expectedPreview: {
          columns: expected.columns,
          rows: expected.rows.slice(0, 6),
        },
      },
    };
  }

  const userSigs = execution.rows.map(rowSignature);
  const expectedSigs = expected.rows.map(rowSignature);

  if (challenge.orderMatters) {
    for (let i = 0; i < expectedSigs.length; i++) {
      if (userSigs[i] !== expectedSigs[i]) {
        // Check if values match when sorted (gives super helpful ORDER BY hint!)
        const userSorted = [...userSigs].sort();
        const expSorted = [...expectedSigs].sort();
        const onlyOrderDiff = userSorted.every((sig, idx) => sig === expSorted[idx]);
        return {
          execution,
          verification: {
            passed: false,
            message: onlyOrderDiff
              ? 'Your rows match, but the sort order is different! Check your ORDER BY columns and ASC/DESC direction.'
              : `Row #${i + 1} does not match the expected output. Compare your result table against the expected preview below.`,
            expectedPreview: {
              columns: expected.columns,
              rows: expected.rows.slice(0, 6),
            },
          },
        };
      }
    }
  } else {
    const userSorted = [...userSigs].sort();
    const expSorted = [...expectedSigs].sort();
    for (let i = 0; i < expSorted.length; i++) {
      if (userSorted[i] !== expSorted[i]) {
        return {
          execution,
          verification: {
            passed: false,
            message:
              'Row count matches, but one or more cell values differ from the expected result. Check your join keys, aggregates, or filters.',
            expectedPreview: {
              columns: expected.columns,
              rows: expected.rows.slice(0, 6),
            },
          },
        };
      }
    }
  }

  return {
    execution,
    verification: {
      passed: true,
      message: `Passed! All ${expected.rows.length} row(s) and ${expected.columns.length} column(s) match the interview reference output.`,
    },
  };
}
