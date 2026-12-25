import { DomainBook } from '../core/models';

export const DOMAINS_FOUNDATION: DomainBook[] = [
  {
    slug: 'foundation-python-oop',
    editionNumber: 'Vol. F1',
    title: 'Python Core, OOP & Git Workflows',
    shortTitle: 'Python, OOP & Git',
    category: 'Full Stack',
    trackGroup: 'core-foundation',
    trackLabel: 'Core Foundation · Days 1–2',
    sprintHours: 4.5,
    tagline:
      'Master Python memory references, generators, decorators, GIL concurrency, SOLID OOP design, and production Git rescue workflows expected in every CSE fresher round.',
    targetRoles: ['Software Engineer Fresher', 'Python Backend Engineer', 'Full Stack Developer'],
    coverPattern: 'event-loop',
    chapters: [
      {
        id: 'python-internals-generators',
        number: '01',
        title: 'Python Internals, Mutability, Generators & Decorators',
        estimatedMinutes: 75,
        mentalModel:
          'Variables in Python are sticky notes (names) attached to heap objects—not memory boxes. Understanding mutability, reference sharing, lazy iteration, and the GIL immediately separates a production Python engineer from a tutorial coder.',
        interviewerFocus:
          'Why mutable default arguments leak across function calls, shallow vs. deep copy bugs, list comprehension vs. generator memory usage, how decorators preserve metadata, and when to use asyncio vs. multiprocessing.',
        plainEnglishGuide: {
          whyItMatters:
            'In 4–7 LPA fresher interviews, interviewers rarely ask you to recite syntax—they give you a 6-line Python snippet and ask "What does this print, and why?" Almost every trick question tests references, mutability, closures, or lazy evaluation.',
          everydayAnalogyTitle: 'Sticky Notes on Shared Storage Bins',
          everydayAnalogy:
            'Imagine two sticky notes labeled "a" and "b" stuck onto the SAME physical toy box ([1, 2]). If you drop a new toy into box "b", someone looking at box "a" sees it too because there is only one box. Copying the outer box (shallow copy) still shares any smaller boxes tucked inside it.',
          glossary: [
            {
              term: 'Mutable vs. Immutable',
              plainMeaning:
                'Mutable objects (list, dict, set) can be changed in place at the same memory address. Immutable objects (int, str, tuple, frozenset) force Python to create a brand-new object on any change.',
            },
            {
              term: 'Generator (yield)',
              plainMeaning:
                'A function that pauses after producing one item and resumes on the next call, using ~1 KB of RAM even if streaming a 10 GB log file.',
            },
            {
              term: 'Decorator (@wrapper)',
              plainMeaning:
                'A higher-order function that wraps another function to add cross-cutting behavior—like timing, caching, or auth checks—without editing the inner function.',
            },
            {
              term: 'GIL (Global Interpreter Lock)',
              plainMeaning:
                'A mutex inside CPython allowing only one thread to execute Python bytecode at a time—meaning threads help I/O waits, while CPU math needs multiprocessing.',
            },
            {
              term: 'Hashable Object',
              plainMeaning:
                'An object with an unchanging hash value over its lifetime (strings, ints, tuples of immutables), allowing O(1) lookup as a dict key or set member.',
            },
          ],
        },
        conceptVisual: {
          kind: 'python-oop-memory',
          title: 'Python Names-to-Objects Memory Model: Alias vs. Shallow vs. Deep Copy',
          caption:
            'Visualizing why b = a shares the exact object ID, b = a.copy() still shares nested inner lists, and copy.deepcopy() isolates every nested level.',
          keyTakeawayCallout:
            'Always check object identity (is) vs. value equality (==), and NEVER use a mutable literal like items=[] as a default parameter.',
        },
        diagram: {
          id: 'py-object-model',
          title: 'Eager List Comprehension vs. Lazy Generator Pipeline',
          subtitle: 'Toggle evaluation mode and drag record volume to watch heap RAM consumption.',
          modes: [
            {
              label: 'Eager List [x for x in ...]',
              description: 'Allocates every processed object into RAM simultaneously before returning.',
            },
            {
              label: 'Lazy Generator (yield)',
              description: 'Streams one record at a time with constant O(1) memory overhead.',
            },
          ],
          slider: {
            label: 'Log records processed',
            unit: 'rows',
            min: 5000,
            max: 200000,
            step: 5000,
            defaultValue: 50000,
          },
          nodes: [
            { id: 'disk', label: 'CSV / Log File', sublabel: 'Stream Source', x: 32, y: 84, width: 150, height: 64, kind: 'data' },
            { id: 'eval', label: 'Python Frame', sublabel: 'List vs. yield', x: 245, y: 84, width: 165, height: 64, kind: 'compute' },
            { id: 'heap', label: 'CPython Heap', sublabel: 'Objects & RefCount', x: 472, y: 84, width: 165, height: 64, kind: 'service' },
            { id: 'sink', label: 'API / Report', sublabel: 'Consumer', x: 695, y: 84, width: 135, height: 64, kind: 'client' },
          ],
          edges: [
            { id: 'e1', from: 'disk', to: 'eval', label: 'next(line)', activeInSteps: [0, 1] },
            { id: 'e2', from: 'eval', to: 'heap', label: 'alloc / reuse', activeInSteps: [1, 2] },
            { id: 'e3', from: 'heap', to: 'sink', label: 'return / yield', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Read Source Stream',
              summary: 'Opening a file with with open(...) gives a lazy iterator over lines without loading the entire file into RAM.',
              activeNodeIds: ['disk'],
              highlightMetricNote: 'Context managers guarantee file descriptors close even when exceptions fire.',
            },
            {
              title: '2. Transform & Filter',
              summary: 'An eager list comprehension builds the entire transformed list right here; a generator pauses at yield until next() is called.',
              activeNodeIds: ['disk', 'eval'],
              highlightMetricNote: 'Use (x for x in rows) when chaining aggregations like sum() or any().',
            },
            {
              title: '3. Heap Allocation & Reference Counting',
              summary: 'CPython frees objects immediately when their reference count hits zero, and uses a cyclic GC for reference cycles.',
              activeNodeIds: ['eval', 'heap'],
              highlightMetricNote: 'Generators recycle a single stack frame, keeping peak heap flat at ~1 KB.',
            },
            {
              title: '4. Deliver Result',
              summary: 'The consumer receives either the complete list (random indexing allowed) or streams items lazily one by one.',
              activeNodeIds: ['heap', 'sink'],
              highlightMetricNote: 'Remember: a generator can only be exhausted ONCE unless recreated.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Names, Object Identity (is) vs. Equality (==) & The Mutable Default Trap',
            body: 'In Python, x = [1, 2] binds the name x to a list object on the heap. The == operator checks if two objects have equal values (__eq__), whereas is checks whether both names point to the EXACT same memory address (id(a) == id(b)). Default function arguments are evaluated ONCE when def executes—not on each call—so def append_job(title, jobs=[]) reuses the same list across every caller.',
            steps: [
              'Always compare singletons (None, True, False) using is None / is not None.',
              'Never rely on is for strings or integers (CPython caches small ints -5..256, causing deceptive passes in local tests).',
              'Replace mutable defaults with the sentinel pattern: def add(item, bucket=None): bucket = [] if bucket is None else bucket.',
            ],
            realWorldExample:
              'In a FastAPI utility function, a developer wrote def build_headers(extra={}): extra["X-App"] = "v1". User B accidentally received User A’s Authorization header stored in the shared default dict.',
            keyTakeaway:
              'Mutable defaults are evaluated at function definition time; always default to None and initialize inside the function body.',
          },
          {
            heading: 'Shallow Copy vs. Deep Copy & Dict/Set O(1) Internals',
            body: 'Python dicts and sets are open-addressed hash tables offering average O(1) lookup, insertion, and deletion—which is why checking x in seen_set is orders of magnitude faster than x in seen_list (O(N)). When cloning nested structures like a list of dicts, data.copy() or data[:] creates a new outer container whose slots still point to the original inner dicts.',
            steps: [
              'Use set or dict whenever you perform repeated membership checks inside a loop.',
              'Dict keys must be hashable (immutable types like str, int, or tuple of immutables—never a list or dict).',
              'Use copy.deepcopy(obj) when mutating nested JSON payloads or configuration trees safely.',
            ],
            realWorldExample:
              'In TerraVault or StoreBook backend code, cloning a default filter dict with params = DEFAULT_FILTERS.copy() works for flat primitives, but mutating params["tags"].append("sale") corrupts the global default for future requests unless deep-copied.',
            keyTakeaway:
              'Shallow copies duplicate only the top-level container; nested mutables remain shared until copy.deepcopy is used.',
          },
          {
            heading: 'Generators, Iterators & itertools Memory Mastery',
            body: 'Any object implementing __iter__() and __next__() is an iterator. Writing a function with yield automatically produces a generator iterator whose local variables freeze between calls. Unlike lists, generators cannot be indexed (gen[0] raises TypeError) and exhaust after one full pass, but they let you pipeline millions of records on tiny cloud containers.',
            steps: [
              'Use list comprehension [f(x) for x in data] when you need random access, len(), or multiple passes.',
              'Use generator expression (f(x) for x in data) when feeding sum(), max(), any(), or streaming HTTP responses.',
              'Use enumerate(items, start=1) and zip(a, b, strict=True) instead of manual index counters range(len(a)).',
            ],
            realWorldExample:
              'Streaming 500,000 CSV rows into PostgreSQL on a 512 MB Render free-tier container crashes with OOM if loaded into a list, but succeeds effortlessly with a yield generator batching 1,000 rows at a time.',
            keyTakeaway:
              'Generators trade single-pass sequential access for constant O(1) memory regardless of input size.',
          },
          {
            heading: 'Closures, Decorators (@functools.wraps) & Context Managers',
            body: 'Functions are first-class objects in Python: they can be stored in dicts, passed as arguments, and returned from other functions. A closure remembers variables from its enclosing lexical scope even after the outer function exits. Decorators leverage closures to wrap functions cleanly—and @functools.wraps(fn) copies __name__ and __doc__ so FastAPI/Flask route introspection never breaks.',
            steps: [
              'Accept *args, **kwargs inside wrapper functions so your decorator works on any function signature.',
              'Always attach @functools.wraps(fn) on the inner wrapper function.',
              'Write custom context managers cleanly using @contextlib.contextmanager with try ... yield ... finally for guaranteed cleanup.',
            ],
            realWorldExample:
              'An @retry(max_attempts=3) decorator around Google Gemini API calls in myMentor catches transient 429 rate-limit exceptions and backs off cleanly without cluttering controller logic.',
            keyTakeaway:
              'Decorators separate cross-cutting concerns (auth, logging, retries, caching) from core business logic; always pair them with @functools.wraps.',
          },
          {
            heading: 'The GIL, threading, asyncio & multiprocessing',
            body: 'Because CPython uses reference counting for memory safety, it guards object access with the Global Interpreter Lock (GIL). Only one thread executes Python bytecode at a time per process. However, the GIL is RELEASED during blocking I/O (network sockets, database queries, disk reads) and inside C extensions like NumPy.',
            steps: [
              'I/O-bound workloads (calling 20 REST APIs or DB queries): use asyncio (single-threaded event loop, lowest RAM) or ThreadPoolExecutor.',
              'CPU-bound workloads (image resizing, encryption, heavy loops in pure Python): use multiprocessing / ProcessPoolExecutor to run separate OS processes across all CPU cores.',
              'Never call blocking time.sleep() or synchronous requests.get() inside an async def FastAPI endpoint—it freezes the entire event loop!',
            ],
            realWorldExample:
              'In an interview, explaining that FastAPI async def routes scale thousands of concurrent DB/LLM waits on one event loop—while def routes automatically run in a threadpool—immediately proves production readiness.',
            keyTakeaway:
              'Use asyncio or threads for I/O-bound concurrency; use multiprocessing to bypass the GIL for CPU-bound Python work.',
          },
        ],
        workedExample: {
          title: 'Tracing a Classic Interview Trap: Mutable Default + Shallow Copy + Generator Exhaustion',
          scenario:
            'An interviewer hands you a 4-line snippet: def tag(x, tags=[]): tags.append(x); return tags, followed by a = tag("py"); b = tag("sql"). They ask what a and b hold and how to refactor it cleanly for a streaming log parser.',
          steps: [
            {
              stepTitle: 'Step 1: Predict the bug output',
              detail: 'Both a and b print ["py", "sql"] and a is b evaluates to True, because tags=[] was allocated once when def tag ran.',
            },
            {
              stepTitle: 'Step 2: Apply the None sentinel fix',
              detail: 'Rewrite as def tag(x: str, tags: list[str] | None = None) -> list[str]: result = [] if tags is None else list(tags); result.append(x); return result. Now callers never mutate each other’s lists.',
            },
            {
              stepTitle: 'Step 3: Stream large inputs with yield',
              detail: 'If tagging 2 million lines from disk, replace list accumulation with def stream_tagged(path): with open(path) as f: for line in f: if "ERROR" in line: yield line.strip().',
            },
          ],
          finalAnswer:
            'Eliminating mutable defaults removes hidden cross-request state leaks, and switching from eager list accumulation to yield drops peak memory from hundreds of megabytes to ~1 KB.',
        },
        miniProject: {
          title: 'CLI Job Application Tracker (tracker.py)',
          estimatedMinutes: 45,
          goal:
            'Build a zero-dependency Python CLI tool that tracks job applications in a JSON file, streams filtered status counts using a generator, and logs execution timing via a custom @timed decorator.',
          architectureSteps: [
            'Define a @dataclass Application(company: str, role: str, ctc_lpa: float, status: str) with type hints and validation.',
            'Write a @timed decorator using @functools.wraps to measure command runtime cleanly.',
            'Implement a load_applications(path) helper with pathlib.Path and safe json.loads fallback if the file does not yet exist.',
            'Write a lazy generator filter_by_status(apps, status) and a collections.Counter summary report (Applied / OA / Interview / Offer).',
            'Expose add, list, update, and stats subcommands via argparse and write 4 pytest unit tests covering edge cases.',
          ],
          deliverables: [
            'Clean tracker.py using dataclass, argparse, pathlib, and functools.wraps.',
            'Zero mutable default arguments and full PEP 8 type annotations.',
            'Unit tests verifying JSON persistence and status histogram accuracy.',
          ],
        },
        comparisonTitle: 'Python Concurrency Models: Choosing the Right Tool',
        comparisonHeaders: ['Concurrency Tool', 'Best Workload', 'Interview Decision Rule'],
        comparisonRows: [
          {
            dimension: 'asyncio (async/await)',
            optionA: 'Single thread, cooperative event loop',
            optionB: '1,000s of concurrent HTTP/DB/LLM I/O waits',
            interviewRule: 'Use for FastAPI & high-concurrency I/O; never block the loop with sync I/O.',
          },
          {
            dimension: 'threading (ThreadPool)',
            optionA: 'Multiple OS threads sharing one heap (GIL)',
            optionB: 'Legacy blocking I/O libraries (psycopg2, requests)',
            interviewRule: 'Great for blocking I/O calls, but does NOT speed up pure Python CPU loops.',
          },
          {
            dimension: 'multiprocessing',
            optionA: 'Separate OS processes, separate GILs',
            optionB: 'CPU-heavy math, parsing, video/image processing',
            interviewRule: 'True multi-core parallelism at the cost of higher memory & IPC serialization.',
          },
          {
            dimension: 'List vs. Generator',
            optionA: 'List: O(N) RAM, reusable, supports indexing',
            optionB: 'Generator: O(1) RAM, single-pass lazy stream',
            interviewRule: 'Default to generators for large pipelines; materialize lists only when re-iterating.',
          },
        ],
        codeBlueprint: {
          title: 'Production Python: Sentinel Defaults, @wraps Retry Decorator & Lazy Streaming',
          language: 'python',
          snippet: `from functools import wraps
from collections.abc import Iterator
import time

def retry(max_attempts: int = 3, delay_sec: float = 0.2):
    def decorator(fn):
        @wraps(fn)  # Preserves fn.__name__ & __doc__
        def wrapper(*args, **kwargs):
            for attempt in range(1, max_attempts + 1):
                try:
                    return fn(*args, **kwargs)
                except RuntimeError:
                    if attempt == max_attempts:
                        raise
                    time.sleep(delay_sec * attempt)
        return wrapper
    return decorator

def add_skill(skill: str, skills: list[str] | None = None) -> list[str]:
    bucket = [] if skills is None else list(skills)  # Safe non-mutating copy
    bucket.append(skill)
    return bucket

def stream_errors(lines: Iterator[str]) -> Iterator[str]:
    for line in lines:
        if "ERROR" in line:
            yield line.strip()  # O(1) memory even for 10M lines`,
          explanation:
            'Demonstrates three high-frequency interview fundamentals in 26 lines: metadata-safe decorators, immutable-safe sentinel defaults, and O(1)-memory generator streaming.',
        },
        pitfalls: [
          'Using items=[] or cache={} as a default argument—silently shares state across every function call.',
          'Checking membership inside a list inside a loop (O(N^2)) instead of converting lookup keys to a set (O(N)).',
          'Iterating over a generator twice—the second pass silently yields zero items because the generator is already exhausted.',
          'Calling synchronous blocking I/O (requests.get, time.sleep) inside an async def coroutine and starving all concurrent users.',
        ],
        quiz: [
          {
            id: 'py-int-q1',
            domainSlug: 'foundation-python-oop',
            chapterId: 'python-internals-generators',
            difficulty: 'Foundational',
            prompt: 'What happens when you define def append_item(val, items=[]): items.append(val); return items and call append_item(1) then append_item(2)?',
            options: [
              'Returns [1] then [2] because each call gets a fresh list',
              'Returns [1] then [1, 2] because the default list is created once at function definition time',
              'Raises a SyntaxError because lists cannot be default arguments',
              'Returns [2] both times because the list is overwritten',
            ],
            correctIndex: 1,
            rationale:
              'Python evaluates default argument expressions once when def executes, binding that single list object to the function’s __defaults__ tuple.',
          },
          {
            id: 'py-int-q2',
            domainSlug: 'foundation-python-oop',
            chapterId: 'python-internals-generators',
            difficulty: 'Foundational',
            prompt: 'Given a = [[1, 2], [3, 4]] and b = a.copy(), what happens after b[0].append(99)?',
            options: [
              'a stays [[1, 2], [3, 4]] because .copy() isolates nested lists',
              'a becomes [[1, 2, 99], [3, 4]] because .copy() performs a shallow copy',
              'Raises TypeError because nested lists are immutable',
              'b becomes empty while a stays unchanged',
            ],
            correctIndex: 1,
            rationale:
              'Shallow copying duplicates only the outer list; a[0] and b[0] still reference the exact same inner list object. Use copy.deepcopy(a) for full isolation.',
          },
          {
            id: 'py-int-q3',
            domainSlug: 'foundation-python-oop',
            chapterId: 'python-internals-generators',
            difficulty: 'Applied',
            prompt: 'Why is a generator expression (int(x) for x in huge_file) preferred over a list comprehension [int(x) for x in huge_file] when computing sum(...) on a 5 GB file?',
            options: [
              'Generators run across all CPU cores automatically without the GIL',
              'Generators yield one item at a time in O(1) memory instead of materializing all items in RAM',
              'List comprehensions cannot iterate over open file objects',
              'Generators automatically sort the output before summing',
            ],
            correctIndex: 1,
            rationale:
              'A generator computes each element on demand and immediately discards it after sum() adds it, preventing Out-Of-Memory crashes.',
          },
          {
            id: 'py-int-q4',
            domainSlug: 'foundation-python-oop',
            chapterId: 'python-internals-generators',
            difficulty: 'Applied',
            prompt: 'What is the primary purpose of placing @functools.wraps(fn) inside a Python decorator?',
            options: [
              'It makes the decorated function thread-safe under the GIL',
              'It copies metadata such as __name__, __doc__, and __wrapped__ onto the wrapper function',
              'It caches every return value automatically in RAM',
              'It prevents exceptions inside the decorated function from bubbling up',
            ],
            correctIndex: 1,
            rationale:
              'Without @functools.wraps(fn), frameworks like Flask, FastAPI, and pytest see every decorated function as named "wrapper", breaking endpoint registration and debugging.',
          },
          {
            id: 'py-int-q5',
            domainSlug: 'foundation-python-oop',
            chapterId: 'python-internals-generators',
            difficulty: 'Applied',
            prompt: 'Which concurrency mechanism should you choose in CPython to speed up a pure-Python CPU-intensive cryptographic hashing loop across 8 CPU cores?',
            options: [
              'threading.Thread so all 8 threads execute Python bytecode in parallel',
              'asyncio.gather() on a single event loop',
              'multiprocessing.Pool / ProcessPoolExecutor so each worker process has its own GIL',
              'A generator expression with yield',
            ],
            correctIndex: 2,
            rationale:
              'Because the CPython GIL allows only one thread to run Python bytecode per process, CPU-bound Python work requires multiple processes (multiprocessing) to use multiple cores.',
          },
          {
            id: 'py-int-q6',
            domainSlug: 'foundation-python-oop',
            chapterId: 'python-internals-generators',
            difficulty: 'Foundational',
            prompt: 'Why can a Python tuple like (1, "abc") be used as a dictionary key, whereas a list [1, "abc"] raises TypeError: unhashable type?',
            options: [
              'Tuples are stored on the stack while lists are on the heap',
              'Tuples of immutable elements are immutable and hashable; lists can mutate and change hash position',
              'Lists are limited to integer keys only',
              'Dictionaries only accept objects smaller than 64 bytes',
            ],
            correctIndex: 1,
            rationale:
              'Hash tables locate keys by hash bucket. If a key mutated after insertion, its hash would change and the dictionary could never find it again.',
          },
          {
            id: 'py-int-q7',
            domainSlug: 'foundation-python-oop',
            chapterId: 'python-internals-generators',
            difficulty: 'System Design',
            prompt: 'Why does x is y return True for x = 100; y = 100, yet often return False for x = 10000; y = int("10000") in CPython?',
            options: [
              'Integers above 256 are stored as floating-point numbers',
              'CPython interns small integers (-5 to 256) as singletons, while larger ints allocate distinct objects; always use == for value equality',
              'The is operator compares string length only',
              'int("10000") creates a mutable bytearray instead of an int',
            ],
            correctIndex: 1,
            rationale:
              'is checks memory identity (id(x) == id(y)). Small integer interning is a CPython optimization—never rely on is for value comparison; reserve is for None.',
          },
        ],
        vivaPrompts: [
          {
            id: 'py-int-v1',
            question: 'Explain the difference between is and == in Python with a concrete trap example.',
            modelAnswer:
              '== compares values by calling __eq__, while is checks whether two variables point to the exact same object in memory (id(a) == id(b)). Two separate lists a = [1, 2] and b = [1, 2] satisfy a == b (True) but a is b is False. In production we only use is for None checks.',
            likelyFollowUp: 'Then why did a = 5; b = 5; a is b print True on my laptop?',
          },
          {
            id: 'py-int-v2',
            question: 'Why does Python have the GIL, and does it mean Python can never handle high concurrency?',
            modelAnswer:
              'CPython uses reference counting for memory management, and the GIL prevents race conditions on reference counts across threads. It only serializes CPU-bound Python bytecode—during network or DB I/O, CPython releases the GIL, so asyncio and thread pools easily handle thousands of concurrent API requests. For CPU-bound work we spawn multiple processes with multiprocessing.',
            likelyFollowUp: 'How does FastAPI handle def vs async def endpoints under the hood?',
          },
          {
            id: 'py-int-v3',
            question: 'When would you choose a generator over a list, and what is the trade-off?',
            modelAnswer:
              'I choose a generator whenever processing large files, DB cursors, or paginated streams because it holds only one element in memory at a time (O(1) RAM) instead of allocating the whole sequence. The trade-off is that generators are single-pass and do not support random indexing or len().',
            likelyFollowUp: 'What happens if you pass a generator into len(gen) or iterate over it a second time?',
          },
          {
            id: 'py-int-v4',
            question: 'How does a Python decorator work under the hood?',
            modelAnswer:
              'Syntactic sugar @log_time above def fetch() simply executes fetch = log_time(fetch). The decorator takes the original function, defines a closure wrapper accepting *args, **kwargs, applies @functools.wraps(fn) to preserve metadata, adds pre/post logic, and returns the wrapper.',
            likelyFollowUp: 'How would you write a decorator that accepts its own argument, like @retry(3)?',
          },
          {
            id: 'py-int-v5',
            question: 'How do Python lists and dictionaries achieve their speed, and what are their time complexities?',
            modelAnswer:
              'A Python list is a dynamic array of object pointers: indexing and append() are O(1) amortized, while insert(0, x) or x in list are O(N). A dict is a hash table giving O(1) average lookup/insert/delete, which is why we use sets/dicts for deduplication and frequency counting.',
            likelyFollowUp: 'Why does a dict require keys to be hashable?',
          },
        ],
        flashcards: [
          {
            id: 'py-int-f1',
            front: 'Mutable Default Argument Rule',
            back: 'Never write def f(x, arr=[]). Default objects are created once at def time and shared across calls. Always write arr=None and create [] inside.',
            interviewTip: 'Mention fn.__defaults__ to show deep CPython understanding.',
          },
          {
            id: 'py-int-f2',
            front: 'Shallow Copy vs. Deep Copy',
            back: 'a.copy() creates a new outer container but keeps references to nested mutables. copy.deepcopy(a) recursively duplicates every nested object.',
            interviewTip: 'Always watch for nested lists/dicts in JSON configs or matrix DP tables ([[0]*3]*3 bug!).',
          },
          {
            id: 'py-int-f3',
            front: 'I/O-Bound vs. CPU-Bound Concurrency in Python',
            back: 'I/O-bound (APIs, SQL, files) → asyncio or threading (GIL releases on I/O). CPU-bound (pure Python loops) → multiprocessing (separate GIL per core).',
            interviewTip: 'Bonus point: NumPy/C extensions release the GIL during C computations.',
          },
          {
            id: 'py-int-f4',
            front: 'Why @functools.wraps(fn) matters',
            back: 'Preserves the original function’s __name__, __doc__, type annotations, and signature so web routers and debuggers inspect the real function.',
            interviewTip: 'Without it, Flask throws an AssertionError if two routes share a decorator.',
          },
          {
            id: 'py-int-f5',
            front: '*args vs **kwargs',
            back: '*args collects extra positional arguments into a tuple; **kwargs collects extra keyword arguments into a dict.',
            interviewTip: 'Order in signatures: positional, *args, keyword-only, **kwargs.',
          },
        ],
      },
      {
        id: 'oop-solid-patterns',
        number: '02',
        title: 'OOP 4 Pillars, SOLID Principles & Core Design Patterns',
        estimatedMinutes: 70,
        mentalModel:
          'Good OOP is not about creating deep 6-level inheritance trees—it is about encapsulating invariants, programming to small interfaces, and composing swappable behaviors so new business requirements never break tested code.',
        interviewerFocus:
          'Real-world examples of the 4 OOP pillars (not textbook "Dog extends Animal"), Abstract Class vs. Interface, Composition over Inheritance, every letter of SOLID with a concrete refactoring, and Strategy / Factory / Dependency Injection.',
        plainEnglishGuide: {
          whyItMatters:
            'OOP helps organize related data and behavior. Start with a class and objects, then explain the four pillars using an example you understand. SOLID principles build on these basics and are useful when a design needs to change.',
          everydayAnalogyTitle: 'USB-C Ports Instead of Hard-Wired Appliances',
          everydayAnalogy:
            'Your laptop does not care whether you plug in a Sony SSD, a Logitech mouse, or a Samsung charger—it only depends on the USB-C interface contract (Dependency Inversion & Polymorphism). If electronics were built with bad inheritance, buying a new mouse would require soldering a new motherboard.',
          glossary: [
            {
              term: 'Encapsulation',
              plainMeaning:
                'Bundling data with the methods that protect its rules—for example, hiding account._balance so money can only change via validated deposit() and withdraw().',
            },
            {
              term: 'Abstraction',
              plainMeaning:
                'Exposing WHAT an object does (pay(amount)) while hiding messy HOW details (HTTP retries, signatures, bank APIs).',
            },
            {
              term: 'Polymorphism',
              plainMeaning:
                'Calling the exact same method (gateway.charge(500)) on different objects (UpiGateway, CardGateway) and having each run its own behavior.',
            },
            {
              term: 'Composition over Inheritance',
              plainMeaning:
                'Building classes by plugging in helper objects ("has-a") rather than extending rigid parent chains ("is-a").',
            },
            {
              term: 'Dependency Injection (DI)',
              plainMeaning:
                'Passing dependencies (like a database repo or payment gateway) into a class constructor instead of hardcoding new MySqlRepo() inside it—making unit testing effortless.',
            },
          ],
        },
        conceptVisual: {
          kind: 'node-rest-pipeline',
          title: 'Clean Layered Boundaries: Controller → Service → Abstract Repository',
          caption:
            'How Dependency Inversion and Single Responsibility separate HTTP parsing, business rules, and database persistence across both Python and Java backends.',
          keyTakeawayCallout:
            'Program to an interface (Protocol/ABC in Python, interface in Java) so you can swap databases or mock external APIs in tests without editing business logic.',
        },
        diagram: {
          id: 'py-oop-solid',
          title: 'Rigid Inheritance Tree vs. Composed SOLID Strategy Architecture',
          subtitle: 'Compare adding new payment methods under rigid inheritance versus Open/Closed composition.',
          modes: [
            {
              label: 'Deep Inheritance + if/elif',
              description: 'Every new payment method forces edits inside CheckoutService.',
            },
            {
              label: 'SOLID Strategy + DI',
              description: 'New gateways implement PaymentGateway ABC; CheckoutService never changes.',
            },
          ],
          slider: {
            label: 'Supported payment providers',
            unit: 'types',
            min: 1,
            max: 10,
            step: 1,
            defaultValue: 4,
          },
          nodes: [
            { id: 'checkout', label: 'CheckoutService', sublabel: 'High-Level Policy', x: 34, y: 84, width: 165, height: 64, kind: 'service' },
            { id: 'iface', label: 'PaymentGateway', sublabel: 'ABC / Interface', x: 264, y: 84, width: 165, height: 64, kind: 'layer' },
            { id: 'impl', label: 'UPI / Card / Wallet', sublabel: 'Concrete Plugins', x: 492, y: 84, width: 165, height: 64, kind: 'compute' },
            { id: 'test', label: 'MockGateway', sublabel: 'Instant Unit Test', x: 710, y: 84, width: 122, height: 64, kind: 'security' },
          ],
          edges: [
            { id: 'o1', from: 'checkout', to: 'iface', label: 'depends on', activeInSteps: [0, 1] },
            { id: 'o2', from: 'impl', to: 'iface', label: 'implements', activeInSteps: [1, 2] },
            { id: 'o3', from: 'test', to: 'iface', label: 'injects fake', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Define Stable Contract',
              summary: 'CheckoutService only calls gateway.charge(amount)—it knows nothing about Razorpay or Stripe SDKs.',
              activeNodeIds: ['checkout', 'iface'],
              highlightMetricNote: 'Dependency Inversion Principle (DIP): high-level policy depends on abstraction.',
            },
            {
              title: '2. Plug In New Providers Without Edits',
              summary: 'Adding CryptoGateway means writing one new class implementing PaymentGateway—zero modifications to CheckoutService.',
              activeNodeIds: ['iface', 'impl'],
              highlightMetricNote: 'Open/Closed Principle (OCP): open for extension, closed for modification.',
            },
            {
              title: '3. Enforce Liskov Substitutability',
              summary: 'Every gateway must honor the return type and exception contract so callers never need isinstance() checks.',
              activeNodeIds: ['checkout', 'impl'],
              highlightMetricNote: 'Liskov Substitution Principle (LSP): subclasses must never surprise callers.',
            },
            {
              title: '4. Mock Effortlessly in Unit Tests',
              summary: 'Tests inject MockGateway() via constructor DI to verify checkout logic in 2 milliseconds with zero real money charged.',
              activeNodeIds: ['checkout', 'test'],
              highlightMetricNote: 'Constructor injection makes business logic 100% deterministic to test.',
            },
          ],
        },
        concepts: [
          {
            heading: 'The 4 Pillars of OOP — With Production Examples (No "Animal/Dog")',
            body: 'Interviewers hear "Dog extends Animal" 20 times a day. Stand out by explaining Encapsulation, Abstraction, Inheritance, and Polymorphism using a real e-commerce or banking service.',
            steps: [
              'Encapsulation: BankAccount keeps __balance private and enforces if amount <= 0: raise ValueError inside withdraw(), preventing negative-balance corruption.',
              'Abstraction: EmailSender.send(to, body) hides SMTP sockets, TLS handshakes, and retries behind a 1-line method.',
              'Inheritance: BaseModel shares id, created_at, and to_dict() across User and Order (keep trees shallow: max 1–2 levels).',
              'Polymorphism: for notifier in [EmailNotifier(), SmsNotifier()]: notifier.notify(msg) dispatches dynamically at runtime without if/elif chains.',
            ],
            realWorldExample:
              'In StoreBook (Spring Boot), OrderService depends on OrderRepository (an interface), showing Abstraction and Polymorphism while hiding Hibernate SQL generation.',
            keyTakeaway:
              'Frame the 4 pillars around protecting data invariants and swapping implementations cleanly.',
          },
          {
            heading: 'Abstract Class vs. Interface & Composition Over Inheritance',
            body: 'An Abstract Base Class (ABC in Python, abstract class in Java) can share concrete helper methods AND state fields with closely related subclasses. An Interface (interface in Java, typing.Protocol in Python) defines a pure behavioral contract that unrelated classes can implement.',
            steps: [
              'Use Inheritance ONLY when a true "is-a" relationship holds AND every parent method makes sense on the child.',
              'If a Penguin inherits Bird.fly() and throws NotImplementedError, you broke Liskov Substitution—split into Flyable capability or use Composition instead.',
              'Composition ("has-a"): give Car an Engine object rather than making Car inherit from Engine.',
            ],
            realWorldExample:
              'Instead of creating CachedLoggedMySqlOrderRepo via multiple inheritance, compose OrderService(repo=MySqlRepo(), cache=RedisCache(), logger=Logger()).',
            keyTakeaway:
              'Prefer Composition ("has-a") for assembling behaviors; use shallow Inheritance only for true shared taxonomy.',
          },
          {
            heading: 'SOLID Principles — One Concrete Sentence Each',
            body: 'SOLID is a checklist for preventing "spaghetti code" where touching one file breaks five unrelated features.',
            steps: [
              'S — Single Responsibility: A class should have one reason to change (don’t mix SQL queries, PDF rendering, and email sending in InvoiceManager).',
              'O — Open/Closed: Add new discount/payment types by adding a new class, not by editing a 200-line if/elif chain.',
              'L — Liskov Substitution: Anywhere a base type is expected, any subtype must work without crashing or weakening guarantees.',
              'I — Interface Segregation: Split bloated interfaces (Machine.print/scan/fax) into small role interfaces (Printer, Scanner) so simple printers aren’t forced to stub fax().',
              'D — Dependency Inversion: High-level business services depend on abstractions (UserRepo interface), never directly on concrete PostgresUserRepo.',
            ],
            realWorldExample:
              'Refactor a monolithic UserController into UserController (HTTP), UserService (business logic), and UserRepository (DB)—demonstrating S and D simultaneously.',
            keyTakeaway:
              'If you remember one interview line for SOLID: small focused classes + interfaces + constructor injection.',
          },
          {
            heading: 'Method Overloading vs. Overriding & Python Dunder Methods',
            body: 'In Java, compile-time polymorphism is Method Overloading (same method name, different parameter lists in one class) and runtime polymorphism is Method Overriding (subclass redefines parent method via @Override). Python does not support traditional signature-based overloading—instead it uses default arguments, *args, or @functools.singledispatch, plus dunder methods (__str__, __repr__, __eq__, __len__) for operator overloading.',
            steps: [
              '__repr__ is for developers/debugging (User(id=42)), while __str__ is for human-readable display.',
              'In Java, static and private methods CANNOT be overridden (only hidden).',
              'Always override BOTH equals() and hashCode() together in Java (and __eq__ + __hash__ in Python) if objects go into a HashMap/set.',
            ],
            realWorldExample:
              'Implementing __eq__ and __hash__ on a Money(amount, currency) dataclass lets you deduplicate invoices cleanly inside a Python set.',
            keyTakeaway:
              'Overloading resolves at compile time (Java); overriding resolves dynamically at runtime based on the actual object type.',
          },
          {
            heading: 'The 4 High-Yield Design Patterns Freshers Must Know',
            body: 'Design patterns are reusable approaches to recurring problems. Learn what problem each pattern solves, when it is useful, and when a simpler design is enough.',
            steps: [
              'Strategy Pattern: Encapsulate interchangeable algorithms (UPI vs. Card payment, GST vs. VAT tax) behind one interface and inject the chosen strategy.',
              'Factory Pattern: Centralize object creation (PaymentFactory.create("upi")) so callers don’t duplicate complex construction logic.',
              'Singleton Pattern: Guarantee one shared instance (DB connection pool, Logger)—watch out for thread-safety (double-checked locking / Python module-level instance).',
              'Observer Pattern: Publish events (OrderPlaced) to decoupled subscribers (InventoryListener, EmailListener)—the foundation of event-driven systems and Kafka.',
            ],
            realWorldExample:
              'In Spring Boot, beans default to Singleton scope, Spring injects dependencies via DI, and ApplicationEventPublisher implements the Observer pattern out of the box.',
            keyTakeaway:
              'Know Strategy (swap behavior), Factory (create objects), Singleton (one shared pool), and Observer (decoupled event notifications).',
          },
        ],
        workedExample: {
          title: 'Refactoring a Bloated NotificationManager Using SOLID + Strategy Pattern',
          scenario:
            'Interviewer shows a class with if channel == "email": ... elif channel == "sms": ... elif channel == "whatsapp": ... inside OrderService.place_order() and asks: "What SOLID principles are violated, and how do you redesign it?"',
          steps: [
            {
              stepTitle: 'Step 1: Spot the Violations',
              detail: 'OrderService violates SRP (handling both order checkout and raw SMTP/Twilio formatting) and OCP (adding Push notifications requires editing OrderService and re-testing checkout).',
            },
            {
              stepTitle: 'Step 2: Extract a Notifier Interface',
              detail: 'Create an abstract base class Notifier(ABC) with a single abstract method send(user_id: str, message: str) -> None.',
            },
            {
              stepTitle: 'Step 3: Implement Concrete Strategies & Inject via Constructor',
              detail: 'Create EmailNotifier, SmsNotifier, and WhatsAppNotifier. Inject notifier: Notifier into OrderService.__init__. Adding SlackNotifier later touches zero existing files.',
            },
          ],
          finalAnswer:
            'By extracting Notifier and injecting it via the constructor, we satisfied SRP, OCP, and DIP in under 20 lines and made OrderService trivially unit-testable with a FakeNotifier.',
        },
        miniProject: {
          title: 'Extensible Bank Account & Payment Strategy Engine',
          estimatedMinutes: 40,
          goal:
            'Design and implement a SOLID mini-banking core supporting SavingsAccount and CurrentAccount plus pluggable payment gateways (UpiGateway, CardGateway) using Factory + Strategy + Dependency Injection.',
          architectureSteps: [
            'Create an encapsulated Account base class protecting _balance with custom InsufficientFundsError and immutable transaction ledger entries.',
            'Define a PaymentGateway(ABC) interface with charge(amount: float) -> str and implement UpiGateway and CardGateway.',
            'Add a PaymentFactory.get_gateway(mode: str) registry dictionary (zero if/elif chains).',
            'Wire TransferService(gateway: PaymentGateway) via constructor Dependency Injection.',
            'Write unit tests injecting a MockGateway to verify overdraft protection and rollback behavior.',
          ],
          deliverables: [
            'Clean class hierarchy enforcing encapsulation and Liskov substitution.',
            'Zero if/elif branching inside TransferService.',
            'Passing unit tests proving payment providers can be swapped without modifying business logic.',
          ],
        },
        comparisonTitle: 'Abstract Class vs. Interface & Composition vs. Inheritance',
        comparisonHeaders: ['Design Dimension', 'Option A', 'Interview Decision Rule'],
        comparisonRows: [
          {
            dimension: 'Abstract Class vs. Interface',
            optionA: 'Abstract Class: shared state + partial concrete methods',
            optionB: 'Interface/Protocol: pure behavioral contract, multiple allowed',
            interviewRule: 'Use Interface for capabilities ("Payable", "Comparable"); Abstract Class for shared base state.',
          },
          {
            dimension: 'Composition vs. Inheritance',
            optionA: 'Composition ("has-a"): flexible, runtime-swappable',
            optionB: 'Inheritance ("is-a"): rigid compile-time coupling',
            interviewRule: 'Default to Composition; keep inheritance trees at most 1–2 levels deep.',
          },
          {
            dimension: 'Overloading vs. Overriding',
            optionA: 'Overloading: same name, different params (compile-time)',
            optionB: 'Overriding: child redefines parent method (runtime)',
            interviewRule: 'Dynamic dispatch (polymorphism) comes from Overriding, not Overloading.',
          },
          {
            dimension: 'Factory vs. Strategy',
            optionA: 'Factory: hides WHICH concrete class gets instantiated',
            optionB: 'Strategy: hides HOW an algorithm executes at runtime',
            interviewRule: 'Often paired: a Factory picks the right Strategy based on user input.',
          },
        ],
        codeBlueprint: {
          title: 'SOLID Strategy + Dependency Injection in Python (Maps 1:1 to Java Interfaces)',
          language: 'python',
          snippet: `from abc import ABC, abstractmethod

class PaymentGateway(ABC):
    @abstractmethod
    def charge(self, amount_inr: float) -> str:
        """Charge amount and return receipt ID."""

class UpiGateway(PaymentGateway):
    def charge(self, amount_inr: float) -> str:
        if amount_inr <= 0:
            raise ValueError("Amount must be positive")
        return f"UPI-TXN-{int(amount_inr)}"

class CheckoutService:
    def __init__(self, gateway: PaymentGateway) -> None:
        self._gateway = gateway  # Dependency Inversion!

    def complete_order(self, total_inr: float) -> str:
        return self._gateway.charge(total_inr)

# Swapping Razorpay, Stripe, or MockGateway never edits CheckoutService
service = CheckoutService(UpiGateway())
print(service.complete_order(1499.0))`,
          explanation:
            'Shows Abstraction (ABC), Encapsulation (_gateway), Polymorphism (charge), OCP, and DIP in one crisp interview-ready blueprint.',
        },
        pitfalls: [
          'Using "Dog extends Animal" in interviews instead of real backend services like PaymentGateway or NotificationSender.',
          'Forgetting that overriding equals() without hashCode() (Java) or __eq__ without __hash__ (Python) breaks HashMap/Set lookups.',
          'Creating a God Class (AppManager) that violates SRP by owning HTTP routes, SQL queries, and email templates together.',
          'Instantiating new MySqlRepository() directly inside OrderService instead of injecting an interface—making unit testing impossible without a live DB.',
        ],
        quiz: [
          {
            id: 'oop-q1',
            domainSlug: 'foundation-python-oop',
            chapterId: 'oop-solid-patterns',
            difficulty: 'Foundational',
            prompt: 'Which SOLID principle is violated when adding a new ApplePay payment method forces you to edit a giant if/elif block inside CheckoutService?',
            options: [
              'Liskov Substitution Principle',
              'Open/Closed Principle (OCP)',
              'Interface Segregation Principle',
              'Encapsulation Principle',
            ],
            correctIndex: 1,
            rationale:
              'OCP states classes should be open for extension (add a new ApplePayGateway class) but closed for modification (do not rewrite working CheckoutService code).',
          },
          {
            id: 'oop-q2',
            domainSlug: 'foundation-python-oop',
            chapterId: 'oop-solid-patterns',
            difficulty: 'Foundational',
            prompt: 'A ReadOnlyFile subclass inherits from File and throws UnsupportedOperationException inside write(). Which SOLID principle does this break?',
            options: [
              'Single Responsibility Principle',
              'Liskov Substitution Principle (LSP)',
              'Dependency Inversion Principle',
              'Singleton Pattern',
            ],
            correctIndex: 1,
            rationale:
              'LSP requires any subtype to be safely substitutable wherever the base type is expected. Throwing unexpected errors breaks caller assumptions—split Readable and Writable interfaces instead.',
          },
          {
            id: 'oop-q3',
            domainSlug: 'foundation-python-oop',
            chapterId: 'oop-solid-patterns',
            difficulty: 'Applied',
            prompt: 'Why does Dependency Injection (passing UserRepo into UserService constructor) dramatically improve unit testing?',
            options: [
              'It compiles Python code into native C++ automatically',
              'Tests can pass an in-memory FakeUserRepo without needing a running MySQL/Postgres server',
              'It prevents SQL injection in raw queries',
              'It eliminates the need for exception handling',
            ],
            correctIndex: 1,
            rationale:
              'Because UserService depends on an abstraction rather than instantiating a real DB client internally, tests run in milliseconds with deterministic fake data.',
          },
          {
            id: 'oop-q4',
            domainSlug: 'foundation-python-oop',
            chapterId: 'oop-solid-patterns',
            difficulty: 'Foundational',
            prompt: 'What is the cleanest distinction between Encapsulation and Abstraction?',
            options: [
              'They are identical terms in OOP',
              'Encapsulation hides internal state & enforces invariants; Abstraction exposes a simplified contract while hiding implementation complexity',
              'Encapsulation only exists in Java; Abstraction only exists in Python',
              'Abstraction means making all fields public',
            ],
            correctIndex: 1,
            rationale:
              'Encapsulation protects data integrity (e.g., private _balance mutated only via validated withdraw()), whereas Abstraction focuses on clean external interfaces.',
          },
          {
            id: 'oop-q5',
            domainSlug: 'foundation-python-oop',
            chapterId: 'oop-solid-patterns',
            difficulty: 'Applied',
            prompt: 'Which design pattern lets you swap pricing formulas (FestivalDiscount, StudentDiscount, FlatDiscount) at runtime without modifying the Cart class?',
            options: [
              'Singleton Pattern',
              'Strategy Pattern',
              'Prototype Pattern',
              'Flyweight Pattern',
            ],
            correctIndex: 1,
            rationale:
              'The Strategy pattern encapsulates each interchangeable algorithm in its own class behind a shared interface and delegates execution to the injected strategy.',
          },
          {
            id: 'oop-q6',
            domainSlug: 'foundation-python-oop',
            chapterId: 'oop-solid-patterns',
            difficulty: 'Applied',
            prompt: 'Why is "Composition over Inheritance" preferred when adding optional capabilities like caching, logging, and retries to a repository?',
            options: [
              'Inheritance is slower by 100x at runtime',
              'Deep inheritance explodes into combinatorial subclasses (CachedLoggedRepo), whereas composition wraps/combines small focused helpers flexibly',
              'Python does not support inheritance',
              'Composition removes the need for interfaces',
            ],
            correctIndex: 1,
            rationale:
              'Composition avoids the fragile base class problem and combinatorial subclass explosion by assembling independent collaborators at runtime.',
          },
          {
            id: 'oop-q7',
            domainSlug: 'foundation-python-oop',
            chapterId: 'oop-solid-patterns',
            difficulty: 'System Design',
            prompt: 'In an enterprise backend, why should a bloated UserOperations interface containing 14 methods (auth, billing, analytics, exports) be split according to ISP?',
            options: [
              'To reduce JSON response payload sizes',
              'So lightweight clients like AuthService are not forced to depend on or implement billing and export methods they never use',
              'Because Java allows max 5 methods per interface',
              'To disable garbage collection on interfaces',
            ],
            correctIndex: 1,
            rationale:
              'Interface Segregation Principle (ISP) keeps interfaces cohesive and role-specific, reducing coupling and unnecessary recompilation/mock boilerplate.',
          },
        ],
        vivaPrompts: [
          {
            id: 'oop-v1',
            question: 'Explain Dependency Inversion (the "D" in SOLID) using one of your own projects.',
            modelAnswer:
              'In StoreBook, OrderService does not construct a raw MySQL JDBC connection directly; instead, it depends on the OrderRepository interface injected via constructor injection. That decouples business rules from database mechanics and lets us unit-test OrderService with mocks.',
            likelyFollowUp: 'How is Dependency Inversion different from Dependency Injection?',
          },
          {
            id: 'oop-v2',
            question: 'When should you choose an Abstract Class over an Interface?',
            modelAnswer:
              'I use an Interface (or Python Protocol) when defining a pure contract that unrelated classes can share, like Comparable or PaymentGateway. I use an Abstract Class when closely related subclasses genuinely share common state fields and default helper methods, like BaseEntity holding id and createdAt.',
            likelyFollowUp: 'Can a Java class extend two abstract classes? Why or why not?',
          },
          {
            id: 'oop-v3',
            question: 'What is the Diamond Problem in multiple inheritance, and how do Java and Python handle it?',
            modelAnswer:
              'If class D inherits from B and C, and both B and C override a method from A, it is ambiguous which version D should run. Java avoids it by forbidding multiple class inheritance (allowing multiple interfaces instead, requiring explicit disambiguation for default methods). Python solves it deterministically using C3 Linearization Method Resolution Order (Class.__mro__).',
            likelyFollowUp: 'How can you inspect the MRO of a Python class at runtime?',
          },
          {
            id: 'oop-v4',
            question: 'Give a real-world example of Polymorphism that does NOT involve animals or shapes.',
            modelAnswer:
              'In a notification service, EmailNotifier, SmsNotifier, and PushNotifier all implement send(user, msg). The alert dispatcher loops over the user’s preferred channels and calls channel.send() without knowing the concrete class—runtime polymorphism dispatches the right provider.',
            likelyFollowUp: 'Is method overloading considered runtime or compile-time polymorphism?',
          },
          {
            id: 'oop-v5',
            question: 'Why is the Singleton pattern sometimes considered an anti-pattern in testing?',
            modelAnswer:
              'Because a Singleton introduces hidden global mutable state that persists between unit tests, causing flaky test order dependencies. Instead of calling Database.getInstance() globally, it is cleaner to let a DI container (like Spring or FastAPI Depends) manage a single shared instance and inject it explicitly.',
            likelyFollowUp: 'How do you make a Singleton thread-safe in Java?',
          },
        ],
        flashcards: [
          {
            id: 'oop-f1',
            front: 'SOLID Mnemonic in 10 Seconds',
            back: 'S: 1 reason to change · O: Extend don’t edit · L: Subtypes honor parent contract · I: Small focused interfaces · D: Depend on abstractions via DI.',
            interviewTip: 'Always pair each letter with a 1-line backend example.',
          },
          {
            id: 'oop-f2',
            front: 'Dependency Inversion vs. Dependency Injection',
            back: 'DIP is the architectural principle (depend on interfaces). DI is the wiring technique (passing implementations through the constructor).',
            interviewTip: 'Interviewers love this distinction—it shows you didn’t just memorize acronyms.',
          },
          {
            id: 'oop-f3',
            front: 'Python MRO (Method Resolution Order)',
            back: 'Python uses C3 Linearization (MyClass.__mro__) to resolve multiple inheritance deterministically left-to-right, depth-first up to shared ancestors.',
            interviewTip: 'Always use super() cooperatively rather than hardcoding Parent.__init__(self).',
          },
          {
            id: 'oop-f4',
            front: 'Encapsulation vs. Data Hiding',
            back: 'Encapsulation groups data and behavior enforcing invariants (withdraw checks balance >= 0); data hiding (private/_attr) restricts direct external mutation.',
            interviewTip: 'In Python, _balance is a protected convention; __balance triggers name mangling (_Class__balance).',
          },
          {
            id: 'oop-f5',
            front: 'Strategy vs. Observer Pattern',
            back: 'Strategy swaps ONE algorithm inside a service (PaymentGateway). Observer broadcasts ONE event to MANY independent listeners (OrderPlaced → Email + Analytics).',
            interviewTip: 'Connect Observer to webhooks and Kafka pub/sub in interviews.',
          },
        ],
      },
      {
        id: 'git-workflows-debugging',
        number: '03',
        title: 'Git Internals, Branching, Rebase vs. Merge & Systematic Debugging',
        estimatedMinutes: 60,
        mentalModel:
          'Git does not store diffs—it stores a Directed Acyclic Graph (DAG) of immutable snapshots. A branch is just a 41-byte sticky note pointing to a commit SHA, and git reflog is your 90-day safety net.',
        interviewerFocus:
          'Three Git areas (Working Tree, Staging Index, Local Repo), merge vs. rebase, reset (--soft, --mixed, --hard) vs. revert, resolving merge conflicts, git stash / cherry-pick, and debugging production failures methodically.',
        plainEnglishGuide: {
          whyItMatters:
            'On day 1 of any Capgemini or startup job, you will be working on feature branches, pull requests, and merge conflicts. Interviewers ask practical Git scenarios ("You pushed a broken commit to main—do you reset --hard or revert?") to verify you won’t wipe a teammate’s code.',
          everydayAnalogyTitle: 'Save Points in a Video Game vs. Rewriting History',
          everydayAnalogy:
            'Every git commit is an immutable save-game snapshot. git revert plays forward by creating a new save that undoes a mistake (safe for multiplayer/shared branches). git reset --hard rewinds time and erases saves—fine on your private save file, catastrophic on a shared server.',
          glossary: [
            {
              term: 'Working Tree → Staging (Index) → Repository',
              plainMeaning:
                'The 3 stages of a file: edited on disk (working), selected for the next snapshot (git add), and permanently recorded (git commit).',
            },
            {
              term: 'HEAD',
              plainMeaning:
                'A pointer showing where you currently stand—normally pointing to your active branch name (e.g., main), or "detached HEAD" if pointing directly to a commit SHA.',
            },
            {
              term: 'git revert vs. git reset',
              plainMeaning:
                'revert creates a brand-new opposite commit (safe on shared main). reset moves the branch pointer backward (only for unpublished local commits).',
            },
            {
              term: 'git rebase',
              plainMeaning:
                'Replays your feature branch commits one by one on top of the latest main to produce a clean straight-line history—creating NEW commit SHAs.',
            },
            {
              term: 'git reflog',
              plainMeaning:
                'Your local journal of every position HEAD visited over the past ~90 days—letting you recover commits even after an accidental git reset --hard.',
            },
          ],
        },
        conceptVisual: {
          kind: 'canary-rollout',
          title: 'Safe Team Delivery: Feature Branch → PR Review → Automated CI → Release',
          caption:
            'Why protected main branches combine Pull Requests, automated tests, and clean revert rollbacks instead of force-pushing directly to production.',
          keyTakeawayCallout:
            'Golden Rule of Git: NEVER rebase or reset --hard + force-push a shared branch (main/develop) that teammates have pulled; use git revert instead.',
        },
        diagram: {
          id: 'git-rebase-flow',
          title: 'Git History Simulator: Merge Commit Graph vs. Linear Rebase',
          subtitle: 'Compare branch topology and rollback safety as feature commits grow.',
          modes: [
            {
              label: 'git merge (Preserve Graph)',
              description: 'Creates a merge commit joining two branches without altering existing commit SHAs.',
            },
            {
              label: 'git rebase (Linear History)',
              description: 'Replays private feature commits onto latest main for a clean linear log.',
            },
          ],
          slider: {
            label: 'Commits on feature branch',
            unit: 'commits',
            min: 1,
            max: 20,
            step: 1,
            defaultValue: 6,
          },
          nodes: [
            { id: 'work', label: 'Working Tree', sublabel: 'Local Edits', x: 30, y: 84, width: 145, height: 64, kind: 'client' },
            { id: 'stage', label: 'Staging Index', sublabel: 'git add -p', x: 235, y: 84, width: 150, height: 64, kind: 'layer' },
            { id: 'local', label: 'Local DAG', sublabel: 'Branch + Reflog', x: 448, y: 84, width: 160, height: 64, kind: 'data' },
            { id: 'remote', label: 'Origin / PR', sublabel: 'Protected main', x: 672, y: 84, width: 155, height: 64, kind: 'security' },
          ],
          edges: [
            { id: 'g1', from: 'work', to: 'stage', label: 'git add', activeInSteps: [0, 1] },
            { id: 'g2', from: 'stage', to: 'local', label: 'git commit', activeInSteps: [1, 2] },
            { id: 'g3', from: 'local', to: 'remote', label: 'git push / PR', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Stage Atomic Hunks',
              summary: 'Use git add -p to stage only cohesive changes—keeping bug fixes separate from formatting edits.',
              activeNodeIds: ['work', 'stage'],
              highlightMetricNote: 'Small focused commits make git bisect and code review 5x faster.',
            },
            {
              title: '2. Record Immutable Snapshot',
              summary: 'git commit hashes file blobs + tree + parent SHA into a new commit ID and advances the branch pointer.',
              activeNodeIds: ['stage', 'local'],
              highlightMetricNote: 'Every local HEAD move is logged in git reflog for ~90 days.',
            },
            {
              title: '3. Sync With Latest main',
              summary: 'Fetch origin/main and either merge (safe everywhere) or rebase your private branch before opening a PR.',
              activeNodeIds: ['local', 'remote'],
              highlightMetricNote: 'If you must push a rebased private branch, use --force-with-lease (never raw --force).',
            },
            {
              title: '4. Recover From Production Bugs Safely',
              summary: 'If a merged PR breaks production on main, run git revert <sha> to append a clean undo commit without rewriting shared history.',
              activeNodeIds: ['remote'],
              highlightMetricNote: 'git bisect binary-searches commit history in O(log N) steps to isolate regressions.',
            },
          ],
        },
        concepts: [
          {
            heading: 'git reset (--soft, --mixed, --hard) vs. git revert',
            body: 'This is the #1 Git interview question for freshers. Both undo commits, but they work in completely opposite ways and carry very different blast radii.',
            steps: [
              'git reset --soft HEAD~1: Moves branch pointer back 1 commit, keeping all your code STAGED (ready to re-commit with a better message).',
              'git reset --mixed HEAD~1 (default): Moves pointer back and unstages files, keeping edits safely in your working directory.',
              'git reset --hard HEAD~1: Moves pointer back AND deletes uncommitted working-tree changes—dangerous!',
              'git revert <sha>: Keeps history untouched and creates a brand-new commit whose diff reverses <sha>. Always use revert on pushed/shared branches.',
            ],
            realWorldExample:
              'You accidentally pushed a broken API config to main. Running git revert <bad-sha> and pushing fixes production cleanly without breaking 8 teammates’ local branches.',
            keyTakeaway:
              'Local private mistake → reset. Already pushed to shared main → ALWAYS revert.',
          },
          {
            heading: 'git fetch vs. git pull, and git merge vs. git rebase',
            body: 'git fetch safely downloads remote commits into origin/main without touching your working files. git pull is simply git fetch followed by git merge (or git rebase if --rebase is passed). When combining branches, merge joins two lines with a merge commit while rebase replays your commits onto the tip of main.',
            steps: [
              'Merge preserves exact chronological history and never alters commit SHAs.',
              'Rebase creates a crisp linear history with zero noisy merge commits, AND allows squashing messy "wip/fix typo" commits via git rebase -i.',
              'Golden Rule of Rebase: NEVER rebase commits that have already been pushed to a shared branch used by teammates.',
            ],
            realWorldExample:
              'Before opening a PR on feat/jwt-auth, run git fetch origin && git rebase origin/main to resolve conflicts locally, then push with git push --force-with-lease.',
            keyTakeaway:
              'Rebase private feature branches for clean PRs; merge (or squash-merge) onto shared main.',
          },
          {
            heading: 'Everyday Lifesavers: stash, cherry-pick, reflog & bisect',
            body: 'Four commands turn panicked junior moments into calm 30-second rescues.',
            steps: [
              'git stash push -m "wip login" / git stash pop: Temporarily shelves half-finished work when you need to switch branches for an urgent hotfix.',
              'git cherry-pick <sha>: Copies a single bug-fix commit from one branch onto another without merging the whole branch.',
              'git reflog: Lists every commit HEAD pointed to recently—run git checkout -b rescue HEAD@{2} to recover "deleted" commits after a bad reset.',
              'git bisect: Binary-searches 1,000 commits in just ~10 steps (good/bad) to pinpoint the exact commit that broke a test.',
            ],
            realWorldExample:
              'A developer ran git reset --hard HEAD~3 by mistake and thought 4 hours of work were gone. git reflog showed the old commit hash immediately, and git reset --hard <old-sha> restored everything in 5 seconds.',
            keyTakeaway:
              'If it was committed once, git reflog can almost always bring it back.',
          },
          {
            heading: 'Resolving Merge Conflicts Cleanly Without Panic',
            body: 'A merge conflict simply means two branches edited the same lines of a file and Git refuses to guess which business logic is right. Git marks the file with <<<<<<< HEAD, =======, and >>>>>>> branch.',
            steps: [
              'Read BOTH blocks carefully—often the correct resolution combines both edits rather than blindly clicking "Accept Current".',
              'Remove all conflict markers (<<<<<<<, =======, >>>>>>>) and run unit tests / linter immediately.',
              'Stage the resolved file (git add <file>) and run git commit (for merge) or git rebase --continue (for rebase).',
            ],
            realWorldExample:
              'During a StoreBook sprint, two teammates added new routes to SecurityConfig.java. Keeping both route matchers instead of overwriting one prevented an accidental 403 outage.',
            keyTakeaway:
              'Conflicts are normal collaboration signals—inspect intent, combine carefully, test, then continue.',
          },
          {
            heading: 'The 5-Step Scientific Debugging Method (Interview Favorite)',
            body: 'When interviewers ask "Your API returns 500 in production—how do you debug it?", random guessing fails immediately. Walk through a structured, hypothesis-driven loop.',
            steps: [
              '1. Reproduce deterministically: capture exact HTTP method, URL, headers, payload, and environment.',
              '2. Read the FULL stack trace & logs from the ROOT cause (bottom in Python, "Caused by:" in Java)—never just the top line.',
              '3. Narrow the blast radius with binary search: does the SQL query fail directly? Does curl bypass the frontend? Did a recent commit break it (git bisect)?',
              '4. Verify assumptions with debugger breakpoints or structured logs (never leave print() secrets in production).',
              '5. Write a regression unit test FIRST that fails before your fix and passes after it so the bug never returns.',
            ],
            realWorldExample:
              'Debugging a CORS + 401 failure in myMentor: checking DevTools Network tab first revealed the preflight OPTIONS request was blocked by auth middleware before hitting the FastAPI route.',
            keyTakeaway:
              'Reproduce → Read root cause → Isolate layer by layer → Fix → Lock down with a regression test.',
          },
        ],
        workedExample: {
          title: 'Rescuing a Force-Reset Mistake & Hotfixing Production Without Downtime',
          scenario:
            'You are halfway through a feature on feat/search when your lead says: "Commit a8f31c on main broke checkout—undo it ASAP, and also recover the commit you accidentally dropped with git reset --hard HEAD~1."',
          steps: [
            {
              stepTitle: 'Step 1: Shelve Half-Finished Work',
              detail: 'Run git stash push -u -m "wip search filter" so uncommitted changes are safely stored without cluttering commits.',
            },
            {
              stepTitle: 'Step 2: Safely Undo the Bad Commit on main',
              detail: 'Run git switch main && git pull && git revert a8f31c && git push origin main. This appends a clean rollback commit without rewriting shared history.',
            },
            {
              stepTitle: 'Step 3: Recover Your Dropped Local Commit',
              detail: 'Switch back to feat/search, run git reflog, locate the SHA before the hard reset (e.g. HEAD@{3}), and run git reset --hard <found-sha> followed by git stash pop.',
            },
          ],
          finalAnswer:
            'Production is safely rolled back via git revert (zero teammate disruption), and local work is 100% recovered via git reflog + git stash.',
        },
        miniProject: {
          title: 'Git Branch Conflict & Reflog Rescue Lab',
          estimatedMinutes: 30,
          goal:
            'Practice the 5 real-world Git workflows every fresher faces in week 1 on a real local repo: branching, intentional conflict resolution, interactive rebase squashing, revert, and reflog recovery.',
          architectureSteps: [
            'Initialize a repo with app.py on main, then create two branches (feat/a and feat/b) editing the same function line differently.',
            'Merge feat/a into main, then rebase feat/b onto main, resolving the conflict cleanly with git add + git rebase --continue.',
            'Commit a deliberate bug onto main and undo it using git revert HEAD (inspecting git log --oneline --graph).',
            'Make a test commit on a scratch branch, run git reset --hard HEAD~1, then resurrect it completely using git reflog.',
          ],
          deliverables: [
            'Clean linear graph output from git log --oneline --graph --all.',
            'Muscle memory on revert vs. reset and reflog rescue.',
          ],
        },
        comparisonTitle: 'Git Undo & Integration Commands at a Glance',
        comparisonHeaders: ['Command Pair', 'Key Behavior', 'Interview Rule'],
        comparisonRows: [
          {
            dimension: 'reset vs. revert',
            optionA: 'reset rewrites branch pointer backward',
            optionB: 'revert adds a new inverse commit forward',
            interviewRule: 'Use revert on shared/pushed branches; reset only for local private commits.',
          },
          {
            dimension: 'merge vs. rebase',
            optionA: 'merge keeps true branch graph + merge commit',
            optionB: 'rebase replays commits into linear history (new SHAs)',
            interviewRule: 'Rebase private feature branches; NEVER rebase shared main.',
          },
          {
            dimension: 'fetch vs. pull',
            optionA: 'fetch downloads remote metadata safely',
            optionB: 'pull = fetch + immediate merge/rebase',
            interviewRule: 'Use fetch first when inspecting incoming changes before merging.',
          },
          {
            dimension: '--force vs. --force-with-lease',
            optionA: '--force blindly overwrites remote branch',
            optionB: '--force-with-lease aborts if anyone else pushed new commits',
            interviewRule: 'Always prefer --force-with-lease after rebasing a PR branch.',
          },
        ],
        codeBlueprint: {
          title: 'Daily Production Git Cheat Sheet (Safe Team Workflow)',
          language: 'bash',
          snippet: `# 1. Start a clean feature branch from latest main
git fetch origin && git switch -c feat/user-profile origin/main

# 2. Review & commit atomic changes
git add -p
git commit -m "feat(profile): add avatar validation endpoint"

# 3. Sync private branch cleanly before PR
git fetch origin && git rebase origin/main
git push --force-with-lease origin feat/user-profile

# 4. Safely roll back a broken commit already on main
git switch main && git revert <bad-commit-sha> && git push

# 5. Rescue an accidentally reset local commit
git reflog -n 10
git reset --hard HEAD@{2}`,
          explanation:
            'Every command here follows professional engineering hygiene: atomic staging, lease-protected pushes, safe production reverts, and reflog recovery.',
        },
        pitfalls: [
          'Running git rebase or git push --force on a shared branch (main), forcing every teammate into duplicate commits and broken histories.',
          'Committing .env secrets or node_modules/ into Git—once pushed, deleting the file in a later commit still leaves the secret visible in history (must rotate the key!).',
          'Panicking after git reset --hard and re-cloning the repo—destroying the local .git/logs (reflog) that could have recovered your commits.',
          'Blindly clicking "Accept Incoming" on a merge conflict without running tests, silently deleting a teammate’s bug fix.',
        ],
        quiz: [
          {
            id: 'git-q1',
            domainSlug: 'foundation-python-oop',
            chapterId: 'git-workflows-debugging',
            difficulty: 'Foundational',
            prompt: 'A buggy commit was already pushed to the shared main branch and pulled by 5 teammates. What is the safest way to undo it?',
            options: [
              'git reset --hard HEAD~1 followed by git push --force',
              'git revert <commit-sha> followed by git push',
              'Delete the main branch on GitHub and recreate it',
              'git rebase -i HEAD~2 and drop the commit',
            ],
            correctIndex: 1,
            rationale:
              'git revert creates a brand-new commit that reverses the bug without rewriting shared commit SHAs, keeping all teammates’ histories intact.',
          },
          {
            id: 'git-q2',
            domainSlug: 'foundation-python-oop',
            chapterId: 'git-workflows-debugging',
            difficulty: 'Foundational',
            prompt: 'What is the difference between git reset --soft HEAD~1 and git reset --hard HEAD~1?',
            options: [
              '--soft deletes files permanently while --hard keeps them staged',
              '--soft moves HEAD back while keeping changes staged; --hard resets HEAD, staging index, AND wipes working-tree edits',
              'Both commands do the exact same thing on local branches',
              '--soft only works on remote branches',
            ],
            correctIndex: 1,
            rationale:
              '--soft only moves the branch pointer (preserving staged changes), --mixed also unstages them, and --hard discards uncommitted working-tree changes too.',
          },
          {
            id: 'git-q3',
            domainSlug: 'foundation-python-oop',
            chapterId: 'git-workflows-debugging',
            difficulty: 'Applied',
            prompt: 'You accidentally ran git reset --hard HEAD~2 locally and lost two committed features. Which Git command lets you find and recover those commits?',
            options: [
              'git status --deleted',
              'git reflog',
              'git clean -fd',
              'git pull --overwrite',
            ],
            correctIndex: 1,
            rationale:
              'git reflog records every local movement of HEAD for ~90 days, allowing you to check out or reset back to the lost commit SHA.',
          },
          {
            id: 'git-q4',
            domainSlug: 'foundation-python-oop',
            chapterId: 'git-workflows-debugging',
            difficulty: 'Applied',
            prompt: 'Why should you use git push --force-with-lease instead of git push --force after rebasing a pull request branch?',
            options: [
              'It compresses network traffic by 50%',
              'It refuses to overwrite the remote branch if a teammate pushed new commits you have not fetched yet',
              'It automatically resolves merge conflicts on GitHub',
              'It skips running CI/CD checks',
            ],
            correctIndex: 1,
            rationale:
              '--force-with-lease checks that the remote ref matches your last known state before updating, preventing accidental erasure of a collaborator’s commits.',
          },
          {
            id: 'git-q5',
            domainSlug: 'foundation-python-oop',
            chapterId: 'git-workflows-debugging',
            difficulty: 'Foundational',
            prompt: 'Which command downloads updates from origin into remote-tracking branches (origin/main) WITHOUT modifying your current working branch?',
            options: [
              'git pull',
              'git fetch',
              'git merge',
              'git checkout',
            ],
            correctIndex: 1,
            rationale:
              'git fetch only updates remote-tracking refs safely; git pull immediately runs fetch plus merge (or rebase) into your active branch.',
          },
          {
            id: 'git-q6',
            domainSlug: 'foundation-python-oop',
            chapterId: 'git-workflows-debugging',
            difficulty: 'Applied',
            prompt: 'A regression appeared sometime in the last 512 commits. Which Git tool locates the exact offending commit in roughly 9 steps?',
            options: [
              'git blame',
              'git bisect',
              'git stash',
              'git cherry-pick',
            ],
            correctIndex: 1,
            rationale:
              'git bisect performs binary search (log2(512) = 9 steps) between a known good commit and a bad commit to pinpoint the exact breaking change.',
          },
          {
            id: 'git-q7',
            domainSlug: 'foundation-python-oop',
            chapterId: 'git-workflows-debugging',
            difficulty: 'System Design',
            prompt: 'You accidentally committed an API key to a public GitHub repo and deleted the line in a second commit. Is the key now safe?',
            options: [
              'Yes, because the latest commit no longer contains the key',
              'No—the key remains permanently in the earlier commit snapshot and bots scrape commits within seconds; you MUST revoke/rotate the key immediately',
              'Yes, if you run git gc locally',
              'Only if you rename the file',
            ],
            correctIndex: 1,
            rationale:
              'Git commits are immutable snapshots; deleting a secret in a follow-up commit still leaves it exposed in history. Always rotate leaked credentials immediately.',
          },
        ],
        vivaPrompts: [
          {
            id: 'git-v1',
            question: 'Explain git merge vs. git rebase and when you would avoid rebasing.',
            modelAnswer:
              'git merge joins two branches by creating a merge commit while preserving original SHAs and timeline. git rebase replays my branch’s commits onto the target tip, generating new commit SHAs for a clean linear history. I rebase only my private feature branch before opening a PR—never shared branches like main.',
            likelyFollowUp: 'Why does rebasing a shared branch break teammates’ repos?',
          },
          {
            id: 'git-v2',
            question: 'What is a "detached HEAD" state and how do you safely save commits made in it?',
            modelAnswer:
              'Detached HEAD means HEAD points directly to a commit SHA instead of a branch name (e.g., after git checkout <sha>). If I make commits there and switch away, they can become orphaned. To save them, I simply run git switch -c my-rescue-branch to attach a branch pointer to the current commit.',
            likelyFollowUp: 'How does Git represent a branch internally under .git/refs/heads/?',
          },
          {
            id: 'git-v3',
            question: 'When would you use git cherry-pick in a real team workflow?',
            modelAnswer:
              'When an urgent 1-commit bug fix was merged into develop (which has unfinished features), and we need ONLY that single fix applied onto the release branch immediately without dragging in unfinished work.',
            likelyFollowUp: 'Does cherry-pick keep the exact same commit hash?',
          },
          {
            id: 'git-v4',
            question: 'Walk me through how you debug a 500 Internal Server Error on an API endpoint.',
            modelAnswer:
              'First I reproduce the exact request with curl or Postman, then inspect the server logs and read the root cause at the bottom of the stack trace. Next I isolate whether the failure is in validation, business logic, or the SQL query, fix the root cause, and add a regression unit test so it cannot recur.',
            likelyFollowUp: 'What if the bug only happens in production and not on localhost?',
          },
          {
            id: 'git-v5',
            question: 'What is the difference between git stash and committing on a WIP branch?',
            modelAnswer:
              'git stash is a fast temporary local stack for shelving uncommitted edits for a few minutes while switching branches. For anything lasting longer than an hour, committing to a feature branch is safer because it has clear commit messages and can be backed up to remote.',
            likelyFollowUp: 'Does git stash include untracked files by default?',
          },
        ],
        flashcards: [
          {
            id: 'git-f1',
            front: 'The 3 git reset Modes',
            back: '--soft: moves HEAD only (changes stay staged) · --mixed (default): moves HEAD + unstages · --hard: moves HEAD + wipes working directory.',
            interviewTip: 'Never run --hard unless you are sure uncommitted edits are disposable.',
          },
          {
            id: 'git-f2',
            front: 'Undo on Shared main vs. Private Branch',
            back: 'Shared main → git revert <sha> (safe forward commit). Private local branch → git reset or git rebase -i.',
            interviewTip: 'This single rule prevents 90% of team Git disasters.',
          },
          {
            id: 'git-f3',
            front: 'git reflog Superpower',
            back: 'Local log of every commit HEAD pointed to over ~90 days—recovers commits after accidental reset --hard or deleted branches.',
            interviewTip: 'Reflog is strictly local; it is never pushed to GitHub.',
          },
          {
            id: 'git-f4',
            front: 'When to use git bisect',
            back: 'Binary search across commit history (git bisect start, bad, good <sha>) to find which commit introduced a bug in O(log N) checks.',
            interviewTip: 'You can even run git bisect run pytest to automate it completely!',
          },
          {
            id: 'git-f5',
            front: 'Leaked Secret in Git Commit',
            back: 'Deleting the secret in a new commit does NOT hide it from history. Rotate/revoke the key immediately first, then scrub history if needed.',
            interviewTip: 'Always add .env to .gitignore on commit #1.',
          },
        ],
      },
    ],
  },
  {
    slug: 'foundation-dbms-os',
    editionNumber: 'Vol. F2',
    title: 'Relational DBMS, SQL Core & Operating Systems',
    shortTitle: 'DBMS & Operating Systems',
    category: 'Infrastructure',
    trackGroup: 'core-foundation',
    trackLabel: 'Core Foundation · Days 3–4',
    sprintHours: 4.0,
    tagline:
      'Build rock-solid CSE core fluency in Relational Normalization, Keys, ACID/MVCC transactions, OS Processes vs. Threads, CPU Scheduling, Deadlocks, and Virtual Memory.',
    targetRoles: ['Software Engineer Fresher', 'Backend Engineer', 'Database / Systems Associate'],
    coverPattern: 'cluster',
    chapters: [
      {
        id: 'dbms-normalization-acid',
        number: '01',
        title: 'Relational DBMS: Keys, Normalization (1NF–BCNF), ACID & MVCC',
        estimatedMinutes: 75,
        mentalModel:
          'A relational database is a mathematical contract for keeping business truth consistent under chaos: Normalization stops duplicate data anomalies, Foreign Keys enforce referential truth, and ACID + MVCC guarantee safe concurrent money transfers.',
        interviewerFocus:
          'Primary/Candidate/Super/Foreign Keys, 1NF → 2NF → 3NF → BCNF with concrete table splits, ACID properties via bank transfer, Isolation levels (Dirty Read, Non-Repeatable Read, Phantom Read), MVCC, and DELETE vs. TRUNCATE vs. DROP.',
        plainEnglishGuide: {
          whyItMatters:
            'DBMS is the #1 non-coding core CS round for Indian fresher placements (4–7 LPA). Interviewers test whether you actually understand why we split tables into 3NF, how MySQL/PostgreSQL keeps two simultaneous checkout requests from overselling inventory, and when controlled denormalization makes sense.',
          everydayAnalogyTitle: 'A Well-Organized College Registrar vs. One Giant Excel Sheet',
          everydayAnalogy:
            'If a college stores the HOD’s phone number on every single student’s row (unnormalized), changing the HOD’s number means editing 4,000 rows—miss one and your data contradicts itself (Update Anomaly). Putting Departments in their own table (3NF) means updating ONE row fixes it everywhere instantly.',
          glossary: [
            {
              term: 'Candidate Key vs. Primary Key',
              plainMeaning:
                'Candidate keys are minimal unique row identifiers (student_id, email). You pick ONE as the Primary Key (NOT NULL + UNIQUE); the others become Alternate Keys.',
            },
            {
              term: '3NF Mantra',
              plainMeaning:
                'Every non-key column must depend on "the Key (1NF), the whole Key (2NF), and nothing but the Key (3NF)."',
            },
            {
              term: 'ACID Transaction',
              plainMeaning:
                'Atomicity (all-or-nothing), Consistency (valid constraints), Isolation (concurrent transactions don’t corrupt each other), Durability (survives power crash via WAL).',
            },
            {
              term: 'MVCC (Multi-Version Concurrency Control)',
              plainMeaning:
                'Instead of locking rows on reads, Postgres/MySQL InnoDB keep multiple timestamped versions of a row so readers see a consistent snapshot without blocking writers.',
            },
            {
              term: 'SQL Execution Order',
              plainMeaning:
                'SQL executes FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT—explaining why WHERE cannot reference SELECT aliases or aggregates!',
            },
          ],
        },
        conceptVisual: {
          kind: 'dbms-acid-locks',
          title: 'Normalization (1NF → 3NF) & MVCC Snapshot Isolation',
          caption:
            'Left: eliminating insertion, update, and deletion anomalies step by step. Right: how MVCC lets Transaction 101 read ₹500 cleanly while Transaction 102 writes ₹400.',
          keyTakeawayCallout:
            'Normalize to 3NF by default for OLTP write integrity; use SELECT ... FOR UPDATE inside a transaction whenever updating balances or stock quantities.',
        },
        diagram: {
          id: 'dbms-norm-acid',
          title: 'Concurrent Transaction Isolation & MVCC Simulator',
          subtitle: 'Compare weak isolation against MVCC Repeatable Read under concurrent transaction load.',
          modes: [
            {
              label: 'Weak Isolation (Read Uncommitted)',
              description: 'Transactions read uncommitted mutations, risking Dirty Reads and Lost Updates.',
            },
            {
              label: 'MVCC Snapshot + Row Lock',
              description: 'Readers see consistent committed snapshots; critical writes serialize safely.',
            },
          ],
          slider: {
            label: 'Concurrent transactions',
            unit: 'tx/s',
            min: 5,
            max: 60,
            step: 5,
            defaultValue: 25,
          },
          nodes: [
            { id: 'txa', label: 'Tx A (Transfer)', sublabel: 'BEGIN ... COMMIT', x: 32, y: 84, width: 152, height: 64, kind: 'client' },
            { id: 'txmgr', label: 'Lock / MVCC Mgr', sublabel: 'Isolation Guard', x: 248, y: 84, width: 162, height: 64, kind: 'security' },
            { id: 'buf', label: 'Buffer Pool', sublabel: 'Row v1 / Row v2', x: 472, y: 84, width: 158, height: 64, kind: 'compute' },
            { id: 'wal', label: 'WAL / Redo Log', sublabel: 'Disk Durability', x: 690, y: 84, width: 142, height: 64, kind: 'data' },
          ],
          edges: [
            { id: 'd1', from: 'txa', to: 'txmgr', label: 'SQL op', activeInSteps: [0, 1] },
            { id: 'd2', from: 'txmgr', to: 'buf', label: 'snapshot/lock', activeInSteps: [1, 2] },
            { id: 'd3', from: 'buf', to: 'wal', label: 'fsync commit', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Begin Atomic Unit of Work',
              summary: 'Debit ₹500 from Alice and credit ₹500 to Bob are grouped inside one transaction block.',
              activeNodeIds: ['txa'],
              highlightMetricNote: 'Atomicity guarantees either BOTH updates succeed or NEITHER takes effect.',
            },
            {
              title: '2. Acquire Snapshot & Row Locks',
              summary: 'MVCC grants readers a lock-free snapshot, while FOR UPDATE acquires a row-level exclusive lock on Alice’s account.',
              activeNodeIds: ['txa', 'txmgr'],
              highlightMetricNote: 'Prevents two simultaneous withdrawals from both reading ₹500 and overdrawing.',
            },
            {
              title: '3. Stage New Row Version in Memory',
              summary: 'The Buffer Pool creates Row v2 (₹0) while keeping Row v1 (₹500) visible to older read transactions.',
              activeNodeIds: ['txmgr', 'buf'],
              highlightMetricNote: 'Readers never block writers, and writers never block readers.',
            },
            {
              title: '4. Flush Write-Ahead Log (WAL) on COMMIT',
              summary: 'Before returning COMMIT OK, the database sequentially fsyncs the WAL to disk so a power outage cannot erase committed money.',
              activeNodeIds: ['buf', 'wal'],
              highlightMetricNote: 'Durability comes from sequential WAL writes—far faster than random disk page writes.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Keys Hierarchy: Super Key, Candidate Key, Primary Key & Foreign Key',
            body: 'Interviewers love testing precise key definitions because schema design depends on them.',
            steps: [
              'Super Key: ANY set of columns that uniquely identifies a row (e.g., {emp_id}, {emp_id, name}, {email}).',
              'Candidate Key: A MINIMAL Super Key with no redundant columns ({emp_id}, {email}).',
              'Primary Key: The ONE Candidate Key chosen as the table’s main identifier (NOT NULL + UNIQUE, usually an auto-increment or UUID surrogate key).',
              'Foreign Key: A column referencing a Primary/Unique Key in another table—enforcing referential integrity (ON DELETE RESTRICT or CASCADE).',
            ],
            realWorldExample:
              'In StoreBook, orders.user_id is a Foreign Key referencing users.id, making it impossible to create an orphan order for a deleted or non-existent user.',
            keyTakeaway:
              'Every Primary Key is a Candidate Key, and every Candidate Key is a minimal Super Key.',
          },
          {
            heading: 'Normalization Step-by-Step (1NF → 2NF → 3NF → BCNF) & Anomalies',
            body: 'Unnormalized tables suffer from 3 anomalies: Insertion Anomaly (cannot add a new department without hiring an employee), Update Anomaly (changing department location in 100 rows risks mismatch), and Deletion Anomaly (deleting the last employee erases the department).',
            steps: [
              '1NF: Eliminate repeating groups/arrays—every cell holds a single atomic value (skills becomes a separate user_skills table).',
              '2NF (already 1NF): Eliminate Partial Dependency—if PK is composite (student_id, course_id), course_name depends only on course_id, so move it to a courses table.',
              '3NF (already 2NF): Eliminate Transitive Dependency—if emp_id → dept_id → dept_location, move dept_location into a departments table.',
              'BCNF (Strict 3NF): For every non-trivial dependency X → Y, X must be a Super Key.',
            ],
            realWorldExample:
              'In an e-commerce order_items table, we intentionally keep unit_price_at_purchase (controlled denormalization!) so future price changes in the products table never alter historical invoices.',
            keyTakeaway:
              'Normalize to 3NF for clean writes; denormalize ONLY deliberately for read performance or historical snapshots.',
          },
          {
            heading: 'ACID Properties & Write-Ahead Logging (WAL)',
            body: 'ACID is the gold standard of relational databases like PostgreSQL and MySQL InnoDB.',
            steps: [
              'Atomicity: All statements succeed or ROLLBACK restores the exact prior state (via Undo Log).',
              'Consistency: Transactions move the DB from one valid constraint state (CHECK balance >= 0, FK constraints) to another.',
              'Isolation: Concurrent transactions behave as if serialized according to the chosen isolation level.',
              'Durability: Once COMMIT returns success, changes survive crashes because they are flushed to the sequential Write-Ahead Log (WAL) on disk.',
            ],
            realWorldExample:
              'Transferring ₹1,000 between accounts runs UPDATE accounts SET bal = bal - 1000 and bal + 1000 inside one transaction—if the server crashes between line 1 and line 2, Atomicity rolls back line 1 on restart.',
            keyTakeaway:
              'Atomicity = Undo Log rollback; Durability = Write-Ahead Redo Log fsynced before COMMIT returns.',
          },
          {
            heading: 'Transaction Isolation Levels & Concurrency Anomalies',
            body: 'Higher isolation prevents more anomalies at the cost of lower concurrency or retry errors. Know all 4 SQL standard levels cold:',
            steps: [
              'Read Uncommitted: Allows Dirty Reads (reading uncommitted data from another TX that later rolls back). Almost never used.',
              'Read Committed (PostgreSQL default): Prevents Dirty Reads, but allows Non-Repeatable Reads (reading the same row twice sees a new committed value).',
              'Repeatable Read (MySQL InnoDB default): Prevents Dirty & Non-Repeatable Reads via MVCC snapshot; InnoDB also uses Gap Locks to prevent Phantom Reads.',
              'Serializable: Strictest—transactions appear strictly one-after-another; prevents Write Skew at the cost of serialization retries.',
            ],
            realWorldExample:
              'Two users try to book the last train seat concurrently under Read Committed. Using SELECT seats FROM trains WHERE id = 7 FOR UPDATE locks the row until the first booking commits.',
            keyTakeaway:
              'Know PostgreSQL default (Read Committed), MySQL InnoDB default (Repeatable Read), and the 3 classic anomalies (Dirty, Non-Repeatable, Phantom).',
          },
          {
            heading: 'SQL Execution Order, WHERE vs. HAVING, & DELETE vs. TRUNCATE vs. DROP',
            body: 'Two lightning-round SQL questions asked in nearly every fresher screening:',
            steps: [
              'Execution Order: FROM/JOIN → WHERE (filters raw rows) → GROUP BY → HAVING (filters grouped aggregates like COUNT(*) > 3) → SELECT → DISTINCT → ORDER BY → LIMIT.',
              'DELETE FROM users WHERE ...: DML, row-by-row, logged in undo/redo, CAN be rolled back, fires triggers, keeps table schema.',
              'TRUNCATE TABLE users: DDL, deallocates whole data pages instantly, resets auto-increment, cannot take a WHERE clause, minimal logging (typically non-rollbackable in MySQL).',
              'DROP TABLE users: DDL, destroys both data AND the table schema/indexes completely.',
            ],
            realWorldExample:
              'Writing SELECT dept, AVG(salary) AS avg_sal FROM emp WHERE avg_sal > 50000 GROUP BY dept fails because WHERE runs BEFORE GROUP BY and SELECT—it must be HAVING AVG(salary) > 50000.',
            keyTakeaway:
              'WHERE filters rows BEFORE grouping; HAVING filters groups AFTER aggregation.',
          },
        ],
        workedExample: {
          title: 'Normalizing a Messy E-Commerce Table From 1NF to 3NF',
          scenario:
            'Interviewer gives table OrdersRaw(order_id, cust_id, cust_city, product_ids_csv, supplier_name, supplier_phone) and asks you to normalize it cleanly to 3NF.',
          steps: [
            {
              stepTitle: 'Step 1: Fix 1NF (Remove Multi-Valued product_ids_csv)',
              detail: 'Split out an OrderItems(order_id, product_id, qty, unit_price) bridge table so every column holds one atomic value.',
            },
            {
              stepTitle: 'Step 2: Fix 2NF (Eliminate Partial Dependencies)',
              detail: 'In OrderItems, product_name and supplier_id depend only on product_id (part of the composite key), so move them into Products(product_id, name, supplier_id).',
            },
            {
              stepTitle: 'Step 3: Fix 3NF (Eliminate Transitive Dependencies)',
              detail: 'order_id → cust_id → cust_city and product_id → supplier_id → supplier_phone are transitive dependencies. Extract Customers(cust_id, city) and Suppliers(supplier_id, name, phone).',
            },
          ],
          finalAnswer:
            '5 clean 3NF tables (Customers, Orders, OrderItems, Products, Suppliers) connected via Foreign Keys—zero update anomalies and historical unit_price preserved safely on OrderItems.',
        },
        miniProject: {
          title: 'Multi-Tenant Order & Inventory Schema (3NF + Safe Checkout Transaction)',
          estimatedMinutes: 40,
          goal:
            'Design a complete 3NF PostgreSQL/MySQL DDL schema for an e-commerce store and write an ACID checkout transaction that prevents overselling the last item in stock.',
          architectureSteps: [
            'Write DDL for users, products, orders, and order_items with proper Primary Keys, Foreign Keys, CHECK (stock >= 0), and NOT NULL constraints.',
            'Add a composite B-Tree index on orders(user_id, created_at DESC) to serve order history dashboards in O(log N).',
            'Write a SQL BEGIN ... COMMIT block that executes SELECT stock FROM products WHERE id = $1 FOR UPDATE, checks stock >= qty, decrements stock, inserts the order, and commits.',
            'Write 3 analytical queries using JOIN, GROUP BY, and HAVING (top customers, low-stock items, revenue by category).',
          ],
          deliverables: [
            'Normalized 3NF schema.sql with CHECK constraints and composite indexes.',
            'Race-condition-free checkout SQL transaction using FOR UPDATE.',
          ],
        },
        comparisonTitle: 'SQL Isolation Levels & DDL/DML Commands',
        comparisonHeaders: ['Concept', 'Behavior', 'Interview Rule'],
        comparisonRows: [
          {
            dimension: 'Read Committed vs. Repeatable Read',
            optionA: 'Read Committed (Postgres default): fresh snapshot per query',
            optionB: 'Repeatable Read (MySQL default): one snapshot for entire TX',
            interviewRule: 'Use SELECT ... FOR UPDATE for read-modify-write counters regardless of default level.',
          },
          {
            dimension: 'DELETE vs. TRUNCATE',
            optionA: 'DELETE: DML, supports WHERE, rollbackable, slower on big tables',
            optionB: 'TRUNCATE: DDL, empties whole table fast, resets auto-increment',
            interviewRule: 'Say "DML vs. DDL + rollback + triggers" to nail this question cleanly.',
          },
          {
            dimension: 'WHERE vs. HAVING',
            optionA: 'WHERE filters individual rows before GROUP BY',
            optionB: 'HAVING filters aggregated groups after GROUP BY',
            interviewRule: 'Push non-aggregate filters into WHERE so GROUP BY processes fewer rows.',
          },
          {
            dimension: 'Clustered vs. Non-Clustered Index',
            optionA: 'Clustered: physically orders table rows (only 1 per table, PK)',
            optionB: 'Non-Clustered: separate B-Tree pointing to PK/row pointer (many)',
            interviewRule: 'In MySQL InnoDB, the Primary Key IS the clustered index.',
          },
        ],
        codeBlueprint: {
          title: 'ACID Inventory Reservation Transaction (Zero Overselling Under Concurrency)',
          language: 'sql',
          snippet: `-- Normalized 3NF table with hard database-level invariant
CREATE TABLE products (
    id          BIGINT PRIMARY KEY,
    name        VARCHAR(120) NOT NULL,
    stock       INT NOT NULL CHECK (stock >= 0),
    price_paise INT NOT NULL CHECK (price_paise > 0)
);

-- Race-free checkout transaction
BEGIN;
  -- Row-level exclusive lock prevents two concurrent checkouts overselling
  SELECT stock FROM products WHERE id = 42 FOR UPDATE;

  UPDATE products
     SET stock = stock - 1
   WHERE id = 42 AND stock >= 1;

  INSERT INTO orders (user_id, product_id, qty, amount_paise)
  VALUES (101, 42, 1, 49900);
COMMIT;`,
          explanation:
            'Combines a database CHECK (stock >= 0) invariant with SELECT ... FOR UPDATE row locking inside an ACID transaction so two simultaneous buyers can never drive stock negative.',
        },
        pitfalls: [
          'Assuming WHERE can filter aggregate functions like COUNT(*)—it throws a syntax error because WHERE executes before GROUP BY.',
          'Forgetting that NULL = NULL evaluates to UNKNOWN (falsy) in SQL—always use IS NULL / IS NOT NULL and watch COUNT(*) vs. COUNT(column).',
          'Doing read-check-write in application code (if stock > 0: update stock = stock - 1) without a transaction or row lock, causing overselling under load.',
          'Over-indexing every column—every extra index speeds up SELECT reads but slows down INSERT/UPDATE/DELETE writes and consumes RAM.',
        ],
        quiz: [
          {
            id: 'dbms-q1',
            domainSlug: 'foundation-dbms-os',
            chapterId: 'dbms-normalization-acid',
            difficulty: 'Foundational',
            prompt: 'A table Employee(emp_id, dept_id, dept_name) has emp_id as Primary Key. Since emp_id → dept_id and dept_id → dept_name, which Normal Form is violated?',
            options: [
              '1NF (non-atomic values)',
              '2NF (partial dependency on composite key)',
              '3NF (transitive dependency of a non-key attribute on another non-key attribute)',
              'None—it is already in BCNF',
            ],
            correctIndex: 2,
            rationale:
              'dept_name depends transitively on emp_id through dept_id. Moving dept_name to a Department(dept_id, dept_name) table satisfies 3NF.',
          },
          {
            id: 'dbms-q2',
            domainSlug: 'foundation-dbms-os',
            chapterId: 'dbms-normalization-acid',
            difficulty: 'Foundational',
            prompt: 'Which SQL clause executes FIRST when the database processes a query?',
            options: [
              'SELECT',
              'WHERE',
              'FROM (and JOIN)',
              'ORDER BY',
            ],
            correctIndex: 2,
            rationale:
              'Logical SQL execution starts at FROM/JOIN, then WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, and finally LIMIT.',
          },
          {
            id: 'dbms-q3',
            domainSlug: 'foundation-dbms-os',
            chapterId: 'dbms-normalization-acid',
            difficulty: 'Applied',
            prompt: 'How does MVCC (Multi-Version Concurrency Control) improve throughput in PostgreSQL and MySQL InnoDB?',
            options: [
              'By disabling ACID durability on writes',
              'By maintaining versioned row snapshots so read queries never block write queries and writers never block readers',
              'By forcing all transactions to execute single-threaded',
              'By storing all tables exclusively in RAM without disk logs',
            ],
            correctIndex: 1,
            rationale:
              'MVCC tags row versions with transaction IDs so readers view a consistent historical snapshot without acquiring read locks that stall writers.',
          },
          {
            id: 'dbms-q4',
            domainSlug: 'foundation-dbms-os',
            chapterId: 'dbms-normalization-acid',
            difficulty: 'Foundational',
            prompt: 'Which statement accurately distinguishes DELETE from TRUNCATE?',
            options: [
              'TRUNCATE accepts a WHERE clause while DELETE does not',
              'DELETE is DML (logs individual row removals, supports WHERE and rollback); TRUNCATE is DDL (deallocates whole table pages quickly and resets auto-increment)',
              'DELETE drops the table schema permanently',
              'They are exact synonyms in SQL',
            ],
            correctIndex: 1,
            rationale:
              'DELETE is a row-level DML operation that fires triggers and supports WHERE/rollback, whereas TRUNCATE is a fast table-level DDL wipe.',
          },
          {
            id: 'dbms-q5',
            domainSlug: 'foundation-dbms-os',
            chapterId: 'dbms-normalization-acid',
            difficulty: 'Applied',
            prompt: 'In an ACID database, which mechanism primarily guarantees **Durability** when power fails 1 millisecond after COMMIT returns?',
            options: [
              'Primary Key constraints',
              'Write-Ahead Logging (WAL / Redo Log) flushed sequentially to non-volatile disk before COMMIT acknowledges',
              '3NF normalization',
              'Client-side caching',
            ],
            correctIndex: 1,
            rationale:
              'Appending changes to the sequential WAL and fsyncing before acknowledging COMMIT allows the database to replay committed transactions cleanly on crash recovery.',
          },
          {
            id: 'dbms-q6',
            domainSlug: 'foundation-dbms-os',
            chapterId: 'dbms-normalization-acid',
            difficulty: 'Applied',
            prompt: 'What is a **Dirty Read** in transaction concurrency?',
            options: [
              'Reading a row that contains NULL values',
              'Reading uncommitted changes written by another transaction that later rolls back',
              'Running a query without a WHERE clause',
              'Reading from a secondary replica that is 5 seconds behind',
            ],
            correctIndex: 1,
            rationale:
              'Dirty Reads happen only under Read Uncommitted when Tx A reads temporary uncommitted values from Tx B that are subsequently rolled back.',
          },
          {
            id: 'dbms-q7',
            domainSlug: 'foundation-dbms-os',
            chapterId: 'dbms-normalization-acid',
            difficulty: 'System Design',
            prompt: 'What is the difference between COUNT(*) and COUNT(email) on a users table with 100 rows where 15 users have email IS NULL?',
            options: [
              'Both return 100',
              'COUNT(*) returns 100 (all rows), whereas COUNT(email) returns 85 (ignores NULL values)',
              'COUNT(*) returns 85 and COUNT(email) returns 100',
              'COUNT(email) throws an error on NULL',
            ],
            correctIndex: 1,
            rationale:
              'COUNT(*) counts every row in the group regardless of nulls, while COUNT(col) skips rows where col is NULL.',
          },
        ],
        vivaPrompts: [
          {
            id: 'dbms-v1',
            question: 'Explain 1NF, 2NF, and 3NF in plain English without reading formulas.',
            modelAnswer:
              '1NF means no comma-separated lists inside a single cell—every value is atomic. 2NF applies when a table has a composite primary key: every non-key column must depend on the whole key, not just half of it. 3NF removes transitive dependencies so non-key columns don’t depend on other non-key columns—remembered as "the key, the whole key, and nothing but the key."',
            likelyFollowUp: 'When would you intentionally denormalize a table in production?',
          },
          {
            id: 'dbms-v2',
            question: 'Explain ACID using a UPI bank transfer example.',
            modelAnswer:
              'Atomicity ensures debiting ₹500 from A and crediting ₹500 to B both happen or neither happens. Consistency ensures account balance rules (>= 0) and total money invariants hold before and after. Isolation prevents two concurrent transfers from double-spending the same ₹500. Durability ensures that once "Payment Successful" appears, the WAL on disk preserves it even if the server crashes.',
            likelyFollowUp: 'What is the difference between Non-Repeatable Read and Phantom Read?',
          },
          {
            id: 'dbms-v3',
            question: 'Why does WHERE fail when used with SUM() or COUNT(), and how does HAVING solve it?',
            modelAnswer:
              'Because SQL executes WHERE before GROUP BY, so individual rows haven’t been grouped or aggregated yet. HAVING executes right after GROUP BY, allowing conditions on aggregated results like HAVING SUM(amount) > 10000.',
            likelyFollowUp: 'Should you put a condition like status = "PAID" in WHERE or HAVING? Why?',
          },
          {
            id: 'dbms-v4',
            question: 'What is the difference between INNER JOIN, LEFT JOIN, and FULL OUTER JOIN?',
            modelAnswer:
              'INNER JOIN returns only rows with matching keys in both tables. LEFT JOIN returns all rows from the left table plus matched rows from the right (filling NULL when no match exists—great for finding "users with 0 orders"). FULL OUTER JOIN keeps unmatched rows from both sides.',
            likelyFollowUp: 'How do you emulate FULL OUTER JOIN in MySQL?',
          },
          {
            id: 'dbms-v5',
            question: 'Why shouldn’t we put an index on every column of a table?',
            modelAnswer:
              'While B-Tree indexes speed up SELECT reads from O(N) to O(log N), every INSERT, UPDATE, and DELETE must also update every index tree—slowing down writes and consuming extra disk and buffer-pool RAM. Index selectively based on high-frequency WHERE, JOIN, and ORDER BY predicates.',
            likelyFollowUp: 'What is the Leftmost Prefix Rule for a composite index (a, b, c)?',
          },
        ],
        flashcards: [
          {
            id: 'dbms-f1',
            front: '3NF Golden Sentence',
            back: 'Every non-key attribute depends on the Key (1NF), the whole Key (2NF), and nothing but the Key (3NF).',
            interviewTip: 'Follow up with one valid reason to denormalize (e.g., storing unit_price on order_items).',
          },
          {
            id: 'dbms-f2',
            front: 'SQL Logical Execution Order',
            back: 'FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.',
            interviewTip: 'Explains why ORDER BY can use a SELECT alias, while WHERE cannot.',
          },
          {
            id: 'dbms-f3',
            front: 'Default Isolation: Postgres vs. MySQL',
            back: 'PostgreSQL defaults to Read Committed. MySQL InnoDB defaults to Repeatable Read (with MVCC + Gap Locks).',
            interviewTip: 'Both use MVCC so normal SELECT queries never block writers.',
          },
          {
            id: 'dbms-f4',
            front: 'Dirty vs. Non-Repeatable vs. Phantom Read',
            back: 'Dirty = reading uncommitted rollback data · Non-Repeatable = same row changes value between reads · Phantom = new rows appear matching a range WHERE query.',
            interviewTip: 'Know which isolation level stops each one.',
          },
          {
            id: 'dbms-f5',
            front: 'UNION vs UNION ALL',
            back: 'UNION deduplicates rows (requires sort/hash overhead). UNION ALL concatenates directly—always faster when duplicates are impossible or acceptable.',
            interviewTip: 'Mention UNION ALL as an easy SQL optimization win in interviews.',
          },
        ],
      },
      {
        id: 'os-processes-deadlocks-memory',
        number: '02',
        title: 'Operating Systems: Processes, Threads, Scheduling, Deadlocks & Virtual Memory',
        estimatedMinutes: 75,
        mentalModel:
          'An Operating System is a referee multiplexing scarce physical hardware (CPU cores, RAM, disk) across competing programs using two illusions: every process thinks it owns a private contiguous RAM space (Virtual Memory) and an uninterrupted CPU (Preemptive Scheduling).',
        interviewerFocus:
          'Process vs. Thread memory layout, Context Switching overhead, CPU Scheduling (FCFS, SJF, Round Robin, Priority + Starvation/Aging), Race Conditions, Mutex vs. Semaphore, 4 Coffman Deadlock Conditions & prevention, Paging, Page Faults, and Thrashing.',
        plainEnglishGuide: {
          whyItMatters:
            'OS fundamentals explain WHY your Docker container got OOMKilled, WHY two backend threads froze in a Deadlock, and WHY creating 10,000 OS threads crashes a server. Interviewers test OS to verify you understand what actually happens beneath Python, Java, and Node.js.',
          everydayAnalogyTitle: 'Separate Kitchens (Processes) vs. Chefs Sharing One Kitchen (Threads)',
          everydayAnalogy:
            'Two Processes are two separate restaurants with their own locked pantries (isolated RAM)—safe if one catches fire, but passing ingredients across the street (IPC) is slow. Two Threads are two chefs inside the SAME kitchen sharing the fridge (shared heap) while holding their own knives/recipes (private stack)—super fast, unless both grab the only salt and pepper in opposite order (Deadlock)!',
          glossary: [
            {
              term: 'Process vs. Thread',
              plainMeaning:
                'A Process has an isolated virtual address space (Code, Heap, Files). Threads live inside a process, sharing Heap/Files while each keeping a private Stack, Registers, and Program Counter.',
            },
            {
              term: 'Context Switch',
              plainMeaning:
                'Saving one thread/process’s CPU registers & state into its PCB/TCB and loading another’s. Switching processes is heavier because it also flushes TLB/virtual address mappings.',
            },
            {
              term: 'Mutex vs. Semaphore',
              plainMeaning:
                'A Mutex is a binary lock with OWNERSHIP (only the thread that locked it may unlock it). A Semaphore is a signaling counter (N permits, e.g., limiting DB pool to 10 connections).',
            },
            {
              term: 'Deadlock (4 Coffman Conditions)',
              plainMeaning:
                'Permanent freeze requiring ALL 4 simultaneously: Mutual Exclusion, Hold & Wait, No Preemption, and Circular Wait. Break ANY ONE to prevent deadlocks.',
            },
            {
              term: 'Virtual Memory & Thrashing',
              plainMeaning:
                'Paging maps fixed-size virtual pages (typically 4 KB) to scattered physical RAM frames. Thrashing happens when RAM is too small for active working sets, so the OS spends 95% of its time swapping pages to disk.',
            },
          ],
        },
        conceptVisual: {
          kind: 'os-process-deadlock',
          title: 'Process Shared Heap vs. Private Thread Stacks & Global Lock Ordering',
          caption:
            'Left: what threads share vs. isolate inside one process. Right: how Thread A and Thread B deadlock in a circular wait—and how enforcing min(id) lock order eliminates it mathematically.',
          keyTakeawayCallout:
            'To prevent Deadlocks in real backend code, always acquire multiple locks in a strict global order (e.g., sort account IDs ascending before locking).',
        },
        diagram: {
          id: 'os-process-deadlock',
          title: 'Concurrency Lock Simulator: Circular Wait Deadlock vs. Global Lock Ordering',
          subtitle: 'Toggle lock strategy and scale worker threads to see how circular waits trigger permanent freezes.',
          modes: [
            {
              label: 'Arbitrary Lock Order (A→B / B→A)',
              description: 'Workers lock accounts in caller order—two opposite transfers trigger circular wait deadlock.',
            },
            {
              label: 'Global Ascending Lock Order',
              description: 'Workers always lock min(id) then max(id), mathematically breaking Circular Wait.',
            },
          ],
          slider: {
            label: 'Concurrent worker threads',
            unit: 'threads',
            min: 2,
            max: 12,
            step: 1,
            defaultValue: 4,
          },
          nodes: [
            { id: 't1', label: 'Worker Thread A', sublabel: 'Own Stack + PC', x: 32, y: 84, width: 155, height: 64, kind: 'client' },
            { id: 'lock1', label: 'Mutex #101', sublabel: 'Account A Lock', x: 252, y: 84, width: 152, height: 64, kind: 'security' },
            { id: 'lock2', label: 'Mutex #205', sublabel: 'Account B Lock', x: 468, y: 84, width: 152, height: 64, kind: 'security' },
            { id: 'sched', label: 'OS Scheduler', sublabel: 'Ready / Blocked Q', x: 682, y: 84, width: 150, height: 64, kind: 'compute' },
          ],
          edges: [
            { id: 'os1', from: 't1', to: 'lock1', label: 'acquire(min)', activeInSteps: [0, 1] },
            { id: 'os2', from: 'lock1', to: 'lock2', label: 'acquire(max)', activeInSteps: [1, 2] },
            { id: 'os3', from: 'lock2', to: 'sched', label: 'release / wake', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Thread Enters Critical Section',
              summary: 'Multiple threads inside one process share the heap; unsynchronized bal -= 100 creates a Race Condition.',
              activeNodeIds: ['t1'],
              highlightMetricNote: 'Read-Modify-Write is 3 CPU instructions—not atomic without a lock or CAS.',
            },
            {
              title: '2. Acquire First Lock',
              summary: 'Under ordered locking, every thread locks the lower Account ID (#101) first—so two opposite transfers serialize cleanly at Lock #101.',
              activeNodeIds: ['t1', 'lock1'],
              highlightMetricNote: 'Only one thread enters at a time; waiting threads sleep in the OS Blocked queue.',
            },
            {
              title: '3. Acquire Second Lock & Complete Transfer',
              summary: 'Because no thread can hold #205 while waiting for #101, Circular Wait is mathematically impossible.',
              activeNodeIds: ['lock1', 'lock2'],
              highlightMetricNote: 'Always release locks in a finally / with lock: block so exceptions never leak locks.',
            },
            {
              title: '4. OS Scheduler Wakes Waiting Threads',
              summary: 'Releasing mutexes transitions waiting threads from Blocked → Ready state for the next CPU time quantum.',
              activeNodeIds: ['lock2', 'sched'],
              highlightMetricNote: 'Round Robin gives fair responsiveness; Priority Scheduling needs Aging to avoid Starvation.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Process vs. Thread, Process States & Context Switching',
            body: 'A Process is a program in execution with its own PCB (Process Control Block) and isolated virtual memory. A Thread is the smallest schedulable unit of execution inside a process. Processes cycle through 5 classic states: New → Ready → Running → Waiting/Blocked (I/O or lock) → Terminated.',
            steps: [
              'Shared across threads in one process: Code segment, Global/Static data, Heap objects, and Open File Descriptors.',
              'Private to EACH thread: Call Stack (local variables), CPU Registers, and Program Counter (PC).',
              'Thread context switch is ~5–10x faster than a Process context switch because threads share the same Page Table (no TLB virtual-memory flush).',
            ],
            realWorldExample:
              'Chrome isolates tabs into separate Processes so one crashed webpage cannot crash the entire browser or steal passwords from another tab’s RAM.',
            keyTakeaway:
              'Processes optimize isolation and fault safety; Threads optimize lightweight concurrency and shared-memory speed.',
          },
          {
            heading: 'CPU Scheduling Algorithms, Starvation & Aging',
            body: 'The OS scheduler decides which Ready thread gets the CPU core next, balancing Throughput, Turnaround Time, Waiting Time, and Response Time.',
            steps: [
              'FCFS (First-Come First-Served): Simple FIFO queue, but suffers from the Convoy Effect (one giant 10-second job stalls 50 tiny 2ms jobs behind it).',
              'SJF / SRTF (Shortest Job / Remaining Time First): Mathematically minimizes average waiting time, but can starve long jobs and cannot know exact future burst time.',
              'Round Robin (RR): Preemptive fixed time quantum (e.g., 10–20ms)—ideal for interactive systems. Too small = excessive context-switch overhead; too large = degrades into FCFS.',
              'Priority Scheduling: High-priority tasks run first; solve Starvation of low-priority tasks via **Aging** (gradually raising priority the longer a task waits).',
            ],
            realWorldExample:
              'Linux’s Completely Fair Scheduler (CFS) tracks virtual runtime in a Red-Black Tree so interactive I/O apps stay snappy while batch jobs still make steady progress.',
            keyTakeaway:
              'Convoy Effect hurts FCFS; Starvation hurts Priority/SJF (fixed by Aging); Time Quantum tuning drives Round Robin.',
          },
          {
            heading: 'Race Conditions, Critical Sections, Mutex vs. Semaphore',
            body: 'When two threads execute counter = counter + 1 concurrently without synchronization, both read 10, both compute 11, and both write 11—losing an increment (Race Condition).',
            steps: [
              'Mutex (Mutual Exclusion Lock): Binary lock (locked/unlocked) with strict OWNERSHIP—only the thread that acquired the mutex can release it. Protects a critical section.',
              'Counting Semaphore: An integer permit counter (wait() decrements, signal() increments) with NO ownership—ideal for bounding concurrent access (e.g., max 10 DB connections) or Producer-Consumer signaling.',
              'Spinlock: Busy-waits in a tight CPU loop instead of sleeping—only good for ultra-short nanosecond kernel locks on multi-core CPUs.',
            ],
            realWorldExample:
              'Using a Semaphore initialized to 20 limits a web scraper to at most 20 simultaneous outgoing HTTP requests so you don’t overwhelm the target server or exhaust OS sockets.',
            keyTakeaway:
              'Mutex = exclusive ownership of a critical section; Semaphore = counting permits & cross-thread signaling.',
          },
          {
            heading: 'Deadlocks: The 4 Coffman Conditions & Practical Prevention',
            body: 'A Deadlock occurs when two or more threads wait forever for resources held by each other. ALL FOUR Coffman conditions must hold simultaneously:',
            steps: [
              '1. Mutual Exclusion: Resource can only be held by one thread at a time.',
              '2. Hold and Wait: Thread holds Lock A while waiting to acquire Lock B.',
              '3. No Preemption: OS cannot forcibly snatch Lock A away mid-transaction.',
              '4. Circular Wait: Thread 1 waits for Thread 2, and Thread 2 waits for Thread 1.',
              'Production Fix: Break **Circular Wait** by enforcing a strict global lock order (lock(min(id1, id2)) before lock(max(id1, id2))), or use lock timeouts (tryLock(timeout)).',
            ],
            realWorldExample:
              'In a banking API, transfer(from=A, to=B) and transfer(from=B, to=A) deadlock immediately under load unless both lock min(A, B) first.',
            keyTakeaway:
              'Deadlock needs all 4 Coffman conditions; global lock ordering breaks Circular Wait with zero extra hardware.',
          },
          {
            heading: 'Virtual Memory, Paging, TLB, Page Replacement & Thrashing',
            body: 'Physical RAM is fragmented and shared among dozens of apps. Virtual Memory gives every process the illusion of clean, private contiguous memory by splitting memory into fixed-size **Pages** (usually 4 KB) mapped to physical **Frames** via a **Page Table**.',
            steps: [
              'TLB (Translation Lookaside Buffer): Ultra-fast CPU hardware cache storing recent Virtual Page → Physical Frame translations so the CPU avoids extra RAM lookups.',
              'Page Fault: Occurs when a needed virtual page is not in physical RAM—the OS pauses the thread, fetches the page from disk/swap, updates the Page Table, and retries.',
              'Page Replacement (LRU vs. FIFO): When RAM is full, the OS evicts a page. **LRU (Least Recently Used)** approximates optimal temporal locality and avoids **Belady’s Anomaly** (which affects FIFO).',
              'Thrashing: When active processes need more frames than physical RAM holds, causing nonstop page faults and collapsing CPU utilization—fix by adding RAM or reducing concurrency/working set.',
            ],
            realWorldExample:
              'Notice how LeetCode #146 (LRU Cache using HashMap + Doubly Linked List) is literally the exact algorithm OS kernels use to approximate page replacement!',
            keyTakeaway:
              'Paging eliminates external fragmentation; TLB makes address translation fast; Thrashing means your working set exceeds physical RAM.',
          },
        ],
        workedExample: {
          title: 'Diagnosing & Fixing a Multi-Threaded Transfer Deadlock',
          scenario:
            'Interviewer shows a Java/Python function def transfer(src, dst, amt): with src.lock: with dst.lock: ... that hangs randomly in production when 20 threads run concurrently. Diagnose and fix it.',
          steps: [
            {
              stepTitle: 'Step 1: Identify the Exact Coffman Cycle',
              detail: 'Thread 1 calls transfer(acc1, acc2, 100) and grabs acc1.lock. Simultaneously Thread 2 calls transfer(acc2, acc1, 50) and grabs acc2.lock. Both now block forever waiting for the other’s lock (Circular Wait).',
            },
            {
              stepTitle: 'Step 2: Break Circular Wait With Global Ordering',
              detail: 'Compute first, second = (src, dst) if src.id < dst.id else (dst, src) and always acquire with first.lock: with second.lock:. Handle src.id == dst.id early to avoid self-deadlock on non-reentrant locks.',
            },
            {
              stepTitle: 'Step 3: Verify Zero Cycle Exists',
              detail: 'Now both Thread 1 and Thread 2 attempt to lock acc1 first. Whoever wins completes both locks and releases them cleanly; the second proceeds immediately.',
            },
          ],
          finalAnswer:
            'Sorting lock acquisition by deterministic resource ID eliminates Circular Wait mathematically while keeping fine-grained concurrency across unrelated accounts.',
        },
        miniProject: {
          title: 'Deadlock-Free Account Transfer & Bounded Producer-Consumer Simulator',
          estimatedMinutes: 35,
          goal:
            'Write a short Python (or Java) multi-threaded script demonstrating a real race condition, fixing it with a Mutex, proving global lock ordering prevents transfer deadlocks across 10,000 concurrent ops, and bounding a worker queue with a Semaphore.',
          architectureSteps: [
            'Build an Account(id, balance, lock) class and run 20 threads executing 500 random transfers between 5 accounts using first, second = sorted([src, dst], key=lambda a: a.id).',
            'Assert at the end that total money across all 5 accounts equals the exact starting sum (zero lost updates, zero deadlocks).',
            'Add a threading.Semaphore(3) around a simulated external API call to cap active concurrent workers at 3.',
            'Measure runtime with and without locks and summarize the trade-off in a concise README note.',
          ],
          deliverables: [
            'Runnable multi-threaded stress test verifying invariant conservation (sum(balances) == initial_sum).',
            'Demonstrated Semaphore rate cap and ordered Mutex acquisition.',
          ],
        },
        comparisonTitle: 'Core OS Comparisons Frequently Tested in Fresher Rounds',
        comparisonHeaders: ['Comparison', 'Key Distinction', 'Interview Rule'],
        comparisonRows: [
          {
            dimension: 'Process vs. Thread',
            optionA: 'Process: isolated virtual RAM, heavy context switch, IPC needed',
            optionB: 'Thread: shared heap/files, private stack/PC, fast context switch',
            interviewRule: 'Threads crash together if one corrupts memory; processes isolate faults.',
          },
          {
            dimension: 'Mutex vs. Semaphore',
            optionA: 'Mutex: binary lock with strict thread ownership',
            optionB: 'Semaphore: integer permit counter, no ownership (signaling)',
            interviewRule: 'Mutex protects shared data; Semaphore coordinates permits/producer-consumer.',
          },
          {
            dimension: 'Paging vs. Segmentation',
            optionA: 'Paging: fixed-size blocks (4 KB), eliminates external fragmentation',
            optionB: 'Segmentation: variable logical units (code/stack/heap), external frag',
            interviewRule: 'Modern OSes use Paging with multi-level page tables + TLB.',
          },
          {
            dimension: 'Deadlock vs. Starvation',
            optionA: 'Deadlock: circular wait—nobody can EVER progress',
            optionB: 'Starvation: low-priority task indefinitely delayed by higher tasks',
            interviewRule: 'Fix Deadlock via lock ordering; fix Starvation via Aging.',
          },
        ],
        codeBlueprint: {
          title: 'Deadlock-Free Account Transfer Using Deterministic Lock Ordering',
          language: 'python',
          snippet: `import threading

class Account:
    def __init__(self, acc_id: int, balance: int) -> None:
        self.id = acc_id
        self.balance = balance
        self.lock = threading.Lock()

def safe_transfer(src: Account, dst: Account, amount: int) -> bool:
    if src.id == dst.id or amount <= 0:
        return False

    # Break Coffman Circular Wait: always lock lower account ID first!
    first, second = (src, dst) if src.id < dst.id else (dst, src)
    with first.lock:
        with second.lock:
            if src.balance < amount:
                return False
            src.balance -= amount
            dst.balance += amount
            return True`,
          explanation:
            'Using with first.lock: guarantees lock release even on exceptions, while ordering by acc.id makes Circular Wait mathematically impossible.',
        },
        pitfalls: [
          'Saying "threads share a stack"—FALSE! Every thread MUST have its own private stack and Program Counter so function calls don’t overwrite each other.',
          'Confusing a Binary Semaphore with a Mutex—a Mutex enforces ownership (only the locking thread unlocks it), whereas any thread can signal() a Semaphore.',
          'Thinking adding more RAM or CPU alone fixes a Deadlock—deadlocks are logical synchronization bugs, not hardware capacity shortages.',
          'Forgetting that Round Robin with a tiny time quantum causes high context-switching overhead, reducing useful CPU throughput.',
        ],
        quiz: [
          {
            id: 'os-q1',
            domainSlug: 'foundation-dbms-os',
            chapterId: 'os-processes-deadlocks-memory',
            difficulty: 'Foundational',
            prompt: 'Which memory region is PRIVATE to each individual thread inside a multi-threaded process?',
            options: [
              'Heap memory',
              'Global static variables',
              'Open file descriptors',
              'Call Stack, Registers, and Program Counter',
            ],
            correctIndex: 3,
            rationale:
              'Threads share the process’s Code, Heap, Globals, and File Descriptors, while each thread keeps its own private Call Stack, Registers, and Program Counter.',
          },
          {
            id: 'os-q2',
            domainSlug: 'foundation-dbms-os',
            chapterId: 'os-processes-deadlocks-memory',
            difficulty: 'Foundational',
            prompt: 'Which of the following is NOT one of the 4 Coffman conditions required for a Deadlock?',
            options: [
              'Mutual Exclusion',
              'Hold and Wait',
              'Circular Wait',
              'Preemptive Time-Slicing',
            ],
            correctIndex: 3,
            rationale:
              'The 4 Coffman conditions are Mutual Exclusion, Hold and Wait, NO Preemption, and Circular Wait. Preemption actually prevents deadlocks.',
          },
          {
            id: 'os-q3',
            domainSlug: 'foundation-dbms-os',
            chapterId: 'os-processes-deadlocks-memory',
            difficulty: 'Applied',
            prompt: 'Two threads transfer money between accounts in opposite directions (A→B and B→A). What is the cleanest way to prevent deadlock?',
            options: [
              'Remove all locks completely',
              'Always acquire locks in strict ascending order of account ID (min(id) then max(id))',
              'Increase the OS time quantum',
              'Switch from threads to FIFO page replacement',
            ],
            correctIndex: 1,
            rationale:
              'Imposing a strict global ordering on lock acquisition mathematically breaks the Circular Wait Coffman condition.',
          },
          {
            id: 'os-q4',
            domainSlug: 'foundation-dbms-os',
            chapterId: 'os-processes-deadlocks-memory',
            difficulty: 'Applied',
            prompt: 'What causes **Thrashing** in an Operating System, and what happens to CPU utilization?',
            options: [
              'Too many print statements; CPU utilization hits 100% useful work',
              'Active processes demand more memory pages than physical RAM holds, causing constant disk paging and collapsing useful CPU utilization',
              'A syntax error in the bootloader',
              'A CPU core overheating above 90°C',
            ],
            correctIndex: 1,
            rationale:
              'During thrashing, processes immediately page-fault after running a few instructions, leaving the CPU idle waiting on slow disk swap I/O.',
          },
          {
            id: 'os-q5',
            domainSlug: 'foundation-dbms-os',
            chapterId: 'os-processes-deadlocks-memory',
            difficulty: 'Foundational',
            prompt: 'How does an OS prevent **Starvation** of low-priority processes in Priority Scheduling?',
            options: [
              'By deleting low-priority processes after 5 seconds',
              'By using Aging—gradually increasing a waiting process’s priority over time',
              'By disabling Virtual Memory',
              'By switching to Non-Preemptive FCFS permanently',
            ],
            correctIndex: 1,
            rationale:
              'Aging ensures that every waiting process eventually rises to the highest priority and gets scheduled.',
          },
          {
            id: 'os-q6',
            domainSlug: 'foundation-dbms-os',
            chapterId: 'os-processes-deadlocks-memory',
            difficulty: 'Applied',
            prompt: 'What is the role of the **TLB (Translation Lookaside Buffer)** in Virtual Memory?',
            options: [
              'It stores deleted files before emptying the recycle bin',
              'It is a fast hardware cache of recent Virtual-Page-to-Physical-Frame mappings to avoid slow RAM page-table walks',
              'It schedules threads across CPU cores',
              'It encrypts swap space on SSDs',
            ],
            correctIndex: 1,
            rationale:
              'Without the TLB, every memory instruction would require extra RAM reads to traverse the page table; a TLB hit resolves the physical address in ~1 CPU cycle.',
          },
          {
            id: 'os-q7',
            domainSlug: 'foundation-dbms-os',
            chapterId: 'os-processes-deadlocks-memory',
            difficulty: 'System Design',
            prompt: 'Which synchronization primitive is the best fit to restrict a service to at most 8 simultaneous database connections across 50 worker threads?',
            options: [
              'A single Mutex lock',
              'A Counting Semaphore initialized to 8',
              'Disabling CPU preemption',
              'Using volatile on a boolean flag',
            ],
            correctIndex: 1,
            rationale:
              'A Mutex allows only 1 thread at a time, whereas a Counting Semaphore initialized to 8 hands out up to 8 concurrent permits and blocks the 9th thread until one finishes.',
          },
        ],
        vivaPrompts: [
          {
            id: 'os-v1',
            question: 'Why is switching between two threads faster than switching between two processes?',
            modelAnswer:
              'Threads within the same process share the same virtual address space and page table. A thread context switch only saves/restores CPU registers, stack pointer, and program counter, whereas a process context switch also changes the memory page table and flushes/invalidates TLB entries.',
            likelyFollowUp: 'What happens if one thread divides by zero or segfaults—do the other threads survive?',
          },
          {
            id: 'os-v2',
            question: 'Differentiate between a Mutex and a Semaphore with a real backend example.',
            modelAnswer:
              'A Mutex is a binary lock with strict ownership—only the thread that acquired it can release it—used to guard a critical section like updating an account balance. A Semaphore is a permit counter without ownership, ideal for capping a resource pool (e.g., max 10 concurrent DB connections) or signaling between Producer and Consumer threads.',
            likelyFollowUp: 'What is Priority Inversion, and how does Priority Inheritance fix it?',
          },
          {
            id: 'os-v3',
            question: 'Explain Virtual Memory and Paging in simple terms.',
            modelAnswer:
              'Virtual Memory gives each process its own private address range starting at 0, even if physical RAM is smaller or fragmented. The OS divides virtual memory into fixed 4 KB pages and physical RAM into 4 KB frames, translating addresses via the Page Table (accelerated by the hardware TLB) and loading missing pages on demand during a Page Fault.',
            likelyFollowUp: 'What is Belady’s Anomaly, and which page replacement algorithm avoids it?',
          },
          {
            id: 'os-v4',
            question: 'What is the Convoy Effect in CPU scheduling?',
            modelAnswer:
              'In non-preemptive FCFS scheduling, if one long CPU-bound job arrives first, dozens of short I/O-bound jobs pile up waiting behind it—hurting average waiting time and responsiveness. Preemptive Round Robin or SJF fixes this.',
            likelyFollowUp: 'What happens if the Round Robin time quantum is set too small vs. too large?',
          },
          {
            id: 'os-v5',
            question: 'What is the difference between a User-Level crash and a Kernel Panic, or User Mode vs. Kernel Mode?',
            modelAnswer:
              'CPUs enforce hardware privilege rings: application code runs in restricted User Mode and cannot directly touch disk, network cards, or other processes’ RAM. To perform I/O or allocate memory, the app issues a System Call (read, open, fork), trapping cleanly into privileged Kernel Mode.',
            likelyFollowUp: 'Why are system calls more expensive than ordinary function calls?',
          },
        ],
        flashcards: [
          {
            id: 'os-f1',
            front: 'What Threads Share vs. Keep Private',
            back: 'Shared: Code, Heap, Globals, Open Files. Private: Call Stack, CPU Registers, Program Counter.',
            interviewTip: 'This is the #1 fastest way to prove you genuinely understand threads.',
          },
          {
            id: 'os-f2',
            front: 'The 4 Coffman Deadlock Conditions',
            back: '1. Mutual Exclusion · 2. Hold & Wait · 3. No Preemption · 4. Circular Wait. Break ANY ONE to prevent deadlock.',
            interviewTip: 'Global lock ordering breaks #4 (Circular Wait) cleanly in backend code.',
          },
          {
            id: 'os-f3',
            front: 'Mutex vs. Semaphore',
            back: 'Mutex = exclusive lock with ownership (1 thread). Semaphore = counting permits & signaling (N threads, no ownership).',
            interviewTip: 'Never say "a mutex is just a binary semaphore"—ownership is the key difference.',
          },
          {
            id: 'os-f4',
            front: 'Thrashing & Belady’s Anomaly',
            back: 'Thrashing = working set > RAM → endless page faults. Belady’s Anomaly = giving FIFO MORE frames paradoxically causes MORE page faults (LRU avoids it).',
            interviewTip: 'Connect LRU page replacement directly to the LRU Cache DSA problem.',
          },
          {
            id: 'os-f5',
            front: 'User Mode vs. Kernel Mode',
            back: 'Apps run in restricted User Mode; Hardware/IO/Memory allocation require a System Call trap into privileged Kernel Mode.',
            interviewTip: 'Explains why excessive tiny read() syscalls are slow—always buffer I/O!',
          },
        ],
      },
    ],
  },
];
