import { ChapterDepthPack } from '../core/models';

export const DEPTH_BIGDATA_NETSEC: Record<string, ChapterDepthPack> = {
  'big-data/storage-lambda-kappa': {
    plainEnglishGuide: {
      whyItMatters:
        'Data Engineering fresher interviews almost always start with "Why can’t we just run heavy analytics directly on our production PostgreSQL database?" Knowing OLTP vs. OLAP, Row vs. Columnar Parquet files, and the Medallion Lakehouse architecture gives you a rock-solid answer.',
      everydayAnalogyTitle: 'Cash Register vs. Regional Accounting Warehouse',
      everydayAnalogy:
        'A supermarket cash register (OLTP like PostgreSQL) is optimized to scan 1 customer’s basket in 10 milliseconds without ever losing a receipt. Running a 5-year revenue analysis across 1 billion receipts on that cash register would freeze the checkout line! So every night (or continuously via streaming), receipts are copied into a Columnar Warehouse/Lakehouse (OLAP like Snowflake/Parquet/Iceberg) built purely for massive analytics.',
      glossary: [
        { term: 'OLTP vs. OLAP', plainMeaning: 'OLTP handles fast real-time app transactions (row-based); OLAP handles massive analytical aggregations across billions of rows (column-based).' },
        { term: 'Apache Parquet', plainMeaning: 'Open-source columnar file format with built-in compression and min/max stats so query engines skip unread columns and files.' },
        { term: 'Data Lake vs. Lakehouse', plainMeaning: 'A Data Lake is raw files on S3/GCS (cheap, no ACID); a Lakehouse (Iceberg / Delta Lake) adds ACID transactions, schema enforcement, and time-travel on top of S3!' },
        { term: 'ETL vs. ELT', plainMeaning: 'ETL transforms data BEFORE loading into the warehouse; modern ELT loads raw data into cloud storage first and transforms inside SQL/Spark/dbt.' },
        { term: 'Partitioning', plainMeaning: 'Organizing huge tables into folder splits like /year=2026/month=05/ so a query for May skips scanning the other 11 months completely.' },
      ],
    },
    conceptVisual: {
      kind: 'row-vs-column',
      title: 'Row Storage vs. Columnar Parquet Disk Layout — Why OLAP Reads 90% Less Data',
      caption: 'See why summing a single column like price reads every irrelevant byte in PostgreSQL but jumps straight to one tiny compressed column block in Parquet.',
      keyTakeawayCallout: 'Columnar storage wins analytics for 2 reasons: Projection Pushdown (read only needed columns) + High Compression (similar values stored side-by-side compress 5–10×).',
    },
    deepConcepts: [
      {
        heading: 'The Medallion Lakehouse Architecture (Bronze → Silver → Gold)',
        body: 'In modern Big Data teams (Databricks, Snowflake, BigQuery, Iceberg), data flows through 3 clean quality layers instead of one messy swamp of CSV files.',
        steps: [
          'Bronze Layer (Raw): Exact unmodified copy of incoming JSON/Kafka/DB logs stored durably on S3/GCS. If a bug ruins downstream logic, you can always replay from Bronze!',
          'Silver Layer (Cleaned & Conformed): Deduplicated, schema-validated, null-handled Parquet/Iceberg tables joined with clean timestamps and types.',
          'Gold Layer (Business Aggregates): Star-schema fact & dimension tables (e.g., daily_revenue_by_city) pre-aggregated for BI dashboards and ML features.',
        ],
        realWorldExample: 'When an upstream mobile app accidentally sends duplicate checkout events for 3 hours, Bronze preserves the raw audit trail while Silver deduplicates on event_id so Gold revenue stays 100% accurate.',
        keyTakeaway: 'Never mutate or delete raw ingested data—keep Bronze immutable so pipelines are always replayable.',
      },
      {
        heading: 'Why Small Files Kill Data Lakes (and How Compaction Fixes It)',
        body: 'Imagine reading a 1 GB book split into 100,000 tiny 10 KB files on Amazon S3! Listing files, opening 100,000 HTTP connections, and parsing 100,000 Parquet footers takes 50× longer than reading 8 clean 128 MB files.',
        steps: [
          'Streaming jobs writing micro-batches every 10 seconds create thousands of tiny Parquet files per day ("The Small File Problem").',
          'Target optimal Parquet file sizes between 128 MB and 512 MB.',
          'Schedule background Compaction (OPTIMIZE in Delta Lake / rewrite_data_files in Apache Iceberg) to merge tiny files into large sorted blocks.',
          'Never over-partition! Partitioning by user_id or timestamp creates millions of tiny folders; partition by coarse columns like event_date (yyyy-MM-dd).',
        ],
        realWorldExample: 'Compacting 45,000 tiny 200 KB files into 70 clean 128 MB Parquet files dropped a daily Spark reporting job from 28 minutes down to 90 seconds!',
        keyTakeaway: 'Keep Parquet files around 128–512 MB and partition by low-cardinality query filters like event_date.',
      },
      {
        heading: 'Lambda vs. Kappa Architecture — Batch vs. Unified Streaming',
        body: 'Companies need both historical accuracy (3 years of data) and fresh real-time metrics (last 5 seconds). Two classic architectures solve this:',
        steps: [
          'Lambda Architecture: Runs TWO separate pipelines—a Batch layer (Spark overnight) for accuracy + a Speed layer (Flink/Kafka) for low-latency estimates, then merges both views. Downside: maintaining duplicate business logic in two codebases!',
          'Kappa Architecture: Treats ALL data as one unified append-only event stream (Kafka). One single streaming codebase processes real-time events AND replays historical Kafka logs whenever logic changes.',
        ],
        realWorldExample: 'Modern teams increasingly prefer Kappa (or Lakehouse streaming into Iceberg/Delta) so engineers only write and test transformation logic ONCE.',
        keyTakeaway: 'Lambda = dual Batch + Speed layers (double maintenance); Kappa = single replayable Stream architecture.',
      },
    ],
    workedExample: {
      title: 'Designing a Data Pipeline for 500 Million Daily E-Commerce Clicks',
      scenario: 'Interviewer asks: "Our app generates 500M click events per day. Product managers want fast SQL dashboards by date and country without slowing down production MySQL. Design the stack."',
      steps: [
        { stepTitle: 'Step 1: Decouple Ingestion', detail: 'Publish click events asynchronously from app servers to Apache Kafka (never write clickstream analytics to production MySQL!).' },
        { stepTitle: 'Step 2: Store in Lakehouse (Bronze → Silver)', detail: 'Stream Kafka into S3 as Apache Iceberg/Parquet files partitioned by event_date (Bronze raw → Silver deduplicated & schema-enforced).' },
        { stepTitle: 'Step 3: Optimize for Fast BI Queries (Gold)', detail: 'Run scheduled compaction (~256 MB Parquet files) and cluster/sort by country so Parquet min/max metadata prunes 95% of files; build Gold summary tables with dbt/Spark SQL.' },
      ],
      finalAnswer: 'Kafka → Medallion Iceberg/Parquet Lakehouse on S3 (partitioned by event_date, compacted to ~256 MB files) → Gold aggregated tables for sub-second dashboards.',
    },
    extraPitfalls: [
      'Storing terabytes of analytical logs as raw JSON or CSV on S3 instead of compressed columnar Parquet (costs 10× more storage and 20× slower queries!).',
      'Partitioning a Big Data table by high-cardinality columns like user_id or order_id, creating millions of tiny metadata files.',
    ],
    extraQuiz: [
      {
        id: 'bd-c1-q5',
        domainSlug: 'big-data',
        chapterId: 'storage-lambda-kappa',
        difficulty: 'Foundational',
        prompt: 'What is "Projection Pushdown" in columnar formats like Apache Parquet?',
        options: [
          'Moving databases to another cloud region',
          'Reading ONLY the specific columns listed in the SELECT clause from disk while completely skipping all other columns',
          'Deleting old rows after 30 days',
          'Running SQL queries inside the browser',
        ],
        correctIndex: 1,
        rationale: 'Because Parquet stores each column contiguously, selecting 2 columns out of 100 skips ~98% of file I/O.',
      },
      {
        id: 'bd-c1-q6',
        domainSlug: 'big-data',
        chapterId: 'storage-lambda-kappa',
        difficulty: 'Applied',
        prompt: 'Why is partitioning an S3 Parquet table by `user_id` (50 million unique users) a severe Big Data anti-pattern?',
        options: [
          'S3 does not allow numbers in folder names',
          'It creates millions of tiny folders and tiny files ("Small File Problem"), crushing metadata listing and query planning speed',
          'Parquet cannot compress user_id columns',
          'SQL cannot filter on user_id',
        ],
        correctIndex: 1,
        rationale: 'Partition by low-cardinality range filters like event_date (365 partitions/year) and keep files around 128–512 MB.',
      },
      {
        id: 'bd-c1-q7',
        domainSlug: 'big-data',
        chapterId: 'storage-lambda-kappa',
        difficulty: 'Applied',
        prompt: 'When should a Big Data engineer choose Apache Avro instead of Apache Parquet?',
        options: [
          'Avro is for BI SQL dashboards; Parquet is for Kafka messages',
          'Avro is row-oriented with compact binary schema evolution — ideal for write-heavy Kafka streaming ingestion — whereas Parquet is columnar for analytical OLAP reads',
          'Avro stores data as plain text CSV',
          'Parquet cannot be stored on cloud object storage',
        ],
        correctIndex: 1,
        rationale: 'Row-oriented Avro excels at appending whole event records with Schema Registry validation; columnar Parquet excels at scanning billions of rows for aggregations.',
      },
    ],
    extraViva: [
      {
        id: 'bd-c1-v3',
        question: 'Explain ETL vs. ELT and why cloud platforms shifted toward ELT.',
        modelAnswer:
          'In classic ETL, an intermediate server extracted data, ran heavy transformations, and then loaded clean tables into an expensive fixed-size on-prem warehouse. With cheap cloud storage and elastic compute (Snowflake, BigQuery, Databricks), ELT loads raw data directly into Bronze storage first and runs scalable SQL/dbt/Spark transformations inside the warehouse—preserving raw data for future re-analysis.',
        likelyFollowUp: 'What is Change Data Capture (CDC) like Debezium and why is it better than nightly SELECT * dumps?',
      },
      {
        id: 'bd-c1-v4',
        question: 'What is a Star Schema (Fact vs. Dimension tables) in Data Warehousing?',
        modelAnswer:
          'A Star Schema puts a large central Fact table storing measurable events and numeric metrics (like sales_amount, quantity, and foreign keys) surrounded by smaller descriptive Dimension tables (dim_customer, dim_product, dim_date). It keeps analytical SQL simple, clean, and fast with minimal joins.',
        likelyFollowUp: 'What is a Slowly Changing Dimension Type 2 (SCD Type 2)?',
      },
      {
        id: 'bd-c1-v5',
        question: 'What is Predicate Pushdown in Parquet/Iceberg?',
        modelAnswer:
          'Parquet stores min and max statistics for every Row Group in its file footer. If your query asks for WHERE amount > 5000 and a Row Group header says max(amount) = 420, Spark skips reading and decompressing that entire chunk of disk automatically!',
        likelyFollowUp: 'How does sorting/Z-ordering data before writing improve Predicate Pushdown?',
      },
    ],
    flashcards: [
      { id: 'bd-c1-f1', front: 'OLTP vs. OLAP storage format?', back: 'OLTP = Row-oriented (Postgres/MySQL) for fast single-row CRUD. OLAP = Columnar (Parquet/Snowflake) for massive scans.', interviewTip: 'Always mention Projection Pushdown & Compression.' },
      { id: 'bd-c1-f2', front: 'What are Bronze, Silver, and Gold layers?', back: 'Bronze = raw immutable data; Silver = cleaned/deduped; Gold = aggregated business-ready tables.', interviewTip: 'Standard Lakehouse Medallion architecture.' },
      { id: 'bd-c1-f3', front: 'What is the "Small File Problem"?', back: 'Thousands of tiny KB files on S3 overwhelm metadata listing and I/O. Fix via Compaction into 128–512 MB files.', interviewTip: 'Avoid over-partitioning by high-cardinality keys.' },
      { id: 'bd-c1-f4', front: 'Why do Iceberg / Delta Lake matter?', back: 'They bring ACID transactions, schema enforcement, and time-travel queries to cheap S3 Parquet lakes.', interviewTip: 'Turns a Data Lake into a Lakehouse.' },
      { id: 'bd-c1-f5', front: 'Lambda vs. Kappa Architecture?', back: 'Lambda = separate Batch + Speed pipelines (2 codebases). Kappa = 1 unified replayable Stream pipeline.', interviewTip: 'Kappa eliminates duplicate logic bugs.' },
    ],
  },

  'big-data/apache-spark-internals': {
    plainEnglishGuide: {
      whyItMatters:
        'Apache Spark (PySpark / Scala) is the #1 distributed compute engine asked in Big Data interviews. Freshers who understand Driver vs. Executors, Lazy Evaluation, Narrow vs. Wide Shuffles, Broadcast Joins, and Data Skew pass Spark interviews with flying colors.',
      everydayAnalogyTitle: 'Head Chef (Driver) & Kitchen Stations (Executors)',
      everydayAnalogy:
        'The Spark Driver is the head chef who writes the recipe plan (DAG) and hands out tasks—the head chef NEVER chops 10 tons of vegetables themselves (never call .collect() on a huge DataFrame!). The Executors are 50 kitchen stations chopping partitions in parallel. A Narrow transformation (map/filter) means each chef chops strictly at their own station; a Wide Shuffle (groupBy/join) means all 50 chefs running across the kitchen swapping ingredients!',
      glossary: [
        { term: 'Driver & Executors', plainMeaning: 'Driver plans the DAG and schedules tasks; Executors are worker JVMs across cluster machines that hold partitions and run tasks.' },
        { term: 'Lazy Evaluation', plainMeaning: 'Spark does NOT run transformations (.filter, .select) immediately—it records the recipe and optimizes the entire plan until an Action (.count, .write) triggers execution.' },
        { term: 'Shuffle (Wide Transformation)', plainMeaning: 'Redistributing rows across network/disk between executors so matching keys land together—the #1 cause of slow Spark jobs.' },
        { term: 'Broadcast Hash Join', plainMeaning: 'Sending a small lookup table (< 10–100 MB) to every executor RAM so a massive fact table joins locally with ZERO shuffle!' },
        { term: 'Data Skew', plainMeaning: 'When 1 hot key (like NULL or user_id=0) owns 80% of rows, causing 199 tasks to finish in 5 seconds while 1 executor hangs for 40 minutes or crashes OOM.' },
      ],
    },
    conceptVisual: {
      kind: 'spark-shuffle',
      title: 'Narrow Transformation (In-Memory) vs. Wide Shuffle (Network & Disk Crossing)',
      caption: 'Understand visually why map()/filter() stay blazingly fast inside 1 Stage while groupBy()/join() trigger expensive cross-node shuffles.',
      keyTakeawayCallout: 'Whenever a Spark job is slow, open the Spark UI Stages tab and hunt for two culprits: huge Shuffle Read/Write bytes and Skewed Straggler tasks!',
    },
    deepConcepts: [
      {
        heading: 'How Spark Executes a Job: Job → Stage → Task (Explained Simply)',
        body: 'Interviewers love asking "What happens behind the scenes when you call df.write.parquet(...)?" Memorize this clean 4-level hierarchy:',
        steps: [
          '1. Logical Plan → Catalyst Optimizer: Spark reorders filters BEFORE joins (Predicate Pushdown) and drops unused columns automatically.',
          '2. Job: Every Action (.count(), .write(), .show()) triggers 1 Spark Job.',
          '3. Stages: Spark splits the DAG into Stages strictly at Wide Shuffle boundaries (groupBy, join, repartition).',
          '4. Tasks: Inside each Stage, Spark launches 1 Task per data Partition—so 200 partitions = 200 parallel tasks running across Executor CPU cores!',
        ],
        realWorldExample: 'Calling df.filter(col("country") == "IN").select("id", "amount") creates ZERO network traffic and runs in 1 single Stage, whereas adding .groupBy("id").sum("amount") introduces a Stage boundary shuffle.',
        keyTakeaway: 'Transformations are Lazy (build DAG); Actions trigger Jobs; Shuffle boundaries cut Jobs into Stages; 1 Partition = 1 Task.',
      },
      {
        heading: 'Mastering Spark Joins: Sort-Merge Join vs. Broadcast Hash Join',
        body: 'Joining a 500 GB orders table with a 5 MB countries table is a textbook Spark interview question. Picking the wrong join wastes gigabytes of network bandwidth.',
        steps: [
          'Sort-Merge Join (Default for two huge tables): Shuffles BOTH tables across the cluster by join key, sorts partitions, and merges them—reliable at TB scale, but network-heavy.',
          'Broadcast Hash Join (Big Table × Small Table): Copies the tiny 5 MB table to EVERY executor’s memory as a Hash Map. The 500 GB table never moves across the network—ZERO shuffle and 10× faster!',
          'Warning: Never broadcast a 5 GB table—it will crash the Driver and Executors with OutOfMemoryError!',
        ],
        realWorldExample: 'Wrapping the small lookup DataFrame in F.broadcast(dim_country) eliminated a 120 GB shuffle and cut an ETL job from 18 minutes to 2 minutes.',
        keyTakeaway: 'Always use Broadcast Join when joining a huge fact table with a small dimension table (< ~50–100 MB).',
      },
      {
        heading: 'Solving Data Skew & Executor OOM Errors Like a Pro',
        body: 'Picture Spark UI showing 199/200 tasks completed in 10 seconds, while task #200 stays stuck at 99% for 35 minutes and finally dies with java.lang.OutOfMemoryError. That is classic Data Skew!',
        steps: [
          'Step 1: Check for NULL or placeholder keys ("UNKNOWN", -1) polluting your join/groupBy key—filter or handle NULLs separately before joining!',
          'Step 2: Enable Adaptive Query Execution (AQE: spark.sql.adaptive.enabled = true in Spark 3+), which automatically splits skewed shuffle partitions at runtime.',
          'Step 3: Manual Salting (for extreme skew): append a random salt 0..9 to the hot key (e.g., hot_key_0 .. hot_key_9) to split it across 10 executors, aggregate partially, then remove the salt for final aggregation.',
          'Step 4: Never call .collect() on a large DataFrame—that pulls gigabytes onto the single Driver JVM and crashes it immediately! Use .take(20) or .write().',
        ],
        realWorldExample: 'In a clickstream dataset, 40% of rows belonged to logged-out user_id = NULL. Filtering NULLs before joining to the users table cured a 45-minute OOM crash in 3 lines of code.',
        keyTakeaway: 'Fix Data Skew with NULL filtering, Spark 3 AQE skew-join optimization, Broadcast Joins, or key salting.',
      },
    ],
    workedExample: {
      title: 'Debugging a PySpark Pipeline That Crashed With Driver OOM',
      scenario: 'Interviewer shows: rows = big_df.groupBy("user_id").count().collect(); for r in rows: print(r) — on a 400M-row table, this crashed with Driver OutOfMemoryError. Also writing output produced 2,000 tiny files. Fix both!',
      steps: [
        { stepTitle: 'Fix 1: Eliminate .collect() on the Driver', detail: 'Calling .collect() drags millions of grouped rows across the network into the single Driver’s RAM. Replace with .show(20) for previewing or .write.parquet(...) so Executors write distributed output directly to S3.' },
        { stepTitle: 'Fix 2: Reduce 2,000 Tiny Output Files Cheaply', detail: 'Use .coalesce(16) (NOT .repartition(16)!) right before .write.parquet() because coalesce shrinks partitions without triggering a full network shuffle.' },
        { stepTitle: 'Fix 3: Verify Skew & AQE', detail: 'Ensure Spark 3 AQE (spark.sql.adaptive.coalescePartitions.enabled = true) is on so Spark automatically merges tiny post-shuffle partitions.' },
      ],
      finalAnswer: 'Remove .collect() so work stays distributed on Executors, write directly to Parquet, and shrink output files with .coalesce() instead of full-shuffle .repartition().',
    },
    extraPitfalls: [
      'Writing Python UDFs (row-by-row serialization between JVM and Python) instead of native Spark SQL built-in functions (F.when, F.regexp_replace), which run 10–50× faster inside the JVM Catalyst engine!',
      'Using .repartition() to reduce partition count before writing—repartition forces a full cluster shuffle, whereas .coalesce() merges partitions locally with minimal network traffic.',
    ],
    extraQuiz: [
      {
        id: 'bd-c2-q5',
        domainSlug: 'big-data',
        chapterId: 'apache-spark-internals',
        difficulty: 'Foundational',
        prompt: 'Why are Spark DataFrame transformations like `.filter()` and `.select()` called "Lazy"?',
        options: [
          'They run slowly on purpose',
          'Spark only builds a logical execution plan (DAG) and waits until an Action (like .count() or .write()) is called so Catalyst can optimize the whole pipeline first',
          'They never execute on Executors',
          'They skip reading Parquet files',
        ],
        correctIndex: 1,
        rationale: 'Lazy evaluation lets Catalyst combine filters, prune unused columns, and eliminate unnecessary scans before running a single task.',
      },
      {
        id: 'bd-c2-q6',
        domainSlug: 'big-data',
        chapterId: 'apache-spark-internals',
        difficulty: 'Applied',
        prompt: 'Why are PySpark native functions (`F.lower`, `F.split`, `F.when`) vastly faster than custom Python `@udf` functions?',
        options: [
          'Python UDFs cannot process strings',
          'Python UDFs serialize every row out of the JVM into a Python worker process and back (and act as a black box to Catalyst), while built-in functions execute vectorized directly inside the JVM',
          'Built-in functions skip writing to disk',
          'UDFs only run on the Driver',
        ],
        correctIndex: 1,
        rationale: 'Always prefer built-in Spark SQL expressions first; if custom Python is unavoidable, use Vectorized Pandas UDFs (Apache Arrow).',
      },
      {
        id: 'bd-c2-q7',
        domainSlug: 'big-data',
        chapterId: 'apache-spark-internals',
        difficulty: 'Applied',
        prompt: 'What happens if you call `df.collect()` on a 50 GB DataFrame?',
        options: [
          'Spark writes 50 GB to S3 automatically',
          'All Executors send the entire 50 GB dataset over the network into the single Driver JVM’s memory, crashing it with OutOfMemoryError',
          'Spark deletes duplicate rows',
          'It switches to Broadcast Join',
        ],
        correctIndex: 1,
        rationale: 'Only call .collect() on tiny already-aggregated results; use .show(20) or .write() for large datasets.',
      },
    ],
    extraViva: [
      {
        id: 'bd-c2-v3',
        question: 'Explain the difference between repartition() and coalesce() in Spark.',
        modelAnswer:
          'repartition(n) can both increase or decrease partitions and always triggers a full network shuffle to produce evenly balanced partitions. coalesce(n) can ONLY decrease partitions by merging existing partitions locally on the same nodes without a full shuffle—making coalesce much faster right before writing output files (though less evenly balanced if partitions were skewed).',
        likelyFollowUp: 'What happens if you call coalesce(1) on a 100 GB DataFrame?',
      },
      {
        id: 'bd-c2-v4',
        question: 'What is Data Skew in Spark and how do you diagnose and fix it?',
        modelAnswer:
          'Data skew means one or a few keys have dramatically more rows than all others—visible in Spark UI when 199 tasks finish in seconds while 1 straggler task drags on or crashes OOM. We fix it by filtering out skewed NULL/dummy keys first, using Broadcast Joins when one table is small, turning on Spark 3 AQE skew-join handling, or salting hot keys across multiple sub-keys.',
        likelyFollowUp: 'How does Key Salting work during a skewed join?',
      },
      {
        id: 'bd-c2-v5',
        question: 'When should you use .cache() or .persist() in Spark—and what is the danger of overusing it?',
        modelAnswer:
          'Use .cache()/.persist() ONLY when an expensive intermediate DataFrame is reused multiple times across different actions (like iterative ML training or writing two branches). Caching a DataFrame used only once wastes Executor RAM and can starve execution memory, triggering disk spills or OOM—always call .unpersist() once done.',
        likelyFollowUp: 'What is the difference between MEMORY_ONLY and MEMORY_AND_DISK storage levels?',
      },
    ],
    flashcards: [
      { id: 'bd-c2-f1', front: 'Transformations vs. Actions in Spark?', back: 'Transformations (filter, map, join) are LAZY and build a DAG; Actions (count, write, collect) trigger actual execution.', interviewTip: 'Catalyst optimizes the full DAG before running.' },
      { id: 'bd-c2-f2', front: 'Narrow vs. Wide Transformations?', back: 'Narrow (map, filter) = 1-to-1 partition, NO network shuffle. Wide (groupBy, join) = network shuffle + new Stage boundary.', interviewTip: 'Minimize shuffles for fast Spark jobs.' },
      { id: 'bd-c2-f3', front: 'When use Broadcast Hash Join?', back: 'When joining a huge table with a small lookup table (< ~50–100 MB) to eliminate shuffling the big table completely.', interviewTip: 'Use F.broadcast(small_df).' },
      { id: 'bd-c2-f4', front: 'repartition() vs. coalesce()?', back: 'repartition() = full shuffle, up or down, balanced. coalesce() = shrinks partitions without full shuffle (fast before write).', interviewTip: 'Never coalesce(1) on huge multi-GB data!' },
      { id: 'bd-c2-f5', front: 'Why avoid row-by-row Python UDFs in PySpark?', back: 'Expensive JVM ↔ Python serialization per row and opaque to Catalyst optimizer. Prefer native Spark SQL functions or Arrow Pandas UDFs.', interviewTip: 'Easy 10× speedup win in interviews.' },
    ],
  },

  'big-data/kafka-event-streaming': {
    plainEnglishGuide: {
      whyItMatters:
        'Apache Kafka powers event-driven microservices at almost every tech company—Uber, Netflix, Swiggy, Flipkart, LinkedIn, and banks. Understanding Topics, Partitions, Consumer Groups, Offsets, and Idempotent Consumers lets you ace both Big Data and Backend System Design rounds.',
      everydayAnalogyTitle: 'Multi-Lane Supermarket Checkout With Numbered Receipts',
      everydayAnalogy:
        'Think of a Kafka Topic ("orders") split into 3 Partitions like 3 separate checkout lanes. Messages inside Lane 0 have strict sequential receipt numbers (Offsets 0, 1, 2, 3...). If you route all events for user_42 into the SAME lane using partition key = user_42, their events are ALWAYS processed in exact order! And up to 3 cashiers (Consumers in a Consumer Group) can work the 3 lanes simultaneously in parallel.',
      glossary: [
        { term: 'Topic & Partition', plainMeaning: 'A Topic is a named event stream (like "payments"); Partitions are ordered, append-only log files that allow horizontal scaling across Brokers.' },
        { term: 'Offset', plainMeaning: 'An ever-increasing integer ID (0, 1, 2...) marking a message’s exact position inside a Partition so consumers track where they left off.' },
        { term: 'Consumer Group', plainMeaning: 'A team of consumer instances sharing the work of a Topic—Kafka assigns each Partition to at most ONE consumer in the group.' },
        { term: 'Replication Factor & ISR', plainMeaning: 'Each Partition has 1 Leader and N-1 Follower copies across Brokers; ISR (In-Sync Replicas) are followers fully caught up to prevent data loss.' },
        { term: 'Dead Letter Queue (DLQ)', plainMeaning: 'A side-topic where malformed "poison pill" messages are parked after retries fail so one bad event never blocks the entire partition!' },
      ],
    },
    conceptVisual: {
      kind: 'kafka-partitions',
      title: 'Kafka Partitions, Offsets & Consumer Group Parallelism',
      caption: 'See how Kafka guarantees strict ordering WITHIN each partition and scales consumption linearly up to the number of partitions.',
      keyTakeawayCallout: 'Never forget the #1 Kafka scaling rule: maximum active consumers in a single Consumer Group equals the number of Partitions—extra consumers sit completely idle!',
    },
    deepConcepts: [
      {
        heading: 'How Kafka Guarantees Ordering (And Where Ordering Breaks!)',
        body: 'Freshers often claim "Kafka guarantees global ordering across an entire topic." Interviewers immediately correct that—Kafka ONLY guarantees ordering WITHIN a single Partition!',
        steps: [
          'When a Producer sends a message with key = user_id (or order_id), Kafka hashes hash(key) % num_partitions so every event for that exact order lands in the SAME partition in exact chronological order.',
          'Without a key (null key), Kafka distributes messages across partitions for load balance—so OrderCreated might land in Partition 0 and OrderCancelled in Partition 2, potentially getting processed OUT OF ORDER!',
          'Warning: Changing partition count later changes hash(key) % N, so choose a healthy initial partition count upfront (e.g., 12 or 24).',
        ],
        realWorldExample: 'An e-commerce app sends OrderCreated, OrderPaid, and OrderShipped with partition key = order_id so downstream inventory and email services NEVER process "Shipped" before "Created".',
        keyTakeaway: 'Ordering in Kafka is strictly per-partition—always set a meaningful Partition Key (like order_id or account_id).',
      },
      {
        heading: 'At-Most-Once, At-Least-Once & Why Idempotent Consumers Are Essential',
        body: 'Networks fail and servers crash right after processing a message but BEFORE committing the offset! Knowing the 3 delivery guarantees is mandatory for streaming interviews.',
        steps: [
          'At-Most-Once (commit offset BEFORE processing): Fast, never duplicates, but if the consumer crashes mid-work, that event is LOST forever (okay for click metrics, terrible for payments!).',
          'At-Least-Once (commit offset AFTER processing): Never loses data, but if the consumer crashes right before committing the offset, Kafka redelivers that event on restart → duplicate delivery!',
          'How Production Solves Duplicates (Effectively Exactly-Once): Use At-Least-Once delivery + Idempotent Consumer! Store the processed event_id with a UNIQUE database constraint (or UPSERT) so processing the same message twice changes nothing.',
        ],
        realWorldExample: 'If a Billing consumer receives PaymentSucceeded(event_id="evt_99") twice due to a rebalance, checking INSERT INTO processed_events(event_id) ON CONFLICT DO NOTHING ensures the customer is never credited twice.',
        keyTakeaway: 'In real distributed systems, expect duplicate deliveries under At-Least-Once and make every consumer idempotent!',
      },
      {
        heading: 'Durability Settings (acks=all, min.insync.replicas) & Dead Letter Queues',
        body: 'If you run Kafka with default quick settings for financial transactions, a sudden broker crash can silently lose committed payments. Know the exact durability knobs:',
        steps: [
          'Producer acks=0 (fire & forget, can lose data), acks=1 (leader wrote only, loses data if leader crashes before replicating), acks=all (waits until ALL In-Sync Replicas write to disk—safest!).',
          'Pair acks=all with Replication Factor = 3 and min.insync.replicas = 2 so your data survives any single broker disk failure with zero data loss.',
          'Poison Pill Defense: If 1 corrupt JSON message causes your consumer to throw NullPointerException endlessly, it stalls the entire partition forever! Retry 3 times with backoff, then route the bad message to a Dead Letter Topic (orders.dlq) and alert engineers.',
        ],
        realWorldExample: 'Enabling enable.idempotence=true + acks=all on Kafka Producers stops network retries from writing duplicate records into the broker log too.',
        keyTakeaway: 'For zero data loss: RF=3, min.insync.replicas=2, acks=all, and always configure a Dead Letter Queue for poison pills.',
      },
    ],
    workedExample: {
      title: 'Scaling a Lagging Kafka Consumer Group in Production',
      scenario: 'Interviewer says: "Our orders topic has 4 partitions and 4 consumers in the email-service group. During a Diwali sale, consumer lag jumped to 2 million messages! A fresher scaled Kubernetes replicas from 4 pods to 12 pods, yet throughput stayed IDENTICAL. Why?"',
      steps: [
        { stepTitle: 'Step 1: Identify the Partition Bottleneck', detail: 'Each partition can only be read by ONE consumer inside a Consumer Group at a time. With 4 partitions and 12 pods, 4 pods work while 8 pods sit completely IDLE!' },
        { stepTitle: 'Step 2: Fix Parallelism & Consumer Speed', detail: 'Increase topic partitions (e.g., from 4 to 12—noting key-hashing impact during migration), AND optimize each consumer to batch I/O or offload slow SMTP email calls asynchronously.' },
        { stepTitle: 'Step 3: Prevent Rebalance Storms', detail: 'Verify max.poll.interval.ms and max.poll.records so slow email calls do not make Kafka think a healthy consumer died and trigger endless Consumer Group rebalances.' },
      ],
      finalAnswer: 'A Consumer Group can never have more active consumers than Partitions—increase partition count to unlock parallelism and tune batching / poll timeouts.',
    },
    extraPitfalls: [
      'Claiming Kafka deletes messages as soon as a consumer reads them (unlike RabbitMQ, Kafka retains messages for days/weeks so multiple independent Consumer Groups—like Billing, Analytics, and Fraud—can all read the exact same topic independently!).',
      'Ignoring Poison Pill messages, letting one bad JSON payload stall consumer offset progress for millions of healthy messages behind it.',
    ],
    extraQuiz: [
      {
        id: 'bd-c3-q5',
        domainSlug: 'big-data',
        chapterId: 'kafka-event-streaming',
        difficulty: 'Foundational',
        prompt: 'A Kafka topic `orders` has 6 partitions. Both `billing-group` (6 pods) and `analytics-group` (3 pods) subscribe to it. What happens to every message?',
        options: [
          'Only whichever group reads it first gets the message; the other group misses it',
          'BOTH groups receive every single message independently at their own offsets (publish-subscribe across groups, load-balanced within each group)',
          'Kafka throws a partition conflict error',
          'analytics-group receives only half the messages',
        ],
        correctIndex: 1,
        rationale: 'Different Consumer Groups maintain completely independent offsets, enabling fan-out to Billing, Fraud, Email, and Data Lakes from one single topic.',
      },
      {
        id: 'bd-c3-q6',
        domainSlug: 'big-data',
        chapterId: 'kafka-event-streaming',
        difficulty: 'Applied',
        prompt: 'Which Kafka producer + broker configuration gives the strongest protection against losing committed payment events if 1 broker crashes?',
        options: [
          'acks=0, Replication Factor=1',
          'acks=1, Replication Factor=2',
          'acks=all, Replication Factor=3, min.insync.replicas=2, enable.idempotence=true',
          'Disable offsets completely',
        ],
        correctIndex: 2,
        rationale: 'acks=all combined with min.insync.replicas=2 ensures at least two independent brokers persisted the event before acknowledging success.',
      },
      {
        id: 'bd-c3-q7',
        domainSlug: 'big-data',
        chapterId: 'kafka-event-streaming',
        difficulty: 'Applied',
        prompt: 'Why must a Kafka consumer using "At-Least-Once" delivery make its database writes Idempotent (e.g., UPSERT or deduplication by event_id)?',
        options: [
          'Because Kafka encrypts every second message',
          'Because if a consumer processes an event and crashes right BEFORE committing its offset, Kafka redelivers that same event on restart—without idempotency you double-charge or insert duplicates',
          'Because Kafka deletes offsets every 60 seconds',
          'Because SQL databases reject INSERT statements from Kafka',
        ],
        correctIndex: 1,
        rationale: 'At-Least-Once delivery plus an Idempotent Consumer achieves effective exactly-once business outcomes cleanly and reliably.',
      },
    ],
    extraViva: [
      {
        id: 'bd-c3-v3',
        question: 'When would you choose Apache Kafka vs. RabbitMQ in a system design interview?',
        modelAnswer:
          'Pick Kafka when you need massive throughput, replayable event logs, multiple independent consumer groups reading the same stream (event-driven microservices, CDC, analytics), or strict per-key ordering. Pick RabbitMQ when you need traditional task queues with complex routing exchanges, per-message priority queues, delayed retries, and deleting jobs immediately once a worker finishes.',
        likelyFollowUp: 'Why is Kafka able to handle millions of messages per second even though it writes to disk?',
      },
      {
        id: 'bd-c3-v4',
        question: 'How is Kafka so insanely fast if it persists every message to disk?',
        modelAnswer:
          'Two OS-level tricks! First, Kafka strictly performs sequential append-only writes to log segments—sequential disk I/O is orders of magnitude faster than random disk seeks. Second, it leverages the Linux Page Cache and Zero-Copy (sendfile syscall) to stream bytes straight from disk cache to the network card without copying through JVM user space.',
        likelyFollowUp: 'What is Log Compaction in Kafka and when is it useful?',
      },
      {
        id: 'bd-c3-v5',
        question: 'What causes a Kafka Consumer Group Rebalance and why can excessive rebalances hurt latency?',
        modelAnswer:
          'A rebalance occurs whenever a consumer joins, leaves, crashes, or takes longer than max.poll.interval.ms to process a batch, forcing Kafka to reassign partitions across the group. During an eager rebalance, consumers pause briefly ("stop-the-world")—using Cooperative Sticky Assignor minimizes disruption so unaffected partitions keep flowing.',
        likelyFollowUp: 'How do you monitor Kafka health in production?',
      },
    ],
    flashcards: [
      { id: 'bd-c3-f1', front: 'Where does Kafka guarantee strict message ordering?', back: 'ONLY within a single Partition—use a Partition Key (like order_id) so related events land in the same partition.', interviewTip: 'Global ordering requires 1 partition (kills scalability).' },
      { id: 'bd-c3-f2', front: 'Topic has 5 partitions, Consumer Group has 8 pods—what happens?', back: '5 pods process 1 partition each; 3 pods sit completely IDLE!', interviewTip: 'Max active consumers per group = number of partitions.' },
      { id: 'bd-c3-f3', front: 'Safest durability config for financial events?', back: 'Replication Factor = 3, min.insync.replicas = 2, producer acks = all.', interviewTip: 'Survives any single broker outage with zero lost events.' },
      { id: 'bd-c3-f4', front: 'How handle duplicate messages in At-Least-Once delivery?', back: 'Make consumers Idempotent by tracking processed event_id with a UNIQUE DB constraint or idempotent UPSERT.', interviewTip: 'Always assume retries can happen.' },
      { id: 'bd-c3-f5', front: 'Why is Kafka fast despite writing to disk?', back: 'Sequential append-only disk I/O + Linux OS Page Cache + Zero-Copy (sendfile).', interviewTip: 'Impressive systems-level insight for interviews.' },
    ],
  },

  'network-security/osi-tcp-tls13': {
    plainEnglishGuide: {
      whyItMatters:
        '"What happens when you type https://google.com into your browser and press Enter?" is literally the MOST famous Computer Science interview question of all time! Mastering DNS, TCP 3-Way Handshake, TLS 1.3, and HTTP/2/3 makes you nail Network Security, Backend, and SRE interviews effortlessly.',
      everydayAnalogyTitle: 'Phone Call Greeting + Secret Code Book',
      everydayAnalogy:
        'DNS is your phone’s Contacts list turning a name ("Mom") into a number (IP address). The TCP 3-Way Handshake is picking up the phone: "Hello, can you hear me?" (SYN) → "Yes, I hear you, can you hear me?" (SYN-ACK) → "Loud and clear!" (ACK). TLS 1.3 is verifying her voice certificate and switching to a secret private cipher so nobody wiretapping the line can eavesdrop!',
      glossary: [
        { term: 'OSI Model (7 Layers)', plainMeaning: '7-layer mental map: Physical(1), Data Link/MAC(2), Network/IP(3), Transport/TCP-UDP(4), Session(5), Presentation(6), Application/HTTP-DNS(7).' },
        { term: 'DNS Resolution', plainMeaning: 'Translates human domain names (api.bank.com) into routable IP addresses via Browser Cache → OS → Recursive Resolver → Root → TLD → Authoritative NS.' },
        { term: 'TCP vs. UDP', plainMeaning: 'TCP guarantees ordered, reliable delivery with handshakes & retransmissions (web/APIs); UDP fires fast packets with no handshake (video calls, gaming, DNS, QUIC).' },
        { term: 'TLS 1.3 (HTTPS)', plainMeaning: 'Modern encryption layer over TCP that authenticates the server via X.509 certificates and encrypts all HTTP headers & bodies in just 1 RTT.' },
        { term: 'NAT & Ports', plainMeaning: 'An IP address identifies a machine; a Port (80=HTTP, 443=HTTPS, 5432=Postgres, 22=SSH) identifies the exact program running on that machine.' },
      ],
    },
    conceptVisual: {
      kind: 'tls-handshake',
      title: 'Sequence Timeline: TCP 3-Way Handshake + TLS 1.3 Encrypted Session Setup',
      caption: 'Walk cleanly through every packet from SYN → SYN-ACK → ACK + ClientHello → ServerHello + Certificate → Encrypted HTTP GET.',
      keyTakeawayCallout: 'TLS 1.3 cut 1 entire round-trip off TLS 1.2 by sending the ephemeral Diffie-Hellman key share right inside the very first ClientHello!',
    },
    deepConcepts: [
      {
        heading: 'Answering "What Happens When You Type a URL?" in 6 Crisp Steps',
        body: 'Interviewers do not want a rambling 10-minute lecture—they want a structured, clean walk from Layer 7 down to the wire and back up.',
        steps: [
          '1. DNS Lookup: Browser checks its cache → OS hosts/cache → ISP Recursive Resolver → Root (.) → TLD (.com) → Authoritative server to get the IP (e.g., 142.250.190.78).',
          '2. TCP 3-Way Handshake (L4): Client sends SYN, Server replies SYN-ACK, Client replies ACK—reliable bi-directional stream established.',
          '3. TLS 1.3 Handshake: ClientHello (SNI hostname + supported ciphers + key share) ↔ ServerHello (X.509 Certificate signed by trusted CA + key share). Both derive identical AES-256-GCM session keys.',
          '4. HTTP Request (L7): Browser sends encrypted GET / HTTP/2 with Host, User-Agent, and Cookies.',
          '5. Server Processing: CDN/Load Balancer routes to app server → returns HTTP 200 OK with HTML/CSS/JS.',
          '6. Browser Rendering: Parses DOM + CSSOM → Render Tree → Layout → Paint → interactive pixels on screen!',
        ],
        realWorldExample: 'Knowing SNI (Server Name Indication) explains how one single Load Balancer IP can serve valid HTTPS certificates for 500 different customer domains!',
        keyTakeaway: 'Practice reciting those 6 steps smoothly in 60 seconds—it unlocks dozens of follow-up questions you already know how to answer!',
      },
      {
        heading: 'TCP Reliability Under the Hood: Flow Control vs. Congestion Control',
        body: 'Why doesn’t a 10 Gbps server flood a slow smartphone on 3G mobile data until every packet drops? Two distinct TCP mechanisms protect both the receiver and the internet.',
        steps: [
          'Sequence Numbers & ACKs: Every byte is numbered; if packet #4 goes missing, the receiver sends duplicate ACKs and the sender retransmits cleanly.',
          'Flow Control (Receiver Window / rwnd): Protects the RECEIVER—the smartphone tells the server "My buffer only has 64 KB free, slow down!"',
          'Congestion Control (Congestion Window / cwnd — Slow Start, CUBIC, BBR): Protects the NETWORK routers in between—ramps speed exponentially until packet loss/latency hints at congested links, then backs off.',
        ],
        realWorldExample: 'TCP Head-of-Line Blocking: if 1 single TCP packet is lost in HTTP/2, ALL multiplexed HTTP streams sharing that TCP socket pause waiting for retransmission—which is why HTTP/3 moved to QUIC over UDP!',
        keyTakeaway: 'Flow Control protects the receiver’s buffer; Congestion Control protects intermediate network routers.',
      },
      {
        heading: 'Essential Ports, Subnetting (CIDR) & HTTP/1.1 vs. HTTP/2 vs. HTTP/3',
        body: 'Every Network Security and Cloud fresher should recognize common ports and CIDR masks on sight.',
        steps: [
          'Must-know Ports: 22 (SSH), 53 (DNS), 80 (HTTP), 443 (HTTPS), 3306 (MySQL), 5432 (PostgreSQL), 6379 (Redis).',
          'CIDR Notation made easy: IPv4 has 32 bits. /24 locks the first 24 bits, leaving 8 host bits = 2⁸ = 256 IPs (~254 usable). /16 = 65,536 IPs. /32 = 1 single exact IP!',
          'HTTP Evolution: HTTP/1.1 (1 request at a time per connection) → HTTP/2 (multiplexes many parallel streams + compressed headers over 1 TCP connection) → HTTP/3 (runs over QUIC/UDP with 1-RTT setup and zero TCP Head-of-Line blocking).',
        ],
        realWorldExample: 'Private RFC 1918 IP ranges (never routable on public internet): 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16—used inside every home router and AWS/GCP VPC.',
        keyTakeaway: 'Remember /24 = 256 IPs, /32 = 1 single IP, and 10.x / 172.16-31.x / 192.168.x are private internal networks.',
      },
    ],
    workedExample: {
      title: 'Troubleshooting "Website Loads Locally on Port 8080 But Fails Over HTTPS"',
      scenario: 'Interviewer asks: "Your API works via curl http://10.0.1.5:8080/health inside the server, but users get ERR_CONNECTION_TIMED_OUT or SSL_ERROR on https://api.myapp.com. How do you debug step-by-step from bottom to top?"',
      steps: [
        { stepTitle: 'Step 1: Verify DNS (Layer 7 lookup)', detail: 'Run dig api.myapp.com or nslookup to verify the A/CNAME record points to your Load Balancer’s public IP (not an old stale IP).' },
        { stepTitle: 'Step 2: Verify L3/L4 Connectivity & Firewall', detail: 'ERR_CONNECTION_TIMED_OUT usually means a Security Group or Firewall is dropping inbound TCP port 443! Verify inbound 443 is open on the Load Balancer and target group health checks pass on 8080.' },
        { stepTitle: 'Step 3: Verify TLS Certificate Chain', detail: 'For SSL errors, run openssl s_client -connect api.myapp.com:443 -servername api.myapp.com to check certificate expiry, missing intermediate CA cert, or domain SAN mismatch.' },
      ],
      finalAnswer: 'Debug systematically: DNS (dig) → L3/L4 reachability & Security Groups (port 443 / nc -zv) → TLS cert validity & chain (openssl s_client) → HTTP app logs.',
    },
    extraPitfalls: [
      'Confusing HTTP (Layer 7) with TCP (Layer 4) and IP (Layer 3)—know clearly which protocol lives at which layer!',
      'Thinking HTTPS hides the domain name you visit—SNI and DNS queries still expose the destination hostname unless DoH/ECH is used; HTTPS encrypts the URL path, headers, cookies, and body.',
    ],
    extraQuiz: [
      {
        id: 'net-c1-q5',
        domainSlug: 'network-security',
        chapterId: 'osi-tcp-tls13',
        difficulty: 'Foundational',
        prompt: 'How many total IPv4 addresses exist inside a `10.0.1.0/24` subnet?',
        options: [
          '24 IP addresses',
          '256 IP addresses (2^(32-24) = 2^8)',
          '65,536 IP addresses',
          '1 single IP address',
        ],
        correctIndex: 1,
        rationale: 'With 24 network bits fixed out of 32, 8 host bits remain giving 2⁸ = 256 addresses (minus network, broadcast, and cloud-reserved IPs).',
      },
      {
        id: 'net-c1-q6',
        domainSlug: 'network-security',
        chapterId: 'osi-tcp-tls13',
        difficulty: 'Applied',
        prompt: 'Why did HTTP/3 move away from TCP to QUIC (built on top of UDP)?',
        options: [
          'UDP is encrypted by default without TLS',
          'To combine transport + TLS 1.3 into 1 RTT, survive Wi-Fi-to-5G IP switches (Connection IDs), and eliminate TCP Head-of-Line blocking across parallel streams',
          'Because TCP cannot carry JSON',
          'To remove IP addresses completely',
        ],
        correctIndex: 1,
        rationale: 'In QUIC, losing 1 packet on Stream A does NOT stall delivery of packets arriving cleanly on Stream B.',
      },
      {
        id: 'net-c1-q7',
        domainSlug: 'network-security',
        chapterId: 'osi-tcp-tls13',
        difficulty: 'Foundational',
        prompt: 'In HTTPS, which parts of a request `GET https://shop.com/orders?id=99` are encrypted on the wire by TLS?',
        options: [
          'Only the password field inside the JSON body',
          'The full URL path (/orders?id=99), HTTP headers, cookies, and request/response body (while IP address and DNS/SNI hostname remain visible for routing)',
          'Nothing—TLS only compresses text',
          'Everything including the destination IP packet header',
        ],
        correctIndex: 1,
        rationale: 'Network routers still need unencrypted IP headers to deliver packets, while TLS shields the entire HTTP layer inside.',
      },
    ],
    extraViva: [
      {
        id: 'net-c1-v3',
        question: 'Explain TCP vs. UDP and give 2 real-world examples of each.',
        modelAnswer:
          'TCP is connection-oriented: it performs a 3-way handshake, guarantees every byte arrives in exact order via acknowledgments and retransmissions, and handles congestion control—ideal for HTTPS web pages, REST APIs, and database connections. UDP is connectionless with minimal overhead and no retransmission delays—ideal for live Zoom/WebRTC video calls, online multiplayer games, DNS lookups, and HTTP/3 QUIC.',
        likelyFollowUp: 'Why does a Zoom video call prefer UDP even though packets can be dropped?',
      },
      {
        id: 'net-c1-v4',
        question: 'Explain the difference between a DNS A record, CNAME record, and MX record.',
        modelAnswer:
          'An A record maps a hostname directly to an IPv4 address (AAAA maps to IPv6). A CNAME record aliases one domain name to another canonical domain (like www.app.com pointing to my-alb.amazonaws.com). An MX record tells mail servers where to deliver incoming emails for that domain.',
        likelyFollowUp: 'What does DNS TTL control, and why do teams lower TTL before migrating servers?',
      },
      {
        id: 'net-c1-v5',
        question: 'What is ARP (Address Resolution Protocol) and how does a packet actually leave your laptop on local Wi-Fi?',
        modelAnswer:
          'IP addresses route across the internet (Layer 3), while local Ethernet/Wi-Fi switches deliver frames using hardware MAC addresses (Layer 2). ARP broadcasts on the local LAN asking "Who owns IP 192.168.1.1 (the router gateway)?" and caches the router’s MAC address so your laptop can wrap IP packets inside Layer 2 frames.',
        likelyFollowUp: 'What is ARP Spoofing on public Wi-Fi and how does HTTPS still protect you?',
      },
    ],
    flashcards: [
      { id: 'net-c1-f1', front: 'TCP 3-Way Handshake packets?', back: '1. Client → SYN  |  2. Server → SYN-ACK  |  3. Client → ACK.', interviewTip: 'Graceful close uses 4-way FIN/ACK.' },
      { id: 'net-c1-f2', front: 'Why is TLS 1.3 faster & safer than TLS 1.2?', back: '1-RTT handshake (instead of 2-RTT), mandates Forward Secrecy (ECDHE), and removes weak legacy ciphers (RC4, SHA-1, static RSA).', interviewTip: 'Supports 0-RTT session resumption too.' },
      { id: 'net-c1-f3', front: 'TCP Flow Control vs. Congestion Control?', back: 'Flow Control (rwnd) prevents overwhelming the receiver; Congestion Control (cwnd) prevents overwhelming intermediate network routers.', interviewTip: 'Classic networking interview distinction.' },
      { id: 'net-c1-f4', front: 'How many IPs in /24 vs. /32 CIDR?', back: '/24 = 256 IPs (2⁸); /32 = 1 single exact host IP (2⁰).', interviewTip: 'Always use /32 for single-IP firewall allowlists.' },
      { id: 'net-c1-f5', front: 'RFC 1918 Private IP ranges?', back: '10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16.', interviewTip: 'Reach the public internet via NAT Gateway.' },
    ],
  },

  'network-security/firewalls-zero-trust': {
    plainEnglishGuide: {
      whyItMatters:
        'Network Security and Cloud roles test whether you can actually architect a safe network perimeter AND stop attackers who breach the perimeter (Lateral Movement). Knowing Stateful Firewalls, WAFs, Reverse Proxies, mTLS, and Zero Trust gives you total clarity.',
      everydayAnalogyTitle: 'Castle Moat vs. Bank With Individual Keycard Doors',
      everydayAnalogy:
        'Old perimeter security ("Castle-and-Moat") put one giant wall at the front gate—once an attacker got inside via one phishing email, they could walk straight into the database room! Zero Trust works like a modern bank vault: EVERY door inside the building requires a cryptographic badge (mTLS), and a teller’s badge ONLY opens the teller room—never the vault (Least Privilege & Micro-segmentation).',
      glossary: [
        { term: 'Stateful Firewall / Security Group', plainMeaning: 'L3/L4 packet filter checking IP addresses & ports while remembering active connections so reply packets return cleanly.' },
        { term: 'WAF (Web Application Firewall)', plainMeaning: 'L7 reverse proxy inspecting HTTP payloads to block SQLi, XSS, malicious bots, and API scraping before reaching your app.' },
        { term: 'Forward Proxy vs. Reverse Proxy', plainMeaning: 'Forward Proxy hides/controls CLIENTS going out to the internet (office proxy/VPN); Reverse Proxy sits in front of SERVERS (Nginx/Cloudflare) for TLS, load balancing, and hiding origin IPs.' },
        { term: 'Zero Trust & mTLS', plainMeaning: '"Never trust, always verify"—mTLS (Mutual TLS) makes BOTH client and server present signed certificates so internal services verify each other cryptographically.' },
        { term: 'IDS vs. IPS', plainMeaning: 'IDS (Detection) watches copies of traffic passively and raises alerts; IPS (Prevention) sits inline and actively drops malicious packets in real time.' },
      ],
    },
    conceptVisual: {
      kind: 'network-zones',
      title: 'Defense-in-Depth VPC Subnet Architecture — Isolating Databases From the Internet',
      caption: 'See why production databases NEVER get a public IP and only accept traffic strictly from the Private App Subnet’s Security Group.',
      keyTakeawayCallout: 'Never expose port 5432 (PostgreSQL), 3306 (MySQL), 6379 (Redis), or 22 (SSH) to 0.0.0.0/0 on the public internet!',
    },
    deepConcepts: [
      {
        heading: 'Stateful Security Groups vs. Stateless Network ACLs (Cloud Interview Favorite)',
        body: 'In AWS, GCP, and Azure interviews, knowing how firewalls operate at two different levels is a massive green flag.',
        steps: [
          'Security Group (Instance-level, STATEFUL): Allow-rules only (implicit deny everything else). If you allow inbound TCP 443, the return outbound response traffic is automatically allowed!',
          'Network ACL (Subnet-level, STATELESS): Supports both ALLOW and explicit DENY rules evaluated in numbered order—must explicitly allow both inbound AND ephemeral outbound return ports (1024–65535)!',
          'Best Practice: Use Security Group Chaining—DB Security Group allows inbound 5432 ONLY from the App Security Group ID (not broad IP blocks!).',
        ],
        realWorldExample: 'To block a specific abusive attacker IP range at the subnet edge before packets ever hit load balancers, use an explicit DENY rule in a Network ACL or WAF.',
        keyTakeaway: 'Security Groups are stateful allowlists per workload; NACLs are stateless subnet filters that support explicit IP denylists.',
      },
      {
        heading: 'How Mutual TLS (mTLS) Stops Lateral Movement Inside Microservices',
        body: 'In normal browser HTTPS (1-way TLS), ONLY the server shows a certificate to prove who it is. Inside a microservices cluster (Service Mesh like Istio/Linkerd), mTLS makes BOTH sides verify each other.',
        steps: [
          '1. Every microservice pod receives a short-lived cryptographic identity certificate (SPIFFE/X.509) rotated automatically every few hours.',
          '2. When Checkout Service calls Payment Service, BOTH present their certificates and verify signatures against the internal Certificate Authority.',
          '3. Authorization Policy checks: "Does identity=checkout-svc have permission to call POST /charge?" If a compromised Marketing pod tries to call Payment Service, the TLS handshake itself is rejected!',
        ],
        realWorldExample: 'Even if an attacker exploits a bug in a public image-resizer service inside your VPC, mTLS + strict service policies prevent them from reaching the Payroll or Payments API.',
        keyTakeaway: 'Regular TLS proves the server’s identity; mTLS proves BOTH client and server identities and encrypts all east-west internal traffic.',
      },
      {
        heading: 'VPNs (WireGuard / IPsec) vs. Zero Trust Network Access (ZTNA)',
        body: 'How should remote engineers connect safely to internal admin panels and private databases without exposing them to the public internet?',
        steps: [
          'Traditional VPN (IPsec / OpenVPN / WireGuard): Creates an encrypted tunnel into the private office/VPC network—simple, but often grants overly broad subnet access once connected.',
          'Zero Trust Access / Identity-Aware Proxy (IAP / Tailscale / Cloudflare Access): Verifies user SSO + MFA + device posture on EVERY single request and grants access ONLY to the exact app or Bastion/SSM session needed.',
          'SSH Hardening: Disable password SSH logins completely (key-based or short-lived certs only), disable root login, or replace open port 22 altogether with AWS Systems Manager Session Manager!',
        ],
        realWorldExample: 'Opening SSH port 22 to 0.0.0.0/0 attracts thousands of automated brute-force bots within 5 minutes of launching a cloud VM.',
        keyTakeaway: 'Zero public DB/SSH ports; combine Private Subnets + Identity-Aware Access / SSM + mTLS.',
      },
    ],
    workedExample: {
      title: 'Hardening an Exposed Startup Cloud Network From Scratch',
      scenario: 'Interviewer says: "A startup put their Node API, PostgreSQL DB, and Redis all on one public subnet with Security Group 0.0.0.0/0 on ports 22, 80, 443, 5432, and 6379. Fix this architecture!"',
      steps: [
        { stepTitle: 'Step 1: Split into Public + Private Subnets', detail: 'Keep ONLY the HTTPS Load Balancer (and NAT Gateway) in the Public Subnet. Move Node API, PostgreSQL, and Redis into Private Subnets with NO public IPs.' },
        { stepTitle: 'Step 2: Apply Least-Privilege Security Group Chaining', detail: 'ALB SG allows inbound 443 from 0.0.0.0/0 (redirect 80 → 443). Node API SG allows inbound 3000 ONLY from ALB SG. DB & Redis SGs allow inbound 5432/6379 ONLY from Node API SG.' },
        { stepTitle: 'Step 3: Lock Down Admin Access & Add Edge WAF', detail: 'Close port 22 completely (use SSM Session Manager / Bastion + MFA) and place a CDN + WAF in front of the ALB to block L7 attacks and bots.' },
      ],
      finalAnswer: 'Move apps and data tiers into Private Subnets, enforce SG-to-SG least privilege, remove public SSH/DB ports, enforce HTTPS-only with WAF at the edge.',
    },
    extraPitfalls: [
      'Believing a WAF eliminates the need to write parameterized SQL or safe HTML escaping—WAFs are a great outer shield, but attackers find bypass encodings if the underlying app code is vulnerable.',
      'Confusing Forward Proxy (protects/controls outbound clients) with Reverse Proxy (sits in front of backend servers like Nginx/Cloudflare).',
    ],
    extraQuiz: [
      {
        id: 'net-c2-q5',
        domainSlug: 'network-security',
        chapterId: 'firewalls-zero-trust',
        difficulty: 'Foundational',
        prompt: 'In an AWS/Cloud VPC, how does a Security Group differ from a Network ACL (NACL)?',
        options: [
          'Security Groups are stateful (return traffic is automatically allowed) and support Allow rules at the instance/ENI level; NACLs are stateless (must allow both inbound & outbound) and support explicit Deny rules at the subnet level',
          'NACLs are stateful while Security Groups are stateless',
          'Security Groups only filter DNS traffic',
          'They have identical evaluation behavior',
        ],
        correctIndex: 0,
        rationale: 'Because NACLs are stateless, forgetting to allow ephemeral outbound ports (1024–65535) breaks return responses; stateful Security Groups handle return flows automatically.',
      },
      {
        id: 'net-c2-q6',
        domainSlug: 'network-security',
        chapterId: 'firewalls-zero-trust',
        difficulty: 'Applied',
        prompt: 'What is the difference between a Forward Proxy and a Reverse Proxy (such as Nginx or Cloudflare)?',
        options: [
          'Forward Proxy sits in front of clients managing outbound internet access; Reverse Proxy sits in front of backend servers handling TLS, caching, WAF, and load balancing',
          'Reverse Proxy only handles UDP packets',
          'Forward Proxy only runs inside databases',
          'There is no architectural difference',
        ],
        correctIndex: 0,
        rationale: 'Clients talk to a Reverse Proxy thinking it is the origin server, keeping real backend server IPs completely hidden.',
      },
      {
        id: 'net-c2-q7',
        domainSlug: 'network-security',
        chapterId: 'firewalls-zero-trust',
        difficulty: 'Applied',
        prompt: 'In an AWS/GCP VPC, why do private backend servers need a NAT Gateway to download OS security updates or call Stripe API?',
        options: [
          'Private servers have no CPU without NAT',
          'A NAT Gateway lets instances with private IPs initiate OUTBOUND internet connections while still blocking unsolicited INBOUND traffic from the internet',
          'NAT encrypts PostgreSQL tables',
          'NAT replaces DNS completely',
        ],
        correctIndex: 1,
        rationale: 'NAT translates outbound private IPs to the gateway’s public IP while preserving full inbound network isolation.',
      },
    ],
    extraViva: [
      {
        id: 'net-c2-v3',
        question: 'Explain the 3 core principles of Zero Trust security in plain English.',
        modelAnswer:
          'First, Verify Explicitly: always authenticate and authorize every single user, device, and service call—never trust a request just because it came from inside the office Wi-Fi or VPC. Second, Least Privilege Access: grant the smallest scope and shortest duration needed. Third, Assume Breach: segment networks with mTLS and monitor logs so a single compromised service cannot pivot to the database.',
        likelyFollowUp: 'How does micro-segmentation prevent ransomware from spreading across a corporate network?',
      },
      {
        id: 'net-c2-v4',
        question: 'What is Defense-in-Depth? Give a concrete 4-layer example for a web API.',
        modelAnswer:
          'Defense-in-Depth means never relying on one single security control—if one layer fails, the next layer still catches the attacker. For a web API: Layer 1 Edge CDN + WAF blocks L7 floods and bots; Layer 2 Private Subnets + Security Groups isolate ports; Layer 3 App code enforces JWT auth, RBAC, and Parameterized SQL; Layer 4 Encrypted DB with least-privilege DB credentials and audit logging.',
        likelyFollowUp: 'Why is a WAF alone insufficient to protect against SQL Injection?',
      },
      {
        id: 'net-c2-v5',
        question: 'How does mTLS differ from regular HTTPS TLS?',
        modelAnswer:
          'In regular HTTPS, only the server presents an X.509 certificate so your browser verifies the website. In Mutual TLS (mTLS), BOTH the client and server present and verify signed certificates during the TLS handshake—providing cryptographic workload identity and encryption for microservice-to-microservice and B2B API traffic.',
        likelyFollowUp: 'How do teams manage certificate rotation cleanly across 500 Kubernetes pods?',
      },
    ],
    flashcards: [
      { id: 'net-c2-f1', front: 'Security Group vs. Network ACL?', back: 'SG = Instance-level, STATEFUL, allow rules only. NACL = Subnet-level, STATELESS, supports explicit ALLOW & DENY.', interviewTip: 'Chain SGs by referencing App SG ID inside DB SG.' },
      { id: 'net-c2-f2', front: 'IDS vs. IPS?', back: 'IDS = passive monitor + alert. IPS = inline active block/drop.', interviewTip: 'WAF is an L7 HTTP-aware IPS.' },
      { id: 'net-c2-f3', front: 'Forward Proxy vs. Reverse Proxy?', back: 'Forward = client-side outbound gateway. Reverse (Nginx/CDN) = server-side front door hiding origin IPs.', interviewTip: 'Reverse proxies terminate TLS and balance load.' },
      { id: 'net-c2-f4', front: 'What does mTLS verify?', back: 'BOTH client and server identities cryptographically via X.509 certificates.', interviewTip: 'Core building block of Zero Trust Service Meshes.' },
      { id: 'net-c2-f5', front: 'What does a NAT Gateway do for Private Subnets?', back: 'Allows outbound internet requests (APIs/patches) while blocking unsolicited inbound internet connections.', interviewTip: 'Never give databases public IPs!' },
    ],
  },

  'network-security/ddos-bgp-packet-defense': {
    plainEnglishGuide: {
      whyItMatters:
        'SOC Analyst, Network Security Engineer, and SRE interviews love testing real-world attack scenarios: Volumetric vs. Protocol vs. L7 DDoS attacks, how SYN Cookies work, DNS/BGP hijacking, and how to diagnose suspicious traffic using Wireshark / tcpdump.',
      everydayAnalogyTitle: 'Highway Traffic Jam vs. Fake Restaurant Reservations',
      everydayAnalogy:
        'A Volumetric DDoS (L3/L4) is 100,000 trucks blocking every highway lane to your restaurant so real customers cannot even reach the parking lot—you need an upstream Anycast highway network (Cloudflare/AWS Shield) to divert them! A TCP SYN Flood is prank callers reserving every table without ever showing up (fixed by SYN Cookies). An L7 HTTP Flood is bots walking inside and ordering the slowest 10-course meal ("/heavy-search") over and over—fixed by CDN caching & WAF rate limits!',
      glossary: [
        { term: 'Volumetric DDoS (L3/L4)', plainMeaning: 'Flooding your internet pipe with huge Gbps/Tbps traffic (e.g., UDP/DNS Amplification) so legitimate packets drop before reaching your server.' },
        { term: 'SYN Flood & SYN Cookies', plainMeaning: 'Sending thousands of half-open TCP SYNs to exhaust kernel RAM; SYN Cookies encode state cryptographically in sequence numbers using 0 RAM until final ACK.' },
        { term: 'L7 Application DDoS', plainMeaning: 'Low-bandwidth valid HTTPS requests targeting expensive endpoints (/login, /search, /export-pdf) to exhaust app CPU and DB pools.' },
        { term: 'Anycast Routing', plainMeaning: 'Advertising the exact same IP address from 200+ global edge PoPs via BGP so attack traffic spreads and gets scrubbed closest to each bot.' },
        { term: 'BGP & RPKI', plainMeaning: 'BGP is the internet’s routing protocol connecting ISPs (Autonomous Systems); RPKI cryptographically validates which AS is legally allowed to announce an IP prefix.' },
      ],
    },
    conceptVisual: {
      kind: 'syn-cookies',
      title: 'TCP SYN Flood Attack vs. Stateless SYN Cookie Kernel Defense',
      caption: 'Understand visually how SYN Cookies defeat half-open connection exhaustion using zero bytes of server RAM until the client completes the 3-way handshake.',
      keyTakeawayCallout: 'Never suggest "just scale up more app servers" for a 200 Gbps Volumetric DDoS—if your ISP pipe is saturated, traffic must be absorbed upstream at an Anycast CDN/scrubbing center!',
    },
    deepConcepts: [
      {
        heading: 'How UDP Amplification Attacks Turn 10 Mbps Into 500 Mbps',
        body: 'Why do attackers love UDP for volumetric DDoS? Because UDP has NO handshake—an attacker can easily forge (spoof) the Source IP field to be YOUR server’s IP!',
        steps: [
          '1. Attacker sends a tiny 60-byte DNS or NTP request with Source IP spoofed to your victim IP.',
          '2. Thousands of misconfigured open DNS/NTP/Memcached reflectors reply with a massive 3,000-byte response straight to your server—a 50× amplification factor!',
          '3. Defense: Never expose open UDP resolvers/Memcached to the internet; deploy Anycast CDN scrubbing + hide your real origin IP behind a strict firewall allowlist accepting ONLY CDN IP ranges!',
        ],
        realWorldExample: 'Even if you pay for Cloudflare/Akamai DDoS protection, if attackers discover your real origin server IP (e.g., via old DNS history or email headers), they bypass the CDN completely unless your firewall drops non-CDN traffic!',
        keyTakeaway: 'Always hide and firewall your origin IP so attackers cannot bypass your Anycast CDN/WAF shield.',
      },
      {
        heading: 'Reading Network Captures With tcpdump & Wireshark (Fresher Practical Skill)',
        body: 'Security interviews frequently ask: "How would you inspect suspicious traffic on a Linux server?" Knowing basic tcpdump and Wireshark filter concepts instantly proves hands-on readiness.',
        steps: [
          'Capture port 443 traffic cleanly on Linux: tcpdump -i eth0 port 443 -w capture.pcap.',
          'Spotting a SYN Flood in Wireshark: thousands of TCP SYN packets from random IPs with ZERO matching final ACKs (filter: tcp.flags.syn == 1 and tcp.flags.ack == 0).',
          'Spotting a Port Scan (Nmap): one single source IP probing ports 21, 22, 23, 80, 443, 3306, 8080 in rapid milliseconds followed by TCP RST replies.',
          'Spotting Data Exfiltration / C2 Beaconing: regular periodic outbound DNS TXT queries (DNS tunneling) or huge unexpected outbound bytes from a database server at 3:00 AM.',
        ],
        realWorldExample: 'Seeing thousands of failed TCP handshakes to sequential ports from 1 IP in Wireshark immediately identifies an Nmap reconnaissance scan.',
        keyTakeaway: 'Know tcpdump/Wireshark patterns for SYN floods, port scans, and unusual outbound C2 beaconing.',
      },
      {
        heading: 'Incident Response Lifecycle (NIST 6 Steps) — How Security Teams React Under Fire',
        body: 'Security Analyst interviews almost ALWAYS ask how you handle a live breach or active DDoS attack. Recite the structured NIST Incident Response framework cleanly:',
        steps: [
          '1. Preparation: Have runbooks, SIEM alerts, immutable backups, and CDN/WAF rules ready BEFORE an incident.',
          '2. Detection & Analysis: Confirm real incident vs. false positive using SIEM logs, metrics, and packet captures.',
          '3. Containment: Stop the bleeding immediately—isolate compromised host/subnet (do NOT immediately power it off if you need RAM forensics!), revoke stolen tokens, enable WAF Under-Attack mode.',
          '4. Eradication: Patch root vulnerability, rotate all secrets/keys, rebuild clean images from scratch.',
          '5. Recovery: Restore verified backups, gradually return traffic, monitor closely for re-entry.',
          '6. Lessons Learned (Blameless Postmortem): Document timeline, root cause, and permanent preventive controls.',
        ],
        realWorldExample: 'When a compromised server is detected, isolating its network Security Group preserves volatile memory & open socket evidence for forensics while stopping lateral movement instantly.',
        keyTakeaway: 'Memorize NIST IR: Prepare → Detect → Contain → Eradicate → Recover → Lessons Learned.',
      },
    ],
    workedExample: {
      title: 'Stopping a Live L7 HTTP Flood on /api/search Without Blocking Real Users',
      scenario: 'Interviewer says: "Your e-commerce API CPU just spiked to 100%, yet network bandwidth is only 40 Mbps (tiny!). Logs show 25,000 requests/sec hitting GET /api/search?q=random123 from 5,000 rotating IPs. What attack is this and how do you mitigate it?"',
      steps: [
        { stepTitle: 'Step 1: Classify the Attack', detail: 'Low bandwidth (40 Mbps) + 100% app/DB CPU targeting an expensive dynamic endpoint with random cache-busting query strings = classic Layer 7 (Application) HTTP Flood!' },
        { stepTitle: 'Step 2: Immediate Edge Mitigation', detail: 'Enable WAF rate-limiting per IP/ASN/TLS-fingerprint (JA3/JA4) on /api/search, trigger managed JS/bot challenges for anomalous clients, and normalize/strip useless query parameters.' },
        { stepTitle: 'Step 3: Protect the Backend Database', detail: 'Cache common search queries in Redis/CDN, enforce strict query timeouts & pagination caps, and apply circuit breakers so /checkout stays 100% online even if /search is degraded.' },
      ],
      finalAnswer: 'Diagnose L7 cache-busting HTTP flood; deploy edge WAF rate limits + bot/fingerprint challenges, cache/bound expensive queries, and shed non-critical load to protect checkout.',
    },
    extraPitfalls: [
      'Trying to stop a 500 Gbps volumetric flood by adding a local Linux iptables rule—the packet flood already saturated your ISP cable before packets ever reached your server!',
      'Using simple single-IP blocking against a modern botnet of 50,000 residential IPs—combine ASN rules, TLS fingerprinting, bot challenges, and endpoint rate limits instead.',
    ],
    extraQuiz: [
      {
        id: 'net-c3-q5',
        domainSlug: 'network-security',
        chapterId: 'ddos-bgp-packet-defense',
        difficulty: 'Foundational',
        prompt: 'Why is UDP far more commonly abused for Amplification DDoS attacks than TCP?',
        options: [
          'UDP packets are always encrypted',
          'UDP has no handshake, allowing attackers to easily spoof the victim’s Source IP so reflectors blast huge amplified replies directly at the victim',
          'TCP does not support IPv4',
          'UDP runs on port 443 only',
        ],
        correctIndex: 1,
        rationale: 'Because TCP requires completing a 3-way handshake with a server-chosen sequence number, spoofing a third-party victim IP cannot complete a TCP connection.',
      },
      {
        id: 'net-c3-q6',
        domainSlug: 'network-security',
        chapterId: 'ddos-bgp-packet-defense',
        difficulty: 'Applied',
        prompt: 'In Wireshark, you observe thousands of TCP SYN packets arriving from many IPs with no final ACK packets completing the handshake. What attack is underway?',
        options: [
          'SQL Injection',
          'TCP SYN Flood (Protocol Layer 4 DoS)',
          'Cross-Site Scripting (XSS)',
          'BGP Route Leak',
        ],
        correctIndex: 1,
        rationale: 'Half-open TCP handshakes exhaust the server’s SYN backlog queue unless SYN Cookies or an edge SYN proxy is enabled.',
      },
      {
        id: 'net-c3-q7',
        domainSlug: 'network-security',
        chapterId: 'ddos-bgp-packet-defense',
        difficulty: 'Applied',
        prompt: 'During an active security breach on a production Linux server, why do Incident Response teams usually isolate the server’s network BEFORE powering it off?',
        options: [
          'Linux servers cannot be powered off',
          'Network isolation stops lateral movement immediately while preserving volatile RAM (running malware, decrypted keys, open sockets) for forensic analysis',
          'Powering off deletes S3 backups',
          'WAF requires the server to stay online',
        ],
        correctIndex: 1,
        rationale: 'Containment isolates the blast radius while preserving forensic evidence needed to find the root cause.',
      },
    ],
    extraViva: [
      {
        id: 'net-c3-v3',
        question: 'Explain how Anycast helps defeat massive volumetric DDoS attacks.',
        modelAnswer:
          'With Anycast, a CDN provider advertises the exact same IP address via BGP from 200+ edge data centers worldwide. When a global botnet attacks that IP, internet routing automatically sends each bot’s packets to its nearest edge PoP—splitting a massive 2 Tbps flood into small manageable streams scrubbed locally across hundreds of centers instead of crushing one server.',
        likelyFollowUp: 'Why must you still firewall your real origin server IP when using a CDN?',
      },
      {
        id: 'net-c3-v4',
        question: 'What is BGP Hijacking and how does RPKI help stop it?',
        modelAnswer:
          'BGP is the trust-based routing protocol ISPs use to tell the internet which networks own which IP blocks. If a malicious or misconfigured ISP falsely announces your company’s IP prefix, global traffic silently detours through their routers (blackholing or eavesdropping). RPKI lets IP owners publish cryptographically signed Route Origin Authorizations (ROAs) so routers drop invalid BGP announcements automatically.',
        likelyFollowUp: 'Does BGP Hijacking let an attacker read your users’ HTTPS passwords?',
      },
      {
        id: 'net-c3-v5',
        question: 'What is DNS Tunneling and how would a SOC Analyst spot it?',
        modelAnswer:
          'Because firewalls almost always permit outbound port 53 DNS, malware sometimes sneaks stolen data out by encoding it inside long random subdomains like a9f8e1c4b2.evil.com! SOC analysts detect it by alerting on unusually high DNS query volumes, long high-entropy subdomain strings, or spikes in TXT record queries to newly registered domains.',
        likelyFollowUp: 'What is a SIEM (like Splunk, Sentinel, or Elastic) used for in a Security Operations Center?',
      },
    ],
    flashcards: [
      { id: 'net-c3-f1', front: '3 Classes of DDoS Attacks?', back: '1. Volumetric (L3/L4 bandwidth)  |  2. Protocol (SYN flood state)  |  3. Application (L7 HTTP CPU/DB).', interviewTip: 'Match each defense to its exact layer!' },
      { id: 'net-c3-f2', front: 'How do SYN Cookies save server RAM?', back: 'Server encodes handshake state cryptographically in the SYN-ACK sequence number—0 bytes RAM allocated until valid ACK returns.', interviewTip: 'Defeats spoofed L4 SYN floods cleanly.' },
      { id: 'net-c3-f3', front: 'Why hide your Origin IP behind a CDN?', back: 'If attackers find your raw origin IP, they bypass CDN/WAF scrubbing completely. Firewall origin to accept ONLY CDN IPs.', interviewTip: 'Very common real-world misconfiguration.' },
      { id: 'net-c3-f4', front: 'What does RPKI protect?', back: 'Cryptographically validates BGP IP prefix announcements to stop accidental route leaks and BGP hijacking.', interviewTip: 'ROA = Route Origin Authorization.' },
      { id: 'net-c3-f5', front: 'NIST 6 Incident Response Phases?', back: 'Prepare → Detect & Analyze → Contain → Eradicate → Recover → Post-Incident Lessons Learned.', interviewTip: 'Isolate network first to preserve RAM forensics.' },
    ],
  },
};
