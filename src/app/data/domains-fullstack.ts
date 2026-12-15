import { DomainBook } from '../core/models';

export const DOMAINS_FULLSTACK: DomainBook[] = [
  {
    slug: 'fullstack-java',
    editionNumber: 'Vol. 03',
    title: 'Full Stack (Java & Spring Boot)',
    shortTitle: 'Java Full Stack',
    category: 'Full Stack',
    sprintHours: 4.0,
    tagline:
      'Deep-dive JVM heap & GC, Spring Boot IoC/MVC lifecycle, Java concurrency, Hibernate N+1 optimization, and REST architecture.',
    targetRoles: ['Java Backend Engineer', 'Full Stack Java Developer', 'Spring Boot Engineer', 'Enterprise SDE'],
    coverImage: '/src/assets/images/cover_distributed_systems_1797277882840.jpg',
    coverPattern: 'java-layers',
    chapters: [
      {
        id: 'jvm-concurrency',
        number: '01',
        title: 'JVM Memory Model, Garbage Collection & Java Concurrency',
        estimatedMinutes: 80,
        mentalModel:
          'Java’s generational hypothesis assumes most objects die young—Eden collects rapidly, survivors promote to Old Gen, and modern collectors (G1/ZGC) trade throughput for predictable pauses.',
        interviewerFocus:
          'Heap vs. Stack, HashMap internals (equals/hashCode + Java 8 Red-Black tree buckets), volatile vs. synchronized, ConcurrentHashMap, and Java 21 Virtual Threads.',
        diagram: {
          id: 'java-jvm-gc',
          title: 'JVM Generational Heap & GC Lifecycle',
          subtitle: 'Increase allocation rate and compare Classic Parallel GC against Generational ZGC / G1.',
          modes: [
            { label: 'Parallel / Classic GC', description: 'High throughput, but Old Gen compaction causes longer STW pauses.' },
            { label: 'Generational ZGC / G1', description: 'Concurrent marking & region evacuation keeps p99 latency sub-10ms.' },
          ],
          slider: { label: 'Object allocation rate', unit: 'MB/s', min: 40, max: 600, step: 20, defaultValue: 180 },
          nodes: [
            { id: 'stack', label: 'Thread Stacks', sublabel: 'Frames & local refs', x: 24, y: 120, width: 130, height: 74, kind: 'client' },
            { id: 'eden', label: 'Young: Eden', sublabel: 'Fast TLAB alloc', x: 184, y: 120, width: 130, height: 74, kind: 'compute' },
            { id: 'surv', label: 'Survivor S0/S1', sublabel: 'Minor GC age copy', x: 344, y: 120, width: 134, height: 74, kind: 'service' },
            { id: 'old', label: 'Old Generation', sublabel: 'Long-lived objects', x: 508, y: 120, width: 146, height: 74, kind: 'data' },
            { id: 'meta', label: 'Metaspace', sublabel: 'Class metadata (native)', x: 266, y: 242, width: 158, height: 64, kind: 'layer' },
          ],
          edges: [
            { id: 'j1', from: 'stack', to: 'eden', label: 'new Object()', activeInSteps: [0, 1] },
            { id: 'j2', from: 'eden', to: 'surv', label: 'Minor GC', activeInSteps: [1, 2] },
            { id: 'j3', from: 'surv', to: 'old', label: 'Tenured promote', activeInSteps: [2, 3] },
            { id: 'j4', from: 'meta', to: 'eden', label: 'Classloader', activeInSteps: [0] },
          ],
          steps: [
            {
              title: '1. Thread Stack & TLAB Allocation',
              summary: 'Each thread owns a private Stack for primitives and object references, while objects allocate lock-free in Eden via Thread-Local Allocation Buffers (TLAB).',
              activeNodeIds: ['stack', 'eden', 'meta'],
              highlightMetricNote: 'Metaspace replaced PermGen in Java 8 and resides in native memory.',
            },
            {
              title: '2. Minor GC in Young Generation',
              summary: 'When Eden fills, Minor GC traces reachable objects from GC Roots (stacks, static fields) and copies survivors to S0/S1, sweeping short-lived request objects.',
              activeNodeIds: ['eden', 'surv'],
              highlightMetricNote: '90%+ of HTTP request DTOs die young inside Eden.',
            },
            {
              title: '3. Promotion to Old Generation',
              summary: 'Objects surviving multiple GC cycles promote to Old Gen. Unbounded static caches or unclosed ThreadLocals leak here until OutOfMemoryError fires.',
              activeNodeIds: ['surv', 'old'],
              highlightMetricNote: 'Use heap dumps (jmap / MAT) to locate GC Root retention paths.',
            },
            {
              title: '4. Concurrent Collection (G1 / ZGC)',
              summary: 'G1 partitions the heap into regions and evacuates garbage-richest regions first; Generational ZGC achieves sub-millisecond pauses on multi-GB heaps.',
              activeNodeIds: ['old'],
              highlightMetricNote: 'Tune GC pause goals instead of disabling GC ergonomics prematurely.',
            },
          ],
        },
        concepts: [
          {
            heading: 'HashMap Internals & equals()/hashCode()',
            body: 'HashMap hashes keys into an array of buckets. Collisions chain in a linked list—and since Java 8, buckets exceeding 8 items (table ≥ 64) treeify into a Red-Black Tree for O(log n) worst-case lookup. Equal objects MUST produce equal hashCodes.',
            keyTakeaway: 'Never mutate a key’s fields after inserting into a HashMap; always override equals() and hashCode() together.',
          },
          {
            heading: 'volatile vs. synchronized vs. ConcurrentHashMap',
            body: 'volatile guarantees cross-thread visibility and ordering, NOT atomicity for count++. synchronized enforces both mutual exclusion and visibility. ConcurrentHashMap uses lock-free CAS for empty slots and per-bucket locking for collisions.',
            keyTakeaway: 'Use AtomicInteger for counters, ConcurrentHashMap for shared maps, and Java 21 Virtual Threads for blocking I/O.',
          },
        ],
        comparisonTitle: 'Platform Threads vs. Java 21 Virtual Threads',
        comparisonHeaders: ['Platform Threads', 'Java 21 Virtual Threads', 'Interview Rule'],
        comparisonRows: [
          { dimension: 'OS Mapping', optionA: '1:1 with heavyweight OS threads (~1 MB)', optionB: 'M:N lightweight JVM-managed threads', interviewRule: 'Virtual threads scale to 100k+ concurrent I/O waits.' },
          { dimension: 'Best workload', optionA: 'CPU-heavy parallel computation', optionB: 'I/O-bound REST / JDBC microservices', interviewRule: 'Avoid pinning carrier threads inside synchronized I/O.' },
          { dimension: 'Pooling', optionA: 'Reuse via ExecutorService pools', optionB: 'Create new virtual thread per task (never pool)', interviewRule: 'Use ReentrantLock instead of synchronized around I/O.' },
        ],
        codeBlueprint: {
          title: 'Immutable Record + Virtual Thread Fan-Out (Java 21)',
          language: 'java',
          snippet: `public record OrderSummary(String id, long totalCents) {}

try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
    Future<OrderSummary> f1 = executor.submit(() -> orderClient.fetch(id));
    Future<String> f2 = executor.submit(() -> inventoryClient.status(id));
    return combine(f1.get(), f2.get());
}`,
          explanation: 'Records auto-generate immutable equals/hashCode, while virtual threads run concurrent blocking calls cleanly without reactive complexity.',
        },
        pitfalls: [
          'Thinking volatile makes count++ atomic (use AtomicInteger).',
          'Concatenating Strings inside tight loops instead of using StringBuilder.',
        ],
        quiz: [
          {
            id: 'java-c1-q1',
            domainSlug: 'fullstack-java',
            chapterId: 'jvm-concurrency',
            difficulty: 'Foundational',
            prompt: 'Two threads each execute count++ 10,000 times on a shared volatile int count. What is the result?',
            options: [
              'Always 20,000 because volatile is atomic',
              'Potentially less than 20,000 because volatile guarantees visibility, not atomicity of read-modify-write',
              'Throws ConcurrentModificationException',
              'Deadlocks immediately',
            ],
            correctIndex: 1,
            rationale: 'count++ performs read, increment, and write separately; use AtomicInteger or synchronized for atomicity.',
          },
          {
            id: 'java-c1-q2',
            domainSlug: 'fullstack-java',
            chapterId: 'jvm-concurrency',
            difficulty: 'Applied',
            prompt: 'In Java 8+, what happens when > 8 keys collide in one HashMap bucket (capacity ≥ 64)?',
            options: [
              'Inserts fail with IllegalStateException',
              'The bucket converts from a linked list to a Red-Black Tree for O(log n) worst-case lookup',
              'The bucket turns into an ArrayList',
              'Old keys are evicted LRU-style',
            ],
            correctIndex: 1,
            rationale: 'Treeification protects HashMap from O(n) degradation during heavy hash collisions.',
          },
          {
            id: 'java-c1-q3',
            domainSlug: 'fullstack-java',
            chapterId: 'jvm-concurrency',
            difficulty: 'Applied',
            prompt: 'Overriding equals() without overriding hashCode() causes what bug in a HashSet?',
            options: [
              'Compilation error',
              'Logically equal objects get different identity hashCodes, land in separate buckets, and create duplicates',
              'HashSet silently switches to linear scan',
              'GC refuses to collect the set',
            ],
            correctIndex: 1,
            rationale: 'HashSet checks hashCode() first to pick a bucket; equal objects must share the same hashCode.',
          },
          {
            id: 'java-c1-q4',
            domainSlug: 'fullstack-java',
            chapterId: 'jvm-concurrency',
            difficulty: 'System Design',
            prompt: 'Where do Java 21 Virtual Threads deliver the largest performance win?',
            options: [
              'Pure CPU-bound matrix multiplication',
              'High-concurrency I/O-bound microservices waiting on JDBC/HTTP calls',
              'Eliminating garbage collection completely',
              'Replacing javac bytecode compilation',
            ],
            correctIndex: 1,
            rationale: 'Virtual threads unmount cleanly during blocking I/O, scaling synchronous code to massive concurrency.',
          },
        ],
        vivaPrompts: [
          {
            id: 'java-c1-v1',
            question: 'How does ConcurrentHashMap stay thread-safe without locking the whole map?',
            modelAnswer:
              'Java 8+ ConcurrentHashMap uses lock-free CAS to insert into empty buckets and synchronizes solely on the head node of the colliding bucket during updates, while reads remain largely lock-free via volatile references.',
            likelyFollowUp: 'Why does ConcurrentHashMap reject null keys and values?',
          },
          {
            id: 'java-c1-v2',
            question: 'How do you investigate a Java microservice crashing with OutOfMemoryError?',
            modelAnswer:
              'Identify whether it is Heap Space or Metaspace, capture a heap dump via -XX:+HeapDumpOnOutOfMemoryError, analyze the Dominator Tree in Eclipse MAT to trace GC Roots retaining objects (static caches, unclosed streams, ThreadLocals), and inspect GC logs.',
            likelyFollowUp: 'What causes a memory leak in a garbage-collected language like Java?',
          },
        ],
      },
      {
        id: 'spring-boot-architecture',
        number: '02',
        title: 'Spring Boot Internals, IoC/DI, Security & REST Lifecycle',
        estimatedMinutes: 80,
        mentalModel:
          'Spring Boot manages singleton beans via Dependency Injection, weaves @Transactional and @Cacheable via dynamic AOP proxies, and dispatches HTTP requests through Security FilterChain -> DispatcherServlet.',
        interviewerFocus:
          'Constructor vs. field injection, @Transactional self-invocation bug, default rollback exceptions, Filter vs. Interceptor, and keeping DB transactions short.',
        diagram: {
          id: 'java-spring-flow',
          title: 'Spring Boot HTTP Request Execution Pipeline',
          subtitle: 'Simulate traffic surges on Tomcat 200 OS threads vs. Spring Boot Virtual Threads.',
          modes: [
            { label: 'Tomcat 200 OS Threads', description: 'Classic servlet worker pool; slow I/O saturates threads.' },
            { label: 'Virtual Threads Enabled', description: 'spring.threads.virtual.enabled=true unmounts workers on JDBC waits.' },
          ],
          slider: { label: 'Incoming API traffic', unit: 'req/s', min: 100, max: 2400, step: 100, defaultValue: 500 },
          nodes: [
            { id: 'filter', label: 'Security FilterChain', sublabel: 'JWT / CORS / AuthN', x: 22, y: 120, width: 138, height: 74, kind: 'security' },
            { id: 'disp', label: 'DispatcherServlet', sublabel: 'HandlerMapping', x: 188, y: 120, width: 136, height: 74, kind: 'service' },
            { id: 'ctrl', label: '@RestController', sublabel: '@Valid DTO -> JSON', x: 354, y: 120, width: 136, height: 74, kind: 'compute' },
            { id: 'svc', label: '@Service Proxy', sublabel: '@Transactional AOP', x: 520, y: 120, width: 136, height: 74, kind: 'layer' },
            { id: 'repo', label: 'JPA + HikariCP', sublabel: 'Pooled SQL conn', x: 274, y: 242, width: 158, height: 64, kind: 'data' },
          ],
          edges: [
            { id: 'sp1', from: 'filter', to: 'disp', label: 'Authenticated', activeInSteps: [0, 1] },
            { id: 'sp2', from: 'disp', to: 'ctrl', label: 'Jackson bind', activeInSteps: [1, 2] },
            { id: 'sp3', from: 'ctrl', to: 'svc', label: 'AOP proxy call', activeInSteps: [2, 3] },
            { id: 'sp4', from: 'svc', to: 'repo', label: 'Tx commit', activeInSteps: [3] },
          ],
          steps: [
            {
              title: '1. Spring Security FilterChain',
              summary: 'Servlet Filters run before DispatcherServlet, verifying JWTs and populating SecurityContextHolder so unauthorized callers get 401/403 early.',
              activeNodeIds: ['filter'],
              highlightMetricNote: 'Filters live at the Servlet level; Interceptors live inside Spring MVC.',
            },
            {
              title: '2. DispatcherServlet & DTO Validation',
              summary: 'HandlerMapping routes to @RestController; Jackson binds JSON into immutable DTOs validated with @Valid—never expose JPA @Entity classes directly.',
              activeNodeIds: ['filter', 'disp', 'ctrl'],
              highlightMetricNote: 'Use @RestControllerAdvice for centralized ProblemDetail error responses.',
            },
            {
              title: '3. Dynamic AOP Proxy & @Transactional',
              summary: 'External calls cross the CGLIB proxy which opens a DB transaction and rolls back on RuntimeExceptions. Self-invocation (this.method()) bypasses the proxy completely!',
              activeNodeIds: ['ctrl', 'svc'],
              highlightMetricNote: 'Self-invocation silently skips @Transactional, @Async, and @Cacheable.',
            },
            {
              title: '4. Repository & HikariCP Connection Pool',
              summary: 'Borrow a connection from HikariCP (default size 10), execute SQL, and commit fast. Never run external HTTP calls inside @Transactional.',
              activeNodeIds: ['svc', 'repo'],
              highlightMetricNote: 'Slow external calls inside @Transactional starve the entire DB pool.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Why Constructor Injection Wins',
            body: 'Constructor injection enforces immutable final fields, allows zero-Spring plain JUnit testing, guarantees complete object initialization, and detects circular dependencies immediately at startup.',
            keyTakeaway: 'Always default to constructor injection over @Autowired field injection.',
          },
          {
            heading: 'The @Transactional Self-Invocation Trap',
            body: 'Spring AOP intercepts calls entering an outer proxy wrapper. Calling this.saveInternal() inside the same class stays inside the raw target object, bypassing the proxy so transaction rules do not execute.',
            keyTakeaway: 'Move transactional boundaries to a separate injected bean or annotate the public entry method.',
          },
        ],
        comparisonTitle: 'Spring Core Patterns',
        comparisonHeaders: ['Runtime Behavior', 'Design Constraint', 'Interview Trap'],
        comparisonRows: [
          { dimension: 'Singleton Bean', optionA: '1 shared instance per ApplicationContext', optionB: 'Must be strictly stateless', interviewRule: 'Mutable fields leak state across concurrent users!' },
          { dimension: 'Filter vs. Interceptor', optionA: 'Filter: Servlet container (Security/CORS)', optionB: 'Interceptor: Spring MVC (controller metadata)', interviewRule: 'Filters execute before DispatcherServlet.' },
          { dimension: '@Transactional rollback', optionA: 'Rolls back on RuntimeException & Error', optionB: 'Commits on checked Exceptions by default', interviewRule: 'Add rollbackFor = Exception.class when needed.' },
        ],
        codeBlueprint: {
          title: 'Constructor-Injected Spring Boot REST Controller',
          language: 'java',
          snippet: `@RestController
@RequestMapping("/api/v1/orders")
public class OrderController {
    private final OrderService orderService;
    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public ResponseEntity<OrderDto> create(@Valid @RequestBody CreateOrderReq req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(orderService.placeOrder(req));
    }
}`,
          explanation: 'Clean DTO boundary, constructor injection, @Valid input enforcement, and semantic 201 Created response.',
        },
        pitfalls: [
          'Calling slow third-party HTTP APIs inside a @Transactional method, exhausting HikariCP connections.',
          'Exposing raw JPA entities directly from REST endpoints (mass-assignment + lazy serialization bugs).',
        ],
        quiz: [
          {
            id: 'java-c2-q1',
            domainSlug: 'fullstack-java',
            chapterId: 'spring-boot-architecture',
            difficulty: 'Applied',
            prompt: 'Method A calls this.methodB() in the same Spring @Service class, where methodB has @Transactional(REQUIRES_NEW). What happens?',
            options: [
              'A new nested DB transaction opens',
              'The annotation is ignored because self-invocation bypasses the Spring AOP proxy',
              'Spring fails to boot',
              'HikariCP doubles its pool size',
            ],
            correctIndex: 1,
            rationale: 'AOP proxies only intercept calls passing through the proxy boundary from another bean.',
          },
          {
            id: 'java-c2-q2',
            domainSlug: 'fullstack-java',
            chapterId: 'spring-boot-architecture',
            difficulty: 'Foundational',
            prompt: 'Why is constructor injection preferred over @Autowired field injection?',
            options: [
              'It makes beans prototype-scoped',
              'It enables final immutable fields, fast unit tests without Spring context, and fail-fast circular dependency checks',
              'Field injection cannot inject repositories',
              'It skips JSON serialization',
            ],
            correctIndex: 1,
            rationale: 'Constructor injection cleanly communicates mandatory dependencies and keeps business classes plain Java.',
          },
          {
            id: 'java-c2-q3',
            domainSlug: 'fullstack-java',
            chapterId: 'spring-boot-architecture',
            difficulty: 'Applied',
            prompt: 'What happens by default if a @Transactional Spring method throws a checked IOException?',
            options: [
              'Spring rolls back automatically',
              'Spring commits unless rollbackFor = Exception.class (or IOException.class) is specified',
              'Spring retries 3 times',
              'The JVM exits',
            ],
            correctIndex: 1,
            rationale: 'Default Spring rollback rules trigger only on unchecked RuntimeExceptions and Errors.',
          },
          {
            id: 'java-c2-q4',
            domainSlug: 'fullstack-java',
            chapterId: 'spring-boot-architecture',
            difficulty: 'System Design',
            prompt: 'Why is making an external payment HTTP request inside @Transactional dangerous under load?',
            options: [
              'Jackson fails inside transactions',
              'Holding a HikariCP DB connection idle across network latency exhausts the pool and cascades failures',
              'Spring Security blocks outbound HTTP',
              'It disables Hibernate L1 cache',
            ],
            correctIndex: 1,
            rationale: 'Keep DB transactions minimal and use the Transactional Outbox pattern for external side effects.',
          },
        ],
        vivaPrompts: [
          {
            id: 'java-c2-v1',
            question: 'How does Spring Boot Auto-Configuration work?',
            modelAnswer:
              '@EnableAutoConfiguration loads candidate classes from AutoConfiguration.imports and evaluates @Conditional annotations like @ConditionalOnClass and @ConditionalOnMissingBean, wiring sensible defaults (like HikariCP DataSource) only when dependencies are present and you haven’t supplied your own bean.',
            likelyFollowUp: 'How can you inspect which auto-configurations matched on startup?',
          },
          {
            id: 'java-c2-v2',
            question: 'Why return DTOs instead of JPA Entities from Spring controllers?',
            modelAnswer:
              'DTOs decouple API schemas from DB tables, prevent mass-assignment attacks (e.g. injecting role=ADMIN), avoid accidental N+1 lazy-loading during JSON serialization, and keep internal columns like password hashes private.',
            likelyFollowUp: 'Where do you map between Entities and DTOs—MapStruct or manual mappers?',
          },
        ],
      },
      {
        id: 'hibernate-jpa-performance',
        number: '03',
        title: 'Hibernate/JPA, Transactions, N+1 Problem & Caching',
        estimatedMinutes: 80,
        mentalModel:
          'ORMs still execute SQL—profile queries, eliminate N+1 lazy loops with JOIN FETCH / @EntityGraph, disable OSIV, and pick Optimistic vs. Pessimistic locking deliberately.',
        interviewerFocus:
          'N+1 select problem, Lazy vs. Eager fetching, Optimistic (@Version) vs. Pessimistic locking, pagination with JOIN FETCH, and disabling open-in-view.',
        diagram: {
          id: 'java-jpa-n1',
          title: 'Hibernate N+1 Query Storm vs. JOIN FETCH',
          subtitle: 'Scale fetched order count to compare Lazy Loop SQL round-trips against a single JOIN FETCH.',
          modes: [
            { label: 'Lazy Loop (N+1 Bug)', description: '1 query for orders + N hidden SELECTs for line items.' },
            { label: 'JOIN FETCH / EntityGraph', description: 'Single SQL JOIN fetches parent and children deterministically.' },
          ],
          slider: { label: 'Orders per page', unit: 'rows', min: 5, max: 100, step: 5, defaultValue: 40 },
          nodes: [
            { id: 'svc', label: 'OrderService', sublabel: 'findRecentOrders()', x: 24, y: 120, width: 132, height: 74, kind: 'service' },
            { id: 'ctx', label: 'Persistence Context', sublabel: 'L1 Entity Cache', x: 192, y: 120, width: 142, height: 74, kind: 'compute' },
            { id: 'sql', label: 'SQL Generator', sublabel: 'JOIN FETCH / Batch', x: 368, y: 120, width: 136, height: 74, kind: 'layer' },
            { id: 'pg', label: 'PostgreSQL DB', sublabel: 'B-Tree + MVCC', x: 536, y: 120, width: 124, height: 74, kind: 'data' },
          ],
          edges: [
            { id: 'h1', from: 'svc', to: 'ctx', label: 'Entity lookup', activeInSteps: [0, 1] },
            { id: 'h2', from: 'ctx', to: 'sql', label: 'Query plan', activeInSteps: [1, 2] },
            { id: 'h3', from: 'sql', to: 'pg', label: '1 vs N+1 SQL', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Persistence Context (L1 Cache)',
              summary: 'Every transaction owns an L1 cache tracking managed entities for automatic dirty-checking and identity guarantees.',
              activeNodeIds: ['svc', 'ctx'],
              highlightMetricNote: 'Dirty checking auto-flushes modified managed entities at commit.',
            },
            {
              title: '2. The N+1 Lazy Loop',
              summary: 'Loading 40 orders executes 1 SQL query; reading order.getItems() inside a loop silently fires 40 extra SQL round-trips.',
              activeNodeIds: ['ctx', 'sql'],
              highlightMetricNote: 'Never flip associations globally to FetchType.EAGER.',
            },
            {
              title: '3. JOIN FETCH & DTO Projections',
              summary: 'Use @EntityGraph / JOIN FETCH per query or read-only DTO projections. When paginating collections, paginate IDs first then JOIN FETCH by IN (:ids).',
              activeNodeIds: ['sql', 'pg'],
              highlightMetricNote: 'JOIN FETCH + Pageable on @OneToMany triggers in-memory pagination!',
            },
            {
              title: '4. Optimistic vs. Pessimistic Locking',
              summary: 'Use @Version optimistic locking for web CRUD; use SELECT FOR UPDATE pessimistic locking for high-contention balance/inventory decrements.',
              activeNodeIds: ['pg'],
              highlightMetricNote: 'Disable spring.jpa.open-in-view in production microservices.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Optimistic (@Version) vs. Pessimistic Locking',
            body: 'Optimistic locking checks WHERE id = ? AND version = old_v during UPDATE and throws OptimisticLockException on conflict—zero read locks. Pessimistic locking executes SELECT ... FOR UPDATE to block concurrent writers immediately.',
            keyTakeaway: 'Optimistic for low contention; Pessimistic (or atomic SQL update) for hot inventory/wallet rows.',
          },
          {
            heading: 'ACID Isolation Levels',
            body: 'Read Committed prevents dirty reads. Repeatable Read prevents non-repeatable reads (and phantoms under Postgres MVCC). Serializable guarantees strict serial equivalence at higher retry cost.',
            keyTakeaway: 'Memorize the anomaly ladder: Dirty Read -> Non-Repeatable Read -> Phantom Read.',
          },
        ],
        comparisonTitle: 'JPA Optimization Trade-offs',
        comparisonHeaders: ['Advantage', 'Watch Out', 'Interview Rule'],
        comparisonRows: [
          { dimension: 'JOIN FETCH / @EntityGraph', optionA: '1 SQL query eliminates N+1', optionB: 'Do not pair directly with Pageable on collections', interviewRule: 'Paginate IDs first, then fetch children.' },
          { dimension: 'DTO Projection', optionA: 'Minimal columns + skips dirty checking', optionB: 'Read-only (unmanaged)', interviewRule: 'Fastest approach for REST GET endpoints.' },
          { dimension: 'Optimistic @Version', optionA: 'No long DB locks', optionB: 'Requires caller retry on conflict', interviewRule: 'Default choice for standard CRUD.' },
        ],
        codeBlueprint: {
          title: 'Fixing N+1 with @EntityGraph + Optimistic @Version',
          language: 'java',
          snippet: `public interface OrderRepository extends JpaRepository<Order, Long> {
    @EntityGraph(attributePaths = {"items", "customer"})
    List<Order> findTop20ByStatusOrderByCreatedAtDesc(OrderStatus status);
}

@Entity
public class InventoryItem {
    @Id private Long id;
    private int availableQty;
    @Version private long version;
}`,
          explanation: '@EntityGraph joins items and customer in one query; @Version protects stock counts from lost updates.',
        },
        pitfalls: [
          'Changing @OneToMany to FetchType.EAGER globally, causing Cartesian explosions across every query.',
          'Leaving spring.jpa.open-in-view=true enabled, holding DB connections open during JSON serialization.',
        ],
        quiz: [
          {
            id: 'java-c3-q1',
            domainSlug: 'fullstack-java',
            chapterId: 'hibernate-jpa-performance',
            difficulty: 'Foundational',
            prompt: 'What causes the Hibernate N+1 query problem?',
            options: [
              'Having multiple foreign keys on a table',
              'Executing 1 query for N parents followed by N separate lazy SQL queries when iterating over a child relation',
              'Opening N+1 HikariCP connections',
              'Using UUID primary keys',
            ],
            correctIndex: 1,
            rationale: 'Lazy collections query on first access per entity unless fetched upfront with JOIN FETCH or @EntityGraph.',
          },
          {
            id: 'java-c3-q2',
            domainSlug: 'fullstack-java',
            chapterId: 'hibernate-jpa-performance',
            difficulty: 'Applied',
            prompt: 'How does JPA @Version implement Optimistic Locking?',
            options: [
              'Locks the whole table on SELECT',
              'Checks the version in UPDATE WHERE clause and throws OptimisticLockException if 0 rows match',
              'Serializes all HTTP threads',
              'Caches rows in Redis',
            ],
            correctIndex: 1,
            rationale: 'Concurrent modifications increment version, causing stale writers to fail cleanly without holding read locks.',
          },
          {
            id: 'java-c3-q3',
            domainSlug: 'fullstack-java',
            chapterId: 'hibernate-jpa-performance',
            difficulty: 'Applied',
            prompt: 'Why should spring.jpa.open-in-view be disabled in high-load APIs?',
            options: [
              'It blocks Swagger UI',
              'It keeps DB connections open through JSON rendering and masks hidden lazy queries',
              'It breaks @Transactional',
              'It forces sequential execution',
            ],
            correctIndex: 1,
            rationale: 'Disabling OSIV forces explicit fetching inside services and releases HikariCP connections promptly.',
          },
          {
            id: 'java-c3-q4',
            domainSlug: 'fullstack-java',
            chapterId: 'hibernate-jpa-performance',
            difficulty: 'System Design',
            prompt: 'Combining JOIN FETCH on a @OneToMany collection with Pageable causes what subtle Hibernate issue?',
            options: [
              'Drops the WHERE filter',
              'Loads ALL rows into JVM memory and paginates in-memory (HHH90003004)',
              'Disables SQL indexes',
              'Resets @Version to 0',
            ],
            correctIndex: 1,
            rationale: 'SQL LIMIT applies to joined child rows, not distinct parents; paginate parent IDs first instead.',
          },
        ],
        vivaPrompts: [
          {
            id: 'java-c3-v1',
            question: 'Name three ways to resolve an N+1 query issue in Spring Data JPA.',
            modelAnswer:
              'Use JPQL JOIN FETCH or @EntityGraph for single-query fetching, use constructor/interface DTO projections for read-only views, and for paginated collections paginate parent IDs first followed by an IN (:ids) fetch or @BatchSize.',
            likelyFollowUp: 'When would you skip Hibernate and use JdbcTemplate or jOOQ directly?',
          },
          {
            id: 'java-c3-v2',
            question: 'When should you pick Pessimistic Locking over Optimistic Locking?',
            modelAnswer:
              'When contention on a single row is very high—like flash-sale inventory or hot wallet ledgers—where optimistic retries would constantly fail and waste work. SELECT FOR UPDATE queues writers cleanly on the database row lock.',
            likelyFollowUp: 'How do you prevent deadlocks when locking two bank accounts in a transfer?',
          },
        ],
      },
    ],
  },
  {
    slug: 'fullstack-js',
    editionNumber: 'Vol. 04',
    title: 'Full Stack (TypeScript, Web & Node.js)',
    shortTitle: 'JS/TS Full Stack',
    category: 'Full Stack',
    sprintHours: 3.0,
    tagline:
      'Master the JS Event Loop, microtasks, SSR hydration, Core Web Vitals, Node.js async I/O, and SQL B-Tree indexing.',
    targetRoles: ['Full Stack JS Engineer', 'Frontend Engineer', 'Node.js Backend Dev', 'Product Engineer'],
    coverPattern: 'event-loop',
    chapters: [
      {
        id: 'js-event-loop',
        number: '01',
        title: 'JavaScript Event Loop, Microtasks & Browser Rendering',
        estimatedMinutes: 55,
        mentalModel:
          'JavaScript executes synchronously to completion, drains ALL Microtasks (Promises) next, and only then paints at 60fps or executes one Macrotask (setTimeout).',
        interviewerFocus:
          'Console output order puzzles, closures, debounce vs. throttle, Promise.all vs. allSettled, and how single-threaded Node.js scales I/O via libuv.',
        diagram: {
          id: 'js-event-loop',
          title: 'Event Loop, Microtasks & 60fps Frame Budget',
          subtitle: 'Adjust synchronous JS task duration to observe when work above 16.6ms causes frame drops.',
          modes: [
            { label: 'Macrotask Focus', description: 'Timers and I/O callbacks execute one per event loop tick.' },
            { label: 'Microtask Drain', description: 'Promise callbacks drain completely before paint or timers.' },
          ],
          slider: { label: 'Synchronous task time', unit: 'ms', min: 4, max: 100, step: 4, defaultValue: 12 },
          nodes: [
            { id: 'stack', label: 'Call Stack', sublabel: 'Sync JS execution', x: 24, y: 120, width: 132, height: 74, kind: 'compute' },
            { id: 'webapi', label: 'Web APIs / libuv', sublabel: 'Timers & Async I/O', x: 192, y: 120, width: 140, height: 74, kind: 'service' },
            { id: 'micro', label: 'Microtask Queue', sublabel: 'Promise.then / await', x: 368, y: 74, width: 140, height: 64, kind: 'security' },
            { id: 'macro', label: 'Macrotask Queue', sublabel: 'setTimeout / clicks', x: 368, y: 176, width: 140, height: 64, kind: 'data' },
            { id: 'paint', label: 'Render & Paint', sublabel: '16.6ms frame window', x: 540, y: 120, width: 120, height: 74, kind: 'layer' },
          ],
          edges: [
            { id: 'el1', from: 'stack', to: 'webapi', label: 'Offload I/O', activeInSteps: [0, 1] },
            { id: 'el2', from: 'webapi', to: 'micro', label: 'Resolve Promise', activeInSteps: [1, 2] },
            { id: 'el3', from: 'webapi', to: 'macro', label: 'Timer ready', activeInSteps: [1, 3] },
            { id: 'el4', from: 'micro', to: 'paint', label: 'Drain all first', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Call Stack Runs to Completion',
              summary: 'Running JS is never preempted mid-function; blocking loops stall UI rendering or every connected Node.js user.',
              activeNodeIds: ['stack'],
              highlightMetricNote: 'Move heavy CPU loops to Web Workers or Node Worker Threads.',
            },
            {
              title: '2. Async I/O via Web APIs / libuv',
              summary: 'Network sockets and timers run outside the JS thread via epoll/kqueue, waking the event loop only when bytes arrive.',
              activeNodeIds: ['stack', 'webapi'],
              highlightMetricNote: 'Non-blocking OS sockets power Node’s high I/O concurrency.',
            },
            {
              title: '3. Microtask Queue Drains Completely',
              summary: 'Every Promise.then / async-await continuation executes before the browser paints or picks a setTimeout callback.',
              activeNodeIds: ['micro'],
              highlightMetricNote: 'setTimeout(fn, 0) always runs AFTER Promise.resolve().then().',
            },
            {
              title: '4. Paint & Next Macrotask',
              summary: 'At ~60Hz (16.6ms), the browser runs requestAnimationFrame -> Layout -> Paint, then dequeues the next Macrotask.',
              activeNodeIds: ['macro', 'paint'],
              highlightMetricNote: 'Keep interaction tasks < 16ms for 60fps smoothness.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Debounce vs. Throttle',
            body: 'Debounce delays execution until events stop firing for X ms (search boxes). Throttle enforces at most one call every X ms during continuous events (scroll/resize).',
            keyTakeaway: 'Practice writing a 6-line closure debounce cleanly from memory.',
          },
          {
            heading: 'Promise Combinators',
            body: 'Promise.all fails fast on the first rejection; Promise.allSettled waits for every task so partial dashboards degrade gracefully; Promise.race settles on the first completion (useful for timeouts with AbortController).',
            keyTakeaway: 'Never await independent network calls sequentially inside a for-loop.',
          },
        ],
        comparisonTitle: 'Promise Combinators',
        comparisonHeaders: ['Failure Behavior', 'Use Case', 'Interview Takeaway'],
        comparisonRows: [
          { dimension: 'Promise.all', optionA: 'Rejects immediately on first error', optionB: 'All-or-nothing parallel fetches', interviewRule: 'Best when all inputs are mandatory.' },
          { dimension: 'Promise.allSettled', optionA: 'Never short-circuits; returns statuses', optionB: 'Resilient multi-widget pages', interviewRule: 'Shows partial data when one API fails.' },
          { dimension: 'Promise.race', optionA: 'First settled wins (resolve or reject)', optionB: 'Request timeout wrapper', interviewRule: 'Pair with AbortController to cancel losers.' },
        ],
        codeBlueprint: {
          title: 'Event Loop Order & TypeScript Debounce',
          language: 'typescript',
          snippet: `console.log('1');
setTimeout(() => console.log('4'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('2'); // Prints: 1 -> 2 -> 3 -> 4

export function debounce<T extends (...args: unknown[]) => void>(fn: T, ms: number) {
  let id: ReturnType<typeof setTimeout> | undefined;
  return (...args: Parameters<T>) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...args), ms);
  };
}`,
          explanation: 'Microtasks always drain immediately after synchronous code, ahead of macrotasks.',
        },
        pitfalls: [
          'Running synchronous CPU work (crypto/bcrypt sync, huge JSON.parse) on Node’s main event loop.',
          'Using await inside a loop for independent requests instead of Promise.all().',
        ],
        quiz: [
          {
            id: 'js-c1-q1',
            domainSlug: 'fullstack-js',
            chapterId: 'js-event-loop',
            difficulty: 'Foundational',
            prompt: 'What is the output order of: log("A"); setTimeout(()=>log("B"),0); Promise.resolve().then(()=>log("C")); log("D"); ?',
            options: ['A, B, C, D', 'A, D, C, B', 'A, D, B, C', 'C, A, D, B'],
            correctIndex: 1,
            rationale: 'Sync (A, D) runs first, then Microtask (C), then Macrotask (B).',
          },
          {
            id: 'js-c1-q2',
            domainSlug: 'fullstack-js',
            chapterId: 'js-event-loop',
            difficulty: 'Applied',
            prompt: 'How does single-threaded Node.js serve 10,000 concurrent HTTP connections?',
            options: [
              'Compiles JS into multi-threaded Java',
              'Non-blocking OS socket multiplexing (epoll/kqueue via libuv) wakes the JS thread only when I/O completes',
              'Drops idle connections every second',
              'Runs Promises on separate CPU cores automatically',
            ],
            correctIndex: 1,
            rationale: 'I/O wait time never blocks the JS thread.',
          },
          {
            id: 'js-c1-q3',
            domainSlug: 'fullstack-js',
            chapterId: 'js-event-loop',
            difficulty: 'Applied',
            prompt: 'Which pattern fires an autocomplete API only after the user stops typing for 300ms?',
            options: ['Throttle', 'Debounce', 'Currying', 'Promise.race'],
            correctIndex: 1,
            rationale: 'Debounce resets the timer on each keystroke until quiet.',
          },
          {
            id: 'js-c1-q4',
            domainSlug: 'fullstack-js',
            chapterId: 'js-event-loop',
            difficulty: 'System Design',
            prompt: 'A dashboard fetches 4 independent widgets; 1 optional API errors. Which combinator renders the other 3 cleanly?',
            options: ['Promise.all', 'Promise.allSettled', 'Promise.any', 'Sequential await'],
            correctIndex: 1,
            rationale: 'Promise.allSettled resolves with full status objects for every promise.',
          },
        ],
        vivaPrompts: [
          {
            id: 'js-c1-v1',
            question: 'What is a JavaScript closure and where do you use it daily?',
            modelAnswer:
              'A closure bundles a function with its surrounding lexical scope so inner functions retain access to outer variables even after the outer function returns. Closures power debounce/throttle, private state, callbacks, and reactive hooks.',
            likelyFollowUp: 'How can closures accidentally leak memory?',
          },
          {
            id: 'js-c1-v2',
            question: 'When is Node.js a poor fit for a backend service?',
            modelAnswer:
              'CPU-intensive synchronous workloads like video encoding, heavy cryptography, or ML inference—because blocking the single event loop freezes all concurrent requests unless offloaded to Worker Threads or another runtime.',
            likelyFollowUp: 'How do Worker Threads differ from Node Cluster mode?',
          },
        ],
      },
      {
        id: 'frontend-ssr-performance',
        number: '02',
        title: 'Frontend Architecture, Rendering (CSR/SSR) & Core Web Vitals',
        estimatedMinutes: 60,
        mentalModel:
          'Fast web apps combine instant HTML delivery (SSR/SSG for LCP) with lean lazy-loaded JS bundles, fine-grained reactivity (Signals for INP), and explicit media dimensions (CLS).',
        interviewerFocus:
          'CSR vs. SSR vs. SSG, Core Web Vitals (LCP, INP, CLS), immutable asset caching vs. HTML no-cache, and compositor-only animations.',
        diagram: {
          id: 'js-ssr-hydration',
          title: 'CSR vs. SSR + Hydration Request Timeline',
          subtitle: 'Adjust JS bundle size to compare First Contentful Paint and Time-to-Interactive.',
          modes: [
            { label: 'Client-Side Rendering (CSR)', description: 'Empty HTML waits for JS bundle download/parse before painting.' },
            { label: 'Server-Side Rendering (SSR)', description: 'Server streams ready HTML immediately, then hydrates interactivity.' },
          ],
          slider: { label: 'Initial JS bundle (gzip)', unit: 'KB', min: 60, max: 700, step: 20, defaultValue: 220 },
          nodes: [
            { id: 'cdn', label: 'Edge / CDN', sublabel: 'Cache-Control + Brotli', x: 24, y: 120, width: 132, height: 74, kind: 'service' },
            { id: 'html', label: 'HTML Document', sublabel: 'Pre-rendered DOM', x: 192, y: 120, width: 138, height: 74, kind: 'data' },
            { id: 'js', label: 'JS Chunk Load', sublabel: 'Lazy route split', x: 364, y: 120, width: 136, height: 74, kind: 'compute' },
            { id: 'hydrate', label: 'Hydrate & Signals', sublabel: 'Attach listeners', x: 534, y: 120, width: 126, height: 74, kind: 'layer' },
          ],
          edges: [
            { id: 'sr1', from: 'cdn', to: 'html', label: 'TTFB', activeInSteps: [0, 1] },
            { id: 'sr2', from: 'html', to: 'js', label: 'First Paint', activeInSteps: [1, 2] },
            { id: 'sr3', from: 'js', to: 'hydrate', label: 'Interactive', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Edge Delivery & Immutable Caching',
              summary: 'Serve hashed JS/CSS with max-age=31536000, immutable and keep index.html at no-cache with ETag revalidation.',
              activeNodeIds: ['cdn'],
              highlightMetricNote: 'Instant repeat loads without stale deploy risks.',
            },
            {
              title: '2. LCP & Zero Layout Shift (CLS)',
              summary: 'SSR paints hero content fast for SEO & LCP ≤ 2.5s; explicit aspect ratios keep CLS ≤ 0.1.',
              activeNodeIds: ['cdn', 'html'],
              highlightMetricNote: 'Never put loading="lazy" on the above-the-fold hero LCP image.',
            },
            {
              title: '3. Route-Level Code Splitting',
              summary: 'Defer secondary routes and heavy charts behind dynamic imports so initial parse stays fast on mobile CPUs.',
              activeNodeIds: ['js'],
              highlightMetricNote: 'JS parse/compile cost scales non-linearly on budget phones.',
            },
            {
              title: '4. Fine-Grained Reactivity & INP',
              summary: 'Signals update exact text/attribute nodes without full tree re-renders, keeping INP ≤ 200ms.',
              activeNodeIds: ['hydrate'],
              highlightMetricNote: 'Animate only transform and opacity for GPU compositing.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Core Web Vitals in One Glance',
            body: 'LCP (≤ 2.5s) measures hero loading speed. INP (≤ 200ms) measures input responsiveness across the session. CLS (≤ 0.1) measures unexpected visual layout jumps.',
            keyTakeaway: 'Tie every frontend performance suggestion directly to LCP, INP, or CLS.',
          },
          {
            heading: 'Derived State Discipline',
            body: 'Keep one canonical source of truth and derive filtered/sorted values via computed() / useMemo instead of copying state into redundant variables that drift out of sync.',
            keyTakeaway: 'URL search params are the best store for shareable filter & pagination state.',
          },
        ],
        comparisonTitle: 'Rendering Models',
        comparisonHeaders: ['Ideal Workload', 'Trade-off', 'Interview Rule'],
        comparisonRows: [
          { dimension: 'SSG', optionA: 'Docs, blogs, marketing', optionB: 'Long builds for huge catalogs', interviewRule: 'Lowest TTFB directly from CDN.' },
          { dimension: 'SSR', optionA: 'SEO storefronts & dynamic feeds', optionB: 'Requires server compute', interviewRule: 'Combine with edge caching and streaming.' },
          { dimension: 'CSR', optionA: 'Authenticated SaaS tools & canvases', optionB: 'Slower first paint', interviewRule: 'Keep initial bundle tiny via lazy routes.' },
        ],
        codeBlueprint: {
          title: 'Production HTTP Caching Strategy',
          language: 'http',
          snippet: `# Content-hashed JS/CSS bundle (main.8f2a1c.js)
Cache-Control: public, max-age=31536000, immutable

# Entry HTML document
Cache-Control: no-cache
ETag: "release-42"`,
          explanation: 'Hashed files cache safely for 1 year while HTML revalidates cheaply via ETag on every release.',
        },
        pitfalls: [
          'Lazy-loading the hero LCP image above the fold.',
          'Animating CSS width/top/left instead of GPU-composited transform.',
        ],
        quiz: [
          {
            id: 'js-c2-q1',
            domainSlug: 'fullstack-js',
            chapterId: 'frontend-ssr-performance',
            difficulty: 'Foundational',
            prompt: 'Which Core Web Vital captures jarring page jumps when images load without reserved dimensions?',
            options: ['LCP', 'INP', 'CLS (Cumulative Layout Shift)', 'TTFB'],
            correctIndex: 2,
            rationale: 'Reserve explicit width/height or CSS aspect-ratio to keep CLS near 0.',
          },
          {
            id: 'js-c2-q2',
            domainSlug: 'fullstack-js',
            chapterId: 'frontend-ssr-performance',
            difficulty: 'Applied',
            prompt: 'Why should hashed JS bundles use immutable while index.html uses no-cache?',
            options: [
              'Browsers ban HTML caching',
              'Bundle hashes change on each build so old chunks cache safely forever, while HTML revalidates to reference fresh hashes',
              'no-cache disables TLS',
              'immutable blocks service workers',
            ],
            correctIndex: 1,
            rationale: 'Delivers zero-latency repeat loads with instant release propagation.',
          },
          {
            id: 'js-c2-q3',
            domainSlug: 'fullstack-js',
            chapterId: 'frontend-ssr-performance',
            difficulty: 'Applied',
            prompt: 'Why do CSS transform and opacity animate more smoothly than width or top?',
            options: [
              'They run on the compositor thread without triggering Layout reflow and Repaint',
              'They pause garbage collection',
              'They compress DOM memory',
              'They double monitor Hz',
            ],
            correctIndex: 0,
            rationale: 'Layout properties force full geometric recalculation every frame.',
          },
          {
            id: 'js-c2-q4',
            domainSlug: 'fullstack-js',
            chapterId: 'frontend-ssr-performance',
            difficulty: 'System Design',
            prompt: 'Where does SSR offer the biggest advantage over pure CSR?',
            options: [
              'Offline local image editors',
              'Public e-commerce/content pages needing fast First Contentful Paint and strong SEO indexing',
              'Static calculators',
              'WebGL multiplayer games',
            ],
            correctIndex: 1,
            rationale: 'SSR delivers rendered HTML immediately before JS finishes downloading.',
          },
        ],
        vivaPrompts: [
          {
            id: 'js-c2-v1',
            question: 'How do you debug sluggish typing in a large frontend table?',
            modelAnswer:
              'Profile in Chrome DevTools Performance tab to find Long Tasks hurting INP. Fix with input debouncing, virtualized list rendering so only visible rows mount in the DOM, fine-grained signal updates, and moving expensive filtering off the main thread if needed.',
            likelyFollowUp: 'What is Hydration in SSR and what triggers a hydration mismatch?',
          },
          {
            id: 'js-c2-v2',
            question: 'How do Signals differ from traditional Virtual DOM diffing?',
            modelAnswer:
              'Virtual DOM frameworks re-run component render functions top-down and diff trees to find DOM edits. Fine-grained Signals build a reactive dependency graph so mutating a signal updates only the exact bound text or attribute directly in O(1) without walking unrelated components.',
            likelyFollowUp: 'Why do modern frameworks pair Signals with zoneless change detection?',
          },
        ],
      },
      {
        id: 'apis-database-indexing',
        number: '03',
        title: 'REST vs. GraphQL, Idempotency & SQL B-Tree Indexing',
        estimatedMinutes: 65,
        mentalModel:
          'Reliable APIs pair idempotent retry semantics and cursor pagination with composite B-Tree indexes that turn O(N) table scans into O(log N) seeks.',
        interviewerFocus:
          'Idempotency keys for POST payments, cursor vs. offset pagination, GraphQL DataLoader, and composite index leftmost-prefix rules.',
        diagram: {
          id: 'js-btree-index',
          title: 'B-Tree Index Seek vs. Full Table Scan',
          subtitle: 'Scale table size to compare sequential disk reads against an O(log N) composite B-Tree index.',
          modes: [
            { label: 'Full Table Scan', description: 'Reads every heap page sequentially O(N).' },
            { label: 'Composite B-Tree Seek', description: 'Navigates root -> branch -> leaf in ~3–4 reads O(log N).' },
          ],
          slider: { label: 'Table size', unit: 'k rows', min: 20, max: 1000, step: 20, defaultValue: 250 },
          nodes: [
            { id: 'api', label: 'REST / GraphQL', sublabel: 'Cursor pagination', x: 24, y: 120, width: 134, height: 74, kind: 'client' },
            { id: 'plan', label: 'Query Planner', sublabel: 'EXPLAIN ANALYZE', x: 192, y: 120, width: 138, height: 74, kind: 'service' },
            { id: 'btree', label: 'B-Tree Index', sublabel: '(tenant_id, created)', x: 364, y: 120, width: 140, height: 74, kind: 'compute' },
            { id: 'heap', label: 'Table Heap', sublabel: 'Covering skips this', x: 536, y: 120, width: 124, height: 74, kind: 'data' },
          ],
          edges: [
            { id: 'db1', from: 'api', to: 'plan', label: 'SQL + params', activeInSteps: [0, 1] },
            { id: 'db2', from: 'plan', to: 'btree', label: 'Index scan', activeInSteps: [1, 2] },
            { id: 'db3', from: 'btree', to: 'heap', label: 'Tuple pointer', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Idempotent API & Cursor Pagination',
              summary: 'Attach Idempotency-Key on POST payments so retries never double-charge; use cursor pagination (WHERE id > last_id LIMIT 20) instead of deep OFFSET.',
              activeNodeIds: ['api'],
              highlightMetricNote: 'OFFSET 500000 scans and discards 500k rows on every page request.',
            },
            {
              title: '2. EXPLAIN ANALYZE Query Plan',
              summary: 'Verify the planner picked Index Scan or Index-Only Scan rather than Seq Scan. Functions like LOWER(email) defeat normal indexes.',
              activeNodeIds: ['api', 'plan'],
              highlightMetricNote: 'Check actual rows vs. estimated rows in EXPLAIN ANALYZE.',
            },
            {
              title: '3. Leftmost Prefix Rule',
              summary: 'Index (tenant_id, status, created_at) speeds up tenant_id or tenant_id + status, NOT queries filtering solely on created_at.',
              activeNodeIds: ['plan', 'btree'],
              highlightMetricNote: 'Order composite columns: Equality predicates first, Range/Sort last.',
            },
            {
              title: '4. Covering Indexes',
              summary: 'Adding INCLUDE (total_cents) lets Postgres answer queries straight from index leaf pages without touching the table heap.',
              activeNodeIds: ['btree', 'heap'],
              highlightMetricNote: 'Indexes speed reads but add write amplification on INSERT/UPDATE.',
            },
          ],
        },
        concepts: [
          {
            heading: 'REST vs. GraphQL',
            body: 'REST wins on HTTP caching, simple CRUD, and uniform rate limiting. GraphQL lets clients query exact nested graphs in one round-trip, but requires DataLoader batching to avoid resolver N+1 queries and depth limits against DoS.',
            keyTakeaway: 'Always discuss cacheability and query complexity rather than declaring one universally better.',
          },
          {
            heading: 'Idempotency Keys',
            body: 'GET, PUT, and DELETE are naturally idempotent; POST is not. Clients send a UUID Idempotency-Key header saved with a unique DB constraint so retried timeouts return the exact original result.',
            keyTakeaway: 'Essential answer for any fintech, checkout, or distributed API interview.',
          },
        ],
        comparisonTitle: 'Pagination & Indexing Trade-offs',
        comparisonHeaders: ['Strength', 'Limitation', 'Interview Rule'],
        comparisonRows: [
          { dimension: 'Offset Pagination', optionA: 'Jump to arbitrary page N', optionB: 'O(N) deep scans + row drift on inserts', interviewRule: 'Only for small admin lists.' },
          { dimension: 'Cursor / Keyset', optionA: 'Constant O(log N) speed at any depth', optionB: 'Sequential next/prev navigation', interviewRule: 'Standard for feeds and APIs.' },
          { dimension: 'Covering Index', optionA: 'Index-Only Scan skips table heap', optionB: 'Larger index RAM/disk & slower writes', interviewRule: 'Use selectively on hottest queries.' },
        ],
        codeBlueprint: {
          title: 'Composite Covering Index (PostgreSQL)',
          language: 'sql',
          snippet: `-- Accelerates: WHERE tenant_id = $1 AND status = 'OPEN' ORDER BY created_at DESC LIMIT 20
CREATE INDEX idx_orders_tenant_status_created
  ON orders (tenant_id, status, created_at DESC)
  INCLUDE (total_cents);`,
          explanation: 'Equality columns narrow the B-Tree range, created_at DESC avoids sorting, and INCLUDE enables an Index-Only Scan.',
        },
        pitfalls: [
          'Indexing a low-cardinality boolean flag alone (planner ignores it).',
          'Returning HTTP 200 for errors instead of semantic 400/401/403/404/409/429.',
        ],
        quiz: [
          {
            id: 'js-c3-q1',
            domainSlug: 'fullstack-js',
            chapterId: 'apis-database-indexing',
            difficulty: 'Applied',
            prompt: 'With composite index (customer_id, created_at), which query CANNOT effectively use the leftmost prefix?',
            options: [
              'WHERE customer_id = 42',
              'WHERE customer_id = 42 AND created_at > NOW() - INTERVAL \'7 days\'',
              'WHERE created_at > NOW() - INTERVAL \'7 days\'',
              'WHERE customer_id = 42 ORDER BY created_at DESC',
            ],
            correctIndex: 2,
            rationale: 'Filtering solely on the second column skips the leading sorted key customer_id.',
          },
          {
            id: 'js-c3-q2',
            domainSlug: 'fullstack-js',
            chapterId: 'apis-database-indexing',
            difficulty: 'Foundational',
            prompt: 'How do you prevent double-charging when a client retries a timed-out POST /payments call?',
            options: [
              'Change POST to GET',
              'Persist a client-generated Idempotency-Key with a unique DB constraint and replay the stored outcome on retry',
              'Block the IP for 10 minutes',
              'Disable TCP retries',
            ],
            correctIndex: 1,
            rationale: 'Idempotency keys make network retries completely safe.',
          },
          {
            id: 'js-c3-q3',
            domainSlug: 'fullstack-js',
            chapterId: 'apis-database-indexing',
            difficulty: 'Applied',
            prompt: 'Why does OFFSET 500000 LIMIT 20 become painfully slow?',
            options: [
              'SQL caps OFFSET at 65k',
              'The DB still scans and discards 500,000 rows before returning 20',
              'OFFSET locks the table',
              'LIMIT disables indexes',
            ],
            correctIndex: 1,
            rationale: 'Keyset cursor pagination seeks directly to the cursor in O(log N).',
          },
          {
            id: 'js-c3-q4',
            domainSlug: 'fullstack-js',
            chapterId: 'apis-database-indexing',
            difficulty: 'System Design',
            prompt: 'How do GraphQL servers eliminate resolver N+1 queries?',
            options: [
              'Restricting queries to 1 field',
              'Using DataLoader to batch and deduplicate per-request ID lookups into a single IN (...) query',
              'Caching the DB in localStorage',
              'Turning off HTTP/2',
            ],
            correctIndex: 1,
            rationale: 'DataLoader batches sibling resolver loads within one event-loop tick.',
          },
        ],
        vivaPrompts: [
          {
            id: 'js-c3-v1',
            question: 'Why not index every column in a relational table?',
            modelAnswer:
              'Every index must be updated on INSERT, UPDATE, and DELETE—causing write amplification, extra disk/RAM consumption, and lower cache hit rates. Index only columns proven valuable by EXPLAIN ANALYZE on hot read paths.',
            likelyFollowUp: 'What is the difference between HTTP 401 and 403?',
          },
          {
            id: 'js-c3-v2',
            question: 'Explain HTTP 401 vs. 403 succinctly.',
            modelAnswer:
              '401 means Unauthenticated—the server doesn’t know who you are because credentials are missing or expired. 403 means Authenticated but Forbidden—we know who you are, and you lack permission for that action.',
            likelyFollowUp: 'When would you intentionally return 404 instead of 403?',
          },
        ],
      },
    ],
  },
];
