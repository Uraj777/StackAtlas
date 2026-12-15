import { DomainBook } from '../core/models';

export const DOMAINS_BIGDATA_NETSEC: DomainBook[] = [
  {
    slug: 'big-data',
    editionNumber: 'Vol. 05',
    title: 'Big Data Engineering',
    shortTitle: 'Big Data',
    category: 'AI & Data',
    sprintHours: 3.5,
    tagline:
      'Master distributed storage, Parquet/Lakehouse formats, Apache Spark DAGs & shuffles, and Kafka event streaming.',
    targetRoles: ['Data Engineer', 'Big Data Developer', 'Analytics Engineer', 'Streaming Platform Dev'],
    coverPattern: 'pipeline',
    chapters: [
      {
        id: 'storage-lambda-kappa',
        number: '01',
        title: 'Distributed Storage (HDFS/S3), Columnar Parquet & Lambda vs. Kappa',
        estimatedMinutes: 65,
        mentalModel:
          'Modern data platforms separate cheap object storage (S3/GCS) from elastic compute, storing analytical datasets in compressed columnar Parquet + ACID Lakehouse tables (Iceberg/Delta).',
        interviewerFocus:
          'Row vs. columnar storage (OLTP vs. OLAP), why Parquet + partitioning speeds up analytics 100×, Lambda vs. Kappa architecture, and Bronze/Silver/Gold medallion tiers.',
        diagram: {
          id: 'bd-lambda-kappa',
          title: 'Lambda vs. Kappa Data Processing Architecture',
          subtitle: 'Adjust event ingest rate and compare dual Batch+Speed pipelines against unified Kappa streaming.',
          modes: [
            { label: 'Lambda (Batch + Speed)', description: 'Maintains separate batch recomputation and low-latency speed layers.' },
            { label: 'Kappa (Unified Stream)', description: 'Replays immutable event log through one streaming engine (Flink/Spark).' },
          ],
          slider: { label: 'Event ingest rate', unit: 'k evt/s', min: 20, max: 500, step: 20, defaultValue: 120 },
          nodes: [
            { id: 'log', label: 'Immutable Log', sublabel: 'Kafka / Kinesis', x: 24, y: 120, width: 134, height: 74, kind: 'data' },
            { id: 'batch', label: 'Object Lakehouse', sublabel: 'S3 + Parquet / Iceberg', x: 192, y: 74, width: 146, height: 64, kind: 'service' },
            { id: 'stream', label: 'Stream Engine', sublabel: 'Flink / Spark Stream', x: 192, y: 176, width: 146, height: 64, kind: 'compute' },
            { id: 'serve', label: 'Serving Layer', sublabel: 'ClickHouse / Presto', x: 376, y: 120, width: 134, height: 74, kind: 'layer' },
            { id: 'bi', label: 'BI & ML Features', sublabel: 'Dashboards / Models', x: 540, y: 120, width: 120, height: 74, kind: 'client' },
          ],
          edges: [
            { id: 'b1', from: 'log', to: 'batch', label: 'Raw Bronze', activeInSteps: [0, 1] },
            { id: 'b2', from: 'log', to: 'stream', label: 'Real-time', activeInSteps: [0, 2] },
            { id: 'b3', from: 'batch', to: 'serve', label: 'Backfill', activeInSteps: [1, 3] },
            { id: 'b4', from: 'stream', to: 'serve', label: 'Sub-sec view', activeInSteps: [2, 3] },
            { id: 'b5', from: 'serve', to: 'bi', label: 'SQL query', activeInSteps: [3] },
          ],
          steps: [
            {
              title: '1. Immutable Event Ingestion',
              summary: 'Capture clickstreams and CDC database mutations into an append-only distributed log so downstream consumers can replay history deterministically.',
              activeNodeIds: ['log'],
              highlightMetricNote: 'Idempotent writes let you safely reprocess pipelines after bug fixes.',
            },
            {
              title: '2. Columnar Storage (Parquet + Iceberg)',
              summary: 'Parquet stores column values contiguously—skipping untouched columns and pruning row groups via min/max statistics for massive compression and scan speedups.',
              activeNodeIds: ['batch'],
              highlightMetricNote: 'Iceberg/Delta adds ACID snapshots, schema evolution, and time-travel over S3.',
            },
            {
              title: '3. Stream Processing & Watermarks',
              summary: 'Handle out-of-order late events using Event Time (not processing time) paired with Watermarks and tumbling/sliding windows.',
              activeNodeIds: ['stream'],
              highlightMetricNote: 'Always mention Event Time vs. Processing Time in streaming interviews.',
            },
            {
              title: '4. Medallion Serving (Bronze -> Silver -> Gold)',
              summary: 'Bronze keeps raw immutable data, Silver cleans/deduplicates/joins, and Gold exposes business-ready aggregated metrics for BI and ML.',
              activeNodeIds: ['serve', 'bi'],
              highlightMetricNote: 'Avoid the "small files problem" by compacting Parquet files to 128–512 MB.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Row-Oriented (OLTP) vs. Columnar (OLAP)',
            body: 'Row stores (Postgres, MySQL) store entire records contiguously, making single-user INSERT/UPDATE fast. Columnar formats (Parquet, ORC) store each column contiguously—so SELECT SUM(revenue) FROM events reads ONLY the revenue column, achieving 5–10× better compression and 50× faster scans.',
            keyTakeaway: 'Never scan raw JSON/CSV in a petabyte data lake—convert to partitioned Parquet.',
          },
          {
            heading: 'The Small Files Problem',
            body: 'Streaming micro-batches writing millions of 5 KB Parquet files destroy query speed because S3/HDFS metadata listing and file-open overhead dwarf actual data reads.',
            keyTakeaway: 'Schedule periodic Iceberg/Delta compaction jobs to coalesce files to ~128–512 MB.',
          },
        ],
        comparisonTitle: 'OLTP vs. OLAP & Lakehouse Trade-offs',
        comparisonHeaders: ['OLTP (Postgres / MySQL)', 'OLAP (Parquet / Iceberg / Snowflake)', 'Interview Rule'],
        comparisonRows: [
          { dimension: 'Storage layout', optionA: 'Row-oriented pages', optionB: 'Columnar compressed blocks', interviewRule: 'Columnar skips unread columns via projection pushdown.' },
          { dimension: 'Primary access', optionA: 'Low-latency point CRUD & ACID Tx', optionB: 'Massive aggregations over billions of rows', interviewRule: 'Stream OLTP changes to OLAP via CDC (Debezium).' },
          { dimension: 'Partitioning', optionA: 'B-Tree indexes on primary keys', optionB: 'Directory/metadata partition pruning (date/region)', interviewRule: 'Avoid over-partitioning on high-cardinality user_id.' },
        ],
        codeBlueprint: {
          title: 'Partitioned Parquet + Predicate Pushdown (PySpark)',
          language: 'python',
          snippet: `df = spark.read.parquet("s3://lake/silver/orders/")
# Spark pushes both column pruning and date partition filter down to Parquet metadata
daily_rev = (
    df.filter("order_date = '2026-12-01' AND status = 'PAID'")
      .select("region", "amount_usd")
      .groupBy("region")
      .sum("amount_usd")
)`,
          explanation: 'Selecting only 2 columns and filtering on the partition key allows Spark to skip 99% of files and unread columns.',
        },
        pitfalls: [
          'Partitioning a data lake by high-cardinality columns like user_id (creates millions of tiny files).',
          'Using Processing Time instead of Event Time when computing hourly revenue windows.',
        ],
        quiz: [
          {
            id: 'bd-c1-q1',
            domainSlug: 'big-data',
            chapterId: 'storage-lambda-kappa',
            difficulty: 'Foundational',
            prompt: 'Why is Apache Parquet dramatically faster than JSON/CSV for SELECT AVG(price) FROM sales over a 50-column table?',
            options: [
              'Parquet runs queries inside browser memory',
              'Columnar layout reads only the price column with high compression and skips unrelated columns via projection pushdown',
              'Parquet removes all duplicate rows automatically',
              'JSON cannot store numeric fields',
            ],
            correctIndex: 1,
            rationale: 'Reading 1 out of 50 columns cuts disk/network I/O by ~98%, plus columnar encoding compresses similar types tightly.',
          },
          {
            id: 'bd-c1-q2',
            domainSlug: 'big-data',
            chapterId: 'storage-lambda-kappa',
            difficulty: 'Applied',
            prompt: 'What is the main operational drawback of Lambda Architecture that Kappa Architecture solves?',
            options: [
              'Lambda cannot read from S3',
              'Lambda requires maintaining two separate codebases (Batch and Speed) whose business logic frequently drifts out of sync',
              'Lambda forbids SQL queries',
              'Kappa removes the need for storage completely',
            ],
            correctIndex: 1,
            rationale: 'Kappa processes both live streams and historical replays through a single streaming codebase.',
          },
          {
            id: 'bd-c1-q3',
            domainSlug: 'big-data',
            chapterId: 'storage-lambda-kappa',
            difficulty: 'Applied',
            prompt: 'Your streaming pipeline writes 200,000 tiny 10 KB Parquet files per day into S3, making Spark queries painfully slow. What is the fix?',
            options: [
              'Switch from Parquet to uncompressed CSV',
              'Run periodic compaction / coalesce jobs (or Iceberg auto-compaction) to merge into 128–512 MB files',
              'Partition additionally by millisecond timestamp',
              'Disable compression codecs',
            ],
            correctIndex: 1,
            rationale: 'Compaction solves the classic small-files metadata bottleneck in object stores.',
          },
          {
            id: 'bd-c1-q4',
            domainSlug: 'big-data',
            chapterId: 'storage-lambda-kappa',
            difficulty: 'System Design',
            prompt: 'What core capability do Apache Iceberg and Delta Lake add on top of raw S3 Parquet files?',
            options: [
              'ACID transactions, snapshot isolation, time-travel queries, and safe schema evolution',
              'Sub-millisecond key-value caching',
              'Replacing TCP with UDP',
              'Automatic GPU acceleration for SQL',
            ],
            correctIndex: 0,
            rationale: 'Open table formats maintain atomic metadata manifests so concurrent readers never see half-written Parquet directories.',
          },
        ],
        vivaPrompts: [
          {
            id: 'bd-c1-v1',
            question: 'Explain Event Time vs. Processing Time and why Watermarks exist in stream processing.',
            modelAnswer:
              'Event Time is when an action actually occurred on a user’s device; Processing Time is when our server received it. Because mobile networks go offline, events arrive late and out of order. A Watermark is a moving timestamp threshold telling the stream engine how long to wait for late events before closing a time window and emitting results.',
            likelyFollowUp: 'What do you do with events that arrive AFTER the watermark passes?',
          },
          {
            id: 'bd-c1-v2',
            question: 'Why did the industry move from HDFS to decoupled Object Storage (S3/GCS) + Lakehouse?',
            modelAnswer:
              'HDFS tightly coupled storage and compute on the same cluster nodes, forcing teams to pay for idle CPUs just to keep petabytes stored. Decoupling object storage from ephemeral Spark/Trino clusters allows independent autoscaling, 11-nines durability, and far lower cost.',
            likelyFollowUp: 'How does Iceberg prevent dirty reads on eventually consistent or multi-writer object stores?',
          },
        ],
      },
      {
        id: 'apache-spark-internals',
        number: '02',
        title: 'Apache Spark Execution: DAGs, Narrow vs. Wide Shuffles & Skew',
        estimatedMinutes: 75,
        mentalModel:
          'Spark evaluates transformations lazily into an optimized DAG, pipelines narrow ops inside memory, and breaks into stages at expensive network Shuffles—where data skew is the #1 performance killer.',
        interviewerFocus:
          'Lazy evaluation, Narrow vs. Wide transformations, why reduceByKey beats groupByKey, Broadcast Hash Joins, Catalyst Optimizer, and fixing skewed partitions (salting + AQE).',
        diagram: {
          id: 'bd-spark-dag',
          title: 'Spark Driver, DAG Stages & Shuffle Skew Simulator',
          subtitle: 'Increase hot-key skew % and toggle Default Hash Shuffle vs. Salting + AQE to see straggler task impact.',
          modes: [
            { label: 'Default Hash Shuffle', description: 'Hot keys pile onto a single executor partition, causing OOM/stragglers.' },
            { label: 'Key Salting + AQE', description: 'Adaptive Query Execution splits skewed partitions and broadcasts small joins.' },
          ],
          slider: { label: 'Hot-key data skew', unit: '%', min: 5, max: 85, step: 5, defaultValue: 40 },
          nodes: [
            { id: 'driver', label: 'Spark Driver', sublabel: 'Catalyst + DAG Plan', x: 24, y: 120, width: 132, height: 74, kind: 'service' },
            { id: 'stage1', label: 'Stage 1 (Narrow)', sublabel: 'map / filter (in-mem)', x: 188, y: 120, width: 138, height: 74, kind: 'compute' },
            { id: 'shuffle', label: 'Shuffle Exchange', sublabel: 'Disk spill + Network', x: 360, y: 120, width: 140, height: 74, kind: 'security' },
            { id: 'exec', label: 'Stage 2 Executors', sublabel: 'groupBy / join tasks', x: 532, y: 120, width: 128, height: 74, kind: 'data' },
          ],
          edges: [
            { id: 'spg1', from: 'driver', to: 'stage1', label: 'Schedule tasks', activeInSteps: [0, 1] },
            { id: 'spg2', from: 'stage1', to: 'shuffle', label: 'Wide boundary', activeInSteps: [1, 2] },
            { id: 'spg3', from: 'shuffle', to: 'exec', label: 'Partition hash', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Lazy Evaluation & Catalyst Optimizer',
              summary: 'Transformations (filter, select, join) build a logical plan without running anything until an Action (count, write) fires—letting Catalyst push filters down and reorder joins.',
              activeNodeIds: ['driver'],
              highlightMetricNote: 'Prefer DataFrame/SQL APIs over Python UDFs so Catalyst + Tungsten run in native JVM bytecode.',
            },
            {
              title: '2. Narrow Transformations (No Network)',
              summary: 'filter, map, and withColumn stay inside each partition in memory and pipeline cleanly within a single Stage.',
              activeNodeIds: ['stage1'],
              highlightMetricNote: 'Filter and drop unused columns as early as possible before any shuffle.',
            },
            {
              title: '3. Wide Transformations & Shuffle Cost',
              summary: 'groupBy, join, and repartition redistribute keys across executors via disk + network. A single hot key (e.g. NULL or mega-tenant) stalls 99% finished stages.',
              activeNodeIds: ['shuffle'],
              highlightMetricNote: 'Use coalesce() instead of repartition() when reducing partitions to avoid a full shuffle.',
            },
            {
              title: '4. Broadcast Joins & Skew Mitigation',
              summary: 'Broadcast small dimension tables (<10–50 MB) to every executor so large fact tables never shuffle! Enable Spark 3 AQE or salt hot keys to break stragglers.',
              activeNodeIds: ['exec'],
              highlightMetricNote: 'Mentioning Broadcast Hash Join + AQE instantly signals production Spark experience.',
            },
          ],
        },
        concepts: [
          {
            heading: 'reduceByKey vs. groupByKey (Map-Side Combine)',
            body: 'groupByKey ships EVERY raw record across the network before aggregating. reduceByKey (and DataFrame groupBy().sum()) pre-aggregates locally on each partition first, shrinking network shuffle bytes by 10–100×.',
            keyTakeaway: 'Always pre-aggregate before shuffling; avoid groupByKey on large RDDs.',
          },
          {
            heading: 'Broadcast Hash Join vs. Sort-Merge Join',
            body: 'Joining two massive tables requires a Sort-Merge Join (shuffling and sorting both sides). If one table is small enough to fit in executor memory, Broadcast Hash Join copies the small table to every node and joins locally with ZERO shuffle of the big table.',
            keyTakeaway: 'Use F.broadcast(small_df) explicitly when Catalyst underestimates table size.',
          },
        ],
        comparisonTitle: 'Spark Optimization Decisions',
        comparisonHeaders: ['Operation A', 'Operation B', 'Interview Rule'],
        comparisonRows: [
          { dimension: 'Partition change', optionA: 'repartition(n): Full shuffle, balanced', optionB: 'coalesce(n): No full shuffle, shrink only', interviewRule: 'Use coalesce before writing fewer output files.' },
          { dimension: 'Join strategy', optionA: 'Sort-Merge Join (2 huge tables)', optionB: 'Broadcast Hash Join (big × small)', interviewRule: 'Broadcast eliminates network shuffle on fact table.' },
          { dimension: 'UDFs in PySpark', optionA: 'Row-by-row Python UDF (slow pickle)', optionB: 'Built-in Spark SQL / Pandas Vectorized UDF', interviewRule: 'Avoid Python row UDFs in hot loops.' },
        ],
        codeBlueprint: {
          title: 'Broadcast Join + Adaptive Query Execution (PySpark)',
          language: 'python',
          snippet: `from pyspark.sql import functions as F

spark.conf.set("spark.sql.adaptive.enabled", "true")
spark.conf.set("spark.sql.adaptive.skewJoin.enabled", "true")

enriched = large_clicks_df.join(
    F.broadcast(small_country_dim_df),
    on="country_code",
    how="left"
)`,
          explanation: 'Broadcasts the small lookup table to every executor to avoid shuffling billions of click events, while AQE dynamically splits skewed partitions.',
        },
        pitfalls: [
          'Calling .collect() on a huge DataFrame—pulls billions of rows into the Driver JVM and crashes with Driver OOM.',
          'Ignoring null keys before a join (all NULLs hash to one partition, causing extreme data skew).',
        ],
        quiz: [
          {
            id: 'bd-c2-q1',
            domainSlug: 'big-data',
            chapterId: 'apache-spark-internals',
            difficulty: 'Foundational',
            prompt: 'Why is reduceByKey strongly preferred over groupByKey for summing large datasets in Spark?',
            options: [
              'groupByKey only runs on the Spark Driver',
              'reduceByKey performs local map-side aggregation per partition before the network shuffle, drastically reducing bytes transferred',
              'reduceByKey disables lazy evaluation',
              'groupByKey cannot handle integer keys',
            ],
            correctIndex: 1,
            rationale: 'Pre-combining locally avoids shipping every unaggregated value over the network.',
          },
          {
            id: 'bd-c2-q2',
            domainSlug: 'big-data',
            chapterId: 'apache-spark-internals',
            difficulty: 'Applied',
            prompt: 'You join a 2 TB transactions table with a 5 MB currencies table. Which join strategy minimizes network shuffle?',
            options: [
              'Cartesian Cross Join',
              'Broadcast Hash Join (F.broadcast(currencies))',
              'Sort-Merge Join with 10,000 partitions',
              'Calling .collect() on transactions first',
            ],
            correctIndex: 1,
            rationale: 'Broadcasting the 5 MB table avoids shuffling the 2 TB fact table completely.',
          },
          {
            id: 'bd-c2-q3',
            domainSlug: 'big-data',
            chapterId: 'apache-spark-internals',
            difficulty: 'Applied',
            prompt: 'Your Spark stage finishes 199 of 200 tasks in 10 seconds, while task #200 runs for 25 minutes and fails with Executor OOM. What is the root cause?',
            options: [
              'Too many Spark Driver cores',
              'Severe data skew—one hot partition key received a disproportionate share of rows during shuffle',
              'Parquet column pruning failed',
              'Lazy evaluation never triggered',
            ],
            correctIndex: 1,
            rationale: 'The classic "199/200 straggler" symptom indicates hot-key skew; fix via Spark 3 AQE skewJoin, filtering hot NULLs, or key salting.',
          },
          {
            id: 'bd-c2-q4',
            domainSlug: 'big-data',
            chapterId: 'apache-spark-internals',
            difficulty: 'Foundational',
            prompt: 'When reducing partitions from 200 down to 16 right before writing Parquet files, why choose coalesce(16) over repartition(16)?',
            options: [
              'coalesce avoids a full network shuffle by merging existing partitions locally',
              'repartition cannot reduce partition count',
              'coalesce sorts all rows alphabetically',
              'repartition deletes null rows',
            ],
            correctIndex: 0,
            rationale: 'coalesce is a narrow transformation that merges partitions without reshuffling all data across the cluster.',
          },
        ],
        vivaPrompts: [
          {
            id: 'bd-c2-v1',
            question: 'How do you fix severe data skew in a Spark join when AQE alone isn’t enough?',
            modelAnswer:
              'First inspect which key is hot (often NULLs or one mega-customer). Separate hot keys or apply Key Salting: append a random salt integer 0..K-1 to the skewed key in the large table and explode/replicate the matching key K times in the smaller table so the hot key spreads evenly across K executors.',
            likelyFollowUp: 'What is the difference between a Spark Job, Stage, and Task?',
          },
          {
            id: 'bd-c2-v2',
            question: 'Explain Narrow vs. Wide transformations in Spark.',
            modelAnswer:
              'In a narrow transformation (map, filter), each output partition depends on at most one parent partition, so Spark pipelines them in memory inside a single stage with zero network transfer. In a wide transformation (groupBy, join, distinct), output partitions depend on data from multiple parent partitions—forcing a stage boundary and a disk/network shuffle.',
            likelyFollowUp: 'Why does Spark fail if a Driver calls .collect() on a 50 GB DataFrame?',
          },
        ],
      },
      {
        id: 'kafka-event-streaming',
        number: '03',
        title: 'Apache Kafka: Partitions, Consumer Groups & Delivery Guarantees',
        estimatedMinutes: 70,
        mentalModel:
          'Kafka is a durable, partitioned, append-only commit log. Ordering is strictly guaranteed INSIDE a partition, and maximum parallelism per Consumer Group equals the number of partitions.',
        interviewerFocus:
          'Partition ordering keys, Consumer Groups (what happens when consumers > partitions), At-Least-Once vs. Exactly-Once semantics, acks=all, and Dead Letter Queues.',
        diagram: {
          id: 'bd-kafka-stream',
          title: 'Kafka Topic Partitions & Consumer Group Parallelism',
          subtitle: 'Adjust Consumer Group size against a 6-partition topic to watch partition ownership and idle consumers.',
          modes: [
            { label: 'At-Least-Once (acks=all)', description: 'Commit offsets after processing; consumers deduplicate idempotently.' },
            { label: 'Idempotent + Batched', description: 'Compression (lz4) + idempotent producer maximizes throughput safely.' },
          ],
          slider: { label: 'Consumers in group (6 partitions)', unit: 'consumers', min: 1, max: 10, step: 1, defaultValue: 6 },
          nodes: [
            { id: 'prod', label: 'Producers', sublabel: 'key=orderId, acks=all', x: 24, y: 120, width: 132, height: 74, kind: 'client' },
            { id: 'part', label: 'Topic (6 Partitions)', sublabel: 'Leader + ISR Replicas', x: 192, y: 120, width: 146, height: 74, kind: 'data' },
            { id: 'cg', label: 'Consumer Group', sublabel: '1 partition -> 1 worker', x: 374, y: 120, width: 142, height: 74, kind: 'compute' },
            { id: 'dlq', label: 'Sink / DLQ', sublabel: 'Idempotent upsert', x: 544, y: 120, width: 116, height: 74, kind: 'security' },
          ],
          edges: [
            { id: 'k1', from: 'prod', to: 'part', label: 'hash(key)%P', activeInSteps: [0, 1] },
            { id: 'k2', from: 'part', to: 'cg', label: 'Pull + Offset', activeInSteps: [1, 2] },
            { id: 'k3', from: 'cg', to: 'dlq', label: 'Commit / DLQ', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Deterministic Partition Keying',
              summary: 'Producer hashes a partition key (e.g., userId or orderId) so all events for the same entity land in the same partition in exact chronological order.',
              activeNodeIds: ['prod', 'part'],
              highlightMetricNote: 'Without a key, events round-robin across partitions and lose per-entity order.',
            },
            {
              title: '2. Durability via Replication & ISR',
              summary: 'Setting acks=all with min.insync.replicas=2 ensures a message is persisted on the leader AND in-sync follower replicas before acknowledging the producer.',
              activeNodeIds: ['part'],
              highlightMetricNote: 'Sequential disk appends + OS zero-copy (sendfile) give Kafka massive speed.',
            },
            {
              title: '3. Consumer Group Scaling Ceiling',
              summary: 'Within one Consumer Group, each partition is read by at most ONE consumer. Adding an 8th consumer to a 6-partition topic leaves 2 consumers sitting idle!',
              activeNodeIds: ['part', 'cg'],
              highlightMetricNote: 'Two DIFFERENT consumer groups independently read the full stream (pub-sub fanout).',
            },
            {
              title: '4. Offset Commits & Poison-Pill DLQ',
              summary: 'Commit offsets AFTER writing to the sink (at-least-once) and design idempotent sinks. Route unparseable poison-pill messages to a Dead Letter Queue so partitions never stall.',
              activeNodeIds: ['cg', 'dlq'],
              highlightMetricNote: 'Monitor Consumer Lag—rising lag means consumers cannot keep pace with producers.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Why Kafka Is Fast Despite Writing to Disk',
            body: 'Kafka appends sequentially to disk segments (sequential disk I/O rivals RAM speed), leverages the OS Page Cache instead of bloated JVM heap, batches compressed messages, and uses Linux sendfile zero-copy directly from disk cache to NIC.',
            keyTakeaway: 'Saying "sequential disk I/O + OS page cache + zero-copy sendfile" nails the classic Kafka internals question.',
          },
          {
            heading: 'Delivery Semantics Reality Check',
            body: 'At-Most-Once commits before processing (fast, can lose messages on crash). At-Least-Once commits after processing (no data loss, possible duplicates on crash). Pair At-Least-Once with idempotent consumers/upserts for practical end-to-end exactly-once behavior.',
            keyTakeaway: 'Even with Kafka transactions, downstream external APIs still require idempotency keys.',
          },
        ],
        comparisonTitle: 'Kafka vs. Traditional Message Queue (RabbitMQ)',
        comparisonHeaders: ['Apache Kafka', 'RabbitMQ', 'When to Choose'],
        comparisonRows: [
          { dimension: 'Message retention', optionA: 'Retained for days/weeks (replayable log)', optionB: 'Deleted once acknowledged by consumer', interviewRule: 'Pick Kafka for event replay, CDC, and multi-consumer analytics.' },
          { dimension: 'Routing model', optionA: 'Topic partitions + pull-based offsets', optionB: 'Rich exchange routing + push delivery', interviewRule: 'Pick RabbitMQ for complex task-queue routing & per-message TTL.' },
        ],
        codeBlueprint: {
          title: 'Durable Idempotent Kafka Producer Settings',
          language: 'properties',
          snippet: `acks=all
enable.idempotence=true
retries=2147483647
max.in.flight.requests.per.connection=5
compression.type=lz4
linger.ms=10`,
          explanation: 'acks=all + enable.idempotence guarantees zero lost or duplicate writes on broker retries while linger.ms + lz4 boosts throughput.',
        },
        pitfalls: [
          'Scaling consumers beyond partition count and wondering why consumer lag doesn’t drop.',
          'Committing offsets automatically (enable.auto.commit=true) before database writes succeed—risking silent message loss on crashes.',
        ],
        quiz: [
          {
            id: 'bd-c3-q1',
            domainSlug: 'big-data',
            chapterId: 'kafka-event-streaming',
            difficulty: 'Foundational',
            prompt: 'A Kafka topic has 6 partitions. You deploy 9 consumer instances in the SAME Consumer Group. How many consumers actively receive messages?',
            options: ['All 9 share partitions evenly', '6 active consumers and 3 completely idle standby consumers', 'Only 1 leader consumer reads all 6', 'Kafka automatically creates 3 extra partitions'],
            correctIndex: 1,
            rationale: 'A partition can be assigned to at most one consumer within a single Consumer Group.',
          },
          {
            id: 'bd-c3-q2',
            domainSlug: 'big-data',
            chapterId: 'kafka-event-streaming',
            difficulty: 'Applied',
            prompt: 'How do you guarantee that OrderCreated, OrderPaid, and OrderShipped for order #991 are processed in strict chronological order?',
            options: [
              'Use orderId ("991") as the Kafka message partition key',
              'Use random UUIDs as message keys',
              'Set acks=0 on the producer',
              'Run 100 consumers on 100 partitions without keys',
            ],
            correctIndex: 0,
            rationale: 'Identical keys hash to the exact same partition, and Kafka strictly preserves FIFO order within each partition.',
          },
          {
            id: 'bd-c3-q3',
            domainSlug: 'big-data',
            chapterId: 'kafka-event-streaming',
            difficulty: 'Applied',
            prompt: 'Which combination best explains Kafka’s high disk-backed throughput?',
            options: [
              'Random B-Tree disk seeks and JVM heap serialization',
              'Sequential append-only disk I/O, OS Page Cache, message batching, and zero-copy sendfile',
              'Storing messages exclusively in volatile RAM without disk persistence',
              'Running over UDP broadcast sockets',
            ],
            correctIndex: 1,
            rationale: 'Sequential appends and zero-copy page-cache streaming bypass user-space buffer copies.',
          },
          {
            id: 'bd-c3-q4',
            domainSlug: 'big-data',
            chapterId: 'kafka-event-streaming',
            difficulty: 'System Design',
            prompt: 'A malformed JSON message crashes your consumer repeatedly, halting the entire partition. What pattern prevents this outage?',
            options: [
              'Increase producer batch size',
              'Route unrecoverable deserialization/poison-pill failures to a Dead Letter Queue (DLQ) topic and alert engineers',
              'Disable offset commits permanently',
              'Delete the Kafka topic',
            ],
            correctIndex: 1,
            rationale: 'A DLQ isolates poison pills so healthy traffic in the partition keeps flowing.',
          },
        ],
        vivaPrompts: [
          {
            id: 'bd-c3-v1',
            question: 'How does Kafka Consumer Group rebalancing work and why can it cause lag spikes?',
            modelAnswer:
              'When a consumer joins, crashes, or exceeds max.poll.interval.ms, the group coordinator reassigns partitions across active members. Eager rebalancing pauses all consumers during handoff ("stop-the-world"), causing lag spikes; modern Cooperative Sticky Assignor migrates only affected partitions incrementally.',
            likelyFollowUp: 'What happens if a consumer takes longer than max.poll.interval.ms to process a batch?',
          },
          {
            id: 'bd-c3-v2',
            question: 'How do you achieve effective exactly-once processing when writing Kafka events to PostgreSQL?',
            modelAnswer:
              'Use At-Least-Once Kafka consumption (commit offset manually AFTER DB commit) combined with an idempotent DB write—storing a unique event_id with ON CONFLICT DO NOTHING or upserting in the same Postgres transaction—so any redelivered message produces zero duplicate rows.',
            likelyFollowUp: 'What is the Transactional Outbox pattern on the producer side?',
          },
        ],
      },
    ],
  },
  {
    slug: 'network-security',
    editionNumber: 'Vol. 06',
    title: 'Network Security & Protocols',
    shortTitle: 'Network Security',
    category: 'Security',
    sprintHours: 2.5,
    tagline:
      'Master OSI/TCP/IP layers, DNS, TCP 3-way & TLS 1.3 handshakes, Zero Trust mTLS, Firewalls/WAF, and DDoS mitigation.',
    targetRoles: ['Network Security Engineer', 'Cloud Security Engineer', 'SRE / Infrastructure', 'SOC Analyst'],
    coverPattern: 'packet-grid',
    chapters: [
      {
        id: 'osi-tcp-tls13',
        number: '01',
        title: 'OSI Layers, DNS, TCP 3-Way Handshake & TLS 1.3',
        estimatedMinutes: 50,
        mentalModel:
          'Typing a URL triggers a crisp cascade: DNS resolution (L7/UDP 53) -> TCP 3-way handshake (L4, 1 RTT) -> TLS 1.3 encrypted handshake (1 RTT + ECDHE) -> HTTP/2 or HTTP/3 request.',
        interviewerFocus:
          'What happens when you type a URL in the browser, TCP vs. UDP (and QUIC/HTTP3), why TLS 1.3 is faster and safer than TLS 1.2, and DNSSEC / DoH.',
        diagram: {
          id: 'net-tls-handshake',
          title: 'TCP + TLS 1.3 Connection Handshake',
          subtitle: 'Adjust network RTT and compare TLS 1.2 (2-RTT) vs. TLS 1.3 (1-RTT with mandatory ECDHE).',
          modes: [
            { label: 'TLS 1.2 (2-RTT)', description: 'Requires two full round-trips after TCP before sending HTTP.' },
            { label: 'TLS 1.3 (1-RTT)', description: 'Sends key share in ClientHello; mandatory Perfect Forward Secrecy.' },
          ],
          slider: { label: 'Network Round-Trip Time (RTT)', unit: 'ms', min: 10, max: 180, step: 10, defaultValue: 40 },
          nodes: [
            { id: 'dns', label: 'DNS Resolver', sublabel: 'UDP 53 / DoH -> IP', x: 24, y: 120, width: 132, height: 74, kind: 'service' },
            { id: 'tcp', label: 'TCP 3-Way (L4)', sublabel: 'SYN -> SYN-ACK -> ACK', x: 190, y: 120, width: 142, height: 74, kind: 'compute' },
            { id: 'tls', label: 'TLS 1.3 (ECDHE)', sublabel: 'Cert + Session Keys', x: 366, y: 120, width: 140, height: 74, kind: 'security' },
            { id: 'http', label: 'Encrypted HTTP/2', sublabel: 'Multiplexed streams', x: 536, y: 120, width: 124, height: 74, kind: 'data' },
          ],
          edges: [
            { id: 'n1', from: 'dns', to: 'tcp', label: 'A / AAAA IP', activeInSteps: [0, 1] },
            { id: 'n2', from: 'tcp', to: 'tls', label: '1 RTT setup', activeInSteps: [1, 2] },
            { id: 'n3', from: 'tls', to: 'http', label: 'AES-GCM tunnel', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Recursive DNS Resolution',
              summary: 'Browser checks local cache -> OS resolver -> Recursive DNS -> Root -> TLD -> Authoritative NS to map domain to IP. DNSSEC cryptographically signs records against cache poisoning.',
              activeNodeIds: ['dns'],
              highlightMetricNote: 'DNS over HTTPS (DoH) encrypts lookups so ISPs/Wi-Fi sniffers cannot see visited domains.',
            },
            {
              title: '2. TCP 3-Way Handshake (Layer 4)',
              summary: 'Client sends SYN, server replies SYN-ACK, client sends ACK—establishing sequence numbers, sliding window flow control, and reliable ordered delivery.',
              activeNodeIds: ['dns', 'tcp'],
              highlightMetricNote: 'HTTP/3 (QUIC) replaces TCP with UDP + built-in TLS 1.3 to eliminate head-of-line blocking.',
            },
            {
              title: '3. TLS 1.3 1-RTT Handshake',
              summary: 'ClientHello sends supported cipher suites AND an ECDHE key share immediately; ServerHello replies with its key share, X.509 certificate, and Finished—ready for encrypted HTTP in 1 RTT!',
              activeNodeIds: ['tcp', 'tls'],
              highlightMetricNote: 'TLS 1.3 stripped out weak ciphers (RC4, SHA-1, static RSA, CBC).',
            },
            {
              title: '4. Encrypted Application Data (L7)',
              summary: 'Application payloads flow over AES-256-GCM or ChaCha20-Poly1305. HSTS header forces browsers to refuse plaintext HTTP downgrade attacks.',
              activeNodeIds: ['tls', 'http'],
              highlightMetricNote: 'Always mention HSTS when discussing HTTPS security.',
            },
          ],
        },
        concepts: [
          {
            heading: 'OSI Layers That Actually Matter in Interviews',
            body: 'L2 Data Link (Ethernet MAC, ARP, switches), L3 Network (IP routing, ICMP, BGP), L4 Transport (TCP/UDP ports, stateful firewalls), and L7 Application (HTTP, DNS, TLS, WAF).',
            keyTakeaway: 'Know which layer each device operates on: Switch = L2, Router = L3, NLB = L4, ALB/WAF = L7.',
          },
          {
            heading: 'TCP vs. UDP & Why HTTP/3 Uses QUIC',
            body: 'TCP guarantees ordered, lossless delivery via retransmissions, but one dropped packet stalls all multiplexed HTTP/2 streams (TCP Head-of-Line Blocking). QUIC runs over UDP with independent encrypted streams and seamless Wi-Fi-to-5G connection migration.',
            keyTakeaway: 'UDP is used for DNS, WebRTC, VoIP, gaming, and modern HTTP/3 (QUIC).',
          },
        ],
        comparisonTitle: 'Network Protocol Trade-offs',
        comparisonHeaders: ['TCP (HTTP/2)', 'QUIC over UDP (HTTP/3)', 'Security / Perf Note'],
        comparisonRows: [
          { dimension: 'Handshake latency', optionA: 'TCP (1 RTT) + TLS 1.3 (1 RTT) = 2 RTT', optionB: 'Combined QUIC + TLS 1.3 = 1 RTT (0-RTT resume)', interviewRule: 'Faster setup on high-latency mobile networks.' },
          { dimension: 'Packet loss impact', optionA: '1 lost packet stalls all HTTP/2 streams', optionB: 'Only the affected stream pauses', interviewRule: 'Eliminates L4 head-of-line blocking.' },
        ],
        codeBlueprint: {
          title: 'Strict TLS & HSTS Reverse Proxy Config (Nginx)',
          language: 'nginx',
          snippet: `ssl_protocols TLSv1.3 TLSv1.2;
ssl_prefer_server_ciphers on;
add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload" always;`,
          explanation: 'Enforces modern TLS versions and tells browsers via HSTS to never downgrade connections to plaintext HTTP.',
        },
        pitfalls: [
          'Saying TLS 1.3 still uses static RSA key exchange (removed to enforce Perfect Forward Secrecy).',
          'Mixing up Layer 4 Load Balancer (routes by IP/port without seeing HTTP paths) and Layer 7 ALB (inspects HTTP headers/paths and terminates TLS).',
        ],
        quiz: [
          {
            id: 'net-c1-q1',
            domainSlug: 'network-security',
            chapterId: 'osi-tcp-tls13',
            difficulty: 'Foundational',
            prompt: 'What is the exact sequence of flags in a standard TCP 3-way handshake?',
            options: ['ACK -> SYN -> FIN', 'SYN -> SYN-ACK -> ACK', 'SYN -> ACK -> RST', 'HELLO -> KEY -> FINISHED'],
            correctIndex: 1,
            rationale: 'Client initiates SYN, server acknowledges with SYN-ACK, client completes with ACK.',
          },
          {
            id: 'net-c1-q2',
            domainSlug: 'network-security',
            chapterId: 'osi-tcp-tls13',
            difficulty: 'Applied',
            prompt: 'How does TLS 1.3 cut handshake latency from 2 RTT (TLS 1.2) down to 1 RTT?',
            options: [
              'By skipping server certificate verification',
              'By sending the client’s ECDHE key share right inside the initial ClientHello message',
              'By disabling encryption on the first HTTP request',
              'By caching private keys in DNS TXT records',
            ],
            correctIndex: 1,
            rationale: 'Pre-sending key shares lets client and server derive session keys within a single round-trip.',
          },
          {
            id: 'net-c1-q3',
            domainSlug: 'network-security',
            chapterId: 'osi-tcp-tls13',
            difficulty: 'Applied',
            prompt: 'Which HTTP response header defends users against SSL-stripping downgrade attacks by forcing HTTPS-only connections?',
            options: [
              'Cache-Control',
              'Strict-Transport-Security (HSTS)',
              'Access-Control-Allow-Origin',
              'X-Powered-By',
            ],
            correctIndex: 1,
            rationale: 'HSTS instructs the browser to automatically upgrade all future HTTP requests to HTTPS locally.',
          },
          {
            id: 'net-c1-q4',
            domainSlug: 'network-security',
            chapterId: 'osi-tcp-tls13',
            difficulty: 'Foundational',
            prompt: 'At which OSI layer does a Web Application Firewall (WAF) inspect HTTP headers and block SQL injection strings?',
            options: ['Layer 2 (Data Link)', 'Layer 3 (Network)', 'Layer 4 (Transport)', 'Layer 7 (Application)'],
            correctIndex: 3,
            rationale: 'Only Layer 7 appliances decrypt/parse HTTP URLs, headers, cookies, and request bodies.',
          },
        ],
        vivaPrompts: [
          {
            id: 'net-c1-v1',
            question: 'What happens step-by-step when you type https://api.example.com into a browser?',
            modelAnswer:
              'First, DNS resolves the hostname to an IP (checking browser, OS, and recursive caches). Next, the client opens a TCP 3-way handshake (SYN, SYN-ACK, ACK) to port 443. Then TLS 1.3 negotiates ECDHE ephemeral keys and validates the server’s CA-signed X.509 certificate. Finally, the encrypted HTTP/2 request travels to the reverse proxy/origin and streams back HTML/JSON.',
            likelyFollowUp: 'How does HTTP/3 with QUIC change steps 2 and 3?',
          },
          {
            id: 'net-c1-v2',
            question: 'How does DNSSEC protect DNS differently from DNS-over-HTTPS (DoH)?',
            modelAnswer:
              'DNSSEC provides cryptographic authenticity and integrity—proving a DNS answer wasn’t forged or poisoned—but queries remain unencrypted. DoH encrypts DNS traffic in transit over HTTPS for privacy against eavesdroppers, without itself proving authoritative zone integrity.',
            likelyFollowUp: 'What is DNS tunneling used for by attackers?',
          },
        ],
      },
      {
        id: 'firewalls-zero-trust',
        number: '02',
        title: 'Firewalls, IDS/IPS, DMZ Segmentation & Zero Trust (mTLS)',
        estimatedMinutes: 50,
        mentalModel:
          'Legacy castle-and-moat networks fail once an attacker breaches the perimeter. Zero Trust assumes breach: micro-segment subnets and require cryptographic mutual TLS (mTLS) on every east-west hop.',
        interviewerFocus:
          'Stateful firewall vs. WAF vs. IDS/IPS, DMZ architecture, Zero Trust principles, how mutual TLS (mTLS) differs from standard TLS, and VPN (WireGuard/IPsec).',
        diagram: {
          id: 'net-zero-trust',
          title: 'Perimeter Network vs. Zero Trust Micro-Segmentation',
          subtitle: 'Simulate lateral movement attempts across a flat internal network vs. strict mTLS Zero Trust.',
          modes: [
            { label: 'Flat Perimeter Network', description: 'Internal services trust any private RFC1918 IP inside the VPC.' },
            { label: 'Zero Trust + mTLS', description: 'Every east-west request verifies cryptographic workload certs & least privilege.' },
          ],
          slider: { label: 'Attacker lateral pivot hops', unit: 'hops', min: 1, max: 6, step: 1, defaultValue: 3 },
          nodes: [
            { id: 'edge', label: 'WAF + Edge Proxy', sublabel: 'DMZ Public Subnet', x: 24, y: 120, width: 134, height: 74, kind: 'security' },
            { id: 'app', label: 'App Subnet', sublabel: 'Private + IDS/IPS', x: 194, y: 120, width: 136, height: 74, kind: 'service' },
            { id: 'mesh', label: 'mTLS Policy Gate', sublabel: 'SPIFFE Identity', x: 366, y: 120, width: 138, height: 74, kind: 'compute' },
            { id: 'db', label: 'Isolated DB Tier', sublabel: 'Deny-by-default SG', x: 536, y: 120, width: 124, height: 74, kind: 'data' },
          ],
          edges: [
            { id: 'z1', from: 'edge', to: 'app', label: 'HTTPS L7', activeInSteps: [0, 1] },
            { id: 'z2', from: 'app', to: 'mesh', label: 'Client + Server Cert', activeInSteps: [1, 2] },
            { id: 'z3', from: 'mesh', to: 'db', label: 'Least-privilege', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. DMZ Edge & Web Application Firewall',
              summary: 'Terminate public TLS at a reverse proxy/WAF in the public DMZ subnet; never place databases or internal admin panels in public subnets.',
              activeNodeIds: ['edge'],
              highlightMetricNote: 'Stateful L4 firewalls track TCP state; WAFs inspect L7 HTTP payloads.',
            },
            {
              title: '2. IDS vs. IPS Visibility',
              summary: 'IDS (Intrusion Detection) monitors mirrored traffic passively and alerts SOC analysts; IPS (Intrusion Prevention) sits inline to drop malicious packets in real time.',
              activeNodeIds: ['edge', 'app'],
              highlightMetricNote: 'False positives in inline IPS can accidentally block legitimate customers.',
            },
            {
              title: '3. Mutual TLS (mTLS) East-West Auth',
              summary: 'Unlike browser HTTPS (server-only cert), mTLS requires BOTH client service and server service to present short-lived X.509 certificates—eliminating implicit IP trust.',
              activeNodeIds: ['mesh'],
              highlightMetricNote: 'Zero Trust pillars: Verify explicitly, Least privilege, Assume breach.',
            },
            {
              title: '4. Micro-Segmented Database Tier',
              summary: 'Security Groups enforce deny-by-default ingress: only the specific Orders service identity can reach port 5432 on the Orders database.',
              activeNodeIds: ['mesh', 'db'],
              highlightMetricNote: 'Micro-segmentation caps blast radius to a single compromised workload.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Standard TLS vs. Mutual TLS (mTLS)',
            body: 'In normal browser HTTPS, only the server proves its identity with a certificate. In mTLS, BOTH sides present and verify certificates—making it the backbone of service meshes (Istio/Envoy) and B2B Zero Trust APIs.',
            keyTakeaway: 'Never rely solely on private IP allow-lists inside Kubernetes or cloud VPCs.',
          },
          {
            heading: 'IDS vs. IPS Placement',
            body: 'IDS sits out-of-band (port mirror/TAP) with zero latency impact and zero risk of blocking valid traffic, while IPS sits inline to actively block signatures/anomalies immediately.',
            keyTakeaway: 'Tune new rules in IDS/alert-only mode before promoting to inline IPS block mode.',
          },
        ],
        comparisonTitle: 'Network Security Controls',
        comparisonHeaders: ['OSI Layer & Placement', 'Primary Purpose', 'Best Practice'],
        comparisonRows: [
          { dimension: 'Stateful Firewall / SG', optionA: 'L3/L4 inline packet filter', optionB: 'Blocks unauthorized IPs, ports, and unsolicited inbound TCP', interviewRule: 'Default-deny all inbound ports.' },
          { dimension: 'WAF', optionA: 'L7 reverse proxy / edge', optionB: 'Detects SQLi, XSS, bot scraping, and L7 floods', interviewRule: 'Supplement—never replace—secure app code.' },
          { dimension: 'IDS vs. IPS', optionA: 'IDS: passive alert / IPS: inline block', optionB: 'Signature + behavioral anomaly inspection', interviewRule: 'Balance detection speed vs. false-positive outage risk.' },
        ],
        codeBlueprint: {
          title: 'Kubernetes Zero-Trust Default-Deny NetworkPolicy',
          language: 'yaml',
          snippet: `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-orders-to-postgres
spec:
  podSelector:
    matchLabels: { app: postgres }
  policyTypes: [Ingress]
  ingress:
    - from: [{ podSelector: { matchLabels: { app: orders-api } } }]
      ports: [{ protocol: TCP, port: 5432 }]`,
          explanation: 'Blocks every pod in the cluster from contacting Postgres except labeled orders-api pods on port 5432.',
        },
        pitfalls: [
          'Opening 0.0.0.0/0 on SSH (22) or database ports (5432/3306) during debugging and forgetting to close them.',
          'Treating a VPN alone as Zero Trust (a compromised laptop on a flat VPN still reaches internal subnets).',
        ],
        quiz: [
          {
            id: 'net-c2-q1',
            domainSlug: 'network-security',
            chapterId: 'firewalls-zero-trust',
            difficulty: 'Foundational',
            prompt: 'How does Mutual TLS (mTLS) differ from standard website HTTPS?',
            options: [
              'mTLS uses weaker symmetric keys for speed',
              'Both client and server present and verify cryptographic certificates to authenticate each other',
              'mTLS runs only over UDP',
              'mTLS skips Certificate Authorities',
            ],
            correctIndex: 1,
            rationale: 'Two-way certificate verification establishes strong cryptographic identity for service-to-service Zero Trust.',
          },
          {
            id: 'net-c2-q2',
            domainSlug: 'network-security',
            chapterId: 'firewalls-zero-trust',
            difficulty: 'Foundational',
            prompt: 'What is the core architectural difference between an IDS and an IPS?',
            options: [
              'IDS encrypts traffic while IPS decrypts it',
              'IDS monitors traffic passively and alerts, whereas IPS sits inline and actively drops/blocks malicious packets',
              'IPS only works at Layer 2',
              'IDS replaces firewalls completely',
            ],
            correctIndex: 1,
            rationale: 'Inline IPS provides automated blocking at the risk of false-positive outages if poorly tuned.',
          },
          {
            id: 'net-c2-q3',
            domainSlug: 'network-security',
            chapterId: 'firewalls-zero-trust',
            difficulty: 'Applied',
            prompt: 'Why is Zero Trust micro-segmentation superior to a traditional perimeter firewall alone?',
            options: [
              'It eliminates the need for encryption',
              'It stops lateral movement after an initial breach by verifying every east-west workload call with least privilege',
              'It makes DNS lookups free',
              'It doubles TCP bandwidth',
            ],
            correctIndex: 1,
            rationale: 'Assuming breach and isolating workloads shrinks blast radius dramatically.',
          },
          {
            id: 'net-c2-q4',
            domainSlug: 'network-security',
            chapterId: 'firewalls-zero-trust',
            difficulty: 'System Design',
            prompt: 'Where should a production PostgreSQL database reside in a standard 3-tier VPC design?',
            options: [
              'In the public DMZ subnet with an Elastic IP',
              'In an isolated private subnet with no public IP, accepting port 5432 strictly from the application security group',
              'Directly behind the CDN edge',
              'Exposed on port 443 to the internet',
            ],
            correctIndex: 1,
            rationale: 'Databases should never be internet-routable; isolate them in private subnets.',
          },
        ],
        vivaPrompts: [
          {
            id: 'net-c2-v1',
            question: 'What are the three core principles of Zero Trust Architecture?',
            modelAnswer:
              'First, verify explicitly—authenticate and authorize every request using cryptographic identity, device posture, and context, never IP location. Second, enforce least-privilege access with just-in-time scoped permissions. Third, assume breach—micro-segment networks, encrypt all east-west traffic with mTLS, and monitor continuously.',
            likelyFollowUp: 'Why isn’t a corporate VPN sufficient for Zero Trust?',
          },
          {
            id: 'net-c2-v2',
            question: 'If you already have a WAF in front of your web app, why still fix SQLi/XSS in application code?',
            modelAnswer:
              'A WAF is a great defense-in-depth outer layer for virtual patching and bot filtering, but WAF regex/signatures can be bypassed via novel encodings or fragmented payloads—and internal API callers bypass the edge WAF completely. Secure coding fixes the root vulnerability permanently.',
            likelyFollowUp: 'What is the difference between a forward proxy and a reverse proxy?',
          },
        ],
      },
      {
        id: 'ddos-bgp-packet-defense',
        number: '03',
        title: 'DDoS Mitigation, SYN Floods, ARP Spoofing & BGP Security',
        estimatedMinutes: 50,
        mentalModel:
          'DDoS attacks exhaust distinct bottlenecks—Volumetric floods fill bandwidth (L3/L4), Protocol floods exhaust kernel state tables (SYN flood), and Application floods exhaust CPU/DB (L7). Match the defense to the layer.',
        interviewerFocus:
          'Volumetric vs. Protocol vs. L7 DDoS, how SYN Cookies defeat SYN floods, Anycast scrubbing, ARP spoofing / MITM on LANs, and BGP hijacking (RPKI).',
        diagram: {
          id: 'net-ddos-syn',
          title: 'TCP SYN Flood vs. Stateless SYN Cookies Defense',
          subtitle: 'Ramp up spoofed SYN flood rate to see kernel half-open backlog exhaustion vs. SYN Cookies.',
          modes: [
            { label: 'Stateful SYN Backlog', description: 'Server allocates kernel memory per spoofed SYN until legitimate users drop.' },
            { label: 'SYN Cookies + Anycast', description: 'Encodes connection state in TCP sequence numbers with zero pre-ACK memory.' },
          ],
          slider: { label: 'Spoofed SYN flood rate', unit: 'k pkt/s', min: 10, max: 120, step: 10, defaultValue: 50 },
          nodes: [
            { id: 'botnet', label: 'Botnet Flood', sublabel: 'Spoofed SYN / UDP', x: 24, y: 120, width: 132, height: 74, kind: 'client' },
            { id: 'anycast', label: 'Anycast Scrubbing', sublabel: 'Edge absorb + BGP', x: 190, y: 120, width: 142, height: 74, kind: 'security' },
            { id: 'kernel', label: 'TCP Stack / Cookie', sublabel: 'Stateless seq hash', x: 366, y: 120, width: 140, height: 74, kind: 'compute' },
            { id: 'origin', label: 'Origin Servers', sublabel: 'Rate-limited L7', x: 536, y: 120, width: 124, height: 74, kind: 'service' },
          ],
          edges: [
            { id: 'd1', from: 'botnet', to: 'anycast', label: 'Volumetric', activeInSteps: [0, 1] },
            { id: 'd2', from: 'anycast', to: 'kernel', label: 'Clean SYN', activeInSteps: [1, 2] },
            { id: 'd3', from: 'kernel', to: 'origin', label: 'Verified ACK', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Classifying the DDoS Layer',
              summary: 'Volumetric (DNS/NTP UDP amplification) saturates links; Protocol (SYN flood) exhausts firewall/kernel tables; L7 (HTTP flood) hits expensive search/login endpoints.',
              activeNodeIds: ['botnet'],
              highlightMetricNote: 'A single server cannot defend against a 1 Tbps volumetric flood—scrubbing must happen upstream.',
            },
            {
              title: '2. Anycast Edge Absorption',
              summary: 'BGP Anycast advertises the same IP across hundreds of global PoPs, dispersing volumetric traffic across regional scrubbing centers near each botnet cluster.',
              activeNodeIds: ['anycast'],
              highlightMetricNote: 'Keep origin server IPs hidden so attackers cannot bypass the CDN/WAF.',
            },
            {
              title: '3. Stateless SYN Cookies',
              summary: 'Instead of allocating a kernel TCB struct on SYN, the server computes a cryptographic hash into the SYN-ACK sequence number and allocates memory ONLY when the client returns a valid ACK.',
              activeNodeIds: ['kernel'],
              highlightMetricNote: 'Spoofed source IPs never receive the SYN-ACK and never return a valid ACK.',
            },
            {
              title: '4. L7 Rate Limiting & Origin Shielding',
              summary: 'Edge WAF rate limits, CDN caching, and proof-of-work/bot challenges protect expensive database-backed application endpoints.',
              activeNodeIds: ['origin'],
              highlightMetricNote: 'Always protect /login and /search with strict per-IP/session rate limits.',
            },
          ],
        },
        concepts: [
          {
            heading: 'ARP Spoofing & MITM on Local Networks',
            body: 'ARP maps IPv4 addresses to Layer 2 MAC addresses with zero built-in authentication. On a shared LAN, an attacker broadcasts forged ARP replies claiming "I am the gateway router", intercepting traffic. Defend with Dynamic ARP Inspection (DAI) on managed switches and end-to-end TLS.',
            keyTakeaway: 'End-to-end TLS ensures even a successful L2 ARP spoofer only sees encrypted ciphertext.',
          },
          {
            heading: 'BGP Route Hijacking & RPKI',
            body: 'Border Gateway Protocol (BGP) routes internet traffic between Autonomous Systems largely on historical trust—a misconfigured or malicious AS can announce someone else’s IP prefix. RPKI (Resource Public Key Infrastructure) cryptographically validates Route Origin Authorizations (ROAs).',
            keyTakeaway: 'Mentioning RPKI when asked about BGP security stands out immediately in network security interviews.',
          },
        ],
        comparisonTitle: 'DDoS Attack Classes & Defenses',
        comparisonHeaders: ['Exhausted Resource', 'Primary Defense', 'Interview Rule'],
        comparisonRows: [
          { dimension: 'Volumetric (UDP Amp)', optionA: 'Network pipe bandwidth (Gbps/Tbps)', optionB: 'Anycast CDN / upstream scrubbing', interviewRule: 'Absorb at the edge before your ISP pipe fills.' },
          { dimension: 'Protocol (SYN Flood)', optionA: 'Kernel half-open connection table', optionB: 'SYN Cookies + edge SYN proxy', interviewRule: 'Zero server RAM allocated before final ACK.' },
          { dimension: 'Application (L7 HTTP)', optionA: 'App CPU & DB connections', optionB: 'Edge caching, WAF rate limiting, bot challenges', interviewRule: 'Cache aggressively and throttle expensive routes.' },
        ],
        codeBlueprint: {
          title: 'Linux Kernel SYN Cookie Hardening (sysctl)',
          language: 'bash',
          snippet: `# Enable stateless SYN cookies when SYN backlog fills
sudo sysctl -w net.ipv4.tcp_syncookies=1
sudo sysctl -w net.ipv4.tcp_max_syn_backlog=4096
# Ignore forged ICMP redirects
sudo sysctl -w net.ipv4.conf.all.accept_redirects=0`,
          explanation: 'Activates kernel SYN cookies so spoofed half-open TCP floods cannot starve legitimate incoming connections.',
        },
        pitfalls: [
          'Exposing the origin server’s real IP in old DNS MX/TXT records, letting attackers hit the origin directly and bypass Cloudflare/WAF.',
          'Confusing SYN flood (L4 protocol attack) with Slowloris (L7 slow HTTP header attack holding worker threads open).',
        ],
        quiz: [
          {
            id: 'net-c3-q1',
            domainSlug: 'network-security',
            chapterId: 'ddos-bgp-packet-defense',
            difficulty: 'Applied',
            prompt: 'How do TCP SYN Cookies defeat a spoofed SYN flood attack?',
            options: [
              'They block all TCP traffic from port 443',
              'They encode connection parameters cryptographically inside the SYN-ACK sequence number and allocate zero kernel state until a valid ACK arrives',
              'They double the server’s RAM automatically',
              'They convert TCP into UDP',
            ],
            correctIndex: 1,
            rationale: 'Spoofed attackers never return the third handshake ACK, so server memory stays completely untouched.',
          },
          {
            id: 'net-c3-q2',
            domainSlug: 'network-security',
            chapterId: 'ddos-bgp-packet-defense',
            difficulty: 'Foundational',
            prompt: 'How does Anycast routing help mitigate massive volumetric DDoS attacks?',
            options: [
              'It encrypts DNS records with AES-256',
              'Multiple globally distributed PoPs advertise the same IP prefix, dispersing attack traffic across nearby scrubbing centers',
              'It forces attackers to solve CAPTCHAs at Layer 2',
              'It hides MAC addresses on switches',
            ],
            correctIndex: 1,
            rationale: 'Anycast localizes and absorbs traffic across dozens of edge locations instead of overwhelming one data center.',
          },
          {
            id: 'net-c3-q3',
            domainSlug: 'network-security',
            chapterId: 'ddos-bgp-packet-defense',
            difficulty: 'Applied',
            prompt: 'Which mechanism cryptographically verifies that an Autonomous System is authorized to announce an IP prefix over BGP?',
            options: ['ARP', 'RPKI (Resource Public Key Infrastructure)', 'ICMP', 'DHCP'],
            correctIndex: 1,
            rationale: 'RPKI Route Origin Validation (ROV) allows routers to drop invalid hijacked BGP route announcements.',
          },
          {
            id: 'net-c3-q4',
            domainSlug: 'network-security',
            chapterId: 'ddos-bgp-packet-defense',
            difficulty: 'Foundational',
            prompt: 'Which switch-level defense mitigates ARP spoofing on an enterprise LAN?',
            options: [
              'Dynamic ARP Inspection (DAI) combined with DHCP Snooping',
              'Disabling HTTPS',
              'Increasing MTU to 9000',
              'Opening UDP port 53',
            ],
            correctIndex: 0,
            rationale: 'DAI validates ARP packets against trusted IP-to-MAC bindings learned via DHCP Snooping.',
          },
        ],
        vivaPrompts: [
          {
            id: 'net-c3-v1',
            question: 'How would you defend a public web API against all three DDoS layers?',
            modelAnswer:
              'At L3/L4, put the API behind an Anycast edge/CDN and hide origin IPs inside strict allow-lists so volumetric floods absorb globally. At the TCP layer, enable SYN Cookies and edge SYN proxies. At L7, cache public GETs at the CDN, enforce WAF rate limits on heavy routes like /login and /search, and trigger bot challenges when anomalous traffic spikes.',
            likelyFollowUp: 'What is a DNS Amplification attack and why does UDP make it possible?',
          },
          {
            id: 'net-c3-v2',
            question: 'What is a Slowloris attack and how do modern reverse proxies like Nginx stop it?',
            modelAnswer:
              'Slowloris opens thousands of HTTP connections and trickles partial headers every few seconds to exhaust thread-per-connection servers like classic Apache. Event-driven proxies like Nginx handle tens of thousands of idle sockets cheaply and enforce strict client_header_timeout limits to drop stalled connections quickly.',
            likelyFollowUp: 'How does DNS amplification exploit source IP spoofing?',
          },
        ],
      },
    ],
  },
];
