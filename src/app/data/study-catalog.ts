import { SYSTEM_DESIGN_LESSONS, type DesignLesson } from './system-design-lessons';
import { FULLSTACK_LESSONS } from './fullstack-lessons';
import { LEARNING_SEQUENCES } from './learning-sequences';
import {
  BookChapter,
  ChapterDepthPack,
  DomainBook,
  MiniProjectSpec,
  ResumeDefenseNote,
  StudyPath,
  TrackGroup,
} from '../core/models';
import { GUIDED_LESSONS } from './guided-foundations';
import { DOMAINS_FOUNDATION } from './domains-foundation';
import { FOUNDATION_DBMS_EXTRA_CHAPTERS, FOUNDATION_PY_EXTRA_CHAPTERS } from './domains-foundation-extra';
import { DOMAINS_PYTHON_BACKEND } from './domains-python-backend';
import { DOMAINS_AI_SEC } from './domains-ai-sec';
import { DOMAINS_FULLSTACK } from './domains-fullstack';
import { JAVA_BRANCH_EXTRA_CHAPTERS } from './domains-java-extra';
import { DOMAINS_BIGDATA_NETSEC } from './domains-bigdata-netsec';
import { DOMAINS_CLOUD_SYSDESIGN } from './domains-cloud-sysdesign';
import { SYSDESIGN_EXTRA_CHAPTERS } from './domains-sysdesign-extra';
import {
  AIML_EXTRA_CHAPTER,
  CLOUD_DOCKER_CHAPTER,
  CYBERSECURITY_EXTRA_CHAPTER,
  NETWORK_EXTRA_CHAPTER,
} from './domains-phase5-specialized';
import { DOMAIN_HR_BEHAVIORAL } from './domains-hr-behavioral';
import { DOMAIN_SERVICE_DESK } from './domains-service-desk';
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

const FOUNDATION_IDS: Record<string, string[]> = {
  Python: ['python-first-program','python-variables-input','python-decisions','python-loops-collections','python-functions','python-files-tracker','python-first-class','python-first-tests','dsa-first-complexity'],
  SQL: ['sql-select-where','sql-first-joins','sql-first-grouping','os-process-thread-basics'],
  AI: ['ml-first-evaluation','ml-confusion-matrix-basics'],
  Security: ['security-first-permissions','security-test-record-ownership'],
  Design: ['design-first-bottleneck'],
  Data: ['data-batch-stream'],
  HR: ['hr-first-project-story'],
  Support: ['itsm-first-triage'],
  Web: ['js-values-loops','html-css-first-page','js-array-methods','react-first-state'],
  Networks: ['network-first-connection','network-ip-ports'],
  Backend: ['http-first-request','fastapi-first-route','flask-first-route'],
  Containers: ['docker-first-container'],
  Java: ['java-first-program','java-conditions-arrays','java-first-classes','java-methods-strings','java-first-collections'],
};

function foundationChapters(track: string, domainSlug: string): BookChapter[] {
  return GUIDED_LESSONS.filter(lesson => lesson.track === track).map((lesson, index) => {
    const id = FOUNDATION_IDS[track][index];
    return {
      id, number: String(index + 1), title: lesson.title, estimatedMinutes: 20,
      mentalModel: lesson.intro, interviewerFocus: lesson.question,
      concepts: [{ heading: 'How it works', body: lesson.analogy, steps: lesson.rules, keyTakeaway: lesson.rules[0] }],
      diagram: {
        id: id + '-examples', title: 'Trace the example', subtitle: lesson.title,
        modes: [{ label: 'Read', description: 'Read the example.' }, { label: 'Predict', description: 'Predict the output.' }],
        slider: { label: 'Example', unit: '', min: 1, max: 2, step: 1, defaultValue: 1 },
        nodes: [], edges: [], steps: [],
      },
      comparisonTitle: '', comparisonHeaders: ['', '', ''], comparisonRows: [],
      codeBlueprint: { title: 'Worked example', language: track.toLowerCase(), snippet: lesson.examples[0].code, explanation: lesson.examples[0].why },
      pitfalls: [lesson.mistake],
      quiz: [{ id: id + '-check', domainSlug, chapterId: id, difficulty: 'Foundational', prompt: lesson.question, options: lesson.choices, correctIndex: lesson.correct, rationale: lesson.answer }],
      vivaPrompts: [{ id: id + '-viva', question: lesson.question, modelAnswer: lesson.answer, likelyFollowUp: 'Walk through one example and explain its result.' }],
      foundationPractice: { examples: lesson.examples, task: lesson.task, solution: lesson.solution },
    };
  });
}

function appliedChapters(lessons: DesignLesson[], domainSlug: string): BookChapter[] {
  return lessons.map((lesson, index) => {
    const [prompt, correct, optionA, optionB] = lesson.check;
    const correctIndex = index % 3;
    const options = [optionA, optionB];
    options.splice(correctIndex, 0, correct);
    return {
      id: lesson.id,
      number: String(index + 1),
      title: lesson.title,
      estimatedMinutes: domainSlug === 'fullstack-js' ? 20 : 12,
      mentalModel: lesson.intro,
      interviewerFocus: lesson.task,
      concepts: [{
        heading: 'How it works',
        body: lesson.intro,
        steps: [],
        keyTakeaway: lesson.tradeoff
      }],
      diagram: {
        id: lesson.id + '-trace',
        title: lesson.title,
        subtitle: lesson.intro,
        modes: [{ label: 'Read', description: 'Read the request or input.' }, { label: 'Predict', description: 'Predict the result.' }],
        slider: { label: 'Step', unit: '', min: 1, max: 1, step: 1, defaultValue: 1 },
        nodes: [], edges: [], steps: []
      },
      comparisonTitle: '',
      comparisonHeaders: ['', '', ''],
      comparisonRows: [],
      codeBlueprint: { title: 'Worked example', language: 'text', snippet: lesson.example, explanation: lesson.result },
      pitfalls: [lesson.tradeoff],
      quiz: [{
        id: lesson.id + '-check', domainSlug, chapterId: lesson.id, difficulty: 'Foundational',
        prompt, options, correctIndex, rationale: lesson.tradeoff
      }],
      vivaPrompts: [{
        id: lesson.id + '-viva', question: lesson.task, modelAnswer: lesson.solution,
        likelyFollowUp: 'What could change your decision?'
      }],
      foundationPractice: {
        examples: [{ code: lesson.example, output: lesson.result, why: lesson.tradeoff }],
        task: lesson.task,
        solution: lesson.solution
      }
    };
  });
}

