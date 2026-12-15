import { QuizQuestion } from '../core/models';
import { DOMAIN_BOOKS } from './study-catalog';
import { flattenAllQuestions } from '../core/study-engine';

export interface RoleIntroScript {
  id: string;
  roleLabel: string;
  durationSec: number;
  hook: string;
  spokenScript: string;
  highlightProjects: string[];
}

export interface ResumeProjectCard {
  id: string;
  name: string;
  repoOrRole: string;
  stackSummary: string;
  verifiedMetrics: string[];
  architectureSummary: string;
  probes: { question: string; modelAnswer: string }[];
  hygieneChecklist: string[];
}

export type TimedMockQuestion = Omit<QuizQuestion, 'domainSlug' | 'chapterId'> & {
  topicLabel: string;
  domainSlug?: string;
  chapterId?: string;
};

export interface TimedMockExamSpec {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  passingPercent: number;
  targetRoles: string;
  questions: TimedMockQuestion[];
}

export const ROLE_INTRO_SCRIPTS: RoleIntroScript[] = [
  {
    id: 'python-backend',
    roleLabel: 'Python Backend (FastAPI / Flask)',
    durationSec: 60,
    hook: 'B.Tech CSE 2026 (8.19 CGPA) shipping production Python backends with FastAPI, Flask, PostgreSQL & Docker.',
    spokenScript:
      'Hi, I’m Utkarsh Raj, a final-year B.Tech CSE student with an 8.19 CGPA focused on backend engineering. I recently built two containerized Python backends: myMentor, a Python 3.13 + FastAPI Modular Monolith with clean router-service-model boundaries, SQLAlchemy, Pydantic validation, and a React 19 + TanStack Query frontend; and TerraVault, a Flask 3 document-management platform on Supabase PostgreSQL featuring an immutable append-only Revision History, Flask-WTF CSRF defense, Gunicorn WSGI, and GitHub Actions CI. Before that, I worked as a contract web developer at Banking Digest where I lifted Lighthouse SEO from 56 to 85 at 99.9% uptime. I’m excited to bring that hands-on ownership and clean API design to your backend team.',
    highlightProjects: ['Uraj777/myMentor', 'Uraj777/TerraVault', 'Banking Digest'],
  },
  {
    id: 'java-backend',
    roleLabel: 'Java & Spring Boot Backend',
    durationSec: 60,
    hook: 'Capgemini Exceller trained Java/Spring Boot developer who built StoreBook microservices with Gateway, Eureka & JWT.',
    spokenScript:
      'Hi, I’m Utkarsh Raj, a 2026 B.Tech CSE graduate (8.19 CGPA) trained in the Capgemini Exceller Java Full-Stack program. My flagship Java project is StoreBook—a containerized Spring Boot microservices backend using Spring Cloud API Gateway, Netflix Eureka service discovery, stateless JWT security, and MySQL with 25+ Postman-validated REST endpoints. I also ship Python backends (FastAPI/Flask) and delivered measurable production impact at Banking Digest (Lighthouse SEO 56 to 85). I’m looking for a Java backend SDE role where I can write clean, well-tested Spring services and optimize real SQL workloads.',
    highlightProjects: ['StoreBook Microservices', 'Capgemini Exceller', 'Banking Digest'],
  },
  {
    id: 'fullstack-web',
    roleLabel: 'Full-Stack Web (React / TS / APIs)',
    durationSec: 60,
    hook: 'End-to-end builder combining React 19 + TypeScript frontends, SEO optimization, and PostgreSQL/MySQL backends.',
    spokenScript:
      'Hi, I’m Utkarsh Raj, a B.Tech CSE 2026 student (8.19 CGPA) who enjoys owning features across the full stack. As a contract developer for Banking Digest, I improved Lighthouse SEO from 56 to 85 (+29 points) using semantic HTML5, JSON-LD, WebP, and CLS elimination while keeping 99.9% uptime. On GitHub, I built myMentor pairing React 19, TypeScript, Zustand (UI state), and TanStack React Query (server cache) with a FastAPI + PostgreSQL backend, plus Castframe-Pro with React + Express + Gemini multimodal APIs. I love building fast, accessible UIs backed by clean, well-indexed REST APIs.',
    highlightProjects: ['Banking Digest', 'Uraj777/myMentor', 'Uraj777/Castframe-Pro'],
  },
  {
    id: 'cloud-devops',
    roleLabel: 'Cloud, Docker & DevOps Fresher',
    durationSec: 60,
    hook: 'Container-first engineer running Docker Compose stacks, Gunicorn WSGI, and GitHub Actions CI across all flagship repos.',
    spokenScript:
      'Hi, I’m Utkarsh Raj, a final-year CSE student (8.19 CGPA) with hands-on experience containerizing and shipping full-stack services. Across TerraVault, myMentor, and StoreBook, I build multi-container Docker Compose environments linking backend services with PostgreSQL/MySQL, tune Gunicorn workers and `.dockerignore` hygiene, and wire GitHub Actions CI pipelines. I’m also comfortable with Linux permissions, VPC subnet isolation, Kubernetes probes, and DevSecOps checks like Gitleaks and Trivy. I’d love to join your cloud/DevOps team to help automate reliable deployments.',
    highlightProjects: ['Uraj777/TerraVault', 'Uraj777/myMentor', 'StoreBook Docker Compose'],
  },
  {
    id: 'service-desk-itsm',
    roleLabel: 'IT Service Desk / Support / ServiceNow',
    durationSec: 55,
    hook: 'Calm, structured CSE engineer fluent in ITIL 4 triage, ServiceNow workflows, SQL diagnostics, and Linux/Network CLI.',
    spokenScript:
      'Hi, I’m Utkarsh Raj, a B.Tech CSE 2026 graduate (8.19 CGPA) with both production support discipline and full-stack troubleshooting depth. At Banking Digest I maintained 99.9% uptime on live web properties, and through my own Dockerized Linux/PostgreSQL apps I regularly debug DNS, HTTP status codes, database locks, and auth issues from logs up. I’m well-versed in ITIL 4 Incident, Problem, and Change workflows, Priority Matrix SLAs, ServiceNow CMDB fundamentals, and empathetic L1-to-L2 ticket escalations. I’m eager to resolve user incidents accurately and protect team SLAs.',
    highlightProjects: ['Banking Digest (99.9% Uptime)', 'ITIL 4 & ServiceNow Labs', 'TerraVault & StoreBook'],
  },
];

