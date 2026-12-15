import {
  BookChapter,
  ChapterDepthPack,
  DomainBook,
  MiniProjectSpec,
  ResumeDefenseNote,
  StudyPath,
  TrackGroup,
} from '../core/models';
import { DOMAINS_FOUNDATION } from './domains-foundation';
import { FOUNDATION_DBMS_EXTRA_CHAPTERS, FOUNDATION_PY_EXTRA_CHAPTERS } from './domains-foundation-extra';
import { DOMAINS_PYTHON_BACKEND } from './domains-python-backend';
import { DOMAINS_AI_SEC } from './domains-ai-sec';
import { DOMAINS_FULLSTACK } from './domains-fullstack';
import { JAVA_BRANCH_EXTRA_CHAPTERS } from './domains-java-extra';
import { DOMAINS_BIGDATA_NETSEC } from './domains-bigdata-netsec';
import { DOMAINS_CLOUD_SYSDESIGN } from './domains-cloud-sysdesign';
import { SYSDESIGN_EXTRA_CHAPTERS } from './domains-sysdesign-extra';
import { DEPTH_AI_SEC } from './depth-ai-sec';
import { DEPTH_FULLSTACK } from './depth-fullstack';
import { DEPTH_BIGDATA_NETSEC } from './depth-bigdata-netsec';
import { DEPTH_CLOUD_SYSDESIGN } from './depth-cloud-sysdesign';

export { FOUNDATION_7DAY_PLAN } from './foundation-planner';

const ALL_DEPTH_PACKS: Record<string, ChapterDepthPack> = {
  ...DEPTH_AI_SEC,
  ...DEPTH_FULLSTACK,
  ...DEPTH_BIGDATA_NETSEC,
  ...DEPTH_CLOUD_SYSDESIGN,
};

const EXTRA_CHAPTERS_BY_SLUG: Record<string, BookChapter[]> = {
  'foundation-python-oop': FOUNDATION_PY_EXTRA_CHAPTERS,
  'foundation-dbms-os': FOUNDATION_DBMS_EXTRA_CHAPTERS,
  'fullstack-java': JAVA_BRANCH_EXTRA_CHAPTERS,
  'system-design': SYSDESIGN_EXTRA_CHAPTERS,
};

const UPDATED_SPRINT_HOURS: Record<string, number> = {
  'foundation-python-oop': 5.5,
  'foundation-dbms-os': 6.0,
  'fullstack-java': 6.5,
  'system-design': 6.0,
};

const TRACK_METADATA: Record<string, { trackGroup: TrackGroup; trackLabel: string; editionNumber?: string }> = {
  'foundation-python-oop': { trackGroup: 'core-foundation', trackLabel: 'Core Foundation · Days 1–2' },
  'foundation-dbms-os': { trackGroup: 'core-foundation', trackLabel: 'Core Foundation · Days 3–4 (DBMS, SQL, OS & CN)' },
  'fullstack-js': { trackGroup: 'core-foundation', trackLabel: 'Core Foundation · Days 5–7 (JS/React/Node)' },
  'branch-python-backend': { trackGroup: 'python-backend', trackLabel: 'Branch A · Python Backend (FastAPI, Flask & Auth)' },
  'fullstack-java': { trackGroup: 'java-backend', trackLabel: 'Branch B · Java Backend (Core Java, Spring & StoreBook)', editionNumber: 'Vol. B2' },
  cybersecurity: { trackGroup: 'specialized', trackLabel: 'Specialized Stack 01 · Security' },
  'ai-ml': { trackGroup: 'specialized', trackLabel: 'Specialized Stack 02 · AI & ML' },
  'system-design': { trackGroup: 'specialized', trackLabel: 'Specialized Stack 03 · System Design & MySQL' },
  'cloud-devops': { trackGroup: 'specialized', trackLabel: 'Specialized Stack 04 · Cloud & DevOps' },
  'network-security': { trackGroup: 'specialized', trackLabel: 'Specialized Stack 05 · Network Eng' },
  'big-data': { trackGroup: 'specialized', trackLabel: 'Specialized Stack 06 · Big Data' },
};