const PREPEND_CHAPTERS_BY_SLUG: Record<string, BookChapter[]> = {
  'cloud-devops': [...foundationChapters('Containers', 'cloud-devops'), CLOUD_DOCKER_CHAPTER],
  'foundation-python-oop': foundationChapters('Python', 'foundation-python-oop'),
  'foundation-dbms-os': foundationChapters('SQL', 'foundation-dbms-os'),
  'fullstack-java': foundationChapters('Java', 'fullstack-java'),
  'ai-ml': foundationChapters('AI', 'ai-ml'),
  cybersecurity: foundationChapters('Security', 'cybersecurity'),
  'system-design': foundationChapters('Design', 'system-design'),
  'big-data': foundationChapters('Data', 'big-data'),
  'hr-behavioral': foundationChapters('HR', 'hr-behavioral'),
  'service-desk-itsm': foundationChapters('Support', 'service-desk-itsm'),
  'fullstack-js': foundationChapters('Web', 'fullstack-js'),
  'network-security': foundationChapters('Networks', 'network-security'),
  'branch-python-backend': foundationChapters('Backend', 'branch-python-backend'),
};

const EXTRA_CHAPTERS_BY_SLUG: Record<string, BookChapter[]> = {
  'foundation-python-oop': FOUNDATION_PY_EXTRA_CHAPTERS,
  'foundation-dbms-os': FOUNDATION_DBMS_EXTRA_CHAPTERS,
  'fullstack-java': JAVA_BRANCH_EXTRA_CHAPTERS,
  'system-design': [...appliedChapters(SYSTEM_DESIGN_LESSONS, 'system-design'), ...SYSDESIGN_EXTRA_CHAPTERS],
  'fullstack-js': appliedChapters(FULLSTACK_LESSONS, 'fullstack-js'),
  cybersecurity: [CYBERSECURITY_EXTRA_CHAPTER],
  'ai-ml': [AIML_EXTRA_CHAPTER],
  'network-security': [NETWORK_EXTRA_CHAPTER],
};

const UPDATED_SPRINT_HOURS: Record<string, number> = {
  'foundation-python-oop': 5.5,
  'foundation-dbms-os': 6.0,
  'fullstack-java': 6.5,
  'system-design': 6.0,
  'cloud-devops': 4.5,
  cybersecurity: 4.0,
  'ai-ml': 4.5,
  'network-security': 3.5,
};