export const RESUME_PROJECT_CARDS: ResumeProjectCard[] = [
  {
    id: 'terravault',
    name: 'TerraVault',
    repoOrRole: 'github.com/Uraj777/TerraVault',
    stackSummary: 'Flask 3 · Jinja2 · Flask-Login · Flask-WTF CSRF · SQLAlchemy · Alembic · Supabase PostgreSQL · Gunicorn · Docker Compose · GitHub Actions CI',
    verifiedMetrics: [
      'Immutable append-only Revision History',
      'Layered app/blueprints -> services -> models -> utils',
      'Gunicorn WSGI (gunicorn.conf.py) + Docker Compose + CI',
    ],
    architectureSummary:
      'Modular Flask 3 document & asset vault backed by Supabase PostgreSQL. Instead of overwriting rows in place, every mutation appends a versioned revision row inside an ACID transaction, giving full auditability alongside Flask-Login session auth and CSRFProtect.',
    probes: [
      {
        question: 'Why did you use an immutable append-only Revision History instead of simple UPDATE statements?',
        modelAnswer:
          'Simple UPDATE overwrites previous state permanently—if a user or bug corrupts a record, there is no audit trail or rollback path. Appending immutable revision rows inside a transaction guarantees tamper-evident history, clean diffing, and safe recovery at modest storage cost.',
      },
      {
        question: 'Why run TerraVault behind Gunicorn instead of Flask’s built-in server?',
        modelAnswer:
          'Flask’s built-in Werkzeug server is single-threaded/dev-only and unsafe under concurrent traffic. Gunicorn (`gunicorn.conf.py`) forks multiple WSGI worker processes (`2*CPU + 1`), handles worker recycling/timeouts cleanly, and sits behind Nginx/Docker in production.',
      },
      {
        question: 'If a recruiter inspects your repo hygiene, what security improvement did you identify?',
        modelAnswer:
          'During my pre-placement DevSecOps audit, I flagged that `.env` and `__pycache__/` must never be tracked in Git—the exact fix is `git rm --cached`, adding both to `.gitignore`, rotating exposed Supabase/app secrets immediately, and adding a Gitleaks step to GitHub Actions CI.',
      },
    ],
    hygieneChecklist: [
      'Run `git rm --cached .env` and `git rm -r --cached **/__pycache__` on TerraVault',
      'Rotate Supabase & Flask SECRET_KEY credentials after untracking `.env`',
      'Keep `.env.example` committed with blank placeholder keys only',
    ],
  },
  {
    id: 'mymentor',
    name: 'myMentor',
    repoOrRole: 'github.com/Uraj777/myMentor',
    stackSummary: 'FastAPI · Python 3.13 · SQLAlchemy · Pydantic · Loguru · PostgreSQL (+ SQLite fallback) · Docker Compose · React 19 · TypeScript · Zustand · TanStack React Query',
    verifiedMetrics: [
      'Modular Monolith: routers -> services -> models',
      'Dual state split: TanStack Query (server) vs. Zustand (UI)',
      'V2 extension hooks: ai/, notifications/, scheduler/',
    ],
    architectureSummary:
      'Mentorship & roadmap tracker engineered as a clean Modular Monolith (`GoalService`, `RoadmapService` over `Goal`, `Track`, `Task`, `Stats`, `Badge`). Uses PostgreSQL in Docker Compose with SQLite fallback for frictionless local onboarding, plus structured Loguru logging.',
    probes: [
      {
        question: 'Why choose a Modular Monolith over microservices for myMentor?',
        modelAnswer:
          'For a single-developer / small-team product, microservices add network hops, distributed transactions, and deployment overhead with zero benefit. A Modular Monolith keeps strict internal boundaries (`routers -> services -> models` plus isolated `ai/`, `scheduler/` modules) so any hot module can be extracted later if scale demands it.',
      },
      {
        question: 'Why use BOTH TanStack React Query and Zustand on the React 19 frontend?',
        modelAnswer:
          'Server state (cached goals, loading/error states, stale-while-revalidate refetches) has completely different lifecycle rules from client UI state (modals, active tab, theme). TanStack Query owns server caching and deduplication, keeping Zustand tiny and bug-free for pure UI state.',
      },
      {
        question: 'How would you scale `uploads/` PDF storage beyond a single container?',
        modelAnswer:
          'Local `uploads/` breaks across horizontal replicas because container disks are ephemeral. In production I would issue short-lived S3/GCS pre-signed upload URLs directly from FastAPI and store only the object key + metadata in PostgreSQL.',
      },
    ],
    hygieneChecklist: [
      'Add a clean architecture diagram to myMentor’s README showing routers -> services -> models',
      'Verify `.env.example` documents `DATABASE_URL` (Postgres vs. SQLite fallback)',
    ],
  },
  {
    id: 'storebook',
    name: 'StoreBook',
    repoOrRole: 'Java Spring Boot Microservices · Capgemini Exceller',
    stackSummary: 'Java · Spring Boot · Spring Cloud API Gateway · Netflix Eureka · Stateless JWT · Spring Data JPA / Hibernate · MySQL · Docker Compose · Postman (25+ endpoints)',
    verifiedMetrics: [
      '25+ REST endpoints validated via Postman',
      'Stateless SecurityFilterChain + JWT verification',
      'Spring Cloud Gateway + Eureka dynamic discovery',
    ],
    architectureSummary:
      'Containerized online bookstore following strict layered Controller -> Service -> Repository + DTO separation. API Gateway handles centralized JWT verification and dynamic routing through Eureka, with ACID MySQL transactions protecting inventory checkout.',
    probes: [
      {
        question: 'How do you prevent Hibernate N+1 queries and concurrent overselling on checkout?',
        modelAnswer:
          'I keep `@OneToMany` associations `LAZY` by default and use explicit `JOIN FETCH` / `@EntityGraph` when loading orders with items so 20 orders execute 1 SQL query instead of 21. For concurrent stock decrements, I combine `@Transactional` with `@Version` optimistic locking (or atomic `UPDATE books SET stock = stock - 1 WHERE id = ? AND stock > 0`).',
      },
      {
        question: 'Why did you make authentication stateless with JWT instead of HTTP sessions?',
        modelAnswer:
          'With multiple microservice instances behind API Gateway, in-memory server sessions force sticky load balancing or shared Redis session lookups on every hop. Stateless signed JWTs let the Gateway verify identity cryptographically in O(1) without DB round-trips, paired with short access-token TTLs.',
      },
      {
        question: 'What happens if the Eureka registry crashes temporarily?',
        modelAnswer:
          'Eureka clients cache the service registry locally and continue routing to known healthy instances while Eureka enters self-preservation mode—preventing a brief registry hiccup from taking down the entire StoreBook cluster.',
      },
    ],
    hygieneChecklist: [
      'Keep your Postman collection JSON exported in the repo so interviewers can see all 25+ tested endpoints',
      'Be ready to trace `DispatcherServlet -> SecurityFilterChain -> Controller -> @Transactional Service`',
    ],
  },
  {
    id: 'banking-digest',
    name: 'Banking Digest',
    repoOrRole: 'Contract Web Developer (Real Client Impact)',
    stackSummary: 'Semantic HTML5 · Responsive CSS · JSON-LD Structured Data · WebP Media · Chrome Lighthouse Audits · Production Hosting',
    verifiedMetrics: [
      'Lighthouse SEO: 56 -> 85 (+29 points)',
      '99.9% production uptime',
      'Zero layout shift via explicit media dimensions + WebP',
    ],
    architectureSummary:
      'Production financial publishing site audited and refactored for search discoverability, Core Web Vitals, and high availability.',
    probes: [
      {
        question: 'How did you measure and prove the 56 -> 85 Lighthouse SEO jump?',
        modelAnswer:
          'I ran repeatable incognito Chrome Lighthouse audits before and after each change: fixing broken heading hierarchy and semantic `<main>/<article>` landmarks, adding valid JSON-LD `Article` structured data, setting canonical/meta descriptions, and fixing tap-target and viewport warnings.',
      },
      {
        question: 'What technical cause creates Cumulative Layout Shift (CLS) and how did you stop it?',
        modelAnswer:
          'CLS happens when images or ads load late without reserved space, shoving reading text down mid-scroll. Adding explicit `width` and `height` (or CSS `aspect-ratio`) plus converting heavy PNG/JPG banners to compressed WebP eliminated layout jumps and sped up LCP.',
      },
    ],
    hygieneChecklist: [
      'Always mention exact before/after numbers (56 -> 85, +29 pts, 99.9% uptime) within 20 seconds',
      'Keep a screenshot or bullet summary of the Lighthouse Performance/SEO audit diff ready for HR & HM rounds',
    ],
  },
  {
    id: 'castframe-pro',
    name: 'Castframe-Pro',
    repoOrRole: 'github.com/Uraj777/Castframe-Pro',
    stackSummary: 'React 18 · TypeScript · Vite · Express Backend · Tailwind v4 · Google Gemini Multimodal API',
    verifiedMetrics: [
      'Server-side Express proxy protecting Gemini API keys',
      'Multimodal image/text creative workflow',
      'TypeScript strict end-to-end contracts',
    ],
    architectureSummary:
      'Full-stack virtual creator studio pairing a React 18 + Vite TypeScript UI with an Express server proxy that keeps Gemini API credentials strictly server-side while handling structured prompts and media generation.',
    probes: [
      {
        question: 'Why did you put an Express backend in front of the Gemini API instead of calling it straight from React?',
        modelAnswer:
          'Calling an LLM API directly from browser JavaScript exposes your private API key in DevTools/network bundles where anyone can scrape and drain your billing quota. Proxying through Express keeps secrets in server environment variables and gives a single place to enforce rate limits, input validation, and timeouts.',
      },
      {
        question: 'How do you handle slow or failing external LLM API responses gracefully?',
        modelAnswer:
          'Set strict request timeouts, validate schemas before calling the model (never pay tokens on bad input), stream responses or show crisp loading feedback, and wrap retries with exponential backoff + jitter plus a friendly error fallback.',
      },
    ],
    hygieneChecklist: [
      'Verify API keys live strictly in `.env` (server-side) and never inside `VITE_*` client variables',
      'Be ready to explain request timeouts, rate-limit handling (429), and structured JSON schema validation on the Express proxy',
    ],
  },
];