const EXTRA_MINI_PROJECTS: Record<string, MiniProjectSpec> = {
  'fullstack-js/js-event-loop': {
    title: 'Debounced Search Input & Async Concurrency Limiter',
    estimatedMinutes: 35,
    goal:
      'Build a reusable TypeScript debounce() utility and a runWithConcurrencyLimit(tasks, limit) Promise pool—two of the highest-frequency JS/TS machine-coding prompts.',
    architectureSteps: [
      'Implement debounce(fn, delayMs) using a closure over timeoutId plus .cancel() cleanup.',
      'Implement promisePool(tasks, maxConcurrent) executing at most N async fetches simultaneously while preserving output index order.',
      'Add a microtask vs. macrotask prediction script verifying Promise.resolve().then(...) runs before setTimeout(..., 0).',
    ],
    deliverables: [
      'Zero-dependency TypeScript utilities with strict generics and passing unit tests.',
      'Ability to explain closures, timer cleanup, and the microtask queue on a whiteboard.',
    ],
  },
  'fullstack-js/frontend-ssr-performance': {
    title: 'Lighthouse 90+ Semantic Landing Page Audit (Banking Digest Playbook)',
    estimatedMinutes: 40,
    goal:
      'Optimize a React/HTML landing page from slow CSR to crisp semantic HTML5 with JSON-LD structured data, WebP responsive images, and zero Cumulative Layout Shift (CLS).',
    architectureSteps: [
      'Replace nested <div> soup with semantic <header>, <main>, <article>, and <nav> landmarks plus meta OpenGraph tags.',
      'Add explicit width/height attributes and loading="lazy" on below-the-fold WebP images to eliminate CLS.',
      'Embed a valid <script type="application/ld+json"> schema block and verify Core Web Vitals (LCP < 2.5s, CLS < 0.1).',
    ],
    deliverables: [
      'Before/after Lighthouse checklist directly defending your real-world Banking Digest SEO impact (56 → 85).',
    ],
  },
  'fullstack-js/apis-database-indexing': {
    title: 'Idempotent REST Orders API With Cursor Pagination',
    estimatedMinutes: 45,
    goal:
      'Design a clean Express/Node REST router exposing POST /api/orders (with Idempotency-Key deduplication) and GET /api/orders?cursor=...&limit=20 backed by a composite B-Tree index.',
    architectureSteps: [
      'Validate payloads in middleware returning 400 Bad Request with structured field errors before hitting controllers.',
      'Enforce unique Idempotency-Key storage so retried POST requests return the original 201 Created order instead of double-charging.',
      'Replace OFFSET pagination with keyset/cursor pagination (WHERE (created_at, id) < ($1, $2) LIMIT 20) and inspect EXPLAIN ANALYZE.',
    ],
    deliverables: [
      'Clean layered Controller → Service → Repository routes with semantic status codes (200/201/400/401/403/404/409/429).',
      'Composite index DDL demonstrating Leftmost Prefix seek efficiency.',
    ],
  },
  'fullstack-java/jvm-concurrency': {
    title: 'Java 21 Virtual Threads Parallel Inventory Fetcher & Safe Counter',
    estimatedMinutes: 40,
    goal:
      'Build a concurrency benchmark comparing fixed OS thread pools against Java 21 Executors.newVirtualThreadPerTaskExecutor() while fixing a classic non-atomic race condition with AtomicLong.',
    architectureSteps: [
      'Simulate 200 concurrent 100ms blocking I/O tasks using a 20-thread FixedThreadPool vs. Virtual Threads and print total elapsed milliseconds.',
      'Reproduce a lost-update bug using an unsynchronized int counter across 10 threads, then fix it cleanly using AtomicLong and ReentrantLock.',
      'Run the app with -Xlog:gc to observe Young Gen Eden allocation vs. GC pause times.',
    ],
    deliverables: [
      'Executable Java 21 benchmark proving Virtual Thread I/O scaling and thread-safe state updates.',
    ],
  },
  'fullstack-java/spring-boot-architecture': {
    title: 'Layered Spring Boot Order API With @Transactional Rollback Verification',
    estimatedMinutes: 45,
    goal:
      'Create a clean Controller-Service-Repository Spring Boot module demonstrating Constructor Injection, AOP @Transactional rollback on unchecked exceptions, and custom Actuator health metrics.',
    architectureSteps: [
      'Wire OrderController -> OrderService -> OrderRepository strictly with constructor injection (no field @Autowired).',
      'Trigger a simulated PaymentFailedException (RuntimeException) mid-checkout inside @Transactional to verify stock deduction rolls back cleanly.',
      'Fix a self-invocation trap by moving an inner transactional audit call into a separate AuditService bean.',
    ],
    deliverables: [
      'Clean Spring Boot project proving mastery of Spring IoC, AOP proxies, and transactional integrity.',
    ],
  },
  'fullstack-java/hibernate-jpa-performance': {
    title: 'Eliminating Hibernate N+1 Storms With JOIN FETCH & Optimistic @Version Locking',
    estimatedMinutes: 45,
    goal:
      'Expose a deliberate Hibernate N+1 query storm on StoreBook Orders -> OrderItems via SQL logging, fix it down to 1 query with JOIN FETCH, and prevent concurrent inventory overselling with @Version.',
    architectureSteps: [
      'Enable spring.jpa.show-sql=true and fetch 20 orders with lazy items—count the 21 SQL statements in console logs.',
      'Add a custom @Query("SELECT DISTINCT o FROM Order o JOIN FETCH o.items") method and verify SQL drops from 21 queries to 1.',
      'Add a @Version Long version column to BookEntity and test two concurrent stock decrements catching OptimisticLockingFailureException.',
    ],
    deliverables: [
      'Before/after SQL logs and optimistic locking test directly interview-ready for Java JPA rounds.',
    ],
  },
  'system-design/caching-load-balancing': {
    title: 'StoreBook Redis Cache-Aside + Stampede Guard Prototype',
    estimatedMinutes: 40,
    goal: 'Add a Redis Cache-Aside layer in front of StoreBook’s Book Catalog endpoint with jittered TTLs, explicit write-invalidation, and singleflight/mutex protection against cache stampedes.',
    architectureSteps: [
      'Implement GET /api/books/{id} checking Redis key `book:{id}` first; on miss, fetch MySQL and set Redis with `TTL = 300s + random(0..45s)` jitter.',
      'Invalidate `book:{id}` immediately inside PUT /api/books/{id} after the MySQL update commits (Cache-Aside invalidation, not stale write-through).',
      'Simulate 50 concurrent cache misses on a hot book and verify a Redis `SET NX PX` lock prevents all 50 requests from hammering MySQL simultaneously.',
    ],
    deliverables: [
      'Cache-Aside read/invalidate pseudocode and jittered TTL formula ready for system design whiteboards.',
      'Clear explanation of L4 vs. L7 load balancing and Nginx reverse-proxy health checks.',
    ],
  },
  'system-design/databases-cap-sharding': {
    title: 'Consistent Hashing Ring & Read-Replica Routing Blueprint',
    estimatedMinutes: 45,
    goal: 'Implement a 40-line Consistent Hashing Ring with virtual nodes and map out a Primary + Read Replica routing strategy handling replication lag cleanly.',
    architectureSteps: [
      'Write a small Python or Java `ConsistentHashRing` with 100 virtual nodes per shard and measure how few keys move when adding a 4th DB shard (<25% vs. ~75% with `hash % N`).',
      'Document a read-after-write consistency rule for StoreBook: route a user’s own profile/order reads to Primary for 5 seconds after a write, and route catalog reads to Read Replicas.',
      'Compare CP (banking/inventory) vs. AP (product view counters) using exact CAP & PACELC trade-offs.',
    ],
    deliverables: [
      'Runnable Consistent Hashing Ring script proving minimal key remapping on node scale-out.',
      'Concise spoken answer for replication lag and shard-key selection (avoiding hot-key skew).',
    ],
  },
  'system-design/rate-limiting-async-ha': {
    title: 'Atomic Redis Token Bucket Rate Limiter & Resilience4j Circuit Breaker',
    estimatedMinutes: 45,
    goal: 'Protect myMentor’s Gemini API endpoint and StoreBook’s API Gateway with an atomic Redis Lua Token Bucket limiter plus exponential backoff with jitter and DLQ handling.',
    architectureSteps: [
      'Write a Redis Lua Token Bucket script that refills tokens atomically and returns `429 Too Many Requests` with `Retry-After` headers when burst capacity hits zero.',
      'Configure a Circuit Breaker state machine (Closed -> Open after 50% 5xx failure rate -> Half-Open probe after 30s) around external LLM/payment calls.',
      'Design a Dead Letter Queue (DLQ) retry policy: 3 retries with exponential backoff + jitter before parking poisoned messages for inspection.',
    ],
    deliverables: [
      'Atomic Lua Token Bucket blueprint preventing race conditions under high concurrency.',
      'Complete resilience checklist covering Rate Limiting, Circuit Breakers, Jitter, and DLQs.',
    ],
  },
};