const TRACK_METADATA: Record<string, { trackGroup: TrackGroup; trackLabel: string; editionNumber?: string }> = {
  'foundation-python-oop': { trackGroup: 'core-foundation', trackLabel: 'Core Foundation · Days 1–2' },
  'foundation-dbms-os': { trackGroup: 'core-foundation', trackLabel: 'Core Foundation · Days 3–4 (DBMS, SQL, OS & CN)' },
  'fullstack-js': { trackGroup: 'core-foundation', trackLabel: 'Core Foundation · Days 5–7 (JS/React/Node)' },
  'branch-python-backend': { trackGroup: 'python-backend', trackLabel: 'Branch A · Python Backend (FastAPI, Flask & Auth)' },
  'fullstack-java': { trackGroup: 'java-backend', trackLabel: 'Branch B · Java Backend (Core Java, Spring & StoreBook)', editionNumber: 'Vol. B2' },
  cybersecurity: { trackGroup: 'specialized', trackLabel: 'Specialized Stack 01 · Security & SOC' },
  'ai-ml': { trackGroup: 'specialized', trackLabel: 'Specialized Stack 02 · AI, ML & RAG' },
  'system-design': { trackGroup: 'specialized', trackLabel: 'Specialized Stack 03 · System Design & MySQL' },
  'cloud-devops': { trackGroup: 'specialized', trackLabel: 'Specialized Stack 04 · Cloud, Docker & DevOps' },
  'network-security': { trackGroup: 'specialized', trackLabel: 'Specialized Stack 05 · Network Eng' },
  'big-data': { trackGroup: 'specialized', trackLabel: 'Specialized Stack 06 · Big Data' },
  'hr-behavioral': { trackGroup: 'specialized', trackLabel: 'Specialized Stack 07 · HR & Resume Defense' },
  'service-desk-itsm': { trackGroup: 'specialized', trackLabel: 'Specialized Stack 08 · Service Desk & ServiceNow' },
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
  'ai-ml/supervised-optimization': {
    title: 'Leak-Free Scikit-Learn Pipeline & Bias-Variance Diagnostic',
    estimatedMinutes: 40,
    goal: 'Build a leak-free Scikit-Learn `Pipeline` comparing unregularized polynomial regression against L1 Lasso and L2 Ridge across 5-fold cross-validation.',
    architectureSteps: [
      'Split train/test BEFORE fitting `StandardScaler()` inside a `Pipeline` so zero validation statistics bleed into training.',
      'Plot/print train vs. validation RMSE across polynomial degrees 1..10 to pinpoint underfitting (high bias) vs. overfitting (high variance).',
      'Sweep `alpha` for Lasso (L1) and Ridge (L2) and inspect which noisy features Lasso drives cleanly to zero.',
    ],
    deliverables: [
      'Reproducible leak-free Scikit-Learn notebook proving L1 sparsity vs. L2 shrinkage.',
      'Clear spoken answer defending why scaling before `train_test_split` causes data leakage.',
    ],
  },
  'ai-ml/neural-transformers': {
    title: 'NumPy Scaled Dot-Product Self-Attention & Causal Mask Lab',
    estimatedMinutes: 45,
    goal: 'Implement `softmax((Q @ K.T) / sqrt(d_k) + causal_mask) @ V` in 25 lines of NumPy and measure how KV-Cache avoids recomputing past token projections.',
    architectureSteps: [
      'Compute raw dot-product attention scores for a 6-token sequence and observe how dividing by `sqrt(d_k)` prevents softmax saturation.',
      'Apply an upper-triangular `-inf` causal mask so token `t` can never attend to future tokens `t+1..T`.',
      'Verify attention weights across every row sum cleanly to `1.0` and log how KV-Cache turns O(T²) per-step decode into O(T).',
    ],
    deliverables: [
      'Self-contained NumPy attention verifier proving exact mastery of Q/K/V and causal masking.',
    ],
  },
  'ai-ml/evaluation-mlops': {
    title: 'Imbalanced Fraud Classifier: PR-AUC & Threshold Tuning Audit',
    estimatedMinutes: 40,
    goal: 'Evaluate a 99:1 imbalanced dataset where a naive model scores 99% Accuracy yet 0% Recall, then tune decision thresholds using PR-AUC and Population Stability Index (PSI).',
    architectureSteps: [
      'Generate a 1% positive-class dataset and compare ROC-AUC vs. PR-AUC across a majority-class baseline and a tuned XGBoost/Logistic classifier.',
      'Sweep probability thresholds from `0.1` to `0.9` to hit a business SLA of `>= 85% Recall` while minimizing false-positive review costs.',
      'Simulate covariate shift on a numeric feature and compute PSI (> 0.25) to fire an automated retraining alert.',
    ],
    deliverables: [
      'Precision-Recall threshold table and PSI drift detector script ready for ML engineering rounds.',
    ],
  },
  'cybersecurity/iam-oauth-jwt': {
    title: 'OAuth 2.0 PKCE Flow & Refresh-Token Reuse Detector',
    estimatedMinutes: 45,
    goal: 'Implement PKCE `code_verifier` / `S256 code_challenge` generation plus rotating `HttpOnly` refresh tokens that revoke the entire token family if reuse is detected.',
    architectureSteps: [
      'Generate a cryptographically random `code_verifier`, compute its `BASE64URL(SHA256(verifier))` challenge, and verify the token endpoint rejects mismatched verifiers.',
      'Store refresh token hashes in a DB table with `family_id` and `revoked` flags; rotate on every refresh call.',
      'Simulate a stolen refresh token replay and verify the server revokes the entire `family_id` and forces re-authentication.',
    ],
    deliverables: [
      'Working PKCE + Refresh Rotation flow defending against XSS token theft and replay attacks.',
    ],
  },
  'cybersecurity/owasp-top-10': {
    title: 'TerraVault OWASP Hardening: IDOR, CSRF, SSRF & Repo Hygiene Fix',
    estimatedMinutes: 45,
    goal: 'Audit and harden a Flask/FastAPI vault endpoint against Broken Object Level Authorization (IDOR), SQLi, XSS, CSRF, SSRF, and accidentally committed `.env` secrets.',
    architectureSteps: [
      'Add strict ownership scoping (`WHERE id = :doc_id AND owner_id = :current_user_id`) and verify cross-tenant requests return `403/404`.',
      'Verify Flask-WTF `CSRFProtect` + `SameSite=Lax` cookies block cross-origin state-changing POSTs and block RFC1918/169.254.169.254 metadata IPs on URL fetchers.',
      'Run `git rm --cached .env`, add `.env` and `__pycache__/` to `.gitignore`, and document secret rotation + Gitleaks pre-commit scanning.',
    ],
    deliverables: [
      'End-to-end OWASP Top 10 regression checklist tied directly to your TerraVault codebase.',
    ],
  },
  'cybersecurity/applied-cryptography': {
    title: 'AES-256-GCM Authenticated Vault Encryption & Argon2id Hasher',
    estimatedMinutes: 40,
    goal: 'Build a small Python `cryptography` utility demonstrating unique-nonce AES-256-GCM encryption (Confidentiality + Integrity) and Argon2id password hashing with timing-safe verification.',
    architectureSteps: [
      'Encrypt a sample vault payload with a fresh 96-bit `os.urandom(12)` nonce under AES-256-GCM and verify flipping 1 ciphertext byte raises `InvalidTag`.',
      'Hash passwords with Argon2id (memory-hard) and demonstrate why SHA-256 without a salt/work-factor is vulnerable to GPU cracking.',
      'Validate HMAC-SHA256 webhook signatures using `hmac.compare_digest()` to prevent timing side-channel leaks.',
    ],
    deliverables: [
      'Tamper-evident AES-GCM + Argon2id + HMAC reference script with zero ECB/static-IV pitfalls.',
    ],
  },
  'cloud-devops/docker-kubernetes': {
    title: 'Kubernetes Zero-Downtime Deployment Manifests (Probes + HPA)',
    estimatedMinutes: 45,
    goal: 'Author production Kubernetes `Deployment`, `Service`, and `HorizontalPodAutoscaler` YAML manifests for `myMentor` with `readinessProbe`, `livenessProbe`, and safe resource requests/limits.',
    architectureSteps: [
      'Define `readinessProbe` (`GET /health/ready` checking DB connectivity) and `livenessProbe` (`GET /health/live` lightweight process check) with `initialDelaySeconds`.',
      'Configure `RollingUpdate` (`maxUnavailable: 0`, `maxSurge: 1`) plus `preStop` sleep hooks so in-flight requests drain cleanly without 502s.',
      'Set CPU/memory `requests` and `limits` to prevent noisy-neighbor throttling and diagnose `OOMKilled` (exit code 137) via `kubectl describe pod`.',
    ],
    deliverables: [
      'Validated Kubernetes YAML bundle ready for DevOps & Cloud fresher walkthroughs.',
    ],
  },
  'cloud-devops/cicd-canary-iac': {
    title: 'GitHub Actions CI/CD Pipeline With Trivy Scan & Terraform State Lock',
    estimatedMinutes: 45,
    goal: 'Upgrade TerraVault’s GitHub Actions workflow with automated pytest, Gitleaks secret scanning, Trivy container vulnerability gating, and a Terraform remote-state blueprint.',
    architectureSteps: [
      'Add a 4-stage `.github/workflows/ci.yml`: Lint/Typecheck -> Unit Tests -> Gitleaks + Trivy HIGH/CRITICAL image scan -> Docker push on `main`.',
      'Write a minimal Terraform snippet defining an S3 backend with DynamoDB state locking (`terraform plan` before `apply`) to prevent concurrent state corruption.',
      'Document a 5% -> 25% -> 100% Canary rollout check with automatic rollback if 5xx error rate exceeds 1%.',
    ],
    deliverables: [
      'Production-grade CI/CD YAML + IaC state-locking reference grounded in your GitHub workflow.',
    ],
  },
  'cloud-devops/cloud-vpc-observability': {
    title: 'Public/Private VPC Topology & Structured JSON Request-ID Logger',
    estimatedMinutes: 40,
    goal: 'Diagram a 2-tier AWS/GCP VPC isolating PostgreSQL in a private subnet behind a public ALB, and wire `X-Request-ID` correlation middleware into FastAPI/Loguru.',
    architectureSteps: [
      'Map CIDR blocks (`10.0.1.0/24` public ALB + NAT Gateway; `10.0.2.0/24` private app/DB) with strict Security Group chaining (DB accepts port 5432 ONLY from App SG).',
      'Add FastAPI middleware injecting a UUID `X-Request-ID` into every response header and Loguru JSON log line.',
      'Define the 4 Golden Signals (Latency p95, Traffic RPS, Errors 5xx, Saturation CPU/DB pool) for an on-call dashboard.',
    ],
    deliverables: [
      'Least-privilege VPC Security Group matrix + structured observability middleware snippet.',
    ],
  },
  'network-security/osi-tcp-tls13': {
    title: 'Wireshark / curl -v TCP 3-Way & TLS 1.3 1-RTT Handshake Trace',
    estimatedMinutes: 35,
    goal: 'Capture and annotate a live HTTPS connection using `curl -v --trace-time` and `openssl s_client`, identifying SYN/SYN-ACK/ACK, TLS 1.3 ECDHE key share, certificate chain, and HSTS.',
    architectureSteps: [
      'Run `curl -v https://example.com` and highlight DNS resolution, TCP connect, TLS 1.3 ClientHello/ServerHello (1-RTT), and HTTP/2 ALPN negotiation.',
      'Inspect the X.509 certificate chain (`CN/SAN`, issuer CA, validity dates) via `openssl s_client -connect example.com:443`.',
      'Verify `Strict-Transport-Security` (HSTS) and explain how Forward Secrecy (ECDHE) protects past recordings if the server private key leaks.',
    ],
    deliverables: [
      'Annotated packet-to-TLS trace sheet proving real diagnostic fluency beyond OSI memorization.',
    ],
  },
  'network-security/firewalls-zero-trust': {
    title: 'Reverse-Proxy WAF Ruleset & Mutual TLS (mTLS) Service Blueprint',
    estimatedMinutes: 40,
    goal: 'Configure an Nginx reverse-proxy rate/WAF filter in front of a backend API and generate local CA + client/server certificates demonstrating strict mTLS authentication.',
    architectureSteps: [
      'Configure Nginx `limit_req_zone` and block common SQLi/path-traversal patterns at L7 while keeping backend ports bound strictly to internal Docker networks.',
      'Generate a local self-signed Root CA, sign both server and client X.509 certs, and enable `ssl_verify_client on;` to verify Zero Trust mTLS.',
      'Compare stateful L4 Security Groups vs. L7 WAF vs. IDS/IPS in a 3-row architecture decision table.',
    ],
    deliverables: [
      'Working Nginx L7 guard + mTLS verification steps demonstrating Zero Trust beyond perimeter firewalls.',
    ],
  },
  'network-security/ddos-bgp-packet-defense': {
    title: 'Multi-Layer DDoS Playbook: SYN Cookies, Anycast & L7 Rate Guard',
    estimatedMinutes: 35,
    goal: 'Design an incident runbook differentiating L3/L4 volumetric UDP amplification, TCP SYN floods, and L7 HTTP floods, paired with exact Linux `sysctl` and edge mitigations.',
    architectureSteps: [
      'Inspect Linux kernel TCP SYN backlog & `net.ipv4.tcp_syncookies = 1` behavior explaining how SYN Cookies eliminate half-open queue exhaustion.',
      'Map out Anycast BGP scrubbing for volumetric UDP/DNS amplification vs. L7 challenge/rate-limiting for slowloris & credential stuffing.',
      'Document BGP RPKI (Route Origin Validation) explaining how cryptographic ROAs stop accidental or malicious prefix hijacks.',
    ],
    deliverables: [
      'Layered L3/L4/L7 DDoS mitigation matrix ready for Network & Security Engineer rounds.',
    ],
  },
  'big-data/storage-lambda-kappa': {
    title: 'CSV vs. Partitioned Parquet Benchmark & Lakehouse Time-Travel Lab',
    estimatedMinutes: 40,
    goal: 'Convert a 1M-row synthetic order dataset from row-oriented CSV to columnar Snappy-compressed Parquet partitioned by `order_month`, measuring file size and column-pruned scan speed.',
    architectureSteps: [
      'Generate 1M order rows in Python (`pandas`/`pyarrow`) and save both raw CSV and partitioned Parquet (`order_month=YYYY-MM/`).',
      'Run a 2-column aggregation (`SUM(amount) WHERE order_month = "2026-03"`) and compare bytes read + latency between CSV full scan and Parquet predicate pushdown.',
      'Explain how Apache Iceberg / Delta Lake adds ACID snapshot isolation and time-travel on top of immutable Parquet files.',
    ],
    deliverables: [
      'Measured storage compression & query speedup table (typically 5–10× smaller, 10×+ faster).',
    ],
  },
  'big-data/apache-spark-internals': {
    title: 'PySpark DAG Shuffle Diagnosis & Salted Join Skew Fix',
    estimatedMinutes: 45,
    goal: 'Reproduce a Spark data-skew straggler on a 90%-hot-key join in local PySpark, inspect the wide Shuffle stage, and eliminate the bottleneck using Broadcast Hash Join and key salting.',
    architectureSteps: [
      'Create a skewed orders DataFrame (90% null/guest `user_id`) joined with a users table and observe the single straggler task on `explain(True)`.',
      'Apply `broadcast(small_dim_df)` to eliminate the network shuffle entirely when the dimension table fits in executor RAM.',
      'For large-to-large skewed joins, implement a 10-bucket salt (`concat(key, "_", rand_bucket)`) and verify even task distribution.',
    ],
    deliverables: [
      'PySpark script + `explain()` DAG comparison proving mastery of Narrow vs. Wide transformations.',
    ],
  },
  'big-data/kafka-event-streaming': {
    title: 'Kafka Order-Events Producer/Consumer With Idempotent Deduplication',
    estimatedMinutes: 45,
    goal: 'Run a local Kafka topic with 3 partitions partitioned by `order_id`, spin up a 3-worker Consumer Group, and implement idempotent DB deduplication plus a Dead Letter Topic (DLT).',
    architectureSteps: [
      'Publish events keyed by `order_id` so all state transitions (`CREATED -> PAID -> SHIPPED`) for the same order stay strictly ordered inside one partition.',
      'Start 3 consumers in the same `group.id` (1 partition each), then add a 4th consumer to observe it staying idle (scaling ceiling = partition count).',
      'Enable manual offset commit after an `INSERT ... ON CONFLICT (event_id) DO NOTHING` write and route malformed JSON payloads to `orders.dlt`.',
    ],
    deliverables: [
      'End-to-end event-driven pipeline blueprint proving At-Least-Once + Idempotency = Effectively-Once.',
    ],
  },
};

