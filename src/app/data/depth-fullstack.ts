import { ChapterDepthPack } from '../core/models';

export const DEPTH_FULLSTACK: Record<string, ChapterDepthPack> = {
  'fullstack-java/jvm-concurrency': {
    plainEnglishGuide: {
      whyItMatters:
        'Java fresher interviews at product companies and banks almost ALWAYS start with Core Java internals: Stack vs. Heap, how Garbage Collection works, HashMap internals, equals/hashCode, and multithreading (volatile, synchronized, Virtual Threads).',
      everydayAnalogyTitle: 'Restaurant Counter vs. Shared Storage Room',
      everydayAnalogy:
        'Each Thread Stack is a chef’s personal cutting board—super fast, private, and cleared as soon as the chef finishes that dish (method returns). The JVM Heap is the giant shared walk-in fridge where every chef stores pots and ingredients (objects). Garbage Collection is the kitchen helper who sweeps away pots nobody is holding a handle to anymore!',
      glossary: [
        { term: 'JVM / JRE / JDK', plainMeaning: 'JVM runs compiled .class bytecode; JRE = JVM + standard libraries; JDK = JRE + compiler (javac) and developer tools.' },
        { term: 'Heap vs. Stack', plainMeaning: 'Stack holds private per-thread method frames & local primitives; Heap holds shared objects created with new.' },
        { term: 'Garbage Collector (G1 / ZGC)', plainMeaning: 'Automatic background process that finds unreachable objects on the Heap and frees their memory.' },
        { term: 'volatile vs. AtomicInteger', plainMeaning: 'volatile guarantees visibility across CPU cores (reads fresh RAM); AtomicInteger ALSO guarantees atomic count++ updates using hardware CAS.' },
        { term: 'Virtual Threads (Java 21)', plainMeaning: 'Ultra-lightweight JVM-managed threads (~KB memory) that park cleanly during I/O waits so one server can handle 100,000+ concurrent requests.' },
      ],
    },
    conceptVisual: {
      kind: 'jvm-memory',
      title: 'JVM Memory Architecture — Eden, Survivor, Old Gen, Stacks & Metaspace',
      caption: 'See exactly where objects are born (Eden), promoted (Old Gen), and where StackOverflowError vs. OutOfMemoryError happen.',
      keyTakeawayCallout: 'Most Java objects (request DTOs, temporary strings) die within milliseconds in Eden—generational GC makes cleaning them almost free!',
    },
    deepConcepts: [
      {
        heading: 'How Java HashMap Works Internally (Top #1 Java Fresher Question!)',
        body: 'A HashMap stores key-value pairs in buckets. In a typical Java implementation its initial capacity is 16 and its default load factor is 0.75. Lookup takes O(1) time on average, depending on the hash distribution.',
        steps: [
          'Call key.hashCode() and spread its bits to pick an array bucket: index = (n - 1) & hash.',
          'If the bucket is empty, place the (key, value) node there.',
          'If another key already sits in that bucket (a Hash Collision), walk the chain comparing keys with key.equals(). If equal, overwrite the value; otherwise append to the chain.',
          'Java 8+ Treeification: if a single bucket chain grows past 8 nodes (and table size ≥ 64), Java converts the LinkedList into a balanced Red-Black Tree so worst-case lookup improves from O(N) to O(log N)!',
          'When entries exceed 75% capacity (12 of 16), the table doubles in size and rehashes entries.',
        ],
        realWorldExample: 'If you override equals() on a User class to compare email, you MUST also override hashCode() using email—otherwise two "equal" User objects land in different buckets and map.get(user) returns null!',
        keyTakeaway: 'Always remember the contract: if a.equals(b) is true, a.hashCode() MUST equal b.hashCode() (the reverse is not required).',
      },
      {
        heading: 'StackOverflowError vs. OutOfMemoryError — Spot the Difference Instantly',
        body: 'Both crash your JVM, but they happen in completely different memory areas for completely different reasons.',
        steps: [
          'StackOverflowError happens in a single Thread Stack—almost always caused by infinite recursion with a missing base case.',
          'OutOfMemoryError (Java heap space) happens in the shared Heap—caused by a memory leak (e.g., an unbounded static HashMap caching objects forever) or processing huge files in RAM.',
          'OutOfMemoryError (Metaspace) happens when frameworks dynamically generate too many classes without unloading classloaders.',
        ],
        realWorldExample: 'A static List<byte[]> CACHE = new ArrayList<>() that keeps adding uploaded images on every request will survive Minor GC, get promoted to Old Gen, trigger constant Full GC freezes, and finally throw OutOfMemoryError.',
        keyTakeaway: 'Fix Heap leaks by inspecting a Heap Dump (.hprof) in VisualVM/Eclipse MAT to see which GC Root holds the giant retained tree.',
      },
      {
        heading: 'Thread Safety in Plain English: Race Conditions, Deadlocks & ConcurrentHashMap',
        body: 'When two threads read and modify the same object simultaneously without coordination, subtle bugs appear only under heavy production traffic.',
        steps: [
          'Race Condition: count++ is actually 3 CPU steps (Read → Add 1 → Write). Two threads both read 10 and both write 11, losing one increment! Fix with AtomicInteger or synchronized.',
          'Deadlock: Thread A locks Account 1 and waits for Account 2; Thread B locks Account 2 and waits for Account 1—frozen forever! Fix by ALWAYS acquiring locks in a consistent global order (e.g., lowest account ID first).',
          'ConcurrentHashMap vs. Hashtable: Hashtable locks the ENTIRE map on every call (slow). ConcurrentHashMap uses fine-grained per-bucket CAS/locks and lock-free reads for huge throughput.',
        ],
        realWorldExample: 'For transferring money between two accounts, sorting lock acquisition by Math.min(fromId, toId) first eliminates deadlocks mathematically.',
        keyTakeaway: 'Never use volatile alone for read-modify-write operations like count++; prefer ConcurrentHashMap, Atomic classes, or immutable Java records.',
      },
    ],
    workedExample: {
      title: 'Tracing a Classic Java String Pool & equals() Interview Trap',
      scenario: 'Interviewer writes 4 lines of Java and asks what prints: String a = "java"; String b = "java"; String c = new String("java"); System.out.println((a == b) + ", " + (a == c) + ", " + a.equals(c));',
      steps: [
        { stepTitle: 'Step 1: String Literal Pool', detail: 'String literals "java" are stored once inside the JVM String Pool on the Heap. Both a and b point to the exact same memory address, so a == b is TRUE.' },
        { stepTitle: 'Step 2: Explicit new String()', detail: 'new String("java") forces the JVM to allocate a brand-new separate String object on the Heap outside the literal reference, so a == c compares two different memory addresses → FALSE!' },
        { stepTitle: 'Step 3: Content equality via .equals()', detail: 'String overrides equals() to compare character-by-character content, so a.equals(c) is TRUE.' },
      ],
      finalAnswer: 'Prints: true, false, true. Always use .equals() (or Objects.equals(a, b) for null-safety) to compare Strings and Objects in Java—never ==!',
    },
    extraPitfalls: [
      'Using == instead of .equals() when comparing Strings or boxed Integer values above 127 (Java caches Integer only from -128 to 127!).',
      'Holding a synchronized block while making a slow network call inside Java 21 Virtual Threads—synchronized pins the carrier OS thread (prefer ReentrantLock until JDK 24).',
    ],
    extraQuiz: [
      {
        id: 'java-c1-q5',
        domainSlug: 'fullstack-java',
        chapterId: 'jvm-concurrency',
        difficulty: 'Foundational',
        prompt: 'A recursive Java method forgets its base case while another service caches uploaded images in an unbounded static HashMap forever. Which JVM errors do they throw respectively?',
        options: [
          'OutOfMemoryError and NullPointerException',
          'StackOverflowError (Thread Stack exhausted) and OutOfMemoryError: Java heap space (shared Heap exhausted)',
          'Both throw StackOverflowError',
          'ClassNotFoundException and IllegalStateException',
        ],
        correctIndex: 1,
        rationale: 'Deep recursion overflows a single thread’s private Stack frame limit; retaining objects forever exhausts the shared JVM Heap.',
      },
      {
        id: 'java-c1-q6',
        domainSlug: 'fullstack-java',
        chapterId: 'jvm-concurrency',
        difficulty: 'Foundational',
        prompt: 'Why is StringBuilder preferred over String concatenation (+) inside a loop of 10,000 iterations?',
        options: [
          'Strings in Java are immutable, so + inside a loop allocates thousands of temporary copies O(N²), whereas StringBuilder mutates a resizable buffer in O(N)',
          'StringBuilder is automatically thread-safe',
          'String cannot hold more than 255 characters',
          'StringBuilder lives on the CPU register only',
        ],
        correctIndex: 0,
        rationale: 'Because Java Strings are immutable, repeatedly concatenating in a loop copies all prior characters on each iteration.',
      },
      {
        id: 'java-c1-q7',
        domainSlug: 'fullstack-java',
        chapterId: 'jvm-concurrency',
        difficulty: 'Applied',
        prompt: 'Why is ArrayList preferred over LinkedList in almost all real-world Java backend code even when you iterate frequently?',
        options: [
          'LinkedList is not part of the Java Collections Framework',
          'ArrayList stores elements in a contiguous array with O(1) index access and excellent CPU L1/L2 cache locality, whereas LinkedList scatters Node objects across the Heap with extra pointer overhead',
          'ArrayList is thread-safe by default',
          'LinkedList cannot store null elements',
        ],
        correctIndex: 1,
        rationale: 'Contiguous memory lets the CPU prefetcher stream ArrayList elements rapidly; LinkedList incurs pointer-chasing cache misses and 24+ bytes of node overhead per item.',
      },
    ],
    extraViva: [
      {
        id: 'java-c1-v3',
        question: 'Explain why Strings are immutable in Java and give 3 practical benefits.',
        modelAnswer:
          'Strings are immutable so once created, their characters never change. First, it enables the String Pool to safely share identical literals without one variable corrupting another. Second, Strings are safe HashMap keys because their hashCode can be cached once and never changes. Third, immutable Strings are naturally thread-safe and prevent security bugs in URLs, DB credentials, and classloading.',
        likelyFollowUp: 'What is the difference between StringBuilder and StringBuffer?',
      },
      {
        id: 'java-c1-v4',
        question: 'Explain the difference between Checked and Unchecked Exceptions in Java.',
        modelAnswer:
          'Checked exceptions (like IOException or SQLException) inherit from Exception and the compiler forces you to either catch them or declare throws—intended for recoverable external failures. Unchecked exceptions (like NullPointerException or IllegalArgumentException) inherit from RuntimeException and usually signal programming bugs.',
        likelyFollowUp: 'How does Spring @Transactional behave differently for checked vs. unchecked exceptions?',
      },
      {
        id: 'java-c1-v5',
        question: 'What is the difference between ArrayList and LinkedList, and when would you actually pick each?',
        modelAnswer:
          'ArrayList wraps a contiguous array, giving O(1) random index access and great CPU cache locality—it is the right default 95% of the time. LinkedList stores scattered node objects with prev/next pointers, giving O(1) head/tail queue insertion (via Deque) but slow O(N) indexed lookups and higher memory overhead.',
        likelyFollowUp: 'How does ArrayList resize when it runs out of array capacity?',
      },
    ],
    flashcards: [
      { id: 'java-c1-f1', front: 'Where do local primitives vs. objects live in the JVM?', back: 'Local primitives & references live on the Thread Stack; actual objects live on the shared Heap.', interviewTip: 'Infinite recursion → StackOverflowError; Heap leak → OutOfMemoryError.' },
      { id: 'java-c1-f2', front: 'equals() and hashCode() contract?', back: 'If a.equals(b) is true, a.hashCode() MUST equal b.hashCode(). Always override both together!', interviewTip: 'Java records generate both automatically.' },
      { id: 'java-c1-f3', front: 'Why does volatile NOT make count++ thread-safe?', back: 'volatile ensures visibility across threads, NOT atomicity of Read-Modify-Write. Use AtomicInteger.', interviewTip: 'Classic Java concurrency gotcha.' },
      { id: 'java-c1-f4', front: 'HashMap Java 8 collision upgrade?', back: 'When a bucket exceeds 8 entries (capacity ≥ 64), its LinkedList converts into a Red-Black Tree (O(log N)).', interviewTip: 'Default capacity = 16, load factor = 0.75.' },
      { id: 'java-c1-f5', front: 'Java 21 Virtual Threads best use case?', back: 'High-concurrency I/O-bound workloads (REST APIs, DB queries), NOT CPU-heavy number crunching.', interviewTip: 'Avoid pinning carrier threads inside synchronized I/O blocks.' },
    ],
  },

  'fullstack-java/spring-boot-architecture': {
    plainEnglishGuide: {
      whyItMatters:
        'Spring Boot is the #1 enterprise Java framework in the world. Freshers who understand Inversion of Control (IoC), Dependency Injection, Bean Scopes, how Spring Security filters work, and why @Transactional proxies fail on self-calls stand out immediately.',
      everydayAnalogyTitle: 'Electrician Wiring a House vs. Generating Your Own Power',
      everydayAnalogy:
        'Without Spring (no Dependency Injection), every service class has to do new OrderRepository() itself—like every lamp in your house having its own gasoline generator! With Spring IoC Container, Spring creates and wires all objects once at startup and plugs them cleanly into your constructors whenever needed.',
      glossary: [
        { term: 'IoC Container (ApplicationContext)', plainMeaning: 'Spring’s central factory that creates, configures, wires, and manages the lifecycle of all your app objects (Beans).' },
        { term: 'Spring Bean', plainMeaning: 'Any normal Java object managed by Spring via @Component, @Service, @Repository, @Controller, or @Bean.' },
        { term: 'Dependency Injection (DI)', plainMeaning: 'Passing a class’s required collaborators into its constructor automatically instead of instantiating them with new.' },
        { term: 'DispatcherServlet', plainMeaning: 'Spring MVC’s front-desk traffic cop that receives every HTTP request and routes it to the matching @RestController method.' },
        { term: 'AOP Proxy', plainMeaning: 'An invisible wrapper Spring puts around your @Service class to run cross-cutting logic like @Transactional, @Cacheable, or @Async.' },
      ],
    },
    conceptVisual: {
      kind: 'spring-lifecycle',
      title: 'Spring Boot HTTP Request Lifecycle — From Filter Chain to Database',
      caption: 'Trace the exact order in which Spring Security Filters, DispatcherServlet, Controllers, AOP Proxies, and JPA Repositories handle every API call.',
      keyTakeawayCallout: 'Knowing this 5-stage pipeline lets you answer almost any Spring Boot debugging question—from CORS/JWT failures (Layer 1) to @Transactional bugs (Layer 4).',
    },
    deepConcepts: [
      {
        heading: 'Why Constructor Injection Beats @Autowired Field Injection',
        body: 'Older tutorials put @Autowired directly on private fields. Modern Spring Boot interviewers specifically test whether you know why Constructor Injection is the gold standard.',
        steps: [
          'Immutability: dependencies can be declared private final so nothing can accidentally null them out later.',
          'Easy Unit Testing: you can write plain JUnit tests with new OrderService(mockRepo) without spinning up the heavy Spring context!',
          'Fail-Fast Circular Dependency Detection: if Service A depends on B and B depends on A, constructor injection catches the design flaw immediately at startup.',
          'No boilerplate needed: if a Spring Bean has only ONE constructor, you do not even need to write @Autowired.',
        ],
        realWorldExample: 'Declaring public OrderService(OrderRepository repo, PaymentClient client) with private final fields makes your service crystal-clear, testable in 2 milliseconds, and safe under multithreading.',
        keyTakeaway: 'Always use Constructor Injection with final fields—never @Autowired on private fields.',
      },
      {
        heading: 'Spring Boot Auto-Configuration & Starters Explained Simply',
        body: 'Before Spring Boot, developers wrote 500 lines of XML just to start a web server and connect to PostgreSQL. Spring Boot eliminates that boilerplate using @SpringBootApplication.',
        steps: [
          '@SpringBootApplication combines 3 annotations: @Configuration (defines beans), @ComponentScan (finds your @Service/@Controller classes), and @EnableAutoConfiguration.',
          'Auto-Configuration inspects your classpath (pom.xml/build.gradle): if it sees spring-boot-starter-web, it automatically starts embedded Tomcat and configures Jackson JSON!',
          'Conditional Annotations (@ConditionalOnClass, @ConditionalOnMissingBean) mean Spring backs off gracefully whenever you define your own custom Bean.',
        ],
        realWorldExample: 'Adding spring-boot-starter-data-jpa + postgresql driver plus 3 lines in application.yml automatically wires HikariCP connection pooling and EntityManagerFactory.',
        keyTakeaway: 'Know the 3 annotations combined inside @SpringBootApplication—it is asked in almost every Spring Boot fresher interview!',
      },
      {
        heading: 'Bean Scopes, Stateless Controllers & Global Error Handling',
        body: 'By default, EVERY Spring Bean (@Service, @RestController, @Repository) is a Singleton—meaning ONE single shared object handles 500 concurrent HTTP requests at the same time!',
        steps: [
          'NEVER store user-specific data (like private User currentUser;) as an instance field on a @Controller or @Service—Thread B will overwrite Thread A’s user!',
          'Keep Beans strictly stateless: pass request data as method parameters and return DTOs (never expose raw JPA @Entity classes directly in REST responses).',
          'Validate incoming JSON with @Valid + Jakarta Bean Validation (@NotBlank, @Min, @Email) and centralize clean error JSON responses in @RestControllerAdvice.',
        ],
        realWorldExample: 'Returning a clean ProblemDetail / ErrorResponse JSON with HTTP 400 from @RestControllerAdvice instead of leaking a raw Java stack trace protects security and delights frontend teams.',
        keyTakeaway: 'Spring Singleton beans are shared across all threads—keep them 100% stateless.',
      },
    ],
    workedExample: {
      title: 'Debugging Why @Transactional Failed to Roll Back an Order',
      scenario: 'Interviewer says: "Our fresher wrote an OrderService where createOrder() calls this.chargeAndSave(), and chargeAndSave() is marked @Transactional. When an IOException happens, the database still committed! Why?"',
      steps: [
        { stepTitle: 'Cause 1: Self-Invocation Bypassed the AOP Proxy', detail: 'Calling this.chargeAndSave() inside the exact same class stays inside the raw Java object and never crosses Spring’s outer AOP proxy—so no transaction wrapper even ran!' },
        { stepTitle: 'Cause 2: Checked Exception Default Commit', detail: 'Even if called externally, Spring @Transactional ONLY rolls back on unchecked RuntimeException/Error by default—checked IOException commits unless rollbackFor = Exception.class is set!' },
        { stepTitle: 'Fix', detail: 'Either annotate the outer entry method (or move chargeAndSave into a separate collaborating @Service bean) AND explicitly specify @Transactional(rollbackFor = Exception.class).' },
      ],
      finalAnswer: 'Two classic Spring traps combined: self-invocation bypassed the AOP proxy AND checked IOException does not trigger rollback by default without rollbackFor = Exception.class.',
    },
    extraPitfalls: [
      'Returning JPA @Entity objects straight from a @RestController—causes infinite JSON recursion (@OneToMany loops), lazy-init crashes, and accidental exposure of sensitive fields like passwordHash.',
      'Storing mutable per-request variables as fields inside a Singleton @Service bean (causes race conditions under concurrent users).',
    ],
    extraQuiz: [
      {
        id: 'java-c2-q5',
        domainSlug: 'fullstack-java',
        chapterId: 'spring-boot-architecture',
        difficulty: 'Foundational',
        prompt: 'Which three annotations are combined inside @SpringBootApplication?',
        options: [
          '@RestController, @Service, @Repository',
          '@SpringBootConfiguration, @EnableAutoConfiguration, and @ComponentScan',
          '@Transactional, @Async, @Cacheable',
          '@Entity, @Table, @Id',
        ],
        correctIndex: 1,
        rationale: '@SpringBootApplication enables Java configuration, automatic classpath-driven bean wiring, and package component scanning.',
      },
      {
        id: 'java-c2-q6',
        domainSlug: 'fullstack-java',
        chapterId: 'spring-boot-architecture',
        difficulty: 'Foundational',
        prompt: 'What is the default scope of a Spring @Service or @RestController bean?',
        options: [
          'Prototype (new instance per request)',
          'Singleton (one shared instance per Spring ApplicationContext)',
          'Session (one per logged-in user)',
          'Thread-local',
        ],
        correctIndex: 1,
        rationale: 'Because a single bean instance serves all concurrent threads, you must never store mutable request state in instance fields.',
      },
      {
        id: 'java-c2-q7',
        domainSlug: 'fullstack-java',
        chapterId: 'spring-boot-architecture',
        difficulty: 'Applied',
        prompt: 'What is the main difference between @Controller and @RestController in Spring MVC?',
        options: [
          '@RestController only supports GET requests',
          '@RestController combines @Controller + @ResponseBody so return objects serialize directly to JSON/XML instead of resolving an HTML view template',
          '@Controller cannot use Dependency Injection',
          '@RestController skips Spring Security filters',
        ],
        correctIndex: 1,
        rationale: '@RestController automatically applies @ResponseBody to every handler method, serializing DTOs to JSON via Jackson.',
      },
    ],
    extraViva: [
      {
        id: 'java-c2-v3',
        question: 'Explain the difference between @Component, @Service, @Repository, and @Controller.',
        modelAnswer:
          'All four register a class as a Spring Bean during component scanning—@Service, @Repository, and @Controller are specialized stereotypes of @Component. Beyond clearer architecture, @Repository adds automatic persistence exception translation (turning vendor SQL exceptions into Spring’s DataAccessException), and @Controller enables Spring MVC request routing.',
        likelyFollowUp: 'When would you use @Bean inside a @Configuration class instead of @Component?',
      },
      {
        id: 'java-c2-v4',
        question: 'Why should REST APIs return DTOs instead of raw JPA @Entity classes?',
        modelAnswer:
          'Returning raw entities couples your public API contract tightly to database columns, risks leaking internal fields like password hashes or audit columns, triggers accidental LazyInitializationException or N+1 queries during Jackson serialization, and creates Mass Assignment vulnerabilities on POST/PUT endpoints.',
        likelyFollowUp: 'How do Java 17/21 records make writing DTOs much cleaner?',
      },
      {
        id: 'java-c2-v5',
        question: 'Explain the difference between a Servlet Filter and a Spring HandlerInterceptor.',
        modelAnswer:
          'Servlet Filters run at the outer web container layer (Tomcat) BEFORE the request even reaches Spring’s DispatcherServlet—ideal for CORS, rate limiting, logging, and Spring Security JWT validation. HandlerInterceptors run INSIDE DispatcherServlet right before/after a specific @Controller method, giving access to controller annotations and handler metadata.',
        likelyFollowUp: 'Where does @RestControllerAdvice sit in that lifecycle?',
      },
    ],
    flashcards: [
      { id: 'java-c2-f1', front: 'What 3 annotations make up @SpringBootApplication?', back: '@SpringBootConfiguration + @EnableAutoConfiguration + @ComponentScan.', interviewTip: 'Memorize cold for Spring Boot fresher interviews.' },
      { id: 'java-c2-f2', front: 'Why Constructor Injection over @Autowired fields?', back: 'Enables final immutable fields, easy JUnit testing without Spring, and early circular-dependency detection.', interviewTip: 'Single constructor needs no @Autowired annotation.' },
      { id: 'java-c2-f3', front: 'Why does @Transactional fail on this.methodB()?', back: 'Self-invocation bypasses Spring’s outer AOP proxy wrapper.', interviewTip: 'Move methodB to another bean or annotate the entry method.' },
      { id: 'java-c2-f4', front: 'Default Spring Bean Scope?', back: 'Singleton (1 shared object per ApplicationContext) → keep controllers and services 100% stateless!', interviewTip: 'Other scopes: prototype, request, session.' },
      { id: 'java-c2-f5', front: 'What does @RestControllerAdvice do?', back: 'Catches exceptions globally across all controllers and converts them into clean, consistent HTTP JSON error responses.', interviewTip: 'Pair with @ExceptionHandler methods.' },
    ],
  },

  'fullstack-java/hibernate-jpa-performance': {
    plainEnglishGuide: {
      whyItMatters:
        'Almost every real Java backend job uses Spring Data JPA / Hibernate with PostgreSQL or MySQL. Freshers who only know repo.findAll() often accidentally ship N+1 query storms that bring production databases to their knees—knowing how JPA generates SQL makes you instantly interview-ready.',
      everydayAnalogyTitle: '50 Trips to the Grocery Store vs. 1 Shopping List',
      everydayAnalogy:
        'Suppose you need to cook 50 sandwiches and each needs cheese. The N+1 bug is like driving to the grocery store 1 time to get the list of 50 sandwiches, then driving back to the store 50 SEPARATE times to pick up 1 slice of cheese per trip! JOIN FETCH puts all 50 sandwiches and their cheese on ONE single grocery trip.',
      glossary: [
        { term: 'ORM (Hibernate / JPA)', plainMeaning: 'Object-Relational Mapping: translates Java classes (@Entity) and methods into SQL tables and queries automatically.' },
        { term: 'N+1 Query Problem', plainMeaning: '1 query loads N parent rows, then a loop triggers N hidden extra SQL queries to load each child association.' },
        { term: 'LAZY vs. EAGER Fetch', plainMeaning: 'LAZY waits until you access child data to query it; EAGER loads children immediately on EVERY query (often wasting huge memory/joins).' },
        { term: 'ACID Transactions', plainMeaning: 'Atomicity (all-or-nothing), Consistency (valid rules), Isolation (concurrent safety), Durability (survives crash).' },
        { term: 'Optimistic Locking (@Version)', plainMeaning: 'Adds a version number column so two users editing the same row simultaneously cannot silently overwrite each other without holding long DB locks.' },
      ],
    },
    conceptVisual: {
      kind: 'n-plus-one',
      title: 'Visual SQL Waterfall — N+1 Lazy Query Storm vs. Single JOIN FETCH',
      caption: 'See why 50 orders turn into 51 separate network round-trips under default lazy loops—and collapse to 1 single query with JOIN FETCH or @EntityGraph.',
      keyTakeawayCallout: 'Default Hibernate rule: mark ALL @ManyToOne and @OneToMany relationships FetchType.LAZY, then fetch only what each endpoint needs via JOIN FETCH or DTO Projections.',
    },
    deepConcepts: [
      {
        heading: 'ACID Properties & SQL Isolation Levels Explained With Bank Transfers',
        body: 'Database transactions are guaranteed to come up in Java + SQL interviews. Use a simple ₹500 bank transfer from Alice to Bob to explain every letter clearly.',
        steps: [
          'Atomicity: Deducting ₹500 from Alice and adding ₹500 to Bob happen as ONE indivisible unit—if the server crashes halfway, the deduction rolls back.',
          'Consistency: Database constraints (like balance >= 0 and foreign keys) remain valid before and after the transaction.',
          'Isolation: Two concurrent transactions do not corrupt each other—levels go from Read Uncommitted → Read Committed (Postgres default) → Repeatable Read (MySQL InnoDB default) → Serializable.',
          'Durability: Once COMMIT succeeds, Write-Ahead Logging (WAL) guarantees the transfer survives a sudden power outage.',
        ],
        realWorldExample: 'Dirty Read = seeing another transaction’s uncommitted rollback; Non-Repeatable Read = reading the same row twice and seeing different values; Phantom Read = a range query returns newly inserted rows mid-transaction.',
        keyTakeaway: 'Know the 3 anomalies (Dirty, Non-Repeatable, Phantom) and that PostgreSQL defaults to Read Committed while MySQL InnoDB defaults to Repeatable Read.',
      },
      {
        heading: 'JPA Entity Lifecycle States: Transient → Managed → Detached → Removed',
        body: 'Beginners often call repo.save() unnecessarily or wonder why changing a setter updated the database automatically. Understanding the Persistence Context (L1 Cache) explains everything!',
        steps: [
          'Transient: A brand-new new Order() created in Java—Hibernate knows nothing about it yet.',
          'Managed (Persistent): Loaded inside an active @Transactional method via findById(). Hibernate tracks every field change automatically (Dirty Checking) and emits SQL UPDATE at commit—no manual save() needed!',
          'Detached: Once the transaction closes, the entity leaves the Persistence Context. Accessing an unloaded LAZY collection now throws LazyInitializationException.',
          'Removed: Marked via repo.delete() and deleted from the table upon flush/commit.',
        ],
        realWorldExample: 'Calling order.setStatus("SHIPPED") inside a @Transactional method automatically fires UPDATE orders SET status=? when the method finishes cleanly.',
        keyTakeaway: 'Mark read-only service methods @Transactional(readOnly = true) so Hibernate skips dirty-checking snapshots and saves CPU/RAM.',
      },
      {
        heading: 'Connection Pooling (HikariCP) & Disabling Open-Session-In-View (OSIV)',
        body: 'Opening a fresh TCP + TLS + PostgreSQL database connection takes ~30–50 ms. Spring Boot embeds HikariCP to keep a warm pool of reusable connections (default 10!).',
        steps: [
          'Why small pools (10–20 connections) are FASTER than huge pools (500): too many simultaneous DB connections cause CPU context-switching and lock contention on PostgreSQL.',
          'By default, Spring Boot turns ON spring.jpa.open-in-view=true, which holds a precious HikariCP connection open for the ENTIRE HTTP request—even while rendering JSON or calling slow third-party APIs!',
          'Always set spring.jpa.open-in-view=false in production so DB connections are held strictly inside short @Transactional service methods and returned immediately.',
        ],
        realWorldExample: 'If 10 users call an endpoint that runs a 2ms DB query followed by a 5-second external Stripe call with OSIV enabled, all 10 HikariCP connections freeze and the 11th user gets a 500 timeout!',
        keyTakeaway: 'Never do HTTP calls inside @Transactional, and always disable spring.jpa.open-in-view in production.',
      },
    ],
    workedExample: {
      title: 'Preventing Double-Booking of the Last Concert Ticket',
      scenario: 'Interviewer asks: "Only 1 concert ticket remains (availableQty = 1). Alice and Bob click Buy at the exact same millisecond on two different Spring Boot servers. How do you stop overselling?"',
      steps: [
        { stepTitle: 'Why Java synchronized fails here', detail: 'Because Alice hits Server 1 and Bob hits Server 2, a local JVM synchronized lock only locks one server—both still read qty = 1 from PostgreSQL!' },
        { stepTitle: 'Solution A: Optimistic Locking (@Version)', detail: 'Add @Version private Long version; to Inventory. Both read version=5. Alice commits UPDATE inventory SET qty=0, version=6 WHERE id=1 AND version=5 (1 row updated). Bob’s UPDATE matches 0 rows and throws OptimisticLockException → return "Sold Out!"' },
        { stepTitle: 'Solution B: Atomic SQL Update or Pessimistic Lock', detail: 'For ultra-hot flash sales where retries would storm, run atomic UPDATE inventory SET qty = qty - 1 WHERE id = ? AND qty > 0, or SELECT ... FOR UPDATE inside a short transaction.' },
      ],
      finalAnswer: 'Use database-level coordination—Optimistic @Version for normal contention or an atomic conditional UPDATE / SELECT FOR UPDATE for high-contention flash sales.',
    },
    extraPitfalls: [
      'Using FetchType.EAGER on @ManyToOne (JPA’s sneaky default!)—every single lookup drags along huge parent graphs even when you only needed an ID.',
      'Calling repo.findAll() and filtering in Java streams instead of pushing WHERE and Pageable down to SQL.',
    ],
    extraQuiz: [
      {
        id: 'java-c3-q5',
        domainSlug: 'fullstack-java',
        chapterId: 'hibernate-jpa-performance',
        difficulty: 'Foundational',
        prompt: 'What is Hibernate’s default FetchType for @ManyToOne vs. @OneToMany associations?',
        options: [
          'Both are LAZY by default',
          '@ManyToOne is EAGER by default, while @OneToMany is LAZY by default (best practice: explicitly set @ManyToOne to LAZY too!)',
          'Both are EAGER by default',
          '@OneToMany is EAGER by default',
        ],
        correctIndex: 1,
        rationale: 'JPA defaults @ManyToOne and @OneToOne to EAGER, which silently triggers unwanted joins or extra queries unless you explicitly write fetch = FetchType.LAZY.',
      },
      {
        id: 'java-c3-q6',
        domainSlug: 'fullstack-java',
        chapterId: 'hibernate-jpa-performance',
        difficulty: 'Applied',
        prompt: 'What performance benefit does @Transactional(readOnly = true) give on a Spring Data JPA query method?',
        options: [
          'It caches results permanently in Redis',
          'Hibernate skips dirty-checking entity snapshots and flushing, cutting memory/CPU overhead and allowing routing to read replicas',
          'It disables SQL indexes',
          'It automatically switches from PostgreSQL to MongoDB',
        ],
        correctIndex: 1,
        rationale: 'Skipping Persistence Context dirty-checking snapshots significantly speeds up read-heavy endpoints.',
      },
      {
        id: 'java-c3-q7',
        domainSlug: 'fullstack-java',
        chapterId: 'hibernate-jpa-performance',
        difficulty: 'Applied',
        prompt: 'Two users hit two different backend servers at the exact same time to buy the last item in stock. Why will Java synchronized NOT prevent overselling?',
        options: [
          'synchronized only works on int variables',
          'JVM synchronized locks only coordinate threads inside ONE single server process—multi-server concurrency requires database locks, @Version, or distributed locks',
          'Spring Boot disables synchronized',
          'Databases ignore synchronized threads',
        ],
        correctIndex: 1,
        rationale: 'In horizontally scaled microservices, concurrency control must live in the shared database (optimistic/pessimistic/atomic SQL) or Redis.',
      },
    ],
    extraViva: [
      {
        id: 'java-c3-v3',
        question: 'Explain Optimistic Locking vs. Pessimistic Locking and when to use each.',
        modelAnswer:
          'Optimistic locking assumes conflicts are rare: it holds zero database locks during reads and checks a @Version column during UPDATE—if someone else modified the row first, it fails fast and lets the caller retry. Pessimistic locking (SELECT FOR UPDATE) locks the row immediately during read, blocking other writers until commit—best for high-contention bank balances or flash-sale inventory where retries would waste work.',
        likelyFollowUp: 'What happens if a Pessimistic Lock transaction hangs while calling an external payment API?',
      },
      {
        id: 'java-c3-v4',
        question: 'How do you fix a LazyInitializationException cleanly without turning on EAGER fetching or OSIV?',
        modelAnswer:
          'LazyInitializationException happens when code outside a transaction tries to read an unloaded LAZY field (like during JSON serialization). Instead of turning on EAGER or OSIV, write a dedicated repository query using JOIN FETCH, @EntityGraph, or a direct DTO projection inside the @Transactional service layer so all needed data is fetched in 1 SQL query before returning.',
        likelyFollowUp: 'Why is DTO projection even faster than loading full managed entities for read-only GET endpoints?',
      },
      {
        id: 'java-c3-v5',
        question: 'What is the difference between INNER JOIN, LEFT JOIN, and why can JOINing a 1-to-Many table inflate SUM() totals?',
        modelAnswer:
          'INNER JOIN returns only rows matching in both tables; LEFT JOIN keeps all left rows with NULLs where right matches are missing. Joining a 1-to-Many table duplicates parent rows once per child—so summing a parent column like order_total across 3 line items counts the order total 3 times unless you aggregate in a subquery or CTE first.',
        likelyFollowUp: 'What is the difference between WHERE and HAVING in SQL?',
      },
    ],
    flashcards: [
      { id: 'java-c3-f1', front: 'What causes the Hibernate N+1 problem?', back: '1 query fetches N parents, then iterating over each parent fires N separate lazy SQL queries for children.', interviewTip: 'Fix with JOIN FETCH, @EntityGraph, or DTO projections.' },
      { id: 'java-c3-f2', front: 'Why disable spring.jpa.open-in-view?', back: 'Prevents holding scarce HikariCP DB connections open during view rendering or slow HTTP calls.', interviewTip: 'Huge green flag in Spring Boot interviews.' },
      { id: 'java-c3-f3', front: 'How does JPA @Version work?', back: 'Emits UPDATE ... SET version = v+1 WHERE id = ? AND version = v; 0 updated rows throws OptimisticLockException.', interviewTip: 'Zero read locks—great default for normal CRUD.' },
      { id: 'java-c3-f4', front: 'Why avoid JOIN FETCH + Pageable on @OneToMany?', back: 'Hibernate pulls ALL rows into JVM RAM and paginates in memory (HHH90003004 warning).', interviewTip: 'Paginate parent IDs first, then fetch children via WHERE id IN (...).' },
      { id: 'java-c3-f5', front: 'What does ACID stand for?', back: 'Atomicity, Consistency, Isolation, Durability.', interviewTip: 'Know Dirty, Non-Repeatable, and Phantom read anomalies.' },
    ],
  },

  'fullstack-js/js-event-loop': {
    plainEnglishGuide: {
      whyItMatters:
        'JavaScript & Node.js fresher interviews ALWAYS test Event Loop output-prediction puzzles, Closures, Hoisting, Promises/async-await, and why a single-threaded Node.js server can handle 10,000 concurrent users without freezing.',
      everydayAnalogyTitle: 'Single Barista With Coffee Machines vs. 10 Waiters Standing Idle',
      everydayAnalogy:
        'A traditional thread-per-request server assigns 1 waiter to stand staring at the espresso machine until your coffee finishes. Node.js has 1 super-fast barista (the Event Loop): she starts your espresso machine (non-blocking I/O), immediately takes the next 50 orders, and hands you your cup the second the timer dings (callback/Promise)! Just never ask that single barista to chop 10,000 onions by hand (CPU-heavy loop) or the whole cafe line freezes!',
      glossary: [
        { term: 'Call Stack', plainMeaning: 'Where JavaScript executes synchronous function calls one-by-one (Last-In, First-Out).' },
        { term: 'Microtask Queue', plainMeaning: 'The VIP queue for Promise.then / async-await continuations—ALWAYS empties 100% before any setTimeout runs.' },
        { term: 'Macrotask (Task) Queue', plainMeaning: 'The regular queue for setTimeout, setInterval, and DOM/I/O callbacks.' },
        { term: 'Closure', plainMeaning: 'When an inner function remembers and keeps access to variables from its outer function even after the outer function has finished running.' },
        { term: 'libuv (Node.js)', plainMeaning: 'The C library powering Node.js non-blocking OS sockets, file system threadpool, and event loop phases.' },
      ],
    },
    conceptVisual: {
      kind: 'event-loop',
      title: 'JavaScript Event Loop Priority — Call Stack → VIP Microtasks → Macrotasks',
      caption: 'Memorize this exact 3-stage priority order to nail 100% of JavaScript async output prediction questions in interviews.',
      keyTakeawayCallout: 'Whenever an interviewer hands you console.log + setTimeout(0) + Promise.resolve(), trace strictly: 1. Sync code → 2. ALL Microtasks → 3. Next Macrotask.',
    },
    deepConcepts: [
      {
        heading: 'Closures, var vs. let/const & Lexical Scope (Asked in Every JS Interview)',
        body: 'A Closure is simply a function bundled together with its surrounding memory backpack of outer variables. It powers React hooks, data privacy, debouncing, and memoization.',
        steps: [
          'var is function-scoped and hoisted initialized as undefined—causing the classic for (var i = 0; i < 3; i++) setTimeout(() => log(i)) bug that prints 3, 3, 3!',
          'let and const are block-scoped ({ ... }) and sit in the Temporal Dead Zone (TDZ) until declared—each loop iteration creates a fresh i, so it cleanly prints 0, 1, 2.',
          'const prevents reassigning the variable reference, NOT mutating properties inside an object or array (const arr = []; arr.push(1) is valid!).',
        ],
        realWorldExample: 'A debounce(fn, 300) function uses a Closure to remember timerId between user keystrokes so your search bar only calls the backend API once the user pauses typing for 300ms.',
        keyTakeaway: 'Always use const by default, let when reassigning, and NEVER var in modern JavaScript/TypeScript.',
      },
      {
        heading: 'Promises, async/await & Sequential vs. Parallel Mistake',
        body: 'async/await is clean syntactic sugar over Promises—it does NOT make JavaScript multithreaded! One subtle mistake freshers make slows APIs down by 3×.',
        steps: [
          'Slow Waterfall: const user = await fetchUser(); const orders = await fetchOrders(); — waits for fetchUser() to completely finish before even starting fetchOrders()!',
          'Fast Parallel: const [user, orders] = await Promise.all([fetchUser(), fetchOrders()]); — fires BOTH network requests simultaneously, cutting total latency in half!',
          'Error handling: use Promise.allSettled() when partial UI rendering is better than failing the entire dashboard if one non-critical widget errors.',
        ],
        realWorldExample: 'If fetchProfile takes 150ms and fetchNotifications takes 150ms, sequential awaits take 300ms while Promise.all takes only 150ms.',
        keyTakeaway: 'Never await independent async calls sequentially—launch them concurrently with Promise.all or Promise.allSettled.',
      },
      {
        heading: 'Why Node.js Excels at I/O-Bound APIs & How to Handle CPU Tasks Safely',
        body: 'Because Node.js runs your JavaScript on one main Event Loop thread, understanding what blocks it vs. what stays non-blocking is crucial for backend roles.',
        steps: [
          'Non-blocking (Fast in Node.js): database queries, Redis calls, HTTP requests, WebSockets, streaming files—OS kernel epoll/kqueue notifies Node when bytes arrive.',
          'Blocking (Kills Node.js throughput!): synchronous fs.readFileSync, huge JSON.parse on 50MB files, bcrypt.hashSync, or heavy image/video loops on the main thread.',
          'Fix CPU work: use async variants (crypto.scrypt / bcrypt.hash), offload heavy computation to Node Worker Threads (worker_threads), or push jobs to a background queue (BullMQ/SQS).',
        ],
        realWorldExample: 'Calling bcrypt.hashSync() on login freezes the entire Node.js server for 150ms per user—capping your server at just 6 logins per second for ALL users!',
        keyTakeaway: 'Never use *Sync functions inside Express/Fastify request handlers; offload CPU-heavy work to Worker Threads or queues.',
      },
    ],
    workedExample: {
      title: 'Tracing a Tricky JS Event Loop + async/await Puzzle Line-by-Line',
      scenario: 'Interviewer writes: console.log("A"); setTimeout(() => console.log("B"), 0); Promise.resolve().then(() => console.log("C")).then(() => console.log("D")); console.log("E"); — What is the exact output order?',
      steps: [
        { stepTitle: 'Step 1: Run all Synchronous Call Stack code', detail: '"A" prints immediately. setTimeout schedules callback "B" into the Macrotask Queue. Promise.resolve() schedules "C" into the VIP Microtask Queue. "E" prints immediately. Output so far: A, E.' },
        { stepTitle: 'Step 2: Drain the ENTIRE Microtask Queue', detail: 'Call stack is now empty, so Event Loop drains VIP Microtasks BEFORE checking timers. "C" runs and queues its chained .then("D") onto the Microtask Queue—which ALSO drains immediately! Output so far: A, E, C, D.' },
        { stepTitle: 'Step 3: Take 1 task from the Macrotask Queue', detail: 'Only after the Microtask Queue is 100% empty does the Event Loop run setTimeout callback "B".' },
      ],
      finalAnswer: 'Exact output: A → E → C → D → B.',
    },
    extraPitfalls: [
      'Confusing == (loose equality with weird type coercion like "0" == false being true) with === (strict equality checking both type and value).',
      'Forgetting that an async function ALWAYS returns a Promise—even if you write return 42 inside it.',
    ],
    extraQuiz: [
      {
        id: 'js-c1-q5',
        domainSlug: 'fullstack-js',
        chapterId: 'js-event-loop',
        difficulty: 'Foundational',
        prompt: 'What does `for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 0); }` print, and why?',
        options: [
          '0, 1, 2 because setTimeout copies i immediately',
          '3, 3, 3 because var is function-scoped so all 3 callbacks close over the exact same shared i after the loop finishes',
          'undefined, undefined, undefined',
          'Throws ReferenceError',
        ],
        correctIndex: 1,
        rationale: 'Switching var to let creates a fresh block-scoped binding per iteration, printing 0, 1, 2.',
      },
      {
        id: 'js-c1-q6',
        domainSlug: 'fullstack-js',
        chapterId: 'js-event-loop',
        difficulty: 'Applied',
        prompt: 'You need to load userProfile (120ms) and recentOrders (140ms) which do NOT depend on each other. Which code is faster?',
        options: [
          'const p = await fetchProfile(); const o = await fetchOrders(); (~260ms)',
          'const [p, o] = await Promise.all([fetchProfile(), fetchOrders()]); (~140ms)',
          'Both take the exact same time',
          'Wrap both in setTimeout(0)',
        ],
        correctIndex: 1,
        rationale: 'Promise.all starts both I/O requests concurrently so total wait time equals the slower request (~140ms), not their sum.',
      },
      {
        id: 'js-c1-q7',
        domainSlug: 'fullstack-js',
        chapterId: 'js-event-loop',
        difficulty: 'Foundational',
        prompt: 'You render a dynamic table with 1,000 clickable rows. Why is Event Delegation (one click listener on the parent <tbody>) better than 1,000 separate row listeners?',
        options: [
          'Event Delegation disables CSS hover states',
          'Clicks bubble up to the parent, so one listener uses far less memory and automatically handles newly added rows without re-binding listeners',
          'Browsers forbid more than 50 click listeners per page',
          'Event Delegation skips the JavaScript Event Loop',
        ],
        correctIndex: 1,
        rationale: 'Event bubbling lets a single parent handler inspect event.target.closest("tr"), keeping memory flat and simplifying dynamic DOM updates.',
      },
    ],
    extraViva: [
      {
        id: 'js-c1-v3',
        question: 'Explain JavaScript Closures in 30 seconds and give one real-world use case.',
        modelAnswer:
          'A closure happens when an inner function remembers variables from its outer lexical scope even after the outer function has returned. In real apps, closures power private counter state, debounce/throttle utilities, event listeners, and custom hooks where state must persist across calls without polluting global scope.',
        likelyFollowUp: 'Can closures cause memory leaks if you accidentally capture a giant DOM element or array?',
      },
      {
        id: 'js-c1-v4',
        question: 'What is the difference between TypeScript interface vs. type, and why do teams use TypeScript?',
        modelAnswer:
          'TypeScript adds static compile-time type checking on top of JavaScript, catching null bugs, API contract mismatches, and typos in your editor before deployment (with zero runtime overhead since types are erased). Interfaces are great for extendable object contracts and class shapes, while type aliases also support unions (type Status = "ok" | "error"), tuples, and mapped types.',
        likelyFollowUp: 'What is the difference between unknown and any in TypeScript?',
      },
      {
        id: 'js-c1-v5',
        question: 'Why does calling an unawaited Promise inside Array.forEach fail to wait for all items?',
        modelAnswer:
          'Array.forEach ignores returned Promises—it fires all async callbacks synchronously and exits immediately! To process sequentially use a for...of loop with await; to process concurrently use await Promise.all(items.map(async item => ...)).',
        likelyFollowUp: 'How would you limit concurrency to 5 requests at a time if you have 1,000 URLs to fetch?',
      },
    ],
    flashcards: [
      { id: 'js-c1-f1', front: 'Exact Event Loop execution priority?', back: '1. Sync Call Stack → 2. ALL Microtasks (Promises/await) → 3. One Macrotask (setTimeout/I/O) → repeat.', interviewTip: 'Guaranteed to appear in JS fresher interviews.' },
      { id: 'js-c1-f2', front: 'var vs. let vs. const?', back: 'var = function-scoped, hoisted undefined. let/const = block-scoped, TDZ until declaration. const locks binding, not object internals.', interviewTip: 'Always use const by default.' },
      { id: 'js-c1-f3', front: 'Promise.all vs. Promise.allSettled?', back: 'Promise.all fails fast on the first rejection; allSettled waits for all and returns {status, value/reason} for each.', interviewTip: 'Use allSettled for resilient multi-widget dashboards.' },
      { id: 'js-c1-f4', front: 'Debounce vs. Throttle?', back: 'Debounce fires once after user stops typing for N ms; Throttle fires at most once every N ms during continuous scroll/drag.', interviewTip: 'Know how to write a 6-line debounce function using a closure!' },
      { id: 'js-c1-f5', front: 'TypeScript unknown vs. any?', back: 'any disables type checking completely (unsafe); unknown forces you to narrow/check the type before using it (safe).', interviewTip: 'Prefer unknown for external API JSON and catch blocks.' },
    ],
  },

  'fullstack-js/frontend-ssr-performance': {
    plainEnglishGuide: {
      whyItMatters:
        'Frontend & Full Stack interviews go far beyond writing components—they test how the browser actually turns HTML/CSS/JS into pixels, why SSR + Hydration matters for SEO/speed, how CORS works, and how to diagnose slow pages using Core Web Vitals.',
      everydayAnalogyTitle: 'Pre-Cooked Meal vs. Cooking From Raw Ingredients at the Table',
      everydayAnalogy:
        'Pure Client-Side Rendering (CSR) hands the hungry user an empty plate plus a box of raw ingredients (a 2MB JS bundle) and makes them wait while the browser cooks the page. Server-Side Rendering (SSR) serves the warm, visible HTML meal immediately in 100ms—then quietly hands them utensils (Hydration) so they can click buttons interactively!',
      glossary: [
        { term: 'CSR vs. SSR vs. SSG', plainMeaning: 'CSR renders in the browser; SSR builds HTML on the server per request; SSG pre-builds static HTML files at deploy time.' },
        { term: 'Hydration', plainMeaning: 'The browser attaching JavaScript event listeners and reactive state onto server-rendered HTML without redrawing the whole page.' },
        { term: 'Core Web Vitals (LCP, INP, CLS)', plainMeaning: 'Google’s 3 user-experience metrics: LCP (load speed), INP (click responsiveness), and CLS (visual stability / zero layout jumps).' },
        { term: 'CORS', plainMeaning: 'Browser security policy controlling which external origins (domain + protocol + port) are allowed to read your API responses.' },
        { term: 'Code Splitting / Lazy Loading', plainMeaning: 'Breaking one giant JS file into smaller route chunks so users only download the code for the page they actually open.' },
      ],
    },
    conceptVisual: {
      kind: 'render-pipeline',
      title: 'Browser Critical Rendering Path — DOM + CSSOM → Layout → Paint → GPU Composite',
      caption: 'See why animating width/top forces expensive Layout recalculations while transform and opacity jump straight to the 60fps GPU Compositor.',
      keyTakeawayCallout: 'Every 60fps frame has only 16.6 ms! Keep animations on transform/opacity and reserve explicit image width/height to eliminate CLS jumps.',
    },
    deepConcepts: [
      {
        heading: 'How CORS Actually Works (So You Never Panic at a Red Console Error)',
        body: 'Almost every fresher has hit "Blocked by CORS policy" and gotten confused. Understanding it takes 60 seconds and impresses interviewers immediately.',
        steps: [
          'CORS is enforced by the BROWSER (Same-Origin Policy), NOT curl or Postman—two URLs have a different origin if protocol (http/https), domain, OR port differs (localhost:4200 vs. localhost:3000).',
          'For non-simple requests (like POST with JSON + Authorization header), the browser automatically sends an OPTIONS "Preflight" request first asking the backend for permission.',
          'The backend must reply with Access-Control-Allow-Origin (an exact origin like https://app.example.com—NEVER wildcard * when sending cookies with Access-Control-Allow-Credentials: true!).',
        ],
        realWorldExample: 'Putting Access-Control-Allow-Origin: * together with credentials: "include" fails in every browser by design—you must echo the exact allowlisted frontend origin.',
        keyTakeaway: 'CORS is a browser safeguard configured on the SERVER via response headers—never disable browser security as a fix.',
      },
      {
        heading: 'HTTP Caching Headers That Make Web Apps Feel Instant',
        body: 'The fastest network request is the one you never have to send! Mastering Cache-Control and ETag turns a sluggish web app into a blazing-fast CDN-backed experience.',
        steps: [
          'Hashed Assets (main.a8f31c.js): filename changes on every build, so serve Cache-Control: public, max-age=31536000, immutable — cached for 1 full year with ZERO network requests!',
          'HTML Entry (index.html): filename never changes, so serve Cache-Control: no-cache + ETag — browser asks server "Has ETag changed?" and gets a tiny 304 Not Modified if unchanged.',
          'Private API Data (/api/me): serve Cache-Control: private, no-store so shared CDNs never accidentally cache one user’s profile and serve it to another!',
        ],
        realWorldExample: 'Never set max-age=31536000 on index.html—otherwise users stay trapped on an old broken release for a whole year!',
        keyTakeaway: 'Immutable long cache for hashed JS/CSS; no-cache + ETag for HTML; private/no-store for user-specific secrets.',
      },
      {
        heading: 'Frontend Performance Checklist for Interviews (LCP, INP, CLS)',
        body: 'When an interviewer asks "Our React/Angular e-commerce page takes 6 seconds to load—how do you optimize it?", answer systematically across network, rendering, and bundle size.',
        steps: [
          'Fix LCP (Loading): serve compressed WebP/AVIF images via CDN, preload the hero image (<link rel="preload">), enable Brotli/Gzip, and use SSR/SSG for immediate HTML.',
          'Fix INP (Responsiveness): route-level lazy loading / code splitting, virtualize long lists (10,000 rows), and break up long JS tasks so the main thread stays free for clicks.',
          'Fix CLS (Layout Stability): ALWAYS set explicit width/height or aspect-ratio on images, ads, and skeleton placeholders so text never jumps downward while loading.',
        ],
        realWorldExample: 'Replacing a 4MB uncompressed PNG hero banner with an 85KB WebP image + explicit aspect-[16/9] container dropped LCP from 5.2s to 1.1s and CLS to 0.00.',
        keyTakeaway: 'Always diagnose with Lighthouse / Chrome DevTools Performance tab BEFORE blindly micro-optimizing code.',
      },
    ],
    workedExample: {
      title: 'Diagnosing a Slow SPA Landing Page in an Interview',
      scenario: 'Interviewer says: "Our marketing landing page has a 4.8s LCP, scores poorly on Google SEO, and the layout jumps when images load. Walk me through your fixes."',
      steps: [
        { stepTitle: 'Fix 1: Switch Marketing Page from CSR to SSG/SSR', detail: 'Pre-render HTML on the server/CDN (SSG) so Googlebot and users immediately receive full semantic HTML and headings on byte 1 instead of waiting for a blank <div id="root">.' },
        { stepTitle: 'Fix 2: Cut Bundle & Image Payload', detail: 'Code-split admin/dashboard routes lazily, convert hero PNGs to WebP/AVIF, lazy-load below-the-fold images (loading="lazy"), and preload the above-the-fold hero image (fetchpriority="high").' },
        { stepTitle: 'Fix 3: Eliminate Layout Shifts (CLS → 0)', detail: 'Add explicit width/height attributes or CSS aspect-ratio boxes on every image and use font-display: swap so fonts never hide text.' },
      ],
      finalAnswer: 'Move marketing routes to SSG/CDN, optimize/preload the LCP hero image, lazy-load secondary routes/images, and lock aspect ratios to achieve LCP < 1.5s and CLS < 0.05.',
    },
    extraPitfalls: [
      'Putting loading="lazy" on the main above-the-fold hero image—this actually HURTS LCP because the browser delays fetching the most important image on the page!',
      'Using Access-Control-Allow-Origin: * on an API that uses cookies/credentials (browsers strictly reject that combination).',
    ],
    extraQuiz: [
      {
        id: 'js-c2-q5',
        domainSlug: 'fullstack-js',
        chapterId: 'frontend-ssr-performance',
        difficulty: 'Foundational',
        prompt: 'In an SSR web app (Angular SSR / Next.js), what happens during client-side "Hydration"?',
        options: [
          'The browser deletes the server HTML and asks the database for new rows',
          'The browser attaches JavaScript event listeners and component state directly onto the already-painted server-rendered DOM nodes so the page becomes interactive without a full re-render flash',
          'The server compresses PNG images into WebP',
          'The browser caches CSS files in localStorage',
        ],
        correctIndex: 1,
        rationale: 'SSR delivers instant first paint (great LCP/SEO), and Hydration seamlessly brings that existing HTML alive with client-side interactivity.',
      },
      {
        id: 'js-c2-q6',
        domainSlug: 'fullstack-js',
        chapterId: 'frontend-ssr-performance',
        difficulty: 'Applied',
        prompt: 'Why does a browser send an HTTP OPTIONS request before a cross-origin POST with `Content-Type: application/json` and an `Authorization` header?',
        options: [
          'To test internet speed',
          'It is a CORS Preflight request verifying that the server explicitly permits the origin, HTTP method, and custom headers before sending the actual mutation',
          'To compress the JSON payload',
          'Because browsers cannot send POST requests directly',
        ],
        correctIndex: 1,
        rationale: 'Preflight protects legacy servers from unexpected cross-origin state-changing requests carrying custom headers.',
      },
      {
        id: 'js-c2-q7',
        domainSlug: 'fullstack-js',
        chapterId: 'frontend-ssr-performance',
        difficulty: 'Applied',
        prompt: 'What is the purpose of `<script defer>` compared to a normal blocking `<script>` tag in `<head>`?',
        options: [
          'defer downloads the script in parallel without blocking HTML parsing and executes it in order right after the DOM is parsed',
          'defer deletes the script on mobile devices',
          'defer pauses HTML parsing immediately until the script finishes downloading',
          'defer prevents CSS from loading',
        ],
        correctIndex: 0,
        rationale: 'Render-blocking scripts in <head> stall First Contentful Paint; defer lets HTML parse uninterrupted while preserving script execution order.',
      },
    ],
    extraViva: [
      {
        id: 'js-c2-v3',
        question: 'Explain localStorage vs. sessionStorage vs. Cookies in 40 seconds.',
        modelAnswer:
          'localStorage holds ~5–10 MB per origin permanently across browser restarts and is never sent to the server automatically. sessionStorage holds ~5 MB only for the lifetime of a single browser tab. Cookies are tiny (~4 KB), automatically sent on matching HTTP requests, and uniquely support the HttpOnly flag—making cookies the right home for auth tokens, and localStorage right for UI preferences like dark mode.',
        likelyFollowUp: 'Why is localStorage unsafe for storing refresh tokens?',
      },
      {
        id: 'js-c2-v4',
        question: 'What is Tree Shaking and Code Splitting in modern bundlers like Vite/Webpack?',
        modelAnswer:
          'Tree Shaking removes unused ES module exports at build time—so importing one helper from a huge library does not ship the other 99 functions. Code Splitting divides the remaining app into separate route chunks downloaded on demand when a user visits that page, keeping initial load super small.',
        likelyFollowUp: 'Why do ES Modules (import/export) enable better Tree Shaking than CommonJS (require)?',
      },
      {
        id: 'js-c2-v5',
        question: 'What is Hydration in Angular/Next.js SSR and what causes a Hydration Mismatch error?',
        modelAnswer:
          'Hydration is the browser reusing the server-generated HTML and attaching JavaScript event listeners and state to make it interactive. A Hydration Mismatch happens when the server renders different HTML than the browser’s first pass—for example calling Date.now(), Math.random(), or reading window.innerWidth during initial render.',
        likelyFollowUp: 'How do you safely read localStorage or window in an SSR app?',
      },
    ],
    flashcards: [
      { id: 'js-c2-f1', front: 'What are the 3 Core Web Vitals?', back: 'LCP (Largest Contentful Paint < 2.5s), INP (Interaction to Next Paint < 200ms), CLS (Cumulative Layout Shift < 0.1).', interviewTip: 'Notice INP replaced older FID!' },
      { id: 'js-c2-f2', front: 'Which 2 CSS properties animate smoothly on the GPU?', back: 'transform and opacity — they skip both Layout (Reflow) and Paint.', interviewTip: 'Avoid animating width, height, top, or left.' },
      { id: 'js-c2-f3', front: 'Why should index.html NEVER use max-age=31536000?', back: 'Its URL never changes, so users would stay stuck on stale HTML pointing to deleted JS bundles. Use no-cache + ETag.', interviewTip: 'Use immutable 1-year cache ONLY on content-hashed bundles.' },
      { id: 'js-c2-f4', front: 'Who enforces CORS — the browser or the server?', back: 'The BROWSER enforces it based on Access-Control-Allow-* headers sent by the SERVER.', interviewTip: 'curl and server-to-server calls ignore CORS completely.' },
      { id: 'js-c2-f5', front: 'localStorage vs. Cookies for auth?', back: 'HttpOnly + Secure + SameSite Cookies for auth tokens; localStorage only for non-sensitive UI state.', interviewTip: 'JS XSS can read localStorage directly.' },
    ],
  },

  'fullstack-js/apis-database-indexing': {
    plainEnglishGuide: {
      whyItMatters:
        'Designing clean REST APIs and making SQL queries fast with B-Tree indexes are daily bread-and-butter skills for EVERY full-stack and backend engineer. Freshers who understand HTTP idempotency, cursor pagination, and EXPLAIN ANALYZE immediately feel like experienced engineers.',
      everydayAnalogyTitle: 'Back-of-Book Index vs. Reading Every Single Page',
      everydayAnalogy:
        'Finding "Dijkstra" inside an 800-page textbook without an index means scanning page 1, 2, 3... all the way to page 612 (Full Table Scan, O(N)). Flipping to the alphabetical index at the back takes 2 seconds and jumps straight to page 612 (B-Tree Index, O(log N))! Just remember: adding 20 huge indexes slows down writing new pages because you must update all 20 indexes on every INSERT.',
      glossary: [
        { term: 'REST & HTTP Verbs', plainMeaning: 'GET reads (safe), POST creates (not idempotent), PUT replaces (idempotent), PATCH partially updates, DELETE removes.' },
        { term: 'Idempotency', plainMeaning: 'Calling the exact same API request 1 time or 5 times (after a network timeout retry) produces the exact same end state—never charging twice!' },
        { term: 'B-Tree Index', plainMeaning: 'Balanced sorted tree structure letting PostgreSQL/MySQL locate rows in O(log N) (~3–4 disk hops) and support fast range/ORDER BY queries.' },
        { term: 'Composite Index', plainMeaning: 'A multi-column index like (tenant_id, status, created_at) that obeys the Leftmost Prefix Rule.' },
        { term: 'Cursor (Keyset) Pagination', plainMeaning: 'Fetching the next page using WHERE id > last_seen_id LIMIT 20 instead of slow OFFSET 50000.' },
      ],
    },
    conceptVisual: {
      kind: 'btree-index',
      title: 'How a SQL B-Tree Index Locates 1 Row Among 10,000,000 in 3 Disk Hops',
      caption: 'Visualize how Root → Branch → Sorted Leaf nodes eliminate 99.9% of rows immediately—and why Composite Indexes follow the Leftmost Prefix Rule.',
      keyTakeawayCallout: 'Never blindly index every column! Each extra index speeds up SELECTs but slows down INSERT/UPDATE/DELETE and consumes RAM.',
    },
    deepConcepts: [
      {
        heading: 'HTTP Status Codes & REST Best Practices Every Interviewer Expects',
        body: 'Returning HTTP 200 OK with `{ "error": "Not found" }` is an instant red flag in API design interviews. Use clean noun-based URLs and accurate HTTP semantics.',
        steps: [
          '2xx Success: 200 OK (read/update), 201 Created (new resource created via POST), 202 Accepted (queued for async background job), 204 No Content (successful DELETE).',
          '4xx Client Mistakes: 400 Bad Request (invalid JSON/validation), 401 Unauthorized (not logged in), 403 Forbidden (logged in, no permission), 404 Not Found, 409 Conflict (duplicate email/version mismatch), 429 Too Many Requests (rate limited).',
          '5xx Server Crashes: 500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable, 504 Gateway Timeout.',
        ],
        realWorldExample: 'Use plural nouns like POST /api/v1/orders and GET /api/v1/orders/42 instead of verb URLs like /createNewOrder or /getOrderById.',
        keyTakeaway: 'Knowing the difference between 201 vs. 202, 401 vs. 403, and 409 vs. 429 makes your API design sound seasoned.',
      },
      {
        heading: 'Why SQL Queries Ignore Your Index (5 Common Mistakes!)',
        body: 'You added an index, yet EXPLAIN ANALYZE still shows "Seq Scan" (Full Table Scan). Almost always, one of these 5 traps broke index usage:',
        steps: [
          'Wrapping the indexed column in a function: WHERE LOWER(email) = "a@b.com" or YEAR(created_at) = 2026 disables a normal B-Tree index! Rewrite as range created_at >= "2026-01-01" or create a functional index.',
          'Leading wildcard LIKE: WHERE name LIKE "%kumar%" cannot use a B-Tree (use prefix "kumar%" or PostgreSQL pg_trgm trigram index).',
          'Breaking Leftmost Prefix: INDEX(tenant_id, created_at) cannot accelerate WHERE created_at > ... alone without tenant_id.',
          'Type mismatch: comparing a VARCHAR column to an unquoted integer forces implicit casting and skips the index.',
          'Low selectivity: indexing a boolean column (is_active) where 90% of rows are true—Postgres smartly prefers Seq Scan over random disk hops.',
        ],
        realWorldExample: 'Changing WHERE DATE(created_at) = "2026-05-01" to WHERE created_at >= "2026-05-01" AND created_at < "2026-05-02" turned a 4.2-second full scan into a 3-millisecond index scan!',
        keyTakeaway: 'Never wrap an indexed column inside a SQL function on the left side of WHERE; always verify with EXPLAIN ANALYZE.',
      },
      {
        heading: 'REST vs. GraphQL vs. gRPC — Picking the Right API Style',
        body: 'Freshers often think GraphQL or gRPC replaces REST everywhere. Knowing the clean strengths of each makes you nail architecture follow-ups.',
        steps: [
          'REST (JSON over HTTP): Best default for public APIs, CRUD web apps, and CDN HTTP caching—simple, universal, easy to debug.',
          'GraphQL: Great when mobile/web clients need flexible nested fields without over-fetching or under-fetching (watch out for N+1 queries—solve with DataLoader batching!).',
          'gRPC (Protobuf over HTTP/2): Ultra-fast compact binary payloads with strict schemas and bi-directional streaming—gold standard for internal microservice-to-microservice calls.',
        ],
        realWorldExample: 'Many large companies expose REST or GraphQL to external browsers/mobile apps at the API Gateway, while internal backend services talk to each other over gRPC.',
        keyTakeaway: 'REST for public simplicity & HTTP caching; GraphQL for flexible multi-client views; gRPC for high-speed internal microservices.',
      },
    ],
    workedExample: {
      title: 'Optimizing a 6-Second Slow Orders Query With EXPLAIN ANALYZE',
      scenario: 'Interviewer gives: SELECT id, total_cents FROM orders WHERE user_id = 42 AND status = "PAID" ORDER BY created_at DESC LIMIT 20; on a 50-million-row table taking 6 seconds.',
      steps: [
        { stepTitle: 'Step 1: Run EXPLAIN ANALYZE', detail: 'Spot "Seq Scan on orders" + "Sort Method: external merge Disk" — PostgreSQL is scanning all 50M rows and sorting them on disk!' },
        { stepTitle: 'Step 2: Apply Equality-First, Range/Sort-Second Index Rule', detail: 'Put equality columns (user_id, status) FIRST in the composite index, followed by the ORDER BY column (created_at DESC).' },
        { stepTitle: 'Step 3: Upgrade to a Covering Index', detail: 'CREATE INDEX idx_orders_user_status_date ON orders (user_id, status, created_at DESC) INCLUDE (total_cents);' },
        { stepTitle: 'Step 4: Measure Result', detail: 'PostgreSQL executes an "Index Only Scan" touching 20 leaf entries in < 2 milliseconds with zero heap fetches and zero sorting!' },
      ],
      finalAnswer: 'Use equality columns first, sort/range column last, and INCLUDE selected columns for a sub-2ms Index-Only Scan.',
    },
    extraPitfalls: [
      'Using OFFSET 100000 LIMIT 20 for infinite-scroll feeds—Postgres still reads and throws away 100,000 rows on every page click, AND new inserts cause duplicate items between pages!',
      'Retrying a failed POST /payments call without an Idempotency-Key header—risking charging the customer twice if the first request actually succeeded before the timeout.',
    ],
    extraQuiz: [
      {
        id: 'js-c3-q5',
        domainSlug: 'fullstack-js',
        chapterId: 'apis-database-indexing',
        difficulty: 'Foundational',
        prompt: 'Which query CAN use a composite B-Tree index on `(tenant_id, status, created_at)` effectively?',
        options: [
          'WHERE status = "OPEN"',
          'WHERE created_at > "2026-01-01"',
          'WHERE tenant_id = 7 AND status = "OPEN" ORDER BY created_at DESC',
          'WHERE LOWER(tenant_id) = "7"',
        ],
        correctIndex: 2,
        rationale: 'Composite B-Tree indexes follow the Leftmost Prefix Rule—filtering on tenant_id first (and status next) unlocks the sorted created_at tail cleanly.',
      },
      {
        id: 'js-c3-q6',
        domainSlug: 'fullstack-js',
        chapterId: 'apis-database-indexing',
        difficulty: 'Applied',
        prompt: 'Why does `WHERE email LIKE "%gmail.com"` fail to use a standard B-Tree index on `email`?',
        options: [
          'B-Trees cannot store strings',
          'A B-Tree sorts strings left-to-right from the first character, so a leading wildcard % means matching entries could sit anywhere in the tree',
          'LIKE is deprecated in SQL',
          'Only primary keys can be indexed',
        ],
        correctIndex: 1,
        rationale: 'Prefix searches ("alice%") use a B-Tree range scan cleanly; suffix/substring searches require a trigram (GIN/pg_trgm) or full-text search index.',
      },
      {
        id: 'js-c3-q7',
        domainSlug: 'fullstack-js',
        chapterId: 'apis-database-indexing',
        difficulty: 'Foundational',
        prompt: 'Why should a backend NOT add 15 separate indexes to a high-write orders table?',
        options: [
          'PostgreSQL allows a maximum of 3 indexes per table',
          'Every INSERT, UPDATE, and DELETE must update every index B-Tree too, increasing write latency, disk space, and RAM pressure',
          'Indexes make SELECT queries slower',
          'Indexes disable ACID transactions',
        ],
        correctIndex: 1,
        rationale: 'Indexes trade extra disk space and slower writes for dramatically faster reads—create only targeted composite indexes backed by real query plans.',
      },
    ],
    extraViva: [
      {
        id: 'js-c3-v3',
        question: 'Explain PUT vs. PATCH vs. POST in REST APIs, including idempotency.',
        modelAnswer:
          'POST creates a new resource and is NOT idempotent (calling it twice creates two orders unless guarded by an Idempotency-Key). PUT replaces an entire resource at a known URI and IS idempotent (calling it twice leaves the exact same final state). PATCH applies a partial update to specific fields.',
        likelyFollowUp: 'How do you implement an Idempotency-Key safely on POST /payments?',
      },
      {
        id: 'js-c3-v4',
        question: 'What is Database Normalization (1NF, 2NF, 3NF) and when would you intentionally Denormalize?',
        modelAnswer:
          'Normalization eliminates duplicate data and update anomalies by splitting tables cleanly (atomic cells in 1NF, full primary-key dependency in 2NF, no transitive non-key dependencies in 3NF). You intentionally denormalize—like storing a cached comment_count on a Post row—when read-heavy pages cannot afford expensive multi-table JOINs on every request.',
        likelyFollowUp: 'How do you keep a denormalized counter column accurate under concurrent writes?',
      },
      {
        id: 'js-c3-v5',
        question: 'Why does Cursor (Keyset) Pagination beat OFFSET Pagination for large datasets?',
        modelAnswer:
          'OFFSET 100000 LIMIT 20 forces the database to scan and discard 100,000 rows first—getting linearly slower on deep pages—and if a new row is inserted while scrolling, items shift and appear twice. Cursor pagination (WHERE id < last_id ORDER BY id DESC LIMIT 20) jumps straight to last_id in O(log N) via the B-Tree index with zero drift.',
        likelyFollowUp: 'What is the one UX limitation of Cursor Pagination compared to Offset?',
      },
    ],
    flashcards: [
      { id: 'js-c3-f1', front: 'Composite Index Column Ordering Rule?', back: 'Put Equality (=) columns FIRST, then Range (> / <) or ORDER BY columns LAST (Leftmost Prefix Rule).', interviewTip: 'Use INCLUDE(...) for Index-Only Scans.' },
      { id: 'js-c3-f2', front: 'Why does WHERE YEAR(date) = 2026 skip indexes?', back: 'Wrapping an indexed column in a function disables B-Tree lookup. Rewrite as date >= "2026-01-01" AND date < "2027-01-01".', interviewTip: 'Known as making a predicate SARGable.' },
      { id: 'js-c3-f3', front: 'Offset vs. Cursor Pagination?', back: 'Offset = O(N) deep scans + duplicate drift on inserts. Cursor (WHERE id > last_id) = constant O(log N) speed.', interviewTip: 'Standard for feeds, chats, and public APIs.' },
      { id: 'js-c3-f4', front: 'How to make POST /payments idempotent?', back: 'Client sends a UUID Idempotency-Key header stored with a UNIQUE DB constraint so retries return the saved original response.', interviewTip: 'Essential in fintech/e-commerce interviews.' },
      { id: 'js-c3-f5', front: 'When pick gRPC over REST?', back: 'High-throughput internal microservice calls needing strict Protobuf schemas, low latency, or HTTP/2 streaming.', interviewTip: 'Keep REST/GraphQL at public browser edge.' },
    ],
  },
};
