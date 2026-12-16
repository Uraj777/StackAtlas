import initSqlJs from 'sql.js';
import { executeSqlOnFreshDb } from './sql-lab-engine';

addEventListener('message', async (event: MessageEvent<{ wasmUrl: string; code: string; solution: string }>) => {
  try {
    const { wasmUrl, code, solution } = event.data;
    const engine = await initSqlJs({ locateFile: () => wasmUrl });
    const actual = executeSqlOnFreshDb(engine, code);
    const expected = executeSqlOnFreshDb(engine, solution);
    if (actual.error || expected.error) {
      postMessage({ error: actual.error ?? 'The exercise reference query could not run.' });
      return;
    }
    postMessage({
      columns: actual.columns, rows: actual.rows.slice(0, 25), rowCount: actual.rowCount,
      message: actual.columns.length === expected.columns.length
        && JSON.stringify(actual.rows) === JSON.stringify(expected.rows)
        ? 'Passed. Your rows match the expected result.'
        : 'Try again. Compare your rows with the prompt, including column order and sort order.',
    });
  } catch (error) {
    postMessage({ error: error instanceof Error ? error.message : 'The SQL engine could not start.' });
  }
});