const APTITUDE_QUESTIONS: TimedMockQuestion[] = [
  {
    id: 'apt-01',
    topicLabel: 'Percentages',
    difficulty: 'Foundational',
    prompt: 'A fresher’s monthly salary rises by 20% in Year 1 and then drops by 20% during a restructuring. What is the net percentage change?',
    options: ['0% (no change)', '4% decrease', '4% increase', '2% decrease'],
    correctIndex: 1,
    rationale: '100 × 1.20 × 0.80 = 96, which is a net 4% decrease (always `-x²/100` for equal +x% and -x% changes).',
  },
  {
    id: 'apt-02',
    topicLabel: 'Time & Work',
    difficulty: 'Foundational',
    prompt: 'Developer A finishes a module in 12 days and Developer B finishes it in 18 days. Working together, how many days will they take?',
    options: ['7.2 days', '15 days', '6.5 days', '8 days'],
    correctIndex: 0,
    rationale: 'Combined rate = 1/12 + 1/18 = 5/36 work/day -> Time = 36/5 = 7.2 days.',
  },
  {
    id: 'apt-03',
    topicLabel: 'Speed & Distance',
    difficulty: 'Foundational',
    prompt: 'A train 180 meters long crosses a signal pole in 9 seconds. What is its speed in km/hr?',
    options: ['60 km/hr', '72 km/hr', '64.8 km/hr', '80 km/hr'],
    correctIndex: 1,
    rationale: 'Speed = 180 / 9 = 20 m/s. Convert to km/hr by multiplying by 18/5: 20 × 18 / 5 = 72 km/hr.',
  },
  {
    id: 'apt-04',
    topicLabel: 'Profit & Loss',
    difficulty: 'Foundational',
    prompt: 'A laptop is sold for ₹54,000 at a 10% loss. At what price must it be sold to earn a 15% profit?',
    options: ['₹66,000', '₹67,500', '₹69,000', '₹70,200'],
    correctIndex: 2,
    rationale: '90% of CP = ₹54,000 -> CP = ₹60,000. For 15% profit, SP = 1.15 × 60,000 = ₹69,000.',
  },
  {
    id: 'apt-05',
    topicLabel: 'Probability',
    difficulty: 'Foundational',
    prompt: 'Two fair 6-sided dice are rolled simultaneously. What is the probability that the sum is 9?',
    options: ['1/12', '1/9', '1/6', '5/36'],
    correctIndex: 1,
    rationale: 'Favorable pairs summing to 9: (3,6), (4,5), (5,4), (6,3) = 4 out of 36 outcomes = 4/36 = 1/9.',
  },
  {
    id: 'apt-06',
    topicLabel: 'Ratio & Proportion',
    difficulty: 'Foundational',
    prompt: 'The ratio of backend to frontend tickets is 3:5. If 12 more backend tickets arrive, the ratio becomes 9:10. How many frontend tickets are there?',
    options: ['30', '40', '45', '50'],
    correctIndex: 1,
    rationale: 'Let counts be 3x and 5x. (3x + 12) / 5x = 9/10 -> 30x + 120 = 45x -> 15x = 120 -> x = 8 -> Frontend = 5 × 8 = 40.',
  },
  {
    id: 'apt-07',
    topicLabel: 'Number Series',
    difficulty: 'Foundational',
    prompt: 'Find the next number in the series: 3, 7, 15, 31, 63, ?',
    options: ['125', '126', '127', '129'],
    correctIndex: 2,
    rationale: 'Each term follows `2n + 1` (or `2^k - 1`): 63 × 2 + 1 = 127.',
  },
  {
    id: 'apt-08',
    topicLabel: 'Averages',
    difficulty: 'Foundational',
    prompt: 'The average latency of 5 API requests is 42 ms. After a 6th slow request arrives, the average rises to 50 ms. What was the 6th request’s latency?',
    options: ['82 ms', '90 ms', '92 ms', '100 ms'],
    correctIndex: 1,
    rationale: 'Total of 5 = 210 ms; total of 6 = 6 × 50 = 300 ms -> 6th request = 300 - 210 = 90 ms.',
  },
  {
    id: 'apt-09',
    topicLabel: 'Permutations',
    difficulty: 'Applied',
    prompt: 'How many distinct 4-letter codes can be formed from the word "DATA" using all 4 letters?',
    options: ['24', '12', '16', '6'],
    correctIndex: 1,
    rationale: '4 letters with "A" repeated twice -> 4! / 2! = 24 / 2 = 12 distinct arrangements.',
  },
  {
    id: 'apt-10',
    topicLabel: 'Syllogisms',
    difficulty: 'Foundational',
    prompt: 'Statements: All servers are machines. Some machines are noisy. Conclusions: (I) Some servers are noisy. (II) All machines are servers.',
    options: [
      'Only Conclusion I follows',
      'Only Conclusion II follows',
      'Both I and II follow',
      'Neither I nor II follows',
    ],
    correctIndex: 3,
    rationale: 'Noisy machines could lie completely outside the server subset, and "All A are B" never implies "All B are A". Neither follows.',
  },
  {
    id: 'apt-11',
    topicLabel: 'Pipes & Cisterns',
    difficulty: 'Applied',
    prompt: 'Pipe A fills a tank in 6 hours while leak B empties a full tank in 10 hours. If both are open together, how long to fill the tank?',
    options: ['12 hours', '15 hours', '16 hours', '18 hours'],
    correctIndex: 1,
    rationale: 'Net fill rate = 1/6 - 1/10 = (5 - 3)/30 = 2/30 = 1/15 tank/hr -> 15 hours.',
  },
  {
    id: 'apt-12',
    topicLabel: 'Simple & Compound Interest',
    difficulty: 'Foundational',
    prompt: 'What is the difference between Compound Interest and Simple Interest on ₹10,000 at 10% per annum for 2 years?',
    options: ['₹100', '₹150', '₹200', '₹210'],
    correctIndex: 0,
    rationale: '2-year CI - SI shortcut = `P × (r/100)² = 10,000 × 0.01 = ₹100`.',
  },
  {
    id: 'apt-13',
    topicLabel: 'Logical Puzzles',
    difficulty: 'Applied',
    prompt: 'You have 8 identical-looking coins where 1 coin is slightly heavier. Using a balance scale, what is the minimum number of weighings guaranteed to find the heavy coin?',
    options: ['1 weighing', '2 weighings', '3 weighings', '4 weighings'],
    correctIndex: 1,
    rationale: 'Split into 3-3-2! Weigh 3 vs. 3: if one side drops, weigh 1 vs. 1 from that 3-group; if balanced, weigh the remaining 2 coins (1 vs. 1). Always 2 weighings (`ceil(log3(8)) = 2`).',
  },
  {
    id: 'apt-14',
    topicLabel: 'Data Interpretation',
    difficulty: 'Foundational',
    prompt: 'A cloud bill drops from $800/month to $600/month after Docker optimization. By what percent was the bill reduced?',
    options: ['20%', '25%', '33.3%', '15%'],
    correctIndex: 1,
    rationale: 'Reduction = (800 - 600) / 800 = 200 / 800 = 25% (always divide by the original baseline, not the new value).',
  },
  {
    id: 'apt-15',
    topicLabel: 'Clock & Calendar',
    difficulty: 'Foundational',
    prompt: 'What is the acute angle between the hour hand and minute hand of a clock at 3:30?',
    options: ['60°', '75°', '90°', '82.5°'],
    correctIndex: 1,
    rationale: 'Angle = `|30H - 5.5M| = |30(3) - 5.5(30)| = |90 - 165| = 75°`.',
  },
];

