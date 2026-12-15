import { FoundationPlannerDay } from '../core/models';

/**
 * 7-Day Core Foundation Sprint (4–6 hrs/day) engineered for parallel study:
 *  - Track 1 (Core Foundation): Required CSE fresher bedrock (Python, OOP, Git, DBMS, OS, JS/TS, React, Node/REST)
 *  - Track 2 (Side-by-Side Parallel Pair): Unrelated Specialized or Backend chapter studied alongside
 *  - Track 3 (Daily Parallel DSA): 3 Must-75 Tier-1 problems per day (21 Tier-1 core patterns in 7 days)
 */
export const FOUNDATION_7DAY_PLAN: FoundationPlannerDay[] = [
  {
    day: 1,
    title: 'Python Internals, Collections Complexity & pytest',
    hoursLabel: '5.0–6.0 hrs',
    outcome:
      'Eliminate every Python interview trick question (mutability, shallow/deep copy, generators, GIL, O(1) dict/set/deque complexity, exceptions, and pytest) and build two clean Python mini-projects.',
    foundationSessions: [
      {
        id: 'd1-py-internals',
        label: 'Vol. F1 · Ch 01: Python Internals, Mutability, Generators & Decorators',
        domainSlug: 'foundation-python-oop',
        chapterId: 'python-internals-generators',
        estimatedMinutes: 75,
      },
      {
        id: 'd1-py-collections',
        label: 'Vol. F1 · Ch 04: Python Collections Complexity, Exceptions, Context Managers & pytest',
        domainSlug: 'foundation-python-oop',
        chapterId: 'python-collections-exceptions-pytest',
        estimatedMinutes: 75,
      },
    ],
    parallelPairSuggestion: {
      domainSlug: 'cybersecurity',
      chapterId: 'iam-oauth-jwt',
      stackLabel: 'Cybersecurity · Ch 01 (IAM, OAuth2 & JWT)',
      whyPairIt: 'Completely unrelated to Python syntax—keeps your brain fresh while adding high-value auth fluency.',
    },
    dailyDsaTasks: [
      {
        id: 'dsa-t1-01',
        title: 'Two Sum',
        pattern: 'Hash Map',
        tier: 'Tier 1',
        complexity: 'O(N) time · O(N) space',
        approachNote: 'Store value -> index in a single pass; check if target - num already exists.',
      },
      {
        id: 'dsa-t1-02',
        title: 'Contains Duplicate',
        pattern: 'Hash Set',
        tier: 'Tier 1',
        complexity: 'O(N) time · O(N) space',
        approachNote: 'Track seen items in a set for O(1) membership checks—never scan a list inside a loop.',
      },
      {
        id: 'dsa-t1-03',
        title: 'Valid Anagram',
        pattern: 'Frequency Counter',
        tier: 'Tier 1',
        complexity: 'O(N) time · O(1) alphabet',
        approachNote: 'Compare character counts using collections.Counter or a 26-slot array after length check.',
      },
    ],
  },
  {
    day: 2,
    title: 'OOP 4 Pillars, SOLID & Production Git',
    hoursLabel: '4.5–5.5 hrs',
    outcome:
      'Explain OOP + SOLID with real backend patterns (Strategy, Factory, DI) and handle Git rebase, revert, conflicts, and reflog rescues effortlessly.',
    foundationSessions: [
      {
        id: 'd2-oop-solid',
        label: 'Vol. F1 · Ch 02: OOP 4 Pillars, SOLID Principles & Core Design Patterns',
        domainSlug: 'foundation-python-oop',
        chapterId: 'oop-solid-patterns',
        estimatedMinutes: 70,
      },
      {
        id: 'd2-git-workflows',
        label: 'Vol. F1 · Ch 03: Git Internals, Rebase vs. Merge & Systematic Debugging',
        domainSlug: 'foundation-python-oop',
        chapterId: 'git-workflows-debugging',
        estimatedMinutes: 60,
      },
    ],
    parallelPairSuggestion: {
      domainSlug: 'cloud-devops',
      chapterId: 'docker-kubernetes',
      stackLabel: 'Cloud & DevOps · Ch 01 (Docker & Containers)',
      whyPairIt: 'Docker is on your resume—pair multi-stage Dockerfiles alongside Git workflows.',
    },
    dailyDsaTasks: [
      {
        id: 'dsa-t1-04',
        title: 'Valid Palindrome',
        pattern: 'Two Pointers',
        tier: 'Tier 1',
        complexity: 'O(N) time · O(1) space',
        approachNote: 'Move left/right pointers inward, skipping non-alphanumeric chars and comparing lowercase.',
      },
      {
        id: 'dsa-t1-05',
        title: 'Two Sum II (Sorted Array)',
        pattern: 'Two Pointers',
        tier: 'Tier 1',
        complexity: 'O(N) time · O(1) space',
        approachNote: 'Shrink window from both ends: sum too small → left++, sum too big → right--.',
      },
      {
        id: 'dsa-t1-06',
        title: 'Best Time to Buy & Sell Stock',
        pattern: 'Sliding Window / Greedy',
        tier: 'Tier 1',
        complexity: 'O(N) time · O(1) space',
        approachNote: 'Track running min_price so far and maximize price - min_price on each day.',
      },
    ],
  },
  {
    day: 3,
    title: 'Relational DBMS, ACID/MVCC & Core SQL Mastery',
    hoursLabel: '5.0–6.0 hrs',
    outcome:
      'Normalize any raw schema from 1NF to 3NF, explain ACID/MVCC/Isolation levels, and write interview-ready SQL JOINs, GROUP BY/HAVING, CTEs, and Window Functions (DENSE_RANK, LAG, Running Totals).',
    foundationSessions: [
      {
        id: 'd3-dbms-acid',
        label: 'Vol. F2 · Ch 01: Relational DBMS, Normalization (1NF–BCNF), ACID & MVCC',
        domainSlug: 'foundation-dbms-os',
        chapterId: 'dbms-normalization-acid',
        estimatedMinutes: 75,
      },
      {
        id: 'd3-sql-mastery',
        label: 'Vol. F2 · Ch 04: Core SQL Mastery: JOINs, GROUP BY/HAVING, CTEs & Window Functions',
        domainSlug: 'foundation-dbms-os',
        chapterId: 'sql-joins-ctes-windows',
        estimatedMinutes: 80,
      },
    ],
    parallelPairSuggestion: {
      domainSlug: 'system-design',
      chapterId: 'caching-load-balancing',
      stackLabel: 'System Design · Ch 01 (Caching & Load Balancing)',
      whyPairIt: 'Directly complements DBMS—see how Redis Cache-Aside protects the relational DB you just studied.',
    },
    dailyDsaTasks: [
      {
        id: 'dsa-t1-07',
        title: 'Valid Parentheses',
        pattern: 'Stack',
        tier: 'Tier 1',
        complexity: 'O(N) time · O(N) space',
        approachNote: 'Push opening brackets onto a stack; on closing bracket verify top matches via lookup map.',
      },
      {
        id: 'dsa-t1-08',
        title: 'Min Stack',
        pattern: 'Monotonic / Auxiliary Stack',
        tier: 'Tier 1',
        complexity: 'O(1) all ops · O(N) space',
        approachNote: 'Store (value, current_min) pairs on the stack so getMin() is always O(1).',
      },
      {
        id: 'dsa-t1-09',
        title: 'Longest Substring Without Repeating Characters',
        pattern: 'Sliding Window',
        tier: 'Tier 1',
        complexity: 'O(N) time · O(min(N, Σ)) space',
        approachNote: 'Track last-seen index of each char; jump left = max(left, last[ch] + 1) on duplicates.',
      },
    ],
  },
  {
    day: 4,
    title: 'Operating Systems & Computer Networks Core (DNS, TCP, HTTP & CORS)',
    hoursLabel: '5.0–6.0 hrs',
    outcome:
      'Explain Processes, Threads, Coffman Deadlocks, Virtual Memory/Paging, and trace "What happens when you type a URL in your browser?" across DNS, TCP, HTTP/2, Cookies, and CORS.',
    foundationSessions: [
      {
        id: 'd4-os-core',
        label: 'Vol. F2 · Ch 02: Operating Systems: Processes, Threads, Deadlocks & Virtual Memory',
        domainSlug: 'foundation-dbms-os',
        chapterId: 'os-processes-deadlocks-memory',
        estimatedMinutes: 75,
      },
      {
        id: 'd4-cn-http',
        label: 'Vol. F2 · Ch 03: Computer Networks Core: DNS, TCP vs. UDP, HTTP/2, Cookies & CORS',
        domainSlug: 'foundation-dbms-os',
        chapterId: 'cn-http-dns-tcp-cors',
        estimatedMinutes: 75,
      },
    ],
    parallelPairSuggestion: {
      domainSlug: 'network-security',
      chapterId: 'osi-tcp-tls13',
      stackLabel: 'Network Engineering · Ch 01 (OSI, TCP 3-Way & TLS 1.3)',
      whyPairIt: 'Pairs OS sockets seamlessly with TCP/TLS networking—two staples of core CS and support interviews.',
    },
    dailyDsaTasks: [
      {
        id: 'dsa-t1-10',
        title: 'Binary Search',
        pattern: 'Binary Search',
        tier: 'Tier 1',
        complexity: 'O(log N) time · O(1) space',
        approachNote: 'Use mid = left + (right - left) // 2 with clean left <= right invariant.',
      },
      {
        id: 'dsa-t1-11',
        title: 'Search in Rotated Sorted Array',
        pattern: 'Modified Binary Search',
        tier: 'Tier 1',
        complexity: 'O(log N) time · O(1) space',
        approachNote: 'At every mid, at least one half is strictly sorted—check if target lies inside that sorted half.',
      },
      {
        id: 'dsa-t1-12',
        title: 'Find Minimum in Rotated Sorted Array',
        pattern: 'Binary Search on Pivot',
        tier: 'Tier 1',
        complexity: 'O(log N) time · O(1) space',
        approachNote: 'Compare nums[mid] with nums[right]: if nums[mid] > nums[right], pivot is strictly right.',
      },
    ],
  },
  {
    day: 5,
    title: 'JavaScript / TypeScript Internals & Event Loop',
    hoursLabel: '4.5–5.5 hrs',
    outcome:
      'Master Call Stack, Microtasks vs. Macrotasks, Closures, Promises, and async/await execution order for every frontend and Node.js interview.',
    foundationSessions: [
      {
        id: 'd5-js-loop',
        label: 'Vol. 04 · Ch 01: JS Event Loop, Microtasks, Promises & Non-Blocking I/O',
        domainSlug: 'fullstack-js',
        chapterId: 'js-event-loop',
        estimatedMinutes: 65,
      },
    ],
    parallelPairSuggestion: {
      domainSlug: 'branch-python-backend',
      chapterId: 'fastapi-pydantic-async-di',
      stackLabel: 'Branch A · Python Backend · Ch 01 (FastAPI, Pydantic & Async DI)',
      whyPairIt: 'Pairs JS Event Loop async concepts seamlessly with Python FastAPI async/await—defending your myMentor stack.',
    },
    dailyDsaTasks: [
      {
        id: 'dsa-t1-13',
        title: 'Reverse Linked List',
        pattern: 'Linked List Pointers',
        tier: 'Tier 1',
        complexity: 'O(N) time · O(1) space',
        approachNote: 'Maintain prev = None, curr = head; save nxt, flip curr.next = prev, advance both.',
      },
      {
        id: 'dsa-t1-14',
        title: 'Merge Two Sorted Lists',
        pattern: 'Dummy Head Merge',
        tier: 'Tier 1',
        complexity: 'O(N + M) time · O(1) space',
        approachNote: 'Attach a dummy sentinel node and always append the smaller head pointer.',
      },
      {
        id: 'dsa-t1-15',
        title: 'Linked List Cycle',
        pattern: 'Fast & Slow Pointers',
        tier: 'Tier 1',
        complexity: 'O(N) time · O(1) space',
        approachNote: 'Floyd’s Tortoise & Hare: slow moves 1 step, fast moves 2; if they meet, a cycle exists.',
      },
    ],
  },
  {
    day: 6,
    title: 'React, Browser Rendering, SSR & Core Web Vitals',
    hoursLabel: '4.5–5.5 hrs',
    outcome:
      'Defend your React frontend + Banking Digest Lighthouse SEO (56→85) experience with deep knowledge of CSR vs. SSR, Hydration, Virtual DOM, and Core Web Vitals.',
    foundationSessions: [
      {
        id: 'd6-react-render',
        label: 'Vol. 04 · Ch 02: Frontend Rendering, SSR, Hydration & Core Web Vitals',
        domainSlug: 'fullstack-js',
        chapterId: 'frontend-ssr-performance',
        estimatedMinutes: 65,
      },
    ],
    parallelPairSuggestion: {
      domainSlug: 'ai-ml',
      chapterId: 'neural-transformers',
      stackLabel: 'AI / ML · Ch 02 (Transformers, Attention & RAG)',
      whyPairIt: 'Helps you defend your myMentor Gemini "Sensei" chatbot architecture alongside React frontend skills.',
    },
    dailyDsaTasks: [
      {
        id: 'dsa-t1-16',
        title: 'Invert Binary Tree',
        pattern: 'Tree DFS',
        tier: 'Tier 1',
        complexity: 'O(N) time · O(H) stack',
        approachNote: 'Swap root.left, root.right = root.right, root.left and recurse on both children.',
      },
      {
        id: 'dsa-t1-17',
        title: 'Maximum Depth of Binary Tree',
        pattern: 'Tree DFS',
        tier: 'Tier 1',
        complexity: 'O(N) time · O(H) stack',
        approachNote: 'Base case None -> 0; return 1 + max(depth(left), depth(right)).',
      },
      {
        id: 'dsa-t1-18',
        title: 'Binary Tree Level Order Traversal',
        pattern: 'Tree BFS (Queue)',
        tier: 'Tier 1',
        complexity: 'O(N) time · O(W) queue',
        approachNote: 'Use collections.deque; snapshot level_size = len(q) each outer iteration.',
      },
    ],
  },
  {
    day: 7,
    title: 'Node.js, HTTP/REST Contracts, SQL Indexing & Branch Launch',
    hoursLabel: '4.5–5.5 hrs',
    outcome:
      'Complete the 7-Day Shared Foundation by mastering HTTP/REST status codes, Idempotency, Cursor Pagination, and B-Tree indexing—ready to launch Backend Branches A (Python) & B (Java).',
    foundationSessions: [
      {
        id: 'd7-rest-index',
        label: 'Vol. 04 · Ch 03: Node/REST API Contracts, Idempotency & B-Tree Indexing',
        domainSlug: 'fullstack-js',
        chapterId: 'apis-database-indexing',
        estimatedMinutes: 70,
      },
    ],
    parallelPairSuggestion: {
      domainSlug: 'fullstack-java',
      chapterId: 'spring-cloud-jwt-storebook',
      stackLabel: 'Branch B · Java Backend · Ch 05 (StoreBook: Eureka, API Gateway & JWT)',
      whyPairIt: 'Bridges your completed 7-Day Foundation directly into defending StoreBook & Capgemini Spring Boot architecture.',
    },
    dailyDsaTasks: [
      {
        id: 'dsa-t1-19',
        title: 'Number of Islands',
        pattern: 'Grid DFS / BFS',
        tier: 'Tier 1',
        complexity: 'O(R·C) time · O(R·C) space',
        approachNote: 'When hitting "1", increment count and flood-fill all 4-directional connected land to "0".',
      },
      {
        id: 'dsa-t1-20',
        title: 'Climbing Stairs',
        pattern: '1D Dynamic Programming',
        tier: 'Tier 1',
        complexity: 'O(N) time · O(1) space',
        approachNote: 'Fibonacci recurrence dp[i] = dp[i-1] + dp[i-2] rolled into two variables prev, curr.',
      },
      {
        id: 'dsa-t1-21',
        title: 'House Robber',
        pattern: '1D Dynamic Programming',
        tier: 'Tier 1',
        complexity: 'O(N) time · O(1) space',
        approachNote: 'At each house choose max(skip = prev1, rob = prev2 + val) in O(1) space.',
      },
    ],
  },
];