const EXTRA_RESUME_DEFENSES: Record<string, ResumeDefenseNote> = {
  'foundation-python-oop/python-internals-generators': {
    projectName: 'Uraj777/myMentor & Uraj777/TerraVault (Python Backends)',
    interviewPrompt:
      'You built two Python backends on your GitHub (myMentor on FastAPI/Python 3.13 and TerraVault on Flask 3). How does Python’s GIL affect them, and where do generators fit?',
    spokenScript:
      'In CPython, the GIL serializes Python bytecode across threads, which limits CPU-bound multithreading—not network I/O. Both myMentor (FastAPI calling PostgreSQL/Supabase) and TerraVault (Flask behind Gunicorn workers) are I/O-bound: the GIL releases during socket waits, and Gunicorn scales across multi-core processes. For heavy CPU tasks like PDF text extraction in myMentor’s `uploads/` pipeline or batch embeddings, I offload to separate worker processes and use generators (`yield`) to stream large files in O(1) RAM.',
    metricsToCite: [
      'O(1) RAM streaming with generators vs. O(N) list loading',
      'GIL releases on socket I/O; multi-process Gunicorn for multi-core CPU',
      'myMentor Python 3.13 Modular Monolith + TerraVault Flask 3 Blueprints',
    ],
  },
  'foundation-dbms-os/dbms-normalization-acid': {
    projectName: 'StoreBook (MySQL), TerraVault (Supabase PostgreSQL) & myMentor',
    interviewPrompt:
      'How did you structure your relational schemas across your GitHub projects, and how do ACID transactions protect critical writes?',
    spokenScript:
      'Across StoreBook, myMentor (`Goal -> Track -> Task -> Stats -> Badge`), and TerraVault’s append-only Revision History tables, I normalized core entities to 3NF with foreign keys and Alembic/Flask-Migrate migrations so schema changes stay versioned and anomaly-free. On StoreBook checkout and TerraVault document revisions, I wrap multi-table mutations inside a single ACID transaction so a mid-flight error rolls back cleanly—never leaving a partial order or orphaned revision record.',
    metricsToCite: [
      '3NF relational schemas + Alembic/Flask-Migrate versioned migrations',
      'TerraVault immutable append-only Revision History audit trail',
      'ACID rollback on multi-table checkout & revision writes',
    ],
  },
  'foundation-dbms-os/sql-joins-ctes-windows': {
    projectName: 'StoreBook MySQL Reporting & TerraVault Revision Queries',
    interviewPrompt:
      'Can you give an example of a complex SQL query you wrote or would write for your e-commerce or document-vault projects?',
    spokenScript:
      'For StoreBook’s reporting and TerraVault’s revision history, I favor readable CTEs and window functions over correlated subqueries—for instance, fetching the latest revision per document with `ROW_NUMBER() OVER (PARTITION BY doc_id ORDER BY created_at DESC)`, ranking top buyers per city with `DENSE_RANK()`, and computing month-over-month revenue deltas with `LAG()` over a monthly CTE.',
    metricsToCite: [
      'ROW_NUMBER() / DENSE_RANK() for latest-revision & Top-N queries',
      'LEFT JOIN ... ON filter placement preserving zero-order records',
      '25/25 verified SQL queries practiced in StackAtlas SQL Lab',
    ],
  },
  'fullstack-js/frontend-ssr-performance': {
    projectName: 'Banking Digest (Contract Web Developer) & Castframe-Pro',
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
    projectName: 'Uraj777/myMentor (FastAPI + React 19 + Zustand + TanStack Query)',
    interviewPrompt:
      'Walk me through your real architecture in myMentor on GitHub—how are routers, services, models, and frontend state separated?',
    spokenScript:
      'I built myMentor as a clean Modular Monolith in Python 3.13 + FastAPI: requests hit Pydantic schemas first (failing fast with HTTP 422 on bad payloads), flow through thin `routers/` into dedicated `services/` (`GoalService`, `RoadmapService`) that own business rules, and persist via SQLAlchemy `models/` (`Goal`, `Track`, `Task`, `Stats`, `Badge`) on PostgreSQL with SQLite fallback for local dev. On the React 19 + TypeScript frontend, I deliberately split state: TanStack React Query manages server cache/refetching while Zustand handles pure UI state—and I structured V2 extension hooks (`ai/`, `notifications/`, `scheduler/`) plus Loguru logging and Docker Compose so new capabilities plug in cleanly without rewriting core routes.',
    metricsToCite: [
      'Modular Monolith: routers -> services (GoalService, RoadmapService) -> SQLAlchemy models',
      'React 19 + TypeScript: TanStack React Query (server state) vs. Zustand (UI state)',
      'PostgreSQL (prod) + SQLite fallback + Loguru + Docker Compose + V2 extension modules',
    ],
  },
  'branch-python-backend/flask-factory-blueprints-wsgi': {
    projectName: 'Uraj777/TerraVault (Flask 3 + Supabase PostgreSQL + Gunicorn + Docker)',
    interviewPrompt:
      'How did you architect TerraVault in Flask, why did you choose an append-only revision history, and how is it deployed?',
    spokenScript:
      'TerraVault uses a modular Flask 3 structure separating `app/blueprints/`, `app/services/`, `app/models/`, and `app/utils/`, paired with Flask-Login for session auth, Flask-WTF `CSRFProtect` for CSRF defense, Alembic/Flask-Migrate for schema migrations on Supabase PostgreSQL, and Chart.js for analytics. Its signature design choice is an immutable append-only Revision History so every document change stays auditable instead of silently overwriting prior state. For production, it runs behind Gunicorn (`gunicorn.conf.py`) inside Docker Compose with `.dockerignore` and GitHub Actions CI—and during my pre-placement security audit I caught that `.env` and `__pycache__` should always be untracked with rotated credentials and Gitleaks in CI.',
    metricsToCite: [
      'Flask 3 layered layout: blueprints -> services -> models -> utils',
      'Immutable append-only Revision History + Alembic/Flask-Migrate on Supabase PostgreSQL',
      'Flask-Login + Flask-WTF CSRFProtect + Gunicorn + Docker Compose + GitHub Actions CI',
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
  'cybersecurity/owasp-top-10': {
    projectName: 'Uraj777/TerraVault (AppSec & Secret Hygiene Audit)',
    interviewPrompt:
      'How do you defend web apps like TerraVault against OWASP Top 10 risks—and what real security lessons have you learned from auditing your own repos?',
    spokenScript:
      'In TerraVault, I defend against CSRF using Flask-WTF `CSRFProtect` tokens, prevent SQL injection via SQLAlchemy parameterized queries, enforce Flask-Login authentication with per-user ownership checks to eliminate IDOR, and preserve integrity via an immutable append-only Revision History. Equally important in real DevSecOps: auditing my own GitHub repository taught me to enforce strict `.gitignore` rules for `.env` and `__pycache__/`, immediately rotate any exposed Supabase/app secrets, and gate pushes with automated secret scanning (Gitleaks).',
    metricsToCite: [
      'Flask-WTF CSRFProtect + SQLAlchemy parameterized queries + ownership checks (anti-IDOR)',
      'Immutable append-only Revision History for tamper-evident auditing',
      'Real-world DevSecOps hygiene: .gitignore + secret rotation + Gitleaks CI gate',
    ],
  },
  'cloud-devops/cicd-canary-iac': {
    projectName: 'Uraj777/TerraVault & Uraj777/myMentor (Docker + GitHub Actions CI)',
    interviewPrompt:
      'Walk me through your Docker and CI/CD setup across TerraVault and myMentor, and how you would harden it for production.',
    spokenScript:
      'Both TerraVault and myMentor ship with Dockerfiles and Docker Compose stacks so backend services and PostgreSQL boot identically on any machine, with TerraVault adding `gunicorn.conf.py`, `.dockerignore`, and a GitHub Actions CI workflow. To harden the pipeline for production scale, I layer four automated gates in CI: linter + pytest, Gitleaks secret scanning, Trivy container CVE checks on slim non-root multi-stage images, and immutable SHA-tagged deployments with readiness probes so broken builds never reach live traffic.',
    metricsToCite: [
      'Docker Compose multi-container orchestration (TerraVault, myMentor, StoreBook)',
      'TerraVault Gunicorn WSGI + .dockerignore + GitHub Actions CI',
      '4-gate DevSecOps CI upgrade: pytest -> Gitleaks -> Trivy -> SHA-tagged rollout',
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
  const prependedChapters = PREPEND_CHAPTERS_BY_SLUG[book.slug] ?? [];
  const extraChapters = EXTRA_CHAPTERS_BY_SLUG[book.slug] ?? [];
  const combinedChapters = [...prependedChapters, ...book.chapters, ...extraChapters];
  const shouldRenumber = prependedChapters.length > 0;

  return {
    ...book,
    editionNumber: trackMeta?.editionNumber ?? book.editionNumber,
    sprintHours: (UPDATED_SPRINT_HOURS[book.slug] ?? book.sprintHours)
      + prependedChapters.filter(chapter => chapter.foundationPractice).reduce((hours, chapter) => hours + chapter.estimatedMinutes / 60, 0),
    trackGroup: book.trackGroup ?? trackMeta?.trackGroup,
    trackLabel: book.trackLabel ?? trackMeta?.trackLabel,
    chapters: combinedChapters.map((chapter, index) => {
      const normalizedChapter = shouldRenumber
        ? { ...chapter, number: String(index + 1).padStart(2, '0') }
        : chapter;
      const key = `${book.slug}/${normalizedChapter.id}`;
      const pack = ALL_DEPTH_PACKS[key];
      const extraMiniProject = EXTRA_MINI_PROJECTS[key];
      const extraResumeDefense = EXTRA_RESUME_DEFENSES[key];
      const sqlLabRecommended = normalizedChapter.sqlLabRecommended ?? SQL_LAB_CHAPTER_KEYS.has(key);

      if (!pack) {
        return {
          ...normalizedChapter,
          miniProject: normalizedChapter.miniProject ?? extraMiniProject,
          resumeDefense: normalizedChapter.resumeDefense ?? extraResumeDefense,
          sqlLabRecommended,
        };
      }
      return {
        ...normalizedChapter,
        plainEnglishGuide: pack.plainEnglishGuide,
        conceptVisual: pack.conceptVisual,
        concepts: [...pack.deepConcepts, ...normalizedChapter.concepts],
        workedExample: pack.workedExample,
        miniProject: normalizedChapter.miniProject ?? pack.miniProject ?? extraMiniProject,
        resumeDefense: normalizedChapter.resumeDefense ?? extraResumeDefense,
        sqlLabRecommended,
        pitfalls: [...normalizedChapter.pitfalls, ...pack.extraPitfalls],
        quiz: [...normalizedChapter.quiz, ...pack.extraQuiz],
        vivaPrompts: [...normalizedChapter.vivaPrompts, ...pack.extraViva],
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
  DOMAIN_HR_BEHAVIORAL,
  DOMAIN_SERVICE_DESK,
].map(enrichDomainBook).map((book) => {
  const sequence = LEARNING_SEQUENCES[book.slug];
  if (!sequence) return book;
  const positions = new Map(sequence.flatMap(module => module.ids).map((id, index) => [id, index]));
  const order = (id: string) => positions.get(id) ?? book.chapters.length;
  const chapters = [...book.chapters].sort((left, right) => order(left.id) - order(right.id));
  return {
    ...book,
    chapters: chapters.map((chapter, index) => ({ ...chapter, number: String(index + 1).padStart(2, '0') }))
  };
});

export const STUDY_PATHS: StudyPath[] = [
  {
    id: 'python-backend-sprint',
    roleTitle: 'Python Backend Engineer (FastAPI, Flask & Auth)',
    summary:
      'A backend review using myMentor & TerraVault: FastAPI async & Pydantic DI, Flask App Factory + Gunicorn, JWT/Argon2/RBAC security, and SQLAlchemy 2.0 + pytest.',
    totalHours: 4.0,
    steps: [
      { domainSlug: 'branch-python-backend', chapterId: 'fastapi-pydantic-async-di', whyItMatters: 'Defend myMentor: Modular Monolith, Pydantic v2, async event loop & Depends().' },
      { domainSlug: 'branch-python-backend', chapterId: 'flask-factory-blueprints-wsgi', whyItMatters: 'Defend TerraVault: Blueprints, append-only revisions, CSRF & Gunicorn WSGI.' },
      { domainSlug: 'branch-python-backend', chapterId: 'python-auth-jwt-rbac', whyItMatters: 'Argon2id/bcrypt, rotating HttpOnly refresh tokens, RBAC & IDOR.' },
      { domainSlug: 'branch-python-backend', chapterId: 'sqlalchemy-alembic-pytest', whyItMatters: 'selectinload N+1 fixes, Alembic migrations & pytest TestClient.' },
    ],
  },
  {
    id: 'java-backend-sprint',
    roleTitle: 'Java Backend & Spring Boot Microservices Engineer',
    summary:
      'A StoreBook-focused review of Core Java Collections & Streams, JVM/GC, Spring Boot IoC, Hibernate N+1, and Eureka + API Gateway + Stateless JWT.',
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
      'Review Redis caching, consistent hashing, rate limiters, InnoDB B+Tree EXPLAIN tuning, real-world case studies (TinyURL, StoreBook, myMentor), and the 25-Query Live SQL Lab.',
    totalHours: 5.0,
    steps: [
      { domainSlug: 'system-design', chapterId: 'mysql-internals-indexing-tuning', whyItMatters: 'InnoDB clustered/secondary indexes, E-R-S composite order & EXPLAIN.' },
      { domainSlug: 'system-design', chapterId: 'caching-load-balancing', whyItMatters: 'Redis Cache-Aside, TTL jitter & L7 load balancing.' },
      { domainSlug: 'system-design', chapterId: 'databases-cap-sharding', whyItMatters: 'CAP/PACELC, read replicas, replication lag & consistent hashing.' },
      { domainSlug: 'system-design', chapterId: 'project-system-design-case-studies', whyItMatters: '4-step whiteboard framework + defending StoreBook, myMentor & TerraVault.' },
    ],
  },
  {
    id: 'cloud-docker-devops-sprint',
    roleTitle: 'Cloud, Docker & DevOps Engineer (Resume-Focused)',
    summary:
      'Review the full Docker Deep-Dive (layers, multi-stage builds, Compose networking, volumes) plus Kubernetes probes, CI/CD, and VPC observability.',
    totalHours: 4.5,
    steps: [
      { domainSlug: 'cloud-devops', chapterId: 'docker-deep-dive-compose', whyItMatters: 'Defend Docker on your resume: layer caching, multi-stage builds, Compose DNS & volumes.' },
      { domainSlug: 'cloud-devops', chapterId: 'docker-kubernetes', whyItMatters: 'Kubernetes Pods, Readiness/Liveness probes, Rolling Updates & OOMKill.' },
      { domainSlug: 'cloud-devops', chapterId: 'cicd-canary-iac', whyItMatters: 'GitHub Actions CI, Trivy/Gitleaks gates, Terraform state locking & Canary rollouts.' },
      { domainSlug: 'cloud-devops', chapterId: 'cloud-vpc-observability', whyItMatters: 'Public/private VPC subnets, Security Groups & structured Golden Signals.' },
    ],
  },
  {
    id: 'ml-applied-ai-sprint',
    roleTitle: 'AI / Machine Learning & GenAI RAG Engineer',
    summary:
      'Review bias-variance and Transformer self-attention through production Hybrid RAG (pgvector + BM25 + Reranker + Prompt Injection) and MLOps drift.',
    totalHours: 4.5,
    steps: [
      { domainSlug: 'ai-ml', chapterId: 'supervised-optimization', whyItMatters: 'Diagnosing overfitting, L1/L2, and leak-free pipelines.' },
      { domainSlug: 'ai-ml', chapterId: 'neural-transformers', whyItMatters: 'Scaled dot-product attention, KV cache, and Transformer internals.' },
      { domainSlug: 'ai-ml', chapterId: 'genai-rag-llmops', whyItMatters: 'Defend myMentor & Castframe-Pro: Hybrid RAG, RRF, SSE & RAG Triad evals.' },
      { domainSlug: 'ai-ml', chapterId: 'evaluation-mlops', whyItMatters: 'Precision-Recall thresholds, PR-AUC, and PSI drift monitoring.' },
    ],
  },
  {
    id: 'cyber-netsec-sprint',
    roleTitle: 'Cybersecurity, SOC & Network Engineering Analyst',
    summary:
      'Review OWASP Top 10, SOC/SIEM & NIST Incident Response, IPv4 CIDR subnetting + 6-step CLI triage, and TLS 1.3 / Zero Trust mTLS.',
    totalHours: 4.5,
    steps: [
      { domainSlug: 'cybersecurity', chapterId: 'owasp-top-10', whyItMatters: 'Defeating IDOR, SQLi, XSS, CSRF, SSRF & secret hygiene.' },
      { domainSlug: 'cybersecurity', chapterId: 'soc-siem-linux-ir', whyItMatters: 'SOC triage, SIEM correlation, NIST 4-phase IR, Nmap/Burp/Trivy & Linux hardening.' },
      { domainSlug: 'network-security', chapterId: 'subnetting-routing-troubleshooting', whyItMatters: 'Fast IPv4 CIDR /24–/30 math, DHCP DORA, VLANs, NAT/PAT & 6-step CLI ladder.' },
      { domainSlug: 'network-security', chapterId: 'osi-tcp-tls13', whyItMatters: 'TCP 3-way, TLS 1.3 1-RTT, HSTS, and DNSSEC.' },
    ],
  },
  {
    id: 'big-data-sprint',
    roleTitle: 'Big Data & Distributed Data Engineer',
    summary:
      'Master columnar Parquet & Lakehouse tables, Spark DAG shuffles & skew mitigation, and Kafka consumer groups & idempotency.',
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
      'Covers the JS Event Loop, SQL composite B-Tree indexes, Docker Deep-Dive & Compose, and distributed Rate Limiters.',
    totalHours: 4.0,
    steps: [
      { domainSlug: 'fullstack-js', chapterId: 'js-event-loop', whyItMatters: 'Microtasks vs. macrotasks, libuv non-blocking I/O, debounce.' },
      { domainSlug: 'fullstack-js', chapterId: 'apis-database-indexing', whyItMatters: 'Idempotency keys, cursor pagination, and B-Tree leftmost prefix.' },
      { domainSlug: 'cloud-devops', chapterId: 'docker-deep-dive-compose', whyItMatters: 'Multi-stage Dockerfiles, Compose bridge DNS, volumes & non-root hardening.' },
      { domainSlug: 'system-design', chapterId: 'rate-limiting-async-ha', whyItMatters: 'Token Bucket Lua scripts, Circuit Breakers, and Jitter.' },
    ],
  },
  {
    id: 'hr-placement-readiness-sprint',
    roleTitle: 'HR, Behavioral & Resume Defense (4–7 LPA Final Round)',
    summary:
      'Rehearse 90-second STAR stories, grilling defense for TerraVault, myMentor, StoreBook & Banking Digest, plus Indian CTC vs. In-Hand & service-bond clarity.',
    totalHours: 3.0,
    steps: [
      { domainSlug: 'hr-behavioral', chapterId: 'star-method-behavioral', whyItMatters: '60-second intro, STAR story bank & honest weakness framing.' },
      { domainSlug: 'hr-behavioral', chapterId: 'resume-project-deep-dive', whyItMatters: 'Defend real Uraj777 GitHub trade-offs, security audits & Banking Digest SEO.' },
      { domainSlug: 'hr-behavioral', chapterId: 'salary-offer-company-fit', whyItMatters: 'Indian CTC vs. Fixed/In-Hand math, relocation/shift & smart closing questions.' },
    ],
  },
  {
    id: 'service-desk-itsm-sprint',
    roleTitle: 'Service Desk, ITSM & ServiceNow Support Engineer',
    summary:
      'Review ITIL 4 Incident/Problem/Change + Priority Matrix, ServiceNow tables/CMDB/SLAs, and Active Directory/M365/DNS L1 triage.',
    totalHours: 3.5,
    steps: [
      { domainSlug: 'service-desk-itsm', chapterId: 'itil-incident-problem-change', whyItMatters: 'Incident vs. Problem vs. Request vs. Change, Impact×Urgency & CAB.' },
      { domainSlug: 'service-desk-itsm', chapterId: 'servicenow-platform-basics', whyItMatters: 'task -> incident inheritance, CMDB CI relationships, SLAs & Assignment Rules.' },
      { domainSlug: 'service-desk-itsm', chapterId: 'enterprise-troubleshooting-active-directory', whyItMatters: 'L1->L2->L3 escalation notes, AD/SSO lockouts, DNS/VPN triage & empathy.' },
    ],
  },
];