const EXTRA_RESUME_DEFENSES: Record<string, ResumeDefenseNote> = {
  'foundation-python-oop/python-internals-generators': {
    projectName: 'myMentor & TerraVault (Python Backends)',
    interviewPrompt:
      'You built two Python backends on your resume. How does Python’s GIL affect your APIs, and when would you use generators or multiprocessing?',
    spokenScript:
      'In CPython, the GIL lets only one thread execute Python bytecode at a time—which limits CPU-bound multithreading, NOT network I/O. Because myMentor spends most of its time waiting on Gemini API and Supabase PostgreSQL I/O, FastAPI’s async event loop handles high concurrency cleanly on a single process. For heavy CPU tasks like PDF parsing or embedding batches, I would offload to multiprocessing workers or a Celery queue, and use generators (`yield`) to stream large datasets in O(1) RAM.',
    metricsToCite: [
      'O(1) memory streaming with generators vs. O(N) list loading',
      'GIL releases on network/socket I/O (FastAPI/Supabase)',
      'Offload CPU-bound work to separate worker processes',
    ],
  },
  'foundation-dbms-os/dbms-normalization-acid': {
    projectName: 'StoreBook (MySQL) & myMentor (PostgreSQL/Supabase)',
    interviewPrompt:
      'How did you structure your relational schemas, and how do ACID transactions protect critical writes in your projects?',
    spokenScript:
      'Across StoreBook and myMentor, I normalized core entities to 3NF—separating users, orders, and order_items with foreign keys so updating a customer address or book title never causes update anomalies. On StoreBook checkout, I wrap stock deduction and order creation inside a single ACID transaction so a mid-flight failure rolls back cleanly, preventing phantom orders or inconsistent inventory.',
    metricsToCite: [
      '3NF schema eliminating update/delete anomalies',
      'ACID @Transactional rollback on checkout failure',
      'MVCC snapshot reads avoiding reader-writer blocking',
    ],
  },
  'foundation-dbms-os/sql-joins-ctes-windows': {
    projectName: 'StoreBook MySQL Reporting & Analytics',
    interviewPrompt:
      'Can you give an example of a complex SQL query you wrote or would write for your e-commerce project?',
    spokenScript:
      'For StoreBook’s admin dashboard, I use CTEs and window functions rather than nested subqueries—for example, computing monthly revenue trends with `LAG()` over a monthly CTE, ranking top-spending buyers per city with `DENSE_RANK() OVER (PARTITION BY city ORDER BY spend DESC)`, and running a `GROUP BY ... HAVING COUNT(*) > 1` audit query to verify zero duplicate paid charges.',
    metricsToCite: [
      'CTEs + DENSE_RANK() for tie-safe Top-N leaderboards',
      'LEFT JOIN ... ON filter placement preserving zero-order users',
      '25/25 verified queries practiced in StackAtlas SQL Lab',
    ],
  },
  'fullstack-js/frontend-ssr-performance': {
    projectName: 'Banking Digest (Contract Web Developer)',
    interviewPrompt:
      'Your resume says you improved Lighthouse SEO from 56 to 85 at Banking Digest. What exact technical changes drove that jump?',
    spokenScript:
      'I audited the site with Chrome Lighthouse and fixed four root causes: replaced non-semantic div trees with proper HTML5 landmarks and heading hierarchy, added structured JSON-LD schema markup for article indexing, converted heavy hero/article images to WebP with explicit dimensions and lazy loading to kill Cumulative Layout Shift, and cleaned up responsive viewport metadata—lifting Lighthouse SEO from 56 to 85 while maintaining 99.9% uptime.',
    metricsToCite: [
      'Lighthouse SEO score: 56 -> 85 (+29 points)',
      '99.9% production uptime',
      'JSON-LD + Semantic HTML5 + WebP + CLS prevention',
    ],
  },
  'branch-python-backend/fastapi-pydantic-async-di': {
    projectName: 'myMentor (FastAPI + React + PostgreSQL/Supabase + Gemini API)',
    interviewPrompt:
      'Walk me through how FastAPI handles incoming chat requests in myMentor and how you prevent invalid payloads or blocking calls.',
    spokenScript:
      'In myMentor, every request hits Pydantic v2 schemas first so malformed prompts fail fast with HTTP 422 before touching business logic or wasting Gemini API tokens. I inject the database session and authenticated user cleanly via `Depends()`—guaranteeing sessions close in `finally` blocks—and use `async def` with non-blocking async HTTP calls so concurrent students waiting on Sensei’s AI replies do not starve the Uvicorn event loop.',
    metricsToCite: [
      'Pydantic v2 fail-fast 422 validation before paid LLM calls',
      'Depends() yield pattern for leak-free DB sessions',
      'ASGI non-blocking I/O for concurrent Gemini API requests',
    ],
  },
  'branch-python-backend/flask-factory-blueprints-wsgi': {
    projectName: 'TerraVault (Flask + JavaScript + PostgreSQL/Supabase)',
    interviewPrompt:
      'How did you organize TerraVault in Flask, and how would you deploy it safely for production traffic?',
    spokenScript:
      'I structure Flask using the Application Factory pattern (`create_app()`) and modular Blueprints so auth and vault routes stay decoupled and testable without circular imports. For production, I never use `flask run`; I serve the WSGI app behind Nginx and Gunicorn with `2 * CPU + 1` worker processes, parameterized SQL queries against PostgreSQL/Supabase, and strict per-user ownership checks to block IDOR.',
    metricsToCite: [
      'App Factory create_app() + Blueprint modularity',
      'Nginx -> Gunicorn WSGI (2*CPU + 1 workers)',
      'PostgreSQL/Supabase parameterized queries + IDOR checks',
    ],
  },
  'fullstack-java/spring-cloud-jwt-storebook': {
    projectName: 'StoreBook & Capgemini Exceller Training',
    interviewPrompt:
      'Explain your StoreBook Spring Boot architecture—why did you add API Gateway, Eureka, stateless JWT, and Docker?',
    spokenScript:
      'StoreBook follows the layered Controller-Service-Repository architecture I practiced in the Capgemini Exceller program, with DTOs separating API contracts from JPA entities. Spring Cloud API Gateway acts as the single entry point that verifies stateless JWTs and routes traffic dynamically via Netflix Eureka service discovery so I never hardcode service IPs. All services and MySQL run in Docker Compose containers, and I validated 25+ REST endpoints with Postman.',
    metricsToCite: [
      'Spring Cloud API Gateway + Netflix Eureka discovery',
      'Stateless SecurityFilterChain + JWT verification',
      '25+ REST endpoints validated via Postman + Docker Compose',
    ],
  },
  'system-design/caching-load-balancing': {
    projectName: 'StoreBook (Catalog Scaling Upgrade)',
    interviewPrompt:
      'If StoreBook’s book catalog starts receiving 5,000 reads per second, how do you stop MySQL from crashing?',
    spokenScript:
      'Because catalog browsing is ~95% reads, I would introduce a Redis Cache-Aside layer in front of the Catalog Service with jittered TTLs (to avoid synchronized cache stampedes) and explicit cache key invalidation whenever an admin updates a book’s price or stock. Combined with an L7 Load Balancer distributing traffic across stateless Spring Boot containers, Redis absorbs ~90% of reads in under 2 milliseconds.',
    metricsToCite: [
      '~90% read offload via Redis Cache-Aside',
      'Jittered TTLs preventing synchronized stampedes',
      'Explicit invalidation on catalog writes',
    ],
  },
  'system-design/databases-cap-sharding': {
    projectName: 'StoreBook & myMentor (Database Scaling Strategy)',
    interviewPrompt:
      'When would you add read replicas versus sharding your MySQL/PostgreSQL database?',
    spokenScript:
      'I scale databases in strict stages: first, proper composite indexes and N+1 query fixes; second, Redis caching for hot reads; third, vertical scaling plus Primary + Read Replicas (handling replication lag with read-your-own-writes routing to Primary). I only introduce horizontal sharding once single-primary write throughput or multi-terabyte storage is genuinely exhausted, because sharding breaks cross-shard JOINs and local ACID transactions.',
    metricsToCite: [
      'Stage 1: Indexes & N+1 -> Stage 2: Redis -> Stage 3: Read Replicas -> Stage 4: Sharding',
      'Read-your-own-writes routing to Primary after mutations',
      'Consistent Hashing with virtual nodes minimizing key remapping',
    ],
  },
};