function pickDomainQuestions(slugs: string[], count: number): TimedMockQuestion[] {
  const all = flattenAllQuestions(DOMAIN_BOOKS).filter(question => question.options.length === 4);
  const bySlug = new Map<string, TimedMockQuestion[]>();
  for (const slug of slugs) {
    const book = DOMAIN_BOOKS.find((b) => b.slug === slug);
    const label = book?.shortTitle ?? slug;
    bySlug.set(
      slug,
      all
        .filter((q) => q.domainSlug === slug)
        .map((q) => ({ ...q, topicLabel: label })),
    );
  }
  const picked: TimedMockQuestion[] = [];
  let round = 0;
  while (picked.length < count) {
    let added = false;
    for (const slug of slugs) {
      const list = bySlug.get(slug) ?? [];
      if (round < list.length && picked.length < count) {
        picked.push(list[round]);
        added = true;
      }
    }
    if (!added) break;
    round += 1;
  }
  return picked;
}

export const TIMED_MOCK_EXAMS: TimedMockExamSpec[] = [
  {
    id: 'mock-aptitude-12m',
    title: 'Aptitude & Logical Reasoning Sprint',
    subtitle: 'Campus placement screening math, syllogisms, probability & puzzles.',
    durationMinutes: 12,
    passingPercent: 70,
    targetRoles: 'TCS / Capgemini / Infosys / Cognizant / Product OA',
    questions: APTITUDE_QUESTIONS,
  },
  {
    id: 'mock-backend-fullstack-25m',
    title: 'Backend & Full-Stack Technical Screening',
    subtitle: 'Core CS, Python FastAPI/Flask, Java Spring Boot, React/Node & System Design.',
    durationMinutes: 25,
    passingPercent: 70,
    targetRoles: '4–7 LPA SDE / Python Backend / Java Spring / Full-Stack',
    questions: pickDomainQuestions(
      ['foundation-python-oop', 'foundation-dbms-os', 'fullstack-js', 'branch-python-backend', 'fullstack-java', 'system-design'],
      20,
    ),
  },
  {
    id: 'mock-cloud-sec-net-20m',
    title: 'Cloud, Docker, Security & Networking Mock',
    subtitle: 'Docker multi-stage/Compose, Kubernetes probes, OWASP/SOC & CIDR subnetting.',
    durationMinutes: 20,
    passingPercent: 70,
    targetRoles: 'Cloud / DevOps / Security Analyst / Network Engineer',
    questions: pickDomainQuestions(['cloud-devops', 'cybersecurity', 'network-security'], 15),
  },
  {
    id: 'mock-itsm-hr-15m',
    title: 'Service Desk, ServiceNow & HR Final Round',
    subtitle: 'ITIL 4 Priority Matrix, ServiceNow CMDB/SLAs, AD/DNS triage & STAR/CTC judgment.',
    durationMinutes: 15,
    passingPercent: 75,
    targetRoles: 'Service Desk / ITSM / ServiceNow / HR & Managerial Rounds',
    questions: pickDomainQuestions(['service-desk-itsm', 'hr-behavioral'], 15),
  },
];
