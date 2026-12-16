export interface DesignLesson {
  id: string;
  title: string;
  intro: string;
  example: string;
  result: string;
  tradeoff: string;
  task: string;
  solution: string;
  check: readonly [question: string, correct: string, distractorA: string, distractorB: string];
}

export const SYSTEM_DESIGN_MODULES = [
  { title: 'Computers, services and requirements', ids: ['sd-compute', 'sd-architecture', 'sd-requirements'] },
  { title: 'Networks and name resolution', ids: ['sd-network', 'sd-transport', 'sd-dns'] },
  { title: 'HTTP and API design', ids: ['sd-http', 'sd-websocket', 'sd-api-choices', 'sd-api-contract'] },
  { title: 'Caching and traffic distribution', ids: ['sd-cache', 'sd-cdn', 'sd-proxy', 'sd-hashing'] },
  { title: 'Storage and consistency', ids: ['sd-sql', 'sd-nosql', 'sd-replication', 'sd-cap', 'sd-objects'] },
  { title: 'Queues and distributed processing', ids: ['sd-queues', 'sd-mapreduce'] },
] as const;

export const SYSTEM_DESIGN_LESSONS: DesignLesson[] = [
  {
    id: 'sd-compute', title: 'CPU, memory and storage',
    intro: 'The CPU executes instructions. RAM holds working data while a process runs, and persistent storage keeps data across ordinary process restarts. A CPU cache holds copies of recently used memory data close to the processor. Think about which resource work is waiting for before changing capacity.',
    example: '10,000 thumbnail records × 50,000 bytes per record',
    result: '500 MB of payload, before object overhead, indexes, copies, and the memory used by the rest of the process.',
    tradeoff: 'Reading all records into an array makes random access easy and raises peak memory. Streaming in chunks reduces peak memory, with more care needed to resume a failed job. A growing queue of CPU work calls for a different fix from a process that waits on slow disk reads.',
    task: 'A process grows to its memory limit when exporting a table. Which measurement and code change would you try first?',
    solution: 'Measure peak memory and result size while exporting. Compare full materialization with chunked reads and output writes, and check that both produce identical rows.',
    check: ['Which data disappears when the process and its memory are lost?', 'Values held solely in its RAM', 'A committed row on persistent storage', 'An object already written to a durable bucket']
  },
  {
    id: 'sd-architecture', title: 'Application architecture and scaling',
    intro: 'A browser calls a service. The service decides what to do and may use a database. A monolith packages related features into a shared deployment. Distributed services can deploy and scale separately, but introduce network failures and cross-service contracts.',
    example: 'Browser → application → database; growing image work → dedicated worker',
    result: 'The app still owns users and requests. Image processing gets independent capacity and can complete asynchronously.',
    tradeoff: 'Vertical scaling upgrades one machine. Horizontal scaling adds instances and often needs shared state. A new application replica usually does not fix a saturated database. Shared session state or stateless session handling matters when requests can reach different replicas.',
    task: 'A single app is fine except image exports stall API responses. What is the smallest architecture change worth trying?',
    solution: 'Measure export work first. Move it to a bounded worker queue if it occupies request capacity. Keep the rest of the application together until requirements justify extracting more.',
    check: ['What new cost commonly appears when a feature becomes a separate service?', 'Remote calls, failure handling and coordination', 'Every database query becomes indexed', 'All deployment coordination disappears']
  },
  {
    id: 'sd-requirements', title: 'Requirements, capacity and service targets',
    intro: 'Functional requirements name behavior. Nonfunctional requirements define expected latency, durability, access or load. An availability target or p95 latency budget becomes useful when you specify the endpoint, measurement window and expected traffic.',
    example: '864,000 requests/day ÷ 86,400 seconds; expected peak is 5× average',
    result: '10 requests/second on average and about 50 at the assumed peak. Validate the multiplier with real traffic when available.',
    tradeoff: 'Precise-looking numbers can hide assumptions. Clarify peak traffic, read/write mix, object sizes and failure tolerance. Use estimates to decide which concern to design for first. For a side project, 50 requests/sec rarely justifies creating several services by itself.',
    task: 'Write requirements for uploading a resume with a one-minute text-extraction deadline.',
    solution: 'Define acceptable size and file type, access rules, confirmation at upload, when extraction status appears, the success percentile, and what users see on timeout.',
    check: ['Which statement is a measurable nonfunctional requirement?', '95% of eligible uploads finish extraction within 60 seconds', 'Users can upload a resume', 'Use microservices']
  },
  {
    id: 'sd-network', title: 'IP addresses, routing, ports and sockets',
    intro: 'An IP address is used to deliver packets to an interface. A route chooses a next hop. A transport port distinguishes services or connections on an endpoint. A socket is an operating-system interface a program uses for network communication.',
    example: 'Browser 192.168.1.10:52301 → local service 192.168.1.20:8080',
    result: 'The client port identifies this local connection end. The server port identifies the service it wants.',
    tradeoff: 'A same-subnet peer can usually be reached locally. For other networks the sender normally uses a router. Reachability to an IP alone does not prove the port is listening, allowed or speaking the expected protocol.',
    task: 'An app works at localhost:8080 but fails from another machine. Trace three checks.',
    solution: 'Check the bind address and listener, then confirm the client can reach the target address and the network policy allows that destination port.',
    check: ['Which value tells a TCP host the requested service endpoint on the same IP?', 'Destination port', 'DNS TTL', 'Source MAC address']
  },
  {
    id: 'sd-transport', title: 'TCP versus UDP',
    intro: 'TCP provides an ordered byte stream with retransmission and flow control. It does not preserve application message boundaries. UDP sends datagrams and does not itself guarantee arrival, order or uniqueness. Applications can add guarantees above UDP when they need them.',
    example: 'A lost update for a moving game character versus a missing chunk in a file upload',
    result: 'Fresh game state may make retransmitting the old update unnecessary. A complete file needs reliable delivery and integrity verification.',
    tradeoff: 'Reliable ordered delivery is useful, but waiting for missing data can delay following data in a stream. Build application message framing when using raw TCP, and use well-understood protocols instead of inventing reliability for sensitive data.',
    task: 'Two send calls write half a JSON message each to a TCP connection. Can one receive call rely on reading exactly one send?',
    solution: 'No. TCP delivers bytes. The receiver needs a delimiter, a length prefix, or a protocol that already defines message framing.',
    check: ['What can an application rely on from raw TCP when communication succeeds?', 'An ordered byte stream', 'One read for each sender write', 'Zero connection setup overhead']
  },
  {
    id: 'sd-dns', title: 'DNS, caching and cutovers',
    intro: 'DNS maps names to records such as IPv4 addresses, IPv6 addresses or aliases. A recursive resolver may have a cached answer. Otherwise it finds the responsible authoritative servers and caches the response according to the applicable rules.',
    example: 'Change an A record at noon; a client’s resolver cached the old address for 300 seconds at 11:58',
    result: 'That resolver can generally keep the old cached value until about 12:03. Other clients can see the new value sooner.',
    tradeoff: 'A lower TTL lets changes be seen more quickly in many cases and can increase lookups. For a planned cutover, lower the TTL in advance, monitor results and keep the previous endpoint available while clients transition.',
    task: 'Your endpoint works by IP and fails by name from one office. What do you compare?',
    solution: 'Compare the resolved records, resolver and cache behavior in affected and unaffected environments. Also preserve the intended hostname when testing HTTPS because the certificate is checked against the name.',
    check: ['Where should you look first when a healthy endpoint works via IP and the client gets a name-resolution error?', 'DNS or local name resolution', 'Database index cardinality', 'Response JSON schema']
  },
  {
    id: 'sd-http', title: 'HTTP, HTTPS, methods, status and headers',
    intro: 'HTTP specifies requests and responses. A request has a method, a target, headers and sometimes a body. A response has a status, headers and sometimes a body. HTTPS protects the exchange using TLS. With HTTP/1.1 or HTTP/2 over TLS, TCP provides transport; HTTP/3 uses QUIC over UDP.',
    example: 'GET /applications/42 with If-None-Match: "v3"; stored version is still "v3"',
    result: 'The server can send 304 with no representation body. The client reuses its cached representation.',
    tradeoff: 'GET is defined as safe. PUT and DELETE are idempotent in intended effect even if their status differs on a retry. POST used for creation needs application-level duplicate protection if clients may safely retry after an ambiguous result. Use Content-Type to describe the actual body.',
    task: 'Trace success, malformed input, missing identity, forbidden access and an unknown record.',
    solution: 'Use a concrete endpoint and consider 200/201, 400, 401, 403 and 404 respectively. Explain why status comes from the observed boundary and why a retry after a timeout can be ambiguous.',
    check: ['A client timed out after a create POST. What does it know about the write?', 'The outcome is unknown until checked or deduplicated', 'The server always rolled it back', 'It can know the record exists from the timeout']
  },
  {
    id: 'sd-websocket', title: 'Polling, SSE and WebSockets',
    intro: 'Polling asks for data repeatedly. Server-Sent Events lets a browser receive a stream of server updates over HTTP. WebSockets create a long-lived bidirectional message channel after connection setup. The simplest choice depends on update frequency, direction and delivery needs.',
    example: 'Job import progress pushes server → browser; chat sends messages in both directions',
    result: 'SSE can fit progress. WebSockets can fit interactive chat. Ordinary polling may be fine for infrequent updates.',
    tradeoff: 'Persistent connections consume capacity and must handle reconnects. A reconnect cannot recreate missed events by itself. Give updates sequence numbers or use a cursor to recover when delivery matters. Plan how separate app replicas learn which clients should receive an event.',
    task: 'Your dashboard reconnects after 20 seconds offline. How can it recover missing progress events?',
    solution: 'Send the last known event ID on reconnect when supported, replay retained updates, or fetch the latest authoritative snapshot if replay is unavailable.',
    check: ['Which mechanism is a natural fit for continuous bidirectional browser messaging?', 'WebSockets', 'Static CDN object', 'One cache-control header']
  },
  {
    id: 'sd-api-choices', title: 'REST, GraphQL and gRPC',
    intro: 'REST organizes a contract around resources and representations, using HTTP semantics in a common web design. GraphQL gives clients a schema-based way to choose fields. gRPC describes typed service methods and commonly uses Protocol Buffers over HTTP/2.',
    example: 'GET /applications/42; GraphQL application { company status }; gRPC GetApplication',
    result: 'Each can retrieve the same underlying facts. They differ in contract shape, client needs and tooling.',
    tradeoff: 'REST can fit ordinary CRUD and standard HTTP caches. GraphQL can reduce overfetching but needs query limits and resolver attention. gRPC fits typed service-to-service calls and streaming, with extra consideration for direct browser clients. Implement object authorization for any option.',
    task: 'A public web UI has simple CRUD while backend jobs need a typed streaming connection. Which two options would you evaluate and why?',
    solution: 'Evaluate REST for ordinary web CRUD and gRPC for service streaming. Combining approaches adds operational cost; start with a single contract if it already meets both sets of requirements.',
    check: ['What makes a GraphQL request useful for differently shaped views?', 'The client can select fields from a schema', 'It always requires fewer datastore queries', 'It removes the need to validate permissions']
  },
  {
    id: 'sd-api-contract', title: 'Design a REST API that clients can depend on',
    intro: 'Start with resource names and ownership. Define request and response shapes, validation, pagination, errors and the effect of repeated requests. Use a consistent API contract rather than exposing your internal database schema as the interface.',
    example: 'POST /applications with Idempotency-Key; GET /applications?after=cursor',
    result: 'Create returns 201 and the new resource location. A repeated equivalent create can return the recorded outcome, and listing resumes at a stable cursor.',
    tradeoff: 'Store the idempotency record together with the write when possible, scope the key to the caller and operation, and reject reuse with a different payload. Keyset pagination needs a stable order such as created_at plus ID. An offset is simpler but rows can repeat as new items arrive.',
    task: 'Design status update rules for an already-interviewed application and two simultaneous edits.',
    solution: 'Define permitted transitions and validate them server-side. Use an expected version or If-Match to detect stale updates. Choose a clear conflict or precondition response and test ownership separately.',
    check: ['Which key component prevents skipping items that share the same created_at timestamp?', 'A unique tie-breaker such as ID', 'The system’s current time', 'The page size only']
  },
  {
    id: 'sd-cache', title: 'Cache-aside, TTL and stale data',
    intro: 'A cache keeps computed or fetched values in a place that is faster to read. In cache-aside, first look in cache, then read the source on miss and fill the entry. The main design problem is deciding which old answers can be safely reused.',
    example: '1,000 reads/minute, 90% hit rate, one database fetch per miss',
    result: 'Roughly 100 database fetches per minute for these reads, ignoring refreshes, writes and simultaneous misses.',
    tradeoff: 'A TTL bounds one source of staleness. It does not guarantee consistency. Protect against expiry bursts with staggered TTLs or a shared refresh. Include identity and query parameters in keys when they affect visibility. Avoid caching private responses in a shared cache by accident.',
    task: 'A user edits an application and sees the old status immediately afterward. What would you compare?',
    solution: 'Compare cache key and invalidation behavior, whether a replica is stale, and which consistency the product needs. Consider precise invalidation or an authoritative read after the write.',
    check: ['What is a cache stampede?', 'Many clients rebuild the same expired value concurrently', 'A cache becoming durable storage', 'A database transaction rolling back']
  },
  {
    id: 'sd-cdn', title: 'CDN, origin and cache-control',
    intro: 'A CDN serves eligible content from an edge closer to users. On a miss, it contacts an origin or another cache layer. An edge can reduce latency and origin traffic, but cache policy determines which response one user can safely reuse.',
    example: 'Deploy /assets/app.abc123.js alongside HTML pointing to its URL',
    result: 'The content-hashed file can receive a long lifetime. The HTML needs a separate policy so users can discover newer asset URLs.',
    tradeoff: 'Shared caching is often valuable for versioned public files. A private dashboard needs deliberate headers and cache-key decisions. A purge can help operationally, but propagation and client caches can complicate instant changes.',
    task: 'After deploying a new JS bundle, some users still load old HTML. How do you confirm where the stale response comes from?',
    solution: 'Compare the edge and origin headers, object hashes, cache policy and browser cache. Check whether HTML revalidation and asset retention match the deployment strategy.',
    check: ['Which resource is usually the best candidate for long-lived shared caching?', 'A public content-hashed JavaScript file', 'A personalized account response', 'A secret token response']
  },
  {
    id: 'sd-proxy', title: 'Proxies, load balancers and health checks',
    intro: 'A forward proxy acts on behalf of clients. A reverse proxy receives traffic on behalf of servers. A load balancer chooses among viable backends. Layer 4 typically works with connection addresses and ports, while an HTTP-aware Layer 7 balancer can route using host or path.',
    example: 'Reverse proxy /assets → static service; /api → two app instances',
    result: 'Path routing works at the HTTP layer. An unhealthy app instance can be taken out of the request rotation.',
    tradeoff: 'TLS termination simplifies some routing and changes the trust boundary. Readiness checks decide whether a backend should receive requests. If session state lives in one instance, replacing it can lose that state unless the design handles it.',
    task: 'A server is healthy but overloaded. Would round robin automatically solve it?',
    solution: 'Only if traffic can move to useful spare capacity. Compare request cost and connection duration, test lower load limits or least-connections routing, and measure shared downstream saturation.',
    check: ['Which balancer can route by HTTP path?', 'An HTTP-aware Layer 7 balancer', 'An address-only Layer 4 switch', 'A DNS A record alone']
  },
  {
    id: 'sd-hashing', title: 'Consistent hashing and moving fewer keys',
    intro: 'Simple modulo hashing assigns hash(key) % nodeCount. Changing nodeCount can move many keys. Consistent hashing assigns keys and nodes positions on a ring; a key belongs to the next assigned position in a chosen direction.',
    example: 'Ring nodes at 10, 40 and 80. A new node appears at 60. Keys lie at 25, 55 and 75.',
    result: 'Before: 25→40, 55→80, 75→80. After: only 55 moves, from 80 to 60.',
    tradeoff: 'Virtual nodes spread ownership more evenly, but a popular single key can still overload one owner. Replication, caching and moving partition membership are separate decisions. Measure key and request distributions before assuming even load.',
    task: 'Node 40 disappears. Under the clockwise rule, who takes its old keys in the example after adding 60?',
    solution: 'Node 60 takes the range previously owned by 40 until membership changes again. Keys assigned to other nodes need not move.',
    check: ['Why use consistent hashing with changing server membership?', 'To limit which keys need reassignment', 'To eliminate all hotspots', 'To ensure all reads are strongly consistent']
  },
  {
    id: 'sd-sql', title: 'Relational storage, indexes and ACID',
    intro: 'Relational databases represent records in tables with constraints. Joins combine related data. An index trades storage and write work for faster lookup patterns. Transactions define a group of operations with a clear commit, and isolation determines what concurrent operations may observe.',
    example: 'Reserve inventory and record the corresponding purchase in a single transaction',
    result: 'Both changes commit together, or the transaction aborts. A conditional stock update or locking rule protects stock from concurrent reservations.',
    tradeoff: 'Adding a transaction is not a complete concurrency strategy. Understand constraints, isolation and how operations lock or conflict. An index built for a lookup pattern can speed reads without changing the logical result.',
    task: 'Design a schema ensuring one application entry per candidate and posting.',
    solution: 'Use foreign keys to the candidate and posting records and a composite unique constraint on their IDs. Translate a constraint conflict to the chosen API behavior.',
    check: ['Which layer can enforce uniqueness when two requests insert concurrently?', 'A database unique constraint', 'A browser warning', 'A pre-check alone without shared coordination']
  },
  {
    id: 'sd-nosql', title: 'NoSQL models and access patterns',
    intro: 'NoSQL describes several storage models. Key-value systems make direct key lookups natural. Document systems store records with nested structure. Wide-column and graph designs organize around other query patterns. Ask which reads and writes dominate before choosing one.',
    example: 'Profile preference document by user ID; orders with changing relational reports',
    result: 'Preferences can fit document or key-value storage. Orders often benefit from relational constraints and flexible reporting.',
    tradeoff: 'Duplicating fields can make reads easy but raises write and consistency costs. Different NoSQL systems offer different transaction and durability guarantees. Do not infer them from the category name.',
    task: 'A copied customer name appears in 500 order documents. What changes when the user edits it?',
    solution: 'Decide whether historical orders should retain the original name. Otherwise use an authoritative reference or a process that updates denormalized copies and handles interim staleness.',
    check: ['What is a common cost of duplicating mutable fields to simplify reads?', 'Keeping copies synchronized', 'Indexes become impossible everywhere', 'Duplicate data always gives stronger consistency']
  },
  {
    id: 'sd-replication', title: 'Replication, sharding and replication lag',
    intro: 'Replication maintains copies of the same data, often for availability and reads. Sharding splits records among data owners. A deployment may use both: each shard has its own replicas. The routing or shard key determines where a request goes.',
    example: 'Write a record to the leader, then immediately read from an asynchronous replica',
    result: 'The replica might not yet have the write. Route sensitive follow-up reads to an authoritative source or design a session-consistency solution.',
    tradeoff: 'Synchronous acknowledgments can strengthen durability but increase latency and reduce availability when nodes cannot respond. Sharding introduces cross-shard joins, moves and hotspots. Avoid a partition key whose load is dominated by a single customer without a mitigation.',
    task: 'Your dashboard writes successfully but the next GET from another app server misses the record.',
    solution: 'Trace the read target and replication lag, plus caches and routing. Decide if the application needs read-your-writes and implement at that boundary.',
    check: ['What does a replica contain in this model?', 'A copy of records owned by a shard', 'Only an unrelated subset by definition', 'Only objects cached in the browser']
  },
  {
    id: 'sd-cap', title: 'CAP and behavior during a network partition',
    intro: 'A network partition can isolate parts of a distributed system. Under a partition, keeping all requests available and preserving a single strong view of data cannot both be guaranteed. Analyze the exact operation because business rules may differ between reads and writes.',
    example: 'Two isolated regions each see one remaining seat and both receive a reservation',
    result: 'Accepting both independently risks promising the seat twice. Coordinating through a reachable authority or refusing some writes preserves that invariant.',
    tradeoff: 'A stale profile image may be acceptable while a double booking is not. Specify what consistency means instead of using CAP as a generic performance label. Replication lag outside a partition is another behavior to analyze.',
    task: 'Pick degraded behavior for inventory writes and a product-description read.',
    solution: 'Preserve the stock invariant by routing to the authority or rejecting writes when needed. Serve a known last-good product description if the product owner accepts its freshness bounds.',
    check: ['During a split, how can a seat reservation system enforce one sale when a region cannot reach the authority?', 'Refuse or delay some reservations', 'Let both isolated regions sell the last seat', 'Add a CDN cache for the reservation']
  },
  {
    id: 'sd-objects', title: 'Object storage and file metadata',
    intro: 'Object storage holds byte objects identified by keys. It suits images, documents and exports. A relational database can keep owner, type, status and object-key metadata. This separates file transfer from business data and permissions.',
    example: 'Create authorized upload intent → upload bytes → confirm validation and mark usable',
    result: 'The database can distinguish pending, completed and failed uploads. An incomplete transfer is not treated as an available document.',
    tradeoff: 'Short-lived signed URLs can limit time and scope of access. The service still authorizes the caller before issuance and verifies uploads before treating them as ready. Plan lifecycle cleanup for orphan objects and database references.',
    task: 'The object exists after upload but the confirm API times out. How should retry behave?',
    solution: 'Use an upload identity and idempotent confirmation. Verify the expected object and metadata before marking it available. A cleanup job can find incomplete or abandoned intents.',
    check: ['What belongs in relational metadata for a private file?', 'The owner, status and object key', 'A broadly shared permanent write URL', 'Only a display name with no access information']
  },
  {
    id: 'sd-queues', title: 'Message queues, duplicates and backpressure',
    intro: 'A queue buffers requests for background processing. Producers enqueue work and consumers acknowledge it when done. On at-least-once delivery, a worker can receive a message again if it crashes before acknowledgment.',
    example: '80 jobs arrive per second; surviving workers finish 60 per second for 30 seconds',
    result: 'The backlog grows by about 600 jobs, ignoring retries and timing variance.',
    tradeoff: 'Ack after committing the intended effect. Use a durable deduplication key when repeating the effect is wrong. Measure oldest job age and cap retry amplification. Route repeated failures to a dead-letter flow with ownership and a review policy.',
    task: 'An email job sends the email, then crashes before acknowledging it. How do you reduce duplicate sends?',
    solution: 'Use a stable operation ID and an idempotency mechanism at the side effect boundary when the provider supports it. Document the remaining uncertainty window if it cannot guarantee idempotency.',
    check: ['If work arrives faster than it is completed for a sustained period, what grows?', 'The queue backlog', 'The consumer’s throughput automatically', 'The server-side cache hit rate necessarily']
  },
  {
    id: 'sd-mapreduce', title: 'Map, shuffle and reduce',
    intro: 'Map transforms source records into key/value pairs. Shuffle gathers values with the same key. Reduce combines each group. This model lets separate workers transform independent input, but grouping can move significant data across machines.',
    example: 'Records: Applied, Interview, Applied → (Applied,1), (Interview,1), (Applied,1)',
    result: 'Shuffle groups Applied with [1,1] and Interview with [1]. Reduce adds each list to produce Applied=2 and Interview=1.',
    tradeoff: 'For associative aggregation such as counts, local combining can reduce network traffic. Skew can leave one worker with much more work than others. Adding workers alone cannot fix a hot key that still goes to one reducer.',
    task: '99% of the records share one status. What change could distribute counting safely?',
    solution: 'Aggregate locally before shuffle, or use multiple partial buckets and a final merge of the counts. Verify the aggregation remains correct when partitions are retried.',
    check: ['Which stage brings matching keys together across workers?', 'Shuffle', 'The browser render', 'An HTTP redirect']
  }
];
