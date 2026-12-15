import { BookChapter } from '../core/models';

export const SYSDESIGN_EXTRA_CHAPTERS: BookChapter[] = [
  {
    id: 'mysql-internals-indexing-tuning',
    number: '04',
    title: 'MySQL InnoDB Internals, Indexing, EXPLAIN & Query Tuning',
    estimatedMinutes: 45,
    mentalModel:
      'Think of a MySQL InnoDB table as a phone book physically sorted by Primary Key (Clustered Index). Every secondary index is a smaller lookup sheet in the back that points back to the Primary Key—so choosing the right composite column order turns a 2-second full scan into a 2-millisecond tree lookup.',
    interviewerFocus:
      'For 4–7 LPA backend roles (especially with MySQL + Spring Boot StoreBook on your resume), interviewers routinely paste a slow SQL query and ask: "Which exact composite index would you create, what does EXPLAIN show, and why did my index stop working when I added YEAR(created_at)?"',
    sqlLabRecommended: true,
    resumeDefense: {
      projectName: 'StoreBook (Spring Boot + MySQL + Docker)',
      interviewPrompt:
        'You used MySQL in StoreBook. If your orders table grows to 10 million rows and customer order history pages slow down, how do you diagnose and fix it?',
      spokenScript:
        'First, I run EXPLAIN on the slow query to verify whether MySQL is doing type=ALL (full table scan) or Using filesort. Because customer order history filters by cust_id and status and sorts by order_date DESC, I create a composite index on (cust_id, status, order_date DESC)—putting equality predicates first and the range/sort column last. That eliminates filesort and reduces scanned rows from millions to just that customer’s orders. For deep pagination, I replace OFFSET with keyset pagination (WHERE order_date < :lastDate) so page 500 stays as fast as page 1.',
      metricsToCite: [
        'EXPLAIN type: ALL -> ref/range',
        'Scanned rows: 10M -> ~25 rows',
        'Latency: ~2,400 ms -> <5 ms',
        'Zero Using filesort on composite (cust_id, status, order_date)',
      ],
    },
    plainEnglishGuide: {
      whyItMatters:
        'Writing correct SQL gets you past round one; knowing HOW MySQL InnoDB executes that SQL on disk gets you the 6–7 LPA backend offer. Almost every slow Spring Boot or FastAPI app is actually a missing composite index, an N+1 loop, or an accidental full-table scan.',
      everydayAnalogyTitle: 'The Textbook Table of Contents vs. Back-of-Book Index',
      everydayAnalogy:
        'Imagine a 1,000-page encyclopedia sorted by page number—that is InnoDB’s Clustered Primary Key index (the pages themselves hold the full article). Now imagine an alphabetical keyword index at the back—that is a Secondary Index. To read the full paragraph for "Deadlocks", you look up "Deadlocks" in the back (Hop 1), grab its page number (the Primary Key), and flip to that page (Hop 2). If the back index already prints the short definition right next to the keyword, you do not even need to flip the page—that is a Covering Index!',
      glossary: [
        {
          term: 'Clustered Index (InnoDB)',
          plainMeaning:
            'The table itself stored as a B+Tree ordered by the PRIMARY KEY. Its leaf nodes hold the entire row data.',
        },
        {
          term: 'Secondary Index & Double Lookup',
          plainMeaning:
            'Any non-PK index. Its leaf nodes store only (indexed columns + Primary Key), requiring a second lookup into the Clustered Index unless the index covers all requested columns.',
        },
        {
          term: 'Covering Index (Using index)',
          plainMeaning:
            'An index that already contains every column in SELECT, WHERE, and ORDER BY—so MySQL answers the query straight from the index without touching table rows.',
        },
        {
          term: 'Leftmost Prefix Rule',
          plainMeaning:
            'A composite index on (A, B, C) accelerates queries filtering on (A), (A, B), or (A, B, C), but CANNOT be used efficiently for (B) or (C) alone.',
        },
        {
          term: 'Sargable Predicate',
          plainMeaning:
            'A WHERE condition written so the optimizer can seek the B+Tree index directly (e.g., order_date >= "2025-01-01" instead of YEAR(order_date) = 2025).',
        },
        {
          term: 'Next-Key / Gap Lock',
          plainMeaning:
            'InnoDB’s lock on both an index record and the gap before it under REPEATABLE READ to prevent phantom rows from sneaking in mid-transaction.',
        },
      ],
    },
    conceptVisual: {
      kind: 'mysql-innodb-btree',
      title: 'InnoDB Clustered vs. Secondary B+Tree & EXPLAIN Access Type Ladder',
      caption:
        'Understanding the two-hop Secondary-to-Clustered lookup and memorizing the EXPLAIN type ladder (const -> ref -> range -> ALL) lets you tune almost any production MySQL query in under 60 seconds.',
      keyTakeawayCallout:
        'Put equality (=) columns first and range/sort (>, BETWEEN, ORDER BY) columns last in composite indexes, and never wrap indexed columns inside functions.',
    },
    diagram: {
      id: 'sd-mysql-explain',
      title: 'MySQL EXPLAIN Query Cost & B+Tree Execution Simulator',
      subtitle:
        'Compare how InnoDB scans a growing orders table with a proper composite index (cust_id, status, order_date) versus an unindexed full table scan.',
      modes: [
        {
          label: 'No Index (Full Table Scan · type=ALL)',
          description:
            'InnoDB streams every 16 KB page in the clustered index from disk/buffer pool and sorts matching rows in memory/temp disk.',
        },
        {
          label: 'Composite Index (cust_id, status, order_date)',
          description:
            'B+Tree seeks directly to the customer’s PAID orders already sorted by date—zero filesort and O(log N) disk reads.',
        },
      ],
      slider: {
        label: 'Orders Table Size',
        unit: 'k rows',
        min: 100,
        max: 10000,
        step: 100,
        defaultValue: 2000,
      },
      nodes: [
        {
          id: 'sql',
          label: 'SQL Query',
          sublabel: 'WHERE cust_id=? AND status=?',
          x: 20,
          y: 88,
          width: 150,
          height: 76,
          kind: 'client',
        },
        {
          id: 'optimizer',
          label: 'MySQL Optimizer',
          sublabel: 'EXPLAIN Plan & Cost',
          x: 206,
          y: 88,
          width: 150,
          height: 76,
          kind: 'service',
        },
        {
          id: 'sec-idx',
          label: 'Composite B+Tree',
          sublabel: '(cust_id, status, date)',
          x: 394,
          y: 34,
          width: 162,
          height: 74,
          kind: 'compute',
        },
        {
          id: 'clustered',
          label: 'InnoDB Buffer Pool',
          sublabel: '16 KB Clustered Pages',
          x: 394,
          y: 146,
          width: 162,
          height: 74,
          kind: 'data',
        },
        {
          id: 'result',
          label: 'Sorted Result Set',
          sublabel: 'LIMIT 20 Returned',
          x: 590,
          y: 88,
          width: 144,
          height: 76,
          kind: 'layer',
        },
      ],
      edges: [
        { id: 'e1', from: 'sql', to: 'optimizer', label: 'Parse', activeInSteps: [0, 1, 2, 3] },
        {
          id: 'e2',
          from: 'optimizer',
          to: 'sec-idx',
          label: 'Index Seek',
          activeInSteps: [1, 2],
        },
        {
          id: 'e3',
          from: 'optimizer',
          to: 'clustered',
          label: 'Full Scan',
          activeInSteps: [1, 2],
          blockedInAlternateMode: true,
        },
        {
          id: 'e4',
          from: 'sec-idx',
          to: 'clustered',
          label: 'PK Lookup',
          activeInSteps: [2],
        },
        { id: 'e5', from: 'clustered', to: 'result', label: 'Rows', activeInSteps: [2, 3] },
      ],
      steps: [
        {
          title: '1. Parse & Check Index Cardinality',
          summary:
            'MySQL inspects table statistics (cardinality) to estimate how many rows each candidate index will examine.',
          activeNodeIds: ['sql', 'optimizer'],
          highlightMetricNote: 'High-cardinality columns like cust_id narrow scans dramatically.',
        },
        {
          title: '2. Seek Composite B+Tree (3–4 Page Reads)',
          summary:
            'With the composite index, InnoDB walks 3–4 B+Tree levels in ~0.3 ms straight to the exact slice of matching orders.',
          activeNodeIds: ['optimizer', 'sec-idx'],
          highlightMetricNote: 'Without an index, InnoDB skips the B+Tree and scans all pages.',
        },
        {
          title: '3. Fetch Clustered Pages (or Covering Skip)',
          summary:
            'InnoDB fetches only the matching PK rows from the Buffer Pool—or skips this hop entirely if the index is Covering.',
          activeNodeIds: ['sec-idx', 'clustered'],
          highlightMetricNote: 'Only matching pages enter the Buffer Pool instead of evicting hot data.',
        },
        {
          title: '4. Return Pre-Sorted Top 20 Rows',
          summary:
            'Because order_date is already sorted inside the composite leaf nodes, MySQL streams 20 rows immediately with zero filesort.',
          activeNodeIds: ['clustered', 'result'],
          highlightMetricNote: 'Consistent sub-5 ms p95 latency even at 10M+ rows.',
        },
      ],
    },
    concepts: [
      {
        heading: '1. InnoDB Clustered Index vs. Secondary Index (And Why PK Choice Matters)',
        body: 'In MySQL’s default InnoDB storage engine, every table is physically organized as a B+Tree ordered by its PRIMARY KEY (the Clustered Index). Leaf pages are 16 KB blocks holding the full table rows, linked together like a doubly linked list for fast range scans. Every secondary index you add (like `INDEX(email)`) is a separate B+Tree whose leaf nodes store `(indexed_columns, primary_key)`—NOT a physical disk pointer.',
        steps: [
          'Because every secondary index embeds a copy of the Primary Key, using a bulky 36-byte random UUID string as PK bloats every secondary index and causes random B+Tree page splits on every INSERT.',
          'Prefer a compact, monotonically increasing 8-byte `BIGINT AUTO_INCREMENT` (or time-ordered Snowflake/UUIDv7) as the clustered PK, and store public UUIDs in a separate `UNIQUE` column if needed.',
          'If a query only selects columns already present inside the secondary index (plus the PK), InnoDB skips the second lookup completely—EXPLAIN shows `Extra: Using index` (a Covering Index).',
        ],
        realWorldExample:
          'In StoreBook, if `orders` has `INDEX idx_cust_status_date_amt (cust_id, status, order_date, amount)`, then summing a customer’s paid order totals runs 100% inside the secondary index without reading the main table rows!',
        keyTakeaway:
          'InnoDB stores full rows in the Primary Key B+Tree; secondary indexes store PK pointers and cause a second lookup unless they are Covering Indexes.',
      },
      {
        heading: '2. Composite Index Column Order: Leftmost Prefix & Equality-Before-Range',
        body: 'Beginners often create three separate single-column indexes (`idx_a`, `idx_b`, `idx_c`), thinking MySQL will combine them. In reality, MySQL usually picks just ONE index per table reference. A single well-ordered composite index `(A, B, C)` is dramatically faster and uses less RAM—provided you order its columns right.',
        steps: [
          'Leftmost Prefix Rule: An index on `(cust_id, status, order_date)` is physically sorted by `cust_id`, then `status` within each customer, then `order_date` within each status. It speeds up queries filtering `(cust_id)`, `(cust_id, status)`, or `(cust_id, status, order_date)`—but NOT `WHERE status = "PAID"` alone.',
          'Equality-Before-Range (E-R-S Rule): Put `=` columns FIRST (`cust_id`, `status`), then Range (`>`, `BETWEEN`) or `ORDER BY` columns LAST (`order_date`). Once MySQL hits a range column, any column listed AFTER it in the index cannot be used for B+Tree range narrowing or sorting.',
          'Watch High Selectivity: Between two equality columns, putting the higher-cardinality column (`cust_id` with 100k distinct values) before low-cardinality (`status` with 3 values) helps queries that filter only by `cust_id`.',
        ],
        realWorldExample:
          'For `WHERE cust_id = 42 AND status = "PAID" AND order_date >= "2025-01-01" ORDER BY order_date DESC`, the winning index is `(cust_id, status, order_date)`—NOT `(order_date, cust_id, status)`.',
        keyTakeaway:
          'Memorize the E-R-S rule for composite indexes: Equality columns first, Range or Sort column last, and respect the Leftmost Prefix.',
      },
      {
        heading: '3. Reading MySQL EXPLAIN Like a Production Engineer',
        body: 'Whenever an interviewer asks how you debug a slow query, your very first words should be: "I run `EXPLAIN` (or `EXPLAIN ANALYZE` in MySQL 8) to inspect `type`, `key`, `rows`, and `Extra`." Four columns tell 90% of the performance story.',
        steps: [
          '`type` (Access method, best to worst): `const` / `eq_ref` (single PK/unique match) -> `ref` (non-unique index lookup) -> `range` (indexed BETWEEN / IN / >) -> `index` (full index scan) -> `ALL` (full table scan—red alert on big tables!).',
          '`possible_keys` vs `key`: Shows which indexes MySQL considered vs. which single index it actually chose. If `key` is `NULL`, your query is unindexed.',
          '`rows` & `filtered`: Estimated rows InnoDB expects to examine. Dropping `rows` from 2,000,000 to 25 is what cuts latency from seconds to milliseconds.',
          '`Extra`: `Using index` is gold (covering index!). `Using filesort` (extra sort pass) and `Using temporary` (temp table for GROUP BY/DISTINCT) are warning signs on hot API endpoints.',
        ],
        realWorldExample:
          'Running `EXPLAIN ANALYZE` in MySQL 8 actually executes the query and prints real wall-clock milliseconds and actual row counts per iterator step—eliminating guesswork.',
        keyTakeaway:
          'In EXPLAIN, aim for type = const/ref/range, non-NULL key, low rows, and Extra = Using index—eliminate type = ALL and Using filesort on hot paths.',
      },
      {
        heading: '4. Non-Sargable Traps & Deep OFFSET Pagination Killers',
        body: 'Even if a perfect index exists on `order_date` or `email`, careless SQL syntax silently disables it and forces MySQL back to a full table scan (`type = ALL`).',
        steps: [
          'Trap 1 — Functions on indexed columns: `WHERE YEAR(order_date) = 2025` cannot use an index on `order_date`. Rewrite as a sargable range: `WHERE order_date >= "2025-01-01" AND order_date < "2026-01-01"`.',
          'Trap 2 — Leading wildcard LIKE: `WHERE email LIKE "%@gmail.com"` breaks B+Tree prefix ordering; only trailing wildcards (`"arjun%"`) use the B+Tree.',
          'Trap 3 — Implicit type casting: Querying a `VARCHAR` column `phone = 9876543210` (missing quotes) forces MySQL to cast every row’s string to a number, destroying index usage!',
          'Trap 4 — Deep `LIMIT 20 OFFSET 100000`: MySQL still fetches and discards 100,020 rows! Fix with Keyset (Cursor) Pagination: `WHERE (order_date, order_id) < (:lastDate, :lastId) ORDER BY order_date DESC, order_id DESC LIMIT 20`.',
        ],
        realWorldExample:
          'Switching an e-commerce catalog API from `OFFSET 50000` to cursor pagination (`WHERE id > :lastSeenId LIMIT 20`) turns an O(offset) query into O(log N) regardless of page number.',
        keyTakeaway:
          'Never wrap indexed columns in functions, avoid leading `%` wildcards, match column data types exactly, and use keyset pagination instead of large OFFSET.',
      },
      {
        heading: '5. InnoDB MVCC, Isolation Levels, Gap Locks & Avoiding Deadlocks',
        body: 'MySQL InnoDB’s default isolation level is `REPEATABLE READ` (whereas PostgreSQL defaults to `READ COMMITTED`). InnoDB uses Multi-Version Concurrency Control (MVCC) via Undo Logs so plain `SELECT` queries read a consistent snapshot WITHOUT blocking concurrent `UPDATE` writers.',
        steps: [
          'Plain `SELECT` is a non-locking Consistent Snapshot Read (reads undo log versions from transaction start).',
          'Locking reads (`SELECT ... FOR UPDATE`, `UPDATE`, `DELETE`) acquire Row Locks AND Next-Key/Gap Locks under `REPEATABLE READ` so no other transaction can insert phantom rows into that range.',
          'Why deadlocks happen: Transaction 1 updates Order 10 then Order 20 while Transaction 2 updates Order 20 then Order 10. InnoDB’s deadlock detector spots the cycle immediately and rolls back the smaller transaction with Error 1213.',
          'Production prevention: Always lock rows in a deterministic ascending Primary Key order, keep `@Transactional` blocks short (never call external HTTP APIs like Gemini or Stripe inside a DB transaction!), and add bounded retry on Error 1213.',
        ],
        realWorldExample:
          'In StoreBook checkout, if a cart contains Book IDs [9, 3, 7], sort them to [3, 7, 9] before calling `SELECT ... FOR UPDATE` on inventory rows—eliminating circular-wait deadlocks completely.',
        keyTakeaway:
          'Plain InnoDB SELECTs use lock-free MVCC snapshots; prevent write deadlocks by sorting lock order by PK and keeping network calls outside transactions.',
      },
    ],
    workedExample: {
      title: 'Diagnosing & Fixing a 2.8-Second StoreBook Order History Query',
      scenario:
        'StoreBook has 5,000,000 rows in `orders`. The profile page runs: `SELECT order_id, order_date, amount, status FROM orders WHERE cust_id = 1042 AND YEAR(order_date) = 2025 AND status = "PAID" ORDER BY order_date DESC LIMIT 20 OFFSET 4000;` — latency is 2,840 ms and CPU spikes to 95%.',
      steps: [
        {
          stepTitle: 'Step 1: Spot the 3 performance bugs in the query',
          detail:
            '(1) `YEAR(order_date) = 2025` is non-sargable and blocks index range seeking. (2) There is no composite index matching `(cust_id, status, order_date)`. (3) `OFFSET 4000` forces MySQL to fetch and discard 4,000 rows before returning 20.',
        },
        {
          stepTitle: 'Step 2: Rewrite the SQL to be sargable & cursor-paginated',
          detail:
            'Replace `YEAR(order_date) = 2025` with `order_date >= "2025-01-01" AND order_date < "2026-01-01"`. Replace `OFFSET 4000` with cursor predicate `AND (order_date, order_id) < (:cursorDate, :cursorId)`.',
        },
        {
          stepTitle: 'Step 3: Design the exact Covering Composite Index',
          detail:
            'Equality columns first (`cust_id`, `status`), range/sort columns next (`order_date DESC`, `order_id DESC`), plus trailing `amount` so the index covers every selected column: `CREATE INDEX idx_orders_history ON orders (cust_id, status, order_date DESC, order_id DESC, amount);`.',
        },
        {
          stepTitle: 'Step 4: Verify with EXPLAIN',
          detail:
            '`type` drops from `ALL` to `range`, `rows` drops from ~5,000,000 to ~20, and `Extra` changes from `Using where; Using filesort` to `Using where; Using index` (zero table lookups!).',
        },
      ],
      finalAnswer:
        'Latency drops from 2,840 ms to ~1.9 ms (a >1,400x speedup) with constant O(log N) performance even at page 500.',
    },
    miniProject: {
      title: 'StoreBook Slow-Query Forensics & Composite Index Lab',
      estimatedMinutes: 45,
      goal: 'Practice diagnosing real SQL bottlenecks and proving 100x+ speedups using EXPLAIN, composite indexes, and all 25 queries in the interactive StackAtlas SQL Lab.',
      architectureSteps: [
        'Complete Tier 1 through Tier 5 (all 25 queries) inside the live /sql-lab sandbox and verify 25/25 green passes.',
        'For StoreBook’s `orders(order_id, cust_id, order_date, category, amount, status)` schema, write `CREATE INDEX` DDL statements supporting (a) customer paid order history, (b) duplicate-charge idempotency detection, and (c) monthly category revenue reports.',
        'Run `EXPLAIN` locally in Docker MySQL 8 (or `EXPLAIN QUERY PLAN` in SQL Lab) before and after adding each index and record `type`, `key`, `rows`, and `Extra`.',
        'Document a 1-page "StoreBook DB Tuning Notes" summary so you can cite exact index column order and EXPLAIN metrics in your next technical interview.',
      ],
      deliverables: [
        '25/25 verified solutions in StackAtlas Live SQL Lab (/sql-lab)',
        '3 tuned composite/unique DDL indexes with E-R-S justification',
        'Before/After EXPLAIN table comparing type, rows, and filesort elimination',
      ],
    },
    comparisonTitle: 'InnoDB Clustered Index vs. Secondary Index vs. Covering Index',
    comparisonHeaders: ['Dimension', 'Clustered Index (PK)', 'Secondary Index'],
    comparisonRows: [
      {
        dimension: 'Count Per Table',
        optionA: 'Exactly 1 (the PRIMARY KEY)',
        optionB: 'Many allowed (each adds write overhead on INSERT/UPDATE)',
        interviewRule: 'Avoid over-indexing write-heavy tables; every extra index slows INSERTs.',
      },
      {
        dimension: 'What Leaf Nodes Store',
        optionA: 'The complete table row (all columns)',
        optionB: 'Indexed columns + Primary Key value',
        interviewRule: 'Keep the Primary Key small (BIGINT) so secondary indexes stay compact in RAM.',
      },
      {
        dimension: 'Disk Lookups Needed',
        optionA: '1 B+Tree traversal',
        optionB: '2 traversals (unless Covering Index: Extra = Using index)',
        interviewRule: 'Add 1–2 small SELECT columns to turn hot queries into 1-hop Covering Indexes.',
      },
      {
        dimension: 'Best Primary Key Type',
        optionA: 'Monotonic BIGINT AUTO_INCREMENT or UUIDv7',
        optionB: 'N/A (uses whatever PK the clustered index has)',
        interviewRule: 'Random UUIDv4 as InnoDB PK causes page fragmentation and slower writes.',
      },
    ],
    codeBlueprint: {
      title: 'Production MySQL 8 Schema Tuning: Composite Index, Idempotency Key & Cursor Pagination',
      language: 'sql',
      snippet: `-- 1. Monotonic BIGINT PK + UNIQUE idempotency_key prevents StoreBook double-charges
CREATE TABLE orders (
  order_id        BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  idempotency_key CHAR(36)        NOT NULL,
  cust_id         BIGINT UNSIGNED NOT NULL,
  status          ENUM('PAID','CANCELLED','REFUNDED') NOT NULL,
  order_date      DATETIME        NOT NULL,
  amount          DECIMAL(10, 2)  NOT NULL,
  UNIQUE KEY uq_orders_idempotency (idempotency_key),
  -- Equality (cust_id, status) FIRST, Sort/Range (order_date, order_id) SECOND, amount for Covering!
  INDEX idx_cust_status_date_cov (cust_id, status, order_date DESC, order_id DESC, amount)
) ENGINE=InnoDB;

-- 2. Sargable + Cursor-Paginated query (EXPLAIN: type=range, Extra=Using index)
SELECT order_id, order_date, amount
FROM orders
WHERE cust_id = 1042
  AND status = 'PAID'
  AND order_date >= '2025-01-01 00:00:00'
  AND (order_date, order_id) < ('2025-03-15 10:00:00', 88412)
ORDER BY order_date DESC, order_id DESC
LIMIT 20;`,
      explanation:
        'Notice three interview-winning details: (1) `UNIQUE(idempotency_key)` prevents retry double-charges at the database layer; (2) `(cust_id, status, order_date DESC, order_id DESC, amount)` follows Equality-Before-Range AND covers all selected columns; (3) tuple comparison `(order_date, order_id) < (...)` replaces slow `OFFSET` pagination.',
    },
    pitfalls: [
      'Creating an index on every single column separately instead of one composite index—forcing extra write amplification on INSERT/UPDATE while still leaving multi-column WHERE queries slow.',
      'Wrapping an indexed column in a function (`WHERE DATE(created_at) = "2025-02-10"` or `WHERE LOWER(email) = ...`)—silently disabling B+Tree seeks and triggering a full table scan (`type = ALL`).',
      'Using `SELECT *` in JPA/Hibernate or SQL APIs when only 3 columns are needed—forfeiting Covering Index optimization (`Using index`) and pulling huge BLOB/TEXT columns over the network.',
      'Calling an external payment gateway or LLM API inside an active `@Transactional` database transaction—holding InnoDB row locks for seconds and exhausting the HikariCP connection pool under load.',
    ],
    quiz: [
      {
        id: 'sd-q22',
        domainSlug: 'system-design',
        chapterId: 'mysql-internals-indexing-tuning',
        difficulty: 'Applied',
        prompt:
          'You create a composite index `INDEX idx_a_b_c (cust_id, status, order_date)` in MySQL InnoDB. Which query CANNOT use this index efficiently via the Leftmost Prefix Rule?',
        options: [
          'WHERE cust_id = 10',
          'WHERE cust_id = 10 AND status = "PAID"',
          'WHERE status = "PAID" AND order_date >= "2025-01-01"',
          'WHERE cust_id = 10 AND status = "PAID" ORDER BY order_date DESC',
        ],
        correctIndex: 2,
        rationale:
          'Because `cust_id` (the leftmost column) is missing from `WHERE status = "PAID" AND order_date >= ...`, InnoDB cannot seek the start of the B+Tree directly.',
      },
      {
        id: 'sd-q23',
        domainSlug: 'system-design',
        chapterId: 'mysql-internals-indexing-tuning',
        difficulty: 'Foundational',
        prompt:
          'In MySQL InnoDB, what is physically stored inside the leaf nodes of a Secondary Index?',
        options: [
          'A copy of the entire table row',
          'The indexed column value(s) plus the row’s Primary Key value',
          'Only a raw OS file offset byte address',
          'A hash table mapping every column name to NULL',
        ],
        correctIndex: 1,
        rationale:
          'InnoDB secondary index leaves store `(indexed_columns, PK)` so InnoDB can perform a second lookup into the Clustered PK tree (and never has to rewrite secondary indexes when a clustered page splits).',
      },
      {
        id: 'sd-q24',
        domainSlug: 'system-design',
        chapterId: 'mysql-internals-indexing-tuning',
        difficulty: 'Applied',
        prompt:
          'What does `Extra: Using index` in a MySQL `EXPLAIN` output tell you?',
        options: [
          'The query failed to use an index and fell back to a table scan',
          'MySQL answered the query completely from a Covering Index without reading the main table rows',
          'MySQL had to create a temporary table on disk to sort the index',
          'The table has no primary key defined',
        ],
        correctIndex: 1,
        rationale:
          '`Using index` means every column required by the query was already present in the secondary index tree—eliminating the expensive clustered table lookup.',
      },
      {
        id: 'sd-q25',
        domainSlug: 'system-design',
        chapterId: 'mysql-internals-indexing-tuning',
        difficulty: 'Applied',
        prompt:
          'An `orders` table has an index on `order_date`. Why does `SELECT * FROM orders WHERE YEAR(order_date) = 2025` show `type = ALL` in EXPLAIN?',
        options: [
          'MySQL indexes never work on DATE columns',
          'Wrapping `order_date` in `YEAR()` makes the predicate non-sargable, preventing B+Tree range seeks',
          'SELECT * always disables all indexes in MySQL',
          'YEAR() can only be used inside HAVING clauses',
        ],
        correctIndex: 1,
        rationale:
          'Applying a function to an indexed column prevents MySQL from comparing B+Tree keys directly. Rewrite it as `order_date >= "2025-01-01" AND order_date < "2026-01-01"`.',
      },
      {
        id: 'sd-q26',
        domainSlug: 'system-design',
        chapterId: 'mysql-internals-indexing-tuning',
        difficulty: 'System Design',
        prompt:
          'Why does `SELECT * FROM orders ORDER BY order_id DESC LIMIT 20 OFFSET 200000` slow down dramatically on deeper pages, and what is the standard fix?',
        options: [
          'LIMIT 20 is too small; increase LIMIT to 5000',
          'MySQL must still scan and discard 200,020 rows; switch to keyset/cursor pagination (`WHERE order_id < :lastSeenId LIMIT 20`)',
          'OFFSET locks the entire table in exclusive mode',
          'Switch from InnoDB to MyISAM so OFFSET runs in O(1)',
        ],
        correctIndex: 1,
        rationale:
          'OFFSET pagination degrades linearly O(offset). Keyset pagination seeks directly into the B+Tree at `:lastSeenId` in O(log N) time.',
      },
      {
        id: 'sd-q27',
        domainSlug: 'system-design',
        chapterId: 'mysql-internals-indexing-tuning',
        difficulty: 'Applied',
        prompt:
          'Why is a random UUIDv4 string generally discouraged as an InnoDB PRIMARY KEY on high-write tables compared to a monotonic BIGINT?',
        options: [
          'InnoDB cannot index VARCHAR columns',
          'Random UUIDs cause frequent B+Tree page splits, fragmented disk pages, and bloat every secondary index (which stores a copy of the PK)',
          'UUIDs cannot guarantee uniqueness across servers',
          'BIGINT automatically encrypts rows on disk',
        ],
        correctIndex: 1,
        rationale:
          'Sequential inserts append cleanly to the rightmost B+Tree leaf, whereas random UUIDv4 inserts split middle pages and inflate every secondary index leaf.',
      },
      {
        id: 'sd-q28',
        domainSlug: 'system-design',
        chapterId: 'mysql-internals-indexing-tuning',
        difficulty: 'System Design',
        prompt:
          'Two concurrent checkout transactions update multiple book inventory rows in different orders and trigger InnoDB Deadlock Error 1213. What is the cleanest architectural fix?',
        options: [
          'Drop all indexes on the inventory table',
          'Set isolation level to READ UNCOMMITTED',
          'Always sort target book IDs in ascending order before acquiring `SELECT ... FOR UPDATE` row locks, plus keep transactions short with bounded retries',
          'Use a global sleep(500ms) before every SQL UPDATE',
        ],
        correctIndex: 2,
        rationale:
          'Imposing a strict global lock acquisition order (ascending PK) breaks the Circular Wait condition required for deadlocks.',
      },
    ],
    vivaPrompts: [
      {
        id: 'sd-v16',
        question:
          'Explain the difference between a Clustered Index and a Secondary Index in MySQL InnoDB.',
        modelAnswer:
          'In InnoDB, the table itself IS the Clustered Index—a B+Tree sorted by the Primary Key whose leaf pages store the complete rows. A Secondary Index is a separate B+Tree whose leaf nodes store the indexed columns plus the Primary Key value. Reading non-indexed columns via a secondary index requires a second lookup into the Clustered Index, unless it is a Covering Index.',
        likelyFollowUp:
          'What happens if you create a table in InnoDB without explicitly declaring a Primary Key?',
      },
      {
        id: 'sd-v17',
        question:
          'For `WHERE dept_id = 10 AND salary > 80000 AND status = "ACTIVE"`, what order should the composite index columns be in and why?',
        modelAnswer:
          'Put equality columns first and the range column last: `(dept_id, status, salary)` or `(status, dept_id, salary)`—preferring `dept_id` first if it has higher cardinality or if other queries filter only by `dept_id`. If `salary` (the range column) were placed first, MySQL could not narrow on `dept_id` and `status` cleanly inside the B+Tree.',
        likelyFollowUp:
          'What if the query also has `ORDER BY hire_date DESC`? Can the index satisfy both the range and the sort?',
      },
      {
        id: 'sd-v18',
        question:
          'Walk me through the 4 most important columns you check when running `EXPLAIN` on a slow query.',
        modelAnswer:
          'I check `type` (ensuring `const`/`ref`/`range` rather than `ALL`), `key` (confirming which index was actually selected vs. `possible_keys`), `rows` (estimated rows scanned), and `Extra` (looking for `Using index` as a win, and flagging `Using filesort` or `Using temporary` as optimization targets).',
        likelyFollowUp:
          'What is the difference between `EXPLAIN` and `EXPLAIN ANALYZE` in MySQL 8?',
      },
      {
        id: 'sd-v19',
        question:
          'Why do plain SELECT queries in MySQL InnoDB not block concurrent UPDATE transactions?',
        modelAnswer:
          'InnoDB uses MVCC (Multi-Version Concurrency Control). When a row is updated, the old version is written to the Undo Log. Plain SELECTs perform a lock-free Consistent Snapshot Read from the Undo Log version valid at the start of their transaction, so readers never block writers and writers never block readers.',
        likelyFollowUp:
          'When DOES a SELECT actually acquire locks in InnoDB?',
      },
      {
        id: 'sd-v20',
        question:
          'Why does `LIMIT 20 OFFSET 100000` hurt database performance, and how do you fix it in a REST API?',
        modelAnswer:
          'With OFFSET 100000, MySQL still traverses and discards 100,000 rows before returning 20, making deep pages linearly slower. I replace OFFSET with keyset/cursor pagination—passing the last seen `(order_date, order_id)` as a cursor and querying `WHERE (order_date, order_id) < (:date, :id) ORDER BY order_date DESC, order_id DESC LIMIT 20` for O(log N) speed on every page.',
        likelyFollowUp:
          'What is one UX trade-off of cursor pagination compared to OFFSET pagination?',
      },
    ],
    flashcards: [
      {
        id: 'sd-fc-16',
        front: 'Composite Index E-R-S Rule',
        back: 'Equality (=) columns FIRST, Range (>, BETWEEN) or Sort (ORDER BY) column LAST. Respect the Leftmost Prefix Rule.',
        interviewTip:
          'Always verify whether a query uses equality vs. range before proposing a column order.',
      },
      {
        id: 'sd-fc-17',
        front: 'InnoDB Covering Index (`Extra: Using index`)',
        back: 'A secondary index containing every column referenced in WHERE, ORDER BY, and SELECT—so MySQL skips the second Clustered Index lookup entirely.',
        interviewTip: 'Pair with avoiding `SELECT *` in Spring Data JPA DTO projections.',
      },
      {
        id: 'sd-fc-18',
        front: 'EXPLAIN `type` Ladder (Best -> Worst)',
        back: 'const -> eq_ref -> ref -> range -> index -> ALL (Full Table Scan).',
        interviewTip: 'Flag `type = ALL` and `Using filesort` immediately in query-tuning rounds.',
      },
      {
        id: 'sd-fc-19',
        front: '3 Silent Index Killers (Non-Sargable SQL)',
        back: '1) Function on column (`YEAR(dt)=2025`), 2) Leading wildcard (`LIKE "%foo"`), 3) Implicit type mismatch (number compared to VARCHAR).',
        interviewTip: 'Rewrite `YEAR(dt)=2025` as `dt >= "2025-01-01" AND dt < "2026-01-01"`.',
      },
      {
        id: 'sd-fc-20',
        front: 'Keyset (Cursor) Pagination vs. OFFSET',
        back: 'OFFSET scans & discards N rows (O(N)); Keyset seeks `WHERE id < :cursor LIMIT 20` directly in the B+Tree (O(log N)).',
        interviewTip:
          'Mention the trade-off: keyset pagination cannot jump arbitrarily to "Page 47", which is fine for infinite scroll and Next/Prev feeds.',
      },
    ],
  },

  {
    id: 'project-system-design-case-studies',
    number: '05',
    title: 'System Design Case Studies & Explaining Your Own Projects',
    estimatedMinutes: 50,
    mentalModel:
      'Interviewers do not expect a fresher to memorize Google’s internal Borg architecture—they want a calm 4-step engineer who clarifies requirements, does rough 30-second traffic math, draws a clean Request -> Cache -> DB -> Async Queue diagram, and explains trade-offs honestly.',
    interviewerFocus:
      'This chapter turns theory into spoken fluency: you will walk through 3 canonical interview designs (TinyURL, E-Commerce Checkout, AI Coach Streaming) AND master a crystal-clear whiteboard defense of your own resume projects (StoreBook, myMentor, TerraVault).',
    sqlLabRecommended: true,
    resumeDefense: {
      projectName: 'StoreBook · myMentor · TerraVault (Complete Resume Architecture Pitch)',
      interviewPrompt:
        'Pick one project from your resume, draw its architecture on the whiteboard, and tell me what breaks first if traffic grows 100x tomorrow.',
      spokenScript:
        'Let me walk you through StoreBook—my Spring Boot, React, and MySQL microservices platform. Clients hit Spring Cloud API Gateway, which validates stateless JWTs and discovers Catalog and Order services dynamically via Netflix Eureka, all containerized with Docker. At 100x traffic, two things break first: repeated catalog reads would saturate MySQL, and concurrent flash-sale checkouts could oversell stock or double-charge on retries. To scale it, I would add a Redis Cache-Aside layer in front of the Catalog service (~90% read offload), MySQL read replicas, a UNIQUE idempotency_key with atomic conditional stock updates (`WHERE stock >= :qty`), and a Kafka/Outbox queue to move invoice emails off the checkout hot path.',
      metricsToCite: [
        'StoreBook: Spring Cloud Gateway + Eureka + Stateless JWT + MySQL + Docker',
        'myMentor: FastAPI + React + PostgreSQL/Supabase + Gemini API Sensei',
        'TerraVault: Flask + JavaScript + PostgreSQL/Supabase',
        'Banking Digest: Lighthouse SEO 56 -> 85, 99.9% uptime',
      ],
    },
    plainEnglishGuide: {
      whyItMatters:
        'In 4–7 LPA fresher interviews, 70% of "System Design" questions are actually either (a) a classic 20-minute mini-design like TinyURL or Notification Service, or (b) "Draw your resume project and tell me how you would scale it to 100,000 users." Mastering both makes you sound like an engineer with 2 years of experience.',
      everydayAnalogyTitle: 'Scaling a Popular Café Without Rebuilding the Street',
      everydayAnalogy:
        'When a small café suddenly gets 100× more customers, you do not hire one superhuman barista (vertical scaling hits a wall). Instead, you put a host at the door managing lines (Load Balancer + Rate Limiter), pre-brew the top 5 drinks in thermoses right on the counter (Redis Cache), add extra espresso counters (Stateless Horizontal App Servers), keep one master order ledger while assistants read copies (Primary DB + Read Replicas), and hand buzzers so baking pastries happens in the background (Async Message Queue).',
      glossary: [
        {
          term: 'QPS / RPS (Queries or Requests Per Second)',
          plainMeaning:
            'Average traffic rate: Daily Requests / 86,400 (~100,000 seconds/day makes mental math instant). Peak traffic is usually 2x–3x average.',
        },
        {
          term: 'Idempotency Key',
          plainMeaning:
            'A client-generated UUID sent with a payment/order request so network retries return the original receipt instead of charging the user twice.',
        },
        {
          term: 'Base62 Encoding',
          plainMeaning:
            'Encoding a numeric ID using [0-9, a-z, A-Z] (62 characters). Just 7 Base62 characters produce 62^7 ≈ 3.5 TRILLION unique short URLs!',
        },
        {
          term: 'Transactional Outbox Pattern',
          plainMeaning:
            'Writing your business row (Order) and event row (OrderCreated) in the SAME local SQL transaction, then having a relay publish the event to Kafka—solving the dual-write failure bug.',
        },
        {
          term: 'Server-Sent Events (SSE)',
          plainMeaning:
            'One-way HTTP streaming from server to browser—ideal for streaming Gemini/LLM tokens word-by-word in myMentor without WebSocket overhead.',
        },
        {
          term: 'Dead Letter Queue (DLQ)',
          plainMeaning:
            'A side queue where messages go after N failed processing retries so poisoned jobs do not clog healthy workers and engineers can inspect/replay them.',
        },
      ],
    },
    conceptVisual: {
      kind: 'sysdesign-case-blueprint',
      title: 'End-to-End Scalable Architecture Blueprint (Edge -> Stateless Tier -> Cache / DB / Async Queue)',
      caption:
        'Almost every fresher-to-mid-level system design problem maps onto this exact 6-layer skeleton—swap the domain nouns and explain why each layer exists.',
      keyTakeawayCallout:
        'Never jump straight into drawing Kafka or sharding—start with Requirements + 30-second Capacity Math, prove where the single DB bottlenecks, then justify every box you add.',
    },
    diagram: {
      id: 'sd-capacity-blueprint',
      title: 'System Design Capacity & Bottleneck Scaling Simulator',
      subtitle:
        'Increase Peak RPS to see where a single monolith + single MySQL primary saturates—and how adding Redis Cache-Aside, Read Replicas, and an Async Queue restores sub-50 ms p95 latency.',
      modes: [
        {
          label: 'Single Monolith + Single Primary DB',
          description:
            'Every catalog read, checkout write, and slow webhook hits one MySQL primary—triggering CPU saturation and HikariCP timeouts above ~3,500 RPS.',
        },
        {
          label: 'Scaled Architecture (Redis + Replicas + Queue)',
          description:
            'Redis absorbs ~88% of hot reads, read replicas split remaining queries, and async queues decouple slow email/LLM work from API responses.',
        },
      ],
      slider: {
        label: 'Peak Incoming Traffic',
        unit: 'RPS',
        min: 1000,
        max: 25000,
        step: 1000,
        defaultValue: 8000,
      },
      nodes: [
        {
          id: 'edge',
          label: 'CDN + L7 LB',
          sublabel: 'TLS & Rate Limit',
          x: 20,
          y: 88,
          width: 126,
          height: 76,
          kind: 'client',
        },
        {
          id: 'app',
          label: 'Stateless APIs',
          sublabel: 'Auto-Scaled Nodes',
          x: 180,
          y: 88,
          width: 138,
          height: 76,
          kind: 'service',
        },
        {
          id: 'redis',
          label: 'Redis Cache',
          sublabel: '88% Read Offload',
          x: 364,
          y: 26,
          width: 146,
          height: 66,
          kind: 'compute',
        },
        {
          id: 'db',
          label: 'MySQL Primary',
          sublabel: 'ACID + Replicas',
          x: 364,
          y: 112,
          width: 146,
          height: 66,
          kind: 'data',
        },
        {
          id: 'queue',
          label: 'Kafka / Outbox',
          sublabel: 'Async Workers + DLQ',
          x: 554,
          y: 88,
          width: 162,
          height: 76,
          kind: 'layer',
        },
      ],
      edges: [
        { id: 'c1', from: 'edge', to: 'app', label: 'RPS', activeInSteps: [0, 1, 2, 3] },
        {
          id: 'c2',
          from: 'app',
          to: 'redis',
          label: 'Cache Hit',
          activeInSteps: [1, 2],
        },
        { id: 'c3', from: 'app', to: 'db', label: 'SQL R/W', activeInSteps: [1, 2] },
        {
          id: 'c4',
          from: 'app',
          to: 'queue',
          label: 'Publish Event',
          activeInSteps: [2, 3],
        },
      ],
      steps: [
        {
          title: '1. Edge Filtering & Rate Limiting',
          summary:
            'CDN serves static JS/WebP assets while the API Gateway enforces Token Bucket rate limits and validates JWTs before requests reach app servers.',
          activeNodeIds: ['edge', 'app'],
          highlightMetricNote: 'Abusive spikes get shed with HTTP 429 before touching databases.',
        },
        {
          title: '2. Read Path: Redis Cache-Aside',
          summary:
            'Hot catalog reads and short-URL lookups hit Redis in <2 ms, shielding MySQL from ~88% of repetitive read traffic.',
          activeNodeIds: ['app', 'redis'],
          highlightMetricNote: 'Without Redis, every single read slams the primary MySQL disk/CPU.',
        },
        {
          title: '3. Write Path: ACID Primary + Idempotency',
          summary:
            'Writes commit atomically on MySQL Primary using UNIQUE idempotency keys and conditional inventory updates to prevent overselling.',
          activeNodeIds: ['app', 'db'],
          highlightMetricNote: 'Keep transactions narrow and fast to protect HikariCP pools.',
        },
        {
          title: '4. Async Fan-Out via Outbox + Queue',
          summary:
            'Order confirmation emails, receipts, and analytics run asynchronously on worker consumers with retries and a Dead Letter Queue.',
          activeNodeIds: ['app', 'queue'],
          highlightMetricNote: 'Checkout returns 201 Created in <50 ms even if the email provider is slow.',
        },
      ],
    },
    concepts: [
      {
        heading: '1. The 4-Step Fresher System Design Framework (Never Freeze on a Whiteboard)',
        body: 'Candidates fail system design when they immediately start blurting buzzwords ("Let’s add Kubernetes and Kafka!"). Instead, run the exact same calm 4-step script for every prompt—whether it is TinyURL, WhatsApp, or StoreBook.',
        steps: [
          'Step 1 — Clarify Scope & Non-Functional Requirements (3 min): Ask "Who are the users? What are the top 3 features (MVP)? Is it read-heavy or write-heavy? Do we need strong consistency (payments) or eventual consistency (social likes)?"',
          'Step 2 — Quick Back-of-the-Envelope Math (3 min): Estimate Daily Active Users -> Average QPS (`daily / 100,000`) -> Peak QPS (`3x avg`) -> 5-Year Storage -> Cache RAM (20% hot dataset).',
          'Step 3 — Clean High-Level Design (8 min): Define 2–3 REST APIs, core SQL/NoSQL tables with primary/composite indexes, and draw Client -> LB -> Stateless App -> Cache + DB.',
          'Step 4 — Deep Dive Bottlenecks & Failures (10 min): Pick the 2 hardest failure modes (e.g., race conditions on inventory, cache stampede, dual-write crash, LLM latency) and explain how you solve them + what metrics you monitor.',
        ],
        realWorldExample:
          'Saying "Let’s assume 10:1 read-to-write ratio, so I’ll start with a clean PostgreSQL/MySQL schema and add Redis only once I show read QPS exceeds single-DB comfort" instantly signals senior engineering discipline.',
        keyTakeaway:
          'Follow Requirements -> Math -> High-Level API/DB -> Bottleneck Deep Dive; justify every component with a concrete bottleneck.',
      },
      {
        heading: '2. Back-of-the-Envelope Math Cheat Sheet (4 Numbers to Memorize)',
        body: 'You do not need a calculator in interviews—round aggressively to powers of 10 so your mental arithmetic takes 15 seconds and never stalls your explanation.',
        steps: [
          'Seconds per day: `86,400` -> round to `100,000 (10^5)`. So 10 Million requests/day = `10^7 / 10^5 = 100 avg QPS` (~300 peak QPS).',
          'Storage sizes: 1 short URL/order metadata row ≈ `500 B` (0.5 KB); 1 compressed WebP image ≈ `200 KB`; 1 million × 1 KB = `1 GB`; 1 billion × 1 KB = `1 TB`.',
          'Single-machine rough limits: 1 well-indexed MySQL/Postgres node comfortably handles ~2,000–5,000 simple reads/sec or ~1,000 writes/sec; 1 Redis node handles ~50,000–100,000 ops/sec in RAM!',
          'Latency intuition: L1 cache (~1 ns), RAM (~100 ns), Redis LAN (~0.5–1 ms), SSD indexed SQL query (~2–5 ms), cross-region HTTP call (~100 ms), LLM API response (~1,500–4,000 ms).',
        ],
        realWorldExample:
          'If an interviewer says "We have 100M short-URL redirects per day", you immediately reply: "10^8 / 10^5 = 1,000 avg QPS, ~3,000 peak QPS—one Redis cluster easily serves 90% of redirects in under 2 ms."',
        keyTakeaway:
          'Divide daily requests by 100,000 for avg QPS, multiply by 3 for peak, and remember: 1M × 1 KB = 1 GB, 1 Redis node ≈ 100k ops/s.',
      },
      {
        heading: '3. Case Study 1: Design TinyURL (URL Shortener — #1 Fresher Design Prompt)',
        body: 'TinyURL is the classic read-heavy system (100:1 read-to-write ratio). The interviewer is testing three exact skills: collision-free short-code generation, HTTP redirect caching semantics, and read scaling.',
        steps: [
          'API: `POST /api/v1/urls { longUrl, expiresAt? } -> 201 { shortCode }` and `GET /{shortCode} -> 302 Found (Location: longUrl)`.',
          '301 vs. 302 Interview Trap: `301 Moved Permanently` makes the browser cache the redirect forever—great for reducing server load, but you LOSE click analytics! Use `302 Found` when click tracking matters.',
          'Generating Unique 7-Char Short Codes: Do NOT use random MD5 truncation (collisions require DB retry loops). Instead, use a distributed 64-bit ID generator (Snowflake or DB Ticket Range Server allocating blocks of 1,000 IDs to each app server) and Base62-encode the integer (`62^7 = 3.52 trillion` unique URLs!).',
          'Scaling Reads & Analytics: Put `shortCode -> longUrl` in Redis (LRU eviction, caching top 20% hot links). Emit click events asynchronously to Kafka so the `302` redirect never waits for an analytics SQL INSERT.',
        ],
        realWorldExample:
          'A single 7-character Base62 string holds 3.5 trillion IDs—even creating 1,000 new URLs every second takes over 110 years to exhaust!',
        keyTakeaway:
          'For TinyURL, nail 4 points: Snowflake/Ticket Range + Base62 (zero collisions), 301 vs. 302 trade-off, Redis hot-link cache, and async click counting.',
      },
      {
        heading: '4. Case Study 2: Scaling StoreBook Checkout (Consistency, Overselling & Outbox)',
        body: 'Unlike TinyURL, e-commerce checkout is a STRONG CONSISTENCY problem. You must never oversell the last copy of a book or charge a buyer twice when their mobile network flakes out.',
        steps: [
          'Prevent Overselling (Concurrency Control): Never do `read stock -> check in Java -> update stock` (race condition!). Use either an atomic conditional SQL update: `UPDATE books SET stock = stock - :qty WHERE book_id = :id AND stock >= :qty` (check affected rows == 1) OR Optimistic Locking (`@Version` column in Spring Data JPA).',
          'Prevent Double Charging (Idempotency): Client sends `Idempotency-Key: <uuid>` header on `POST /api/orders`. Store it with a `UNIQUE` constraint in MySQL; if a network retry arrives with the same key, return the already-created order instead of charging again.',
          'Prevent Dual-Write Bugs (Transactional Outbox): If Order Service commits to MySQL and then crashes before publishing `OrderPaid` to Kafka, the customer never gets an invoice! Fix by inserting both the `orders` row and an `outbox_events` row in the SAME local ACID transaction; a background relay publishes `outbox_events` to Kafka with at-least-once delivery.',
          'Scale Catalog Reads: Catalog browsing is 95% reads—serve book listings from Redis Cache-Aside with TTL + explicit invalidation when an admin updates book price or stock.',
        ],
        realWorldExample:
          'This exact StoreBook checkout design directly explains why you separated Catalog and Order services behind Spring Cloud API Gateway and how you would harden it for 10,000 RPS flash sales.',
        keyTakeaway:
          'Protect checkout with atomic conditional stock updates (or @Version), UNIQUE Idempotency-Keys, and the Transactional Outbox pattern for async events.',
      },
      {
        heading: '5. Case Study 3: Scaling myMentor AI Coach & TerraVault (Real Resume Defense)',
        body: 'Interviewers LOVE asking deep-dive architectural questions about the projects right on your resume. Prepare a crisp 60-second architecture narrative for BOTH `myMentor` and `TerraVault` so every question turns into a home run.',
        steps: [
          'myMentor (FastAPI + React + PostgreSQL/Supabase + Gemini API): LLM calls take 2–6 seconds and cost money per token. Explain how FastAPI’s async I/O (`async def` + `httpx.AsyncClient`) handles hundreds of concurrent waiting Gemini calls without blocking worker threads, and how Server-Sent Events (SSE) stream Sensei’s reply token-by-token so Time-to-First-Token feels instant (<400 ms).',
          'myMentor Cost & Abuse Guards: Add per-user Token Bucket rate limiting (Redis), cap chat history context window (sliding summary of last N turns stored in PostgreSQL), and add circuit breaker / fallback messages when Gemini API returns 429 or 503.',
          'TerraVault (Flask + JS + PostgreSQL/Supabase): Explain why Flask uses Gunicorn WSGI workers behind Nginx (`2 * CPU + 1`), how App Factory (`create_app`) + Blueprints isolate routes cleanly, and how Supabase PostgreSQL enforces parameterized SQL + Row-Level / ownership checks (`WHERE id = :id AND user_id = :uid`) to stop IDOR attacks.',
          'Banking Digest (Contract Web Dev): Mention how semantic HTML5, JSON-LD structured data, lazy-loaded WebP images, and CDN caching lifted Lighthouse SEO from 56 to 85 while maintaining 99.9% uptime.',
        ],
        realWorldExample:
          'When an interviewer asks "Why FastAPI for myMentor instead of Flask?", you answer: "Because myMentor waits on external Gemini API network I/O and streams responses—FastAPI’s native ASGI async loop and Pydantic v2 validation fit I/O-bound AI orchestration better, whereas Flask’s WSGI Blueprint model kept TerraVault lightweight and synchronous."',
        keyTakeaway:
          'Tie every technology on your resume (Spring Boot, FastAPI, Flask, MySQL, PostgreSQL, Docker) to a specific engineering trade-off and one clear scaling upgrade.',
      },
    ],
    workedExample: {
      title: 'Back-of-the-Envelope Capacity Estimate for TinyURL (10M DAU)',
      scenario:
        'Design a URL shortener serving 10M daily active users. Each day, 1M new short URLs are created and 100M redirects happen. Estimate QPS, 5-year storage, and Redis cache RAM in 60 seconds.',
      steps: [
        {
          stepTitle: 'Step 1: Write QPS & Read QPS (divide by 10^5)',
          detail:
            'Writes: `1,000,000 / 100,000 = 10 avg write QPS` (~30 peak). Reads: `100,000,000 / 100,000 = 1,000 avg read QPS` (~3,000 peak). Clearly 100:1 read-heavy!',
        },
        {
          stepTitle: 'Step 2: 5-Year Storage Capacity',
          detail:
            'New URLs in 5 years: `1M/day × 365 × 5 ≈ 1.8 Billion rows`. At ~500 bytes per row (short_code + long_url + user_id + timestamps): `1.8B × 500 B ≈ 900 GB` (~1 TB with indexes—easily fits on a single SSD or modest sharded cluster).',
        },
        {
          stepTitle: 'Step 3: Redis Cache Memory (80/20 Rule)',
          detail:
            'Cache the hottest 20% of daily reads: `0.20 × 100M = 20M redirects/day` (even fewer unique URLs, say 5M hot URLs). `5M × 500 B ≈ 2.5 GB RAM`—a single 16 GB Redis instance easily holds the entire hot working set with headroom!',
        },
        {
          stepTitle: 'Step 4: Short Code Length (Base62)',
          detail:
            'We need >1.8B unique codes. `62^5 = 916M` (too small), `62^6 = 56.8 Billion` (plenty for 150 years!), `62^7 = 3.5 Trillion` (industry standard 7 chars).',
        },
      ],
      finalAnswer:
        'Write QPS ~10 (peak 30), Read QPS ~1,000 (peak 3,000), 5-year storage ~1 TB, Redis cache RAM ~2.5 GB, and 7-character Base62 keys from a Snowflake/Range ID generator.',
    },
    miniProject: {
      title: 'Whiteboard Architecture Defense Deck for StoreBook & myMentor',
      estimatedMinutes: 50,
      goal: 'Convert your resume projects into bulletproof 3-minute spoken architecture pitches with real bottlenecks, SQL schemas, and scaling upgrades.',
      architectureSteps: [
        'Draw a single-page diagram for StoreBook (React -> Spring Cloud Gateway -> Eureka -> Catalog & Order Services -> MySQL + Redis + Outbox/Kafka) and rehearse the 60-second walkthrough aloud.',
        'Write the exact atomic SQL stock decrement (`WHERE book_id = ? AND stock >= ?`) and `UNIQUE(idempotency_key)` constraint you would add to harden StoreBook checkout.',
        'Draw myMentor’s async request lifecycle (React SSE -> FastAPI Uvicorn -> Redis Rate Limiter -> Gemini API -> PostgreSQL chat history) and practice answering "Why FastAPI vs. Flask?".',
        'Practice 2 timed 10-minute whiteboard runs: TinyURL (with 30-second math) and Notification Service (with Outbox + Queue + DLQ).',
      ],
      deliverables: [
        '1-page StoreBook scaling architecture diagram + 60-second spoken script',
        '1-page myMentor AI streaming + rate-limiting defense sheet',
        'Completed back-of-the-envelope math drill for TinyURL & Checkout',
      ],
    },
    comparisonTitle: 'Modular Monolith vs. Microservices (How to Answer Without Falling Into Traps)',
    comparisonHeaders: ['Dimension', 'Modular Monolith', 'Microservices (e.g., StoreBook)'],
    comparisonRows: [
      {
        dimension: 'Best When',
        optionA: 'Early startup / small team (1–15 devs) iterating fast',
        optionB: 'Independent team ownership, distinct scaling bottlenecks (e.g., AI vs. Catalog)',
        interviewRule: 'Always say "Start with a Modular Monolith unless independent scaling/deployment justifies distributed complexity."',
      },
      {
        dimension: 'Data Consistency',
        optionA: 'Simple single-DB ACID transactions',
        optionB: 'Eventual consistency via Saga / Transactional Outbox',
        interviewRule: 'Never share one database table across multiple microservices for writes.',
      },
      {
        dimension: 'Latency & Failure Modes',
        optionA: 'In-process method calls (nanoseconds)',
        optionB: 'Network hops (milliseconds), partial failures, timeouts, circuit breakers',
        interviewRule: 'Mention timeouts, retries with jitter, and Resilience4j circuit breakers.',
      },
      {
        dimension: 'Deployment & Ops',
        optionA: 'Single Docker image, simple debugging',
        optionB: 'Service discovery (Eureka/K8s), API Gateway, distributed tracing',
        interviewRule: 'Cite Docker Compose + API Gateway + Eureka from StoreBook as hands-on experience.',
      },
    ],
    codeBlueprint: {
      title: 'StoreBook Atomic Checkout + Idempotency Key + Transactional Outbox (Zero Oversell, Zero Dual-Write)',
      language: 'sql',
      snippet: `-- Executed inside ONE @Transactional method in OrderService (MySQL InnoDB):
START TRANSACTION;

-- 1. Reserve stock atomically (zero lost updates, zero overselling!)
UPDATE books
SET stock = stock - 1
WHERE book_id = 42 AND stock >= 1;
-- Application checks affected_rows == 1; else ROLLBACK and return 409 Out of Stock.

-- 2. Insert order guarded by UNIQUE(idempotency_key) to block retry double-charges
INSERT INTO orders (idempotency_key, cust_id, status, order_date, amount)
VALUES ('f47ac10b-58cc-4372-a567-0e02b2c3d479', 1042, 'PAID', NOW(), 1499.00);

-- 3. Write event to Transactional Outbox in the SAME ACID transaction (no dual-write bug!)
INSERT INTO outbox_events (aggregate_id, event_type, payload_json, published)
VALUES (LAST_INSERT_ID(), 'ORDER_PAID', '{"custId":1042,"amount":1499.00}', 0);

COMMIT;
-- Background worker polls unpublished outbox_events -> publishes to Kafka -> sets published = 1.`,
      explanation:
        'These 15 lines of SQL solve the three hardest production e-commerce bugs in one atomic transaction: conditional stock updates prevent overselling, UNIQUE(idempotency_key) prevents double-charging, and the Outbox table guarantees async email/invoice events are never lost on a crash.',
    },
    pitfalls: [
      'Jumping straight into drawing Kubernetes, Kafka, and 16 sharded databases for a 500-user app without doing 30 seconds of QPS/storage math first.',
      'Solving e-commerce inventory by reading `stock` into Java/Python memory, checking `if (stock > 0)`, and saving—a textbook check-then-act race condition that oversells under concurrency.',
      'Writing to MySQL and then directly calling `kafka.send()` in application code without a Transactional Outbox—causing silent lost events whenever the pod crashes between the two calls.',
      'Not being able to answer "What breaks first in your own resume project at 100x traffic?"—every interviewer tests whether you truly built and understood your listed projects.',
    ],
    quiz: [
      {
        id: 'sd-q29',
        domainSlug: 'system-design',
        chapterId: 'project-system-design-case-studies',
        difficulty: 'Foundational',
        prompt:
          'A service receives 50 million requests per day. Using standard back-of-the-envelope rounding (100,000 seconds/day), what are the approximate Average QPS and 3x Peak QPS?',
        options: [
          '50 avg QPS, 150 peak QPS',
          '500 avg QPS, 1,500 peak QPS',
          '5,000 avg QPS, 15,000 peak QPS',
          '50,000 avg QPS, 150,000 peak QPS',
        ],
        correctIndex: 1,
        rationale:
          '50,000,000 / 100,000 = 500 average QPS; multiplying by 3 gives ~1,500 peak QPS.',
      },
      {
        id: 'sd-q30',
        domainSlug: 'system-design',
        chapterId: 'project-system-design-case-studies',
        difficulty: 'Applied',
        prompt:
          'In a TinyURL design where tracking every click for analytics is mandatory, why should the redirect endpoint return HTTP `302 Found` instead of `301 Moved Permanently`?',
        options: [
          '301 does not support HTTPS destinations',
          'Browsers cache 301 permanently and skip your server on future clicks, breaking click-count analytics',
          '302 encrypts the destination URL in the header',
          '301 is deprecated in HTTP/2',
        ],
        correctIndex: 1,
        rationale:
          '301 instructs browsers to cache the target permanently, offloading your server at the cost of losing future click telemetry; 302 ensures requests hit your redirect server (or edge logger).',
      },
      {
        id: 'sd-q31',
        domainSlug: 'system-design',
        chapterId: 'project-system-design-case-studies',
        difficulty: 'Applied',
        prompt:
          'How many unique short URLs can a 7-character Base62 (`[0-9a-zA-Z]`) code represent?',
        options: [
          'About 62 million',
          'About 3.5 billion',
          'About 3.5 trillion (62^7)',
          'Exactly 2^32',
        ],
        correctIndex: 2,
        rationale:
          '62^7 = 3,521,614,606,208 (~3.52 trillion), enough to generate 1,000 URLs/second for more than a century.',
      },
      {
        id: 'sd-q32',
        domainSlug: 'system-design',
        chapterId: 'project-system-design-case-studies',
        difficulty: 'System Design',
        prompt:
          'Two StoreBook buyers click "Buy Now" at the exact same millisecond for the last remaining copy of a book (`stock = 1`). Which pattern cleanly prevents overselling inside MySQL?',
        options: [
          'Read stock in Java, check `if (stock >= 1)`, then save `stock - 1`',
          'Execute an atomic conditional update `UPDATE books SET stock = stock - 1 WHERE book_id = ? AND stock >= 1` and verify 1 row was affected',
          'Cache stock in Redis with a 10-minute TTL and sync later',
          'Use HTTP GET instead of POST for checkout',
        ],
        correctIndex: 1,
        rationale:
          'InnoDB acquires an exclusive row lock during the conditional UPDATE so only one transaction sees `stock >= 1` and gets `affected_rows = 1`; the second sees `stock = 0` and safely returns 409 Out of Stock.',
      },
      {
        id: 'sd-q33',
        domainSlug: 'system-design',
        chapterId: 'project-system-design-case-studies',
        difficulty: 'System Design',
        prompt:
          'What exact distributed-systems problem does the Transactional Outbox pattern solve?',
        options: [
          'SQL injection in REST controllers',
          'The dual-write inconsistency where a database commit succeeds but the subsequent Kafka/RabbitMQ publish fails (or vice versa)',
          'Slow CSS rendering on mobile browsers',
          'Replacing HTTPS with HTTP for internal traffic',
        ],
        correctIndex: 1,
        rationale:
          'Writing the business record and event record in one local SQL transaction makes event persistence atomic; an async relay guarantees the broker eventually receives it.',
      },
      {
        id: 'sd-q34',
        domainSlug: 'system-design',
        chapterId: 'project-system-design-case-studies',
        difficulty: 'Applied',
        prompt:
          'A user’s mobile network times out right after StoreBook charges their card, so the app automatically retries `POST /api/orders`. What mechanism stops StoreBook from creating a duplicate paid order?',
        options: [
          'Disabling HTTP retries on the frontend',
          'Enforcing a `UNIQUE` `idempotency_key` UUID generated by the client per checkout attempt',
          'Using a random UUID as the JWT secret',
          'Switching from MySQL to SQLite',
        ],
        correctIndex: 1,
        rationale:
          'An Idempotency-Key stored with a UNIQUE index guarantees repeated retries of the same logical checkout return the original order receipt instead of double-charging.',
      },
      {
        id: 'sd-q35',
        domainSlug: 'system-design',
        chapterId: 'project-system-design-case-studies',
        difficulty: 'Applied',
        prompt:
          'In `myMentor` (FastAPI + Gemini API), why is Server-Sent Events (SSE) combined with `async def` preferred over blocking synchronous HTTP responses for AI chat?',
        options: [
          'SSE eliminates the need for authentication',
          'SSE streams LLM tokens word-by-word for low perceived latency while FastAPI’s async event loop handles many concurrent waiting I/O calls without exhausting worker threads',
          'FastAPI cannot return JSON responses over standard HTTP',
          'SSE caches every Gemini reply inside browser localStorage automatically',
        ],
        correctIndex: 1,
        rationale:
          'LLM responses take several seconds; streaming tokens via SSE lowers Time-to-First-Token to <400 ms while async I/O keeps server concurrency high.',
      },
    ],
    vivaPrompts: [
      {
        id: 'sd-v21',
        question:
          'Walk me through your 4-step approach when asked to design a system like TinyURL from scratch.',
        modelAnswer:
          'First, I clarify functional scope and read/write ratio (100:1 read-heavy) plus 301 vs. 302 analytics requirements. Second, I run 30-second math (daily requests / 10^5 for QPS, 5-year storage, 20% hot cache RAM). Third, I sketch the REST API, SQL schema, Snowflake/Ticket-Range + Base62 short-code generator, and Redis hot-link cache. Fourth, I address bottlenecks: rate limiting, cache eviction, DB read replicas, and async Kafka click analytics.',
        likelyFollowUp:
          'Why is a Snowflake or DB range counter better than hashing the long URL with MD5?',
      },
      {
        id: 'sd-v22',
        question:
          'Take StoreBook from your resume: what breaks first if traffic grows 100x, and what are your top 3 fixes?',
        modelAnswer:
          'First, repeated catalog reads saturate MySQL—so I add Redis Cache-Aside (~90% read offload) plus MySQL read replicas. Second, concurrent checkout spikes risk overselling or double-charging—so I enforce atomic conditional stock updates (`WHERE stock >= ?`) and a UNIQUE `idempotency_key`. Third, slow downstream tasks like order emails block checkout threads—so I move them to Kafka/SQS via the Transactional Outbox pattern with a DLQ.',
        likelyFollowUp:
          'How do you avoid stale book prices in Redis when an admin updates a book in the Catalog service?',
      },
      {
        id: 'sd-v23',
        question:
          'Why did you choose FastAPI for myMentor and Flask for TerraVault—what is the real architectural difference?',
        modelAnswer:
          'FastAPI runs on ASGI (Uvicorn) with native `async/await` and Pydantic v2 validation, making it ideal for myMentor’s I/O-heavy Gemini API orchestration and SSE token streaming. Flask runs on synchronous WSGI (Gunicorn workers) with a lightweight App Factory and Blueprints, which kept TerraVault’s CRUD workflows simple and predictable.',
        likelyFollowUp:
          'What happens in FastAPI if you accidentally call synchronous `requests.get()` inside an `async def` route?',
      },
      {
        id: 'sd-v24',
        question:
          'What is the Transactional Outbox pattern, and why can’t you just write to MySQL and then call Kafka?',
        modelAnswer:
          'Writing to two independent systems (MySQL and Kafka) is a dual-write: if the server crashes right after MySQL commits, the Kafka message is permanently lost. With Transactional Outbox, you insert the business row and an `outbox_events` row in the SAME local SQL transaction. A relay process reads unpublished outbox rows and publishes them to Kafka reliably (with idempotent consumers downstream).',
        likelyFollowUp:
          'Because the relay gives at-least-once delivery, how do downstream consumers handle duplicate events?',
      },
      {
        id: 'sd-v25',
        question:
          'Should a new 5-person startup build a Monolith or Microservices? Be honest.',
        modelAnswer:
          'A well-structured Modular Monolith almost every time. Microservices add network latency, distributed transactions, service discovery, and deployment overhead. Start with clean internal module boundaries and one ACID database, then extract a specific microservice only when team size or a clear scaling bottleneck (like an AI worker or high-QPS catalog) actually demands it.',
        likelyFollowUp:
          'Then why did you build StoreBook with Spring Cloud Gateway and Eureka?',
      },
    ],
    flashcards: [
      {
        id: 'sd-fc-21',
        front: 'Instant QPS Mental Math Formula',
        back: 'Avg QPS = Daily Requests / 100,000 (10^5). Peak QPS ≈ 3 × Avg QPS.',
        interviewTip: '10M/day = 100 avg QPS (~300 peak). 100M/day = 1,000 avg QPS (~3,000 peak).',
      },
      {
        id: 'sd-fc-22',
        front: 'TinyURL: HTTP 301 vs. HTTP 302',
        back: '301 (Permanent) caches in the browser (lowest server load, NO click analytics). 302 (Temporary) hits your server every time (accurate click analytics).',
        interviewTip: 'Ask the interviewer whether click analytics is in scope before picking 301 vs. 302!',
      },
      {
        id: 'sd-fc-23',
        front: 'Preventing E-Commerce Overselling in SQL',
        back: '`UPDATE books SET stock = stock - :qty WHERE book_id = :id AND stock >= :qty` — check affected_rows == 1.',
        interviewTip: 'Simpler and faster than manual `SELECT` + application check (which races).',
      },
      {
        id: 'sd-fc-24',
        front: 'Transactional Outbox Pattern',
        back: 'Insert business row + event row in ONE local SQL transaction; an async relay publishes events to Kafka/SQS, eliminating dual-write crashes.',
        interviewTip: 'Pair with idempotent consumers (dedup by `event_id`) for end-to-end reliability.',
      },
      {
        id: 'sd-fc-25',
        front: '4-Step System Design Whiteboard Order',
        back: '1) Clarify Requirements & Read/Write Ratio -> 2) 30-sec QPS/Storage Math -> 3) High-Level API/DB/Cache -> 4) Bottlenecks, Failures & Monitoring.',
        interviewTip: 'Never add Kafka, Redis, or Sharding without first stating the exact bottleneck it solves.',
      },
    ],
  },
];