const SQL_LAB_CHAPTER_KEYS = new Set<string>([
  'foundation-dbms-os/dbms-normalization-acid',
  'foundation-dbms-os/sql-joins-ctes-windows',
  'fullstack-js/apis-database-indexing',
  'branch-python-backend/sqlalchemy-alembic-pytest',
  'fullstack-java/hibernate-jpa-performance',
  'system-design/databases-cap-sharding',
  'system-design/mysql-internals-indexing-tuning',
  'system-design/project-system-design-case-studies',
]);

function enrichDomainBook(book: DomainBook): DomainBook {
  const trackMeta = TRACK_METADATA[book.slug];
  const extraChapters = EXTRA_CHAPTERS_BY_SLUG[book.slug] ?? [];
  const combinedChapters = [...book.chapters, ...extraChapters];
  return {
    ...book,
    editionNumber: trackMeta?.editionNumber ?? book.editionNumber,
    sprintHours: UPDATED_SPRINT_HOURS[book.slug] ?? book.sprintHours,
    trackGroup: book.trackGroup ?? trackMeta?.trackGroup,
    trackLabel: book.trackLabel ?? trackMeta?.trackLabel,
    chapters: combinedChapters.map((chapter) => {
      const key = `${book.slug}/${chapter.id}`;
      const pack = ALL_DEPTH_PACKS[key];
      const extraMiniProject = EXTRA_MINI_PROJECTS[key];
      const extraResumeDefense = EXTRA_RESUME_DEFENSES[key];
      const sqlLabRecommended = chapter.sqlLabRecommended ?? SQL_LAB_CHAPTER_KEYS.has(key);

      if (!pack) {
        return {
          ...chapter,
          miniProject: chapter.miniProject ?? extraMiniProject,
          resumeDefense: chapter.resumeDefense ?? extraResumeDefense,
          sqlLabRecommended,
        };
      }
      return {
        ...chapter,
        plainEnglishGuide: pack.plainEnglishGuide,
        conceptVisual: pack.conceptVisual,
        concepts: [...pack.deepConcepts, ...chapter.concepts],
        workedExample: pack.workedExample,
        miniProject: chapter.miniProject ?? pack.miniProject ?? extraMiniProject,
        resumeDefense: chapter.resumeDefense ?? extraResumeDefense,
        sqlLabRecommended,
        pitfalls: [...chapter.pitfalls, ...pack.extraPitfalls],
        quiz: [...chapter.quiz, ...pack.extraQuiz],
        vivaPrompts: [...chapter.vivaPrompts, ...pack.extraViva],
        flashcards: pack.flashcards,
      };
    }),
  };
}

const fullstackJs = DOMAINS_FULLSTACK.filter((b) => b.slug === 'fullstack-js');
const fullstackJava = DOMAINS_FULLSTACK.filter((b) => b.slug === 'fullstack-java');

export const DOMAIN_BOOKS: DomainBook[] = [
  ...DOMAINS_FOUNDATION,
  ...fullstackJs,
  ...DOMAINS_PYTHON_BACKEND,
  ...fullstackJava,
  ...DOMAINS_AI_SEC,
  ...DOMAINS_CLOUD_SYSDESIGN,
  ...DOMAINS_BIGDATA_NETSEC,
].map(enrichDomainBook);

export const STUDY_PATHS: StudyPath[] = [
  {
    id: 'python-backend-sprint',
    roleTitle: 'Python Backend Engineer (FastAPI, Flask & Auth)',
    summary:
      'A high-impact 4-hour backend sprint tailored to myMentor & TerraVault: FastAPI async & Pydantic DI, Flask App Factory + Gunicorn, JWT/Argon2/RBAC security, and SQLAlchemy 2.0 + pytest.',
    totalHours: 4.0,
    steps: [
      { domainSlug: 'branch-python-backend', chapterId: 'fastapi-pydantic-async-di', whyItMatters: 'Defend myMentor: Pydantic v2, async event loop safety & Depends().' },
      { domainSlug: 'branch-python-backend', chapterId: 'flask-factory-blueprints-wsgi', whyItMatters: 'Defend TerraVault: create_app(), Blueprints & Gunicorn WSGI.' },
      { domainSlug: 'branch-python-backend', chapterId: 'python-auth-jwt-rbac', whyItMatters: 'Argon2id/bcrypt, rotating HttpOnly refresh tokens, RBAC & IDOR.' },
      { domainSlug: 'branch-python-backend', chapterId: 'sqlalchemy-alembic-pytest', whyItMatters: 'selectinload N+1 fixes, Alembic migrations & pytest TestClient.' },
    ],
  },
  {
    id: 'java-backend-sprint',
    roleTitle: 'Java Backend & Spring Boot Microservices Engineer',
    summary:
      'A complete 4.5-hour sprint tailored to StoreBook & Capgemini Exceller: Core Java Collections & Streams, JVM/GC, Spring Boot IoC, Hibernate N+1, and Eureka + API Gateway + Stateless JWT.',
    totalHours: 4.5,
    steps: [
      { domainSlug: 'fullstack-java', chapterId: 'java-collections-streams-exceptions', whyItMatters: 'Core Java screening: HashMap Treeification, ConcurrentHashMap & Streams.' },
      { domainSlug: 'fullstack-java', chapterId: 'spring-boot-architecture', whyItMatters: 'Spring IoC, AOP @Transactional traps, and DispatcherServlet.' },
      { domainSlug: 'fullstack-java', chapterId: 'hibernate-jpa-performance', whyItMatters: 'Eliminating N+1 SQL storms with JOIN FETCH and @Version locking.' },
      { domainSlug: 'fullstack-java', chapterId: 'spring-cloud-jwt-storebook', whyItMatters: 'Defend StoreBook: API Gateway, Eureka, Stateless JWT & Mockito.' },
    ],
  },
  {
    id: 'system-design-mysql-sprint',
    roleTitle: 'System Design & MySQL Deep-Dive (4–7 LPA Backend)',
    summary:
      'A focused 5-hour sprint covering Redis caching, consistent hashing, rate limiters, InnoDB B+Tree EXPLAIN tuning, real-world case studies (TinyURL, StoreBook, myMentor), and the 25-Query Live SQL Lab.',
    totalHours: 5.0,
    steps: [
      { domainSlug: 'system-design', chapterId: 'mysql-internals-indexing-tuning', whyItMatters: 'InnoDB clustered/secondary indexes, E-R-S composite order & EXPLAIN.' },
      { domainSlug: 'system-design', chapterId: 'caching-load-balancing', whyItMatters: 'Redis Cache-Aside, TTL jitter & L7 load balancing.' },
      { domainSlug: 'system-design', chapterId: 'databases-cap-sharding', whyItMatters: 'CAP/PACELC, read replicas, replication lag & consistent hashing.' },
      { domainSlug: 'system-design', chapterId: 'project-system-design-case-studies', whyItMatters: '4-step whiteboard framework + defending StoreBook, myMentor & TerraVault.' },
    ],
  },
  {
    id: 'ml-applied-ai-sprint',
    roleTitle: 'AI / Machine Learning Engineer',
    summary:
      'A crisp 3.5-hour refresher taking you from bias-variance and regularization through Transformer self-attention, RAG vs. fine-tuning, and production MLOps drift.',
    totalHours: 3.5,
    steps: [
      { domainSlug: 'ai-ml', chapterId: 'supervised-optimization', whyItMatters: 'Diagnosing overfitting, L1/L2, and leak-free pipelines.' },
      { domainSlug: 'ai-ml', chapterId: 'neural-transformers', whyItMatters: 'Scaled dot-product attention, KV cache, and RAG architecture.' },
      { domainSlug: 'ai-ml', chapterId: 'evaluation-mlops', whyItMatters: 'Precision-Recall thresholds, PR-AUC, and feature skew.' },
    ],
  },
  {
    id: 'cyber-netsec-sprint',
    roleTitle: 'Cybersecurity & Network Security Analyst',
    summary:
      'A high-intensity 3.5-hour sprint spanning OAuth2/JWT, OWASP Top 10 exploits & mitigations, TLS 1.3 handshakes, Zero Trust mTLS, and DDoS/SYN Cookie defense.',
    totalHours: 3.5,
    steps: [
      { domainSlug: 'cybersecurity', chapterId: 'iam-oauth-jwt', whyItMatters: 'AuthN vs. AuthZ, PKCE, and secure cookie vs. JWT storage.' },
      { domainSlug: 'cybersecurity', chapterId: 'owasp-top-10', whyItMatters: 'Defeating IDOR, SQLi, XSS, CSRF, and cloud SSRF.' },
      { domainSlug: 'network-security', chapterId: 'osi-tcp-tls13', whyItMatters: 'TCP 3-way, TLS 1.3 1-RTT, HSTS, and DNSSEC.' },
      { domainSlug: 'network-security', chapterId: 'firewalls-zero-trust', whyItMatters: 'WAF vs. IDS/IPS, DMZ subnets, and Zero Trust mTLS.' },
    ],
  },
  {
    id: 'big-data-sprint',
    roleTitle: 'Big Data & Distributed Data Engineer',
    summary:
      'Master columnar Parquet & Lakehouse tables, Spark DAG shuffles & skew mitigation, Kafka consumer groups, and consistent hashing in 3.5 hours.',
    totalHours: 3.5,
    steps: [
      { domainSlug: 'big-data', chapterId: 'storage-lambda-kappa', whyItMatters: 'Columnar Parquet pruning, Iceberg ACID, and Watermarks.' },
      { domainSlug: 'big-data', chapterId: 'apache-spark-internals', whyItMatters: 'Narrow vs. Wide ops, Broadcast Joins, and fixing hot-key skew.' },
      { domainSlug: 'big-data', chapterId: 'kafka-event-streaming', whyItMatters: 'Partition ordering, consumer scaling ceiling, and DLQs.' },
    ],
  },
  {
    id: 'fullstack-cloud-sprint',
    roleTitle: 'Full Stack TypeScript & Cloud SDE',
    summary:
      'Covers the JS Event Loop, SSR & Core Web Vitals, SQL composite B-Tree indexes, Docker/Kubernetes probes, and distributed Rate Limiters in 4 hours.',
    totalHours: 4.0,
    steps: [
      { domainSlug: 'fullstack-js', chapterId: 'js-event-loop', whyItMatters: 'Microtasks vs. macrotasks, libuv non-blocking I/O, debounce.' },
      { domainSlug: 'fullstack-js', chapterId: 'apis-database-indexing', whyItMatters: 'Idempotency keys, cursor pagination, and B-Tree leftmost prefix.' },
      { domainSlug: 'cloud-devops', chapterId: 'docker-kubernetes', whyItMatters: 'Multi-stage Dockerfiles, Readiness/Liveness probes, and OOMKill.' },
      { domainSlug: 'system-design', chapterId: 'rate-limiting-async-ha', whyItMatters: 'Token Bucket Lua scripts, Circuit Breakers, and Jitter.' },
    ],
  },
];

