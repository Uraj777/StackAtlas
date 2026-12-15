import { BookChapter } from '../core/models';

export const FOUNDATION_PY_EXTRA_CHAPTERS: BookChapter[] = [
  {
    id: 'python-collections-exceptions-pytest',
    number: '04',
    title: 'Python Data Structures, collections, Exceptions, File I/O & pytest',
    estimatedMinutes: 70,
    mentalModel:
      'Picking the right built-in container turns an O(N^2) TLE solution into a 15-millisecond O(N) pass—while clean exception handling, pathlib file safety, and pytest fixtures make your backend code production-grade.',
    interviewerFocus:
      'Big-O complexities of list vs. deque vs. dict vs. set vs. heapq, Counter and defaultdict idioms, try/except/else/finally semantics, custom exceptions, context managers, and pytest parametrize + monkeypatch mocking.',
    plainEnglishGuide: {
      whyItMatters:
        'In online coding assessments (HackerRank, Codility, CoCubes) and technical interviews, freshers lose easy points by using list.pop(0) in BFS or checking membership in a list inside a loop. On the job, clean exception boundaries and pytest suites are what reviewers inspect on your very first PR.',
      everydayAnalogyTitle: 'Choosing the Right Toolbox Compartment',
      everydayAnalogy:
        'A Python list is a shelf of numbered boxes—grabbing box #5 or adding to the right end is instant, but sliding every box left after removing box #0 takes forever. A deque is a double-ended train tunnel (instant at both ends), a dict/set is an alphabetical index tab (instant lookup), and heapq is an emergency triage desk where the highest-priority patient always sits on top.',
      glossary: [
        {
          term: 'collections.deque',
          plainMeaning:
            'A doubly-linked block queue supporting O(1) append/pop on BOTH ends—mandatory for Breadth-First Search (BFS) and sliding-window queues.',
        },
        {
          term: 'collections.Counter & defaultdict',
          plainMeaning:
            'Counter counts item frequencies in one line and exposes most_common(k); defaultdict auto-creates missing keys (like empty lists) without KeyError boilerplate.',
        },
        {
          term: 'heapq (Min-Heap)',
          plainMeaning:
            'Python’s binary min-heap module with O(log N) heappush/heappop and O(1) peek at heap[0]. Negate numbers (-x) to simulate a Max-Heap.',
        },
        {
          term: 'try / except / else / finally',
          plainMeaning:
            'else runs ONLY when no exception occurred inside try (keeping try blocks tiny); finally ALWAYS runs—even after a return or exception—to release files and locks.',
        },
        {
          term: 'pytest Fixture & @pytest.mark.parametrize',
          plainMeaning:
            'Fixtures inject fresh reusable test data or temporary directories (tmp_path) into tests; parametrize runs one test function across 10 input/output cases cleanly.',
        },
      ],
    },
    conceptVisual: {
      kind: 'py-collections-complexity',
      title: 'Python Built-In Containers & collections Time-Complexity Map',
      caption:
        'Side-by-side comparison of list, deque, dict/set/Counter, and heapq so you pick the O(1) or O(log N) structure automatically during coding rounds.',
      keyTakeawayCallout:
        'Use list as a Stack (append/pop), collections.deque as a Queue (append/popleft), set/dict for O(1) lookup, and heapq for Top-K / Dijkstra.',
    },
    diagram: {
      id: 'py-collections-bench',
      title: 'Container Complexity Lab: list Scan/pop(0) vs. set & deque',
      subtitle: 'Scale record count to watch O(N^2) list traps diverge from O(1) hash/deque operations.',
      modes: [
        {
          label: 'Naive list (x in list / pop(0))',
          description: 'Shifts or scans the whole array on every loop iteration — degrades to O(N^2).',
        },
        {
          label: 'set Lookup & deque.popleft()',
          description: 'Constant O(1) average lookup and queue dequeue keep latency flat at scale.',
        },
      ],
      slider: {
        label: 'Records processed',
        unit: 'items',
        min: 1000,
        max: 50000,
        step: 2000,
        defaultValue: 15000,
      },
      nodes: [
        { id: 'in', label: 'Raw Stream', sublabel: 'JSON / Logs', x: 32, y: 84, width: 148, height: 64, kind: 'client' },
        { id: 'ds', label: 'Container Choice', sublabel: 'set / deque / heap', x: 246, y: 84, width: 168, height: 64, kind: 'compute' },
        { id: 'err', label: 'Exception Guard', sublabel: 'try / else / finally', x: 476, y: 84, width: 164, height: 64, kind: 'security' },
        { id: 'test', label: 'pytest Suite', sublabel: 'Fixtures & Mocks', x: 696, y: 84, width: 136, height: 64, kind: 'service' },
      ],
      edges: [
        { id: 'pc1', from: 'in', to: 'ds', label: 'parse O(1)', activeInSteps: [0, 1] },
        { id: 'pc2', from: 'ds', to: 'err', label: 'validate', activeInSteps: [1, 2] },
        { id: 'pc3', from: 'err', to: 'test', label: 'assert', activeInSteps: [2, 3] },
      ],
      steps: [
        {
          title: '1. Stream Input Safely with pathlib & Context Managers',
          summary: 'Open UTF-8 files with with Path(file).open(encoding="utf-8") so descriptors never leak on errors.',
          activeNodeIds: ['in'],
          highlightMetricNote: 'Always specify encoding="utf-8" for cross-OS portability between Windows and Linux.',
        },
        {
          title: '2. Choose O(1) / O(log N) Containers',
          summary: 'Index seen IDs in a set, count events with Counter, run queues with deque, and extract Top-K with heapq.',
          activeNodeIds: ['in', 'ds'],
          highlightMetricNote: 'Python 3.7+ dicts guarantee insertion order, making OrderedDict rarely needed.',
        },
        {
          title: '3. Catch Specific Exceptions Only',
          summary: 'Catch ValueError or FileNotFoundError explicitly—never write bare except: which silently swallows KeyboardInterrupt and real bugs.',
          activeNodeIds: ['ds', 'err'],
          highlightMetricNote: 'Chain exceptions with raise DomainError("...") from exc to preserve the root traceback.',
        },
        {
          title: '4. Lock Behavior with pytest & tmp_path',
          summary: 'Write fast parametrized unit tests using tmp_path for isolated file tests and monkeypatch for external API calls.',
          activeNodeIds: ['err', 'test'],
          highlightMetricNote: 'Tests that touch real external APIs or production files are flaky—always isolate them.',
        },
      ],
    },
    concepts: [
      {
        heading: 'Container Time-Complexity Cheat Sheet (Zero TLE in Assessments)',
        body: 'Knowing exact Big-O costs of Python containers prevents accidental quadratic slowdowns in both DSA assessments and backend services.',
        steps: [
          'list: index a[i], append(), pop() are O(1). insert(0, x), pop(0), and x in a are O(N) because elements shift in contiguous memory.',
          'collections.deque: append(), appendleft(), pop(), popleft() are all O(1)—always use deque for BFS queues and sliding windows.',
          'dict and set: key lookup, insert, and delete are O(1) average via open-addressed hash tables.',
          'heapq: heappush() and heappop() are O(log N); heapify(arr) builds a heap in linear O(N) time (faster than N pushes).',
        ],
        realWorldExample:
          'Finding the top 5 slowest API endpoints out of 1,000,000 request logs uses heapq.nlargest(5, items) in O(N log 5) instead of sorting all 1M records.',
        keyTakeaway:
          'Never call list.pop(0) or x in big_list inside a loop; switch to deque and set.',
      },
      {
        heading: 'Mastering Counter, defaultdict & Sorting with Custom Keys',
        body: 'Python’s standard library turns 20-line verbose loops into 2 readable, bug-free lines that interviewers love seeing.',
        steps: [
          'Counter(words).most_common(3) immediately gives the top 3 frequent items without manual dict initialization.',
          'defaultdict(list) groups items cleanly: groups[dept].append(emp) never raises KeyError.',
          'list.sort(key=lambda u: (-u.score, u.name)) sorts in-place using Timsort (O(N log N), stable), while sorted() returns a brand-new list without mutating the input.',
        ],
        realWorldExample:
          'Grouping anagrams in DSA (Must-75) takes 4 lines with defaultdict(list) keyed by tuple(sorted(word)) or a 26-int character count tuple.',
        keyTakeaway:
          'Timsort is stable—use tuple keys like (-score, name) to express multi-column tie-breaking cleanly.',
      },
      {
        heading: 'Exception Handling Discipline: Specific Catches, Custom Errors & Chaining',
        body: 'Sloppy try/except blocks hide production bugs and waste hours of debugging. Treat exceptions as explicit contracts between layers.',
        steps: [
          'Catch the narrowest exception class possible (KeyError, ValueError, TimeoutError)—never bare except: or overly broad except Exception: that hides NameError/TypeError.',
          'Use the else block for code that should run ONLY when try succeeds, keeping the try block focused on the exact risky line.',
          'Create domain-specific subclasses like class InsufficientStockError(Exception): so FastAPI/Flask error handlers map them directly to HTTP 409 Conflict.',
          'Always re-raise with raise ServiceError("DB failed") from exc so stack traces keep the original root cause.',
        ],
        realWorldExample:
          'In myMentor, catching httpx.TimeoutException explicitly lets the service return a clean 504 Gateway Timeout message instead of crashing with an unhandled 500 traceback.',
        keyTakeaway:
          'Keep try blocks tiny, catch specific exceptions, clean up in finally, and chain with raise ... from exc.',
      },
      {
        heading: 'Safe File, Path & JSON Handling with pathlib',
        body: 'Old os.path.join strings break silently across Windows backslashes and Linux forward slashes. Modern Python standardizes on pathlib.Path and context managers.',
        steps: [
          'Build paths cleanly with the / operator: config_path = Path("data") / "jobs.json".',
          'Always wrap file access in with path.open("r", encoding="utf-8") as f: so files flush and close automatically even on exceptions.',
          'Know json.loads/dumps (strings) vs. json.load/dump (file objects), and use json.dumps(obj, indent=2, default=str) when serializing dates safely.',
        ],
        realWorldExample:
          'Reading a user-uploaded CSV in a Flask service with csv.DictReader inside a with block streams row-by-row without keeping the entire file in memory.',
        keyTakeaway:
          'Prefer pathlib.Path + with open(..., encoding="utf-8") over raw string concatenation and manual f.close().',
      },
      {
        heading: 'Production Testing with pytest: Fixtures, Parametrize & Mocking',
        body: 'Interviewers increasingly ask "How would you test this function?" Mentioning pytest fixtures, edge-case parametrization, and mocking external APIs sets you far ahead of typical freshers.',
        steps: [
          'Write plain assert statements—pytest inspects failures automatically with rich diffs.',
          'Use @pytest.mark.parametrize("raw,expected", [...]) to test empty inputs, boundary values, and malformed strings without copy-pasting 6 test functions.',
          'Use pytest’s built-in tmp_path fixture to test file read/write code in an auto-cleaned temporary folder.',
          'Use monkeypatch or unittest.mock.patch to replace real HTTP calls (like Gemini API or payment gateways) so tests run offline in milliseconds.',
        ],
        realWorldExample:
          'Testing a retry decorator by monkeypatching time.sleep to a no-op makes a 3-attempt backoff test finish in 0.002 seconds instead of 6 seconds.',
        keyTakeaway:
          'Good unit tests are FAST, deterministic, isolated from external networks, and explicitly test failure paths with pytest.raises().',
      },
    ],
    workedExample: {
      title: 'Refactoring a Slow O(N^2) Log Deduplicator Into O(N) With Unit Tests',
      scenario:
        'A fresher wrote a script that reads 100,000 API log lines, checks if user_id not in seen_list, removes items via queue.pop(0), and catches bare except: pass. Interviewer asks you to diagnose all 3 bugs and fix them.',
      steps: [
        {
          stepTitle: 'Step 1: Eliminate the Two O(N^2) Container Traps',
          detail: 'Replace seen_list = [] with seen_ids = set() (O(1) membership) and replace queue = [] + queue.pop(0) with collections.deque() + queue.popleft() (O(1) dequeue).',
        },
        {
          stepTitle: 'Step 2: Fix Silent Exception Swallowing',
          detail: 'Replace bare except: pass with except json.JSONDecodeError: malformed_count += 1 so corrupted JSON lines are counted cleanly while real code bugs still surface loudly.',
        },
        {
          stepTitle: 'Step 3: Add a Top-3 Error Summary + pytest Test',
          detail: 'Track error endpoints in Counter() and call errors.most_common(3). Write a pytest function using tmp_path writing 3 valid + 1 broken JSON line and asserting exact counts.',
        },
      ],
      finalAnswer:
        'Runtime drops from ~22 seconds to under 0.12 seconds, corrupted lines are tracked explicitly instead of silently ignored, and a deterministic tmp_path test locks down the fix.',
    },
    miniProject: {
      title: 'API Log Analyzer & Parametrized pytest Suite',
      estimatedMinutes: 40,
      goal:
        'Build a streaming JSON-lines API log analyzer using pathlib, Counter, deque (for rolling 5-minute error windows), custom exceptions, and a 6-case pytest test suite.',
      architectureSteps: [
        'Write parse_log_file(path: Path) yielding parsed dicts while counting malformed JSON lines via explicit json.JSONDecodeError handling.',
        'Compute Top-5 slowest endpoints using heapq.nlargest and status-code distribution using collections.Counter.',
        'Maintain a bounded collections.deque(maxlen=100) capturing the latest 100 failed requests without unbounded memory growth.',
        'Write pytest tests using tmp_path, @pytest.mark.parametrize, and pytest.raises(FileNotFoundError).',
      ],
      deliverables: [
        'O(N) streaming log analyzer with zero bare except clauses.',
        'Passing pytest suite testing normal logs, empty files, corrupted JSON, and missing paths.',
      ],
    },
    comparisonTitle: 'Python Standard Data Structures Decision Table',
    comparisonHeaders: ['Container', 'Key Complexities', 'Interview Selection Rule'],
    comparisonRows: [
      {
        dimension: 'list vs. deque',
        optionA: 'list: O(1) end ops, O(N) front pop(0)',
        optionB: 'deque: O(1) BOTH ends, O(N) random middle index',
        interviewRule: 'Use list for stacks & indexing; deque for BFS queues & sliding windows.',
      },
      {
        dimension: 'list vs. set Membership',
        optionA: 'x in list: O(N) linear scan',
        optionB: 'x in set: O(1) average hash lookup',
        interviewRule: 'Convert lookup lists to a set before any loop.',
      },
      {
        dimension: 'sorted() vs. heapq.nlargest()',
        optionA: 'sorted(arr): O(N log N) full sort',
        optionB: 'heapq.nlargest(k, arr): O(N log k)',
        interviewRule: 'Use heapq when k is tiny compared to N (Top 5 of 1M).',
      },
      {
        dimension: 'try/else vs. try/finally',
        optionA: 'else: runs ONLY if try raised zero exceptions',
        optionB: 'finally: ALWAYS runs (even after return/raise)',
        interviewRule: 'Put cleanup in finally (or use a with context manager).',
      },
    ],
    codeBlueprint: {
      title: 'Idiomatic collections + Clean Exceptions + pytest tmp_path Test',
      language: 'python',
      snippet: `from collections import Counter, deque
from pathlib import Path
import json

class LogFormatError(Exception):
    """Raised when a required log field is missing."""

def top_error_routes(log_path: Path, limit: int = 3) -> list[tuple[str, int]]:
    counts: Counter[str] = Counter()
    recent_5xx: deque[str] = deque(maxlen=50)
    with log_path.open("r", encoding="utf-8") as handle:
        for line in handle:
            try:
                entry = json.loads(line)
            except json.JSONDecodeError:
                continue
            if "path" not in entry or "status" not in entry:
                raise LogFormatError("Missing path or status")
            if entry["status"] >= 500:
                counts[entry["path"]] += 1
                recent_5xx.append(entry["path"])
    return counts.most_common(limit)

# pytest verification using built-in tmp_path fixture
def test_top_error_routes(tmp_path: Path) -> None:
    sample = tmp_path / "app.jsonl"
    sample.write_text('{"path":"/pay","status":500}\\n{"path":"/pay","status":502}\\n', encoding="utf-8")
    assert top_error_routes(sample, limit=1) == [("/pay", 2)]`,
      explanation:
        'Combines Counter, bounded deque, UTF-8 pathlib context manager, custom exception, and an isolated pytest test in 25 lines.',
    },
    pitfalls: [
      'Using list.pop(0) inside a BFS queue loop—causes O(N^2) Time Limit Exceeded on large graphs.',
      'Writing bare except: pass, which swallows real bugs and even Ctrl+C KeyboardInterrupt.',
      'Forgetting that heapq in Python is a MIN-heap—to build a Max-Heap, push negated values (-val) and negate again on pop.',
      'Sorting a list with arr = arr.sort()—list.sort() sorts in-place and returns None! Use sorted(arr) to return a new list.',
    ],
    quiz: [
      {
        id: 'py-col-q1',
        domainSlug: 'foundation-python-oop',
        chapterId: 'python-collections-exceptions-pytest',
        difficulty: 'Foundational',
        prompt: 'What is the time complexity of removing the first element via my_list.pop(0) versus my_deque.popleft() on 100,000 items?',
        options: [
          'Both are O(1)',
          'list.pop(0) is O(N) because every remaining element shifts left; deque.popleft() is O(1)',
          'list.pop(0) is O(log N) and deque.popleft() is O(N)',
          'Both are O(N log N)',
        ],
        correctIndex: 1,
        rationale:
          'Python lists are contiguous arrays so removing index 0 shifts N-1 pointers; collections.deque removes from either end in O(1).',
      },
      {
        id: 'py-col-q2',
        domainSlug: 'foundation-python-oop',
        chapterId: 'python-collections-exceptions-pytest',
        difficulty: 'Foundational',
        prompt: 'What does nums = [3, 1, 2]; result = nums.sort() assign to result?',
        options: [
          '[1, 2, 3]',
          'None, because list.sort() mutates the list in-place and returns None',
          '[3, 2, 1]',
          'Raises TypeError',
        ],
        correctIndex: 1,
        rationale:
          'Use sorted(nums) when you want a new sorted list returned; list.sort() always returns None by Python convention for in-place mutators.',
      },
      {
        id: 'py-col-q3',
        domainSlug: 'foundation-python-oop',
        chapterId: 'python-collections-exceptions-pytest',
        difficulty: 'Applied',
        prompt: 'When does the else clause of a Python try / except / else / finally block execute?',
        options: [
          'Only when an exception was caught',
          'Always, right after finally',
          'Only when the try block completed WITHOUT raising any exception',
          'Never—Python does not support else after try',
        ],
        correctIndex: 2,
        rationale:
          'Putting post-success logic inside else prevents your except clause from accidentally catching errors thrown by follow-up code.',
      },
      {
        id: 'py-col-q4',
        domainSlug: 'foundation-python-oop',
        chapterId: 'python-collections-exceptions-pytest',
        difficulty: 'Applied',
        prompt: 'How do you implement a Max-Heap for integer priorities using Python’s standard heapq module?',
        options: [
          'Pass max_heap=True to heapq.heappush()',
          'Store negated values (-priority) on push and negate back (-val) on pop',
          'Sort the list after every insertion',
          'Use collections.deque(reverse=True)',
        ],
        correctIndex: 1,
        rationale:
          'heapq implements a binary Min-Heap; negating numeric keys makes the largest original value sit at index 0.',
      },
      {
        id: 'py-col-q5',
        domainSlug: 'foundation-python-oop',
        chapterId: 'python-collections-exceptions-pytest',
        difficulty: 'Foundational',
        prompt: 'Why is writing bare except: considered a severe anti-pattern in production Python?',
        options: [
          'It slows down loops by 10x',
          'It catches BaseException subclasses including KeyboardInterrupt and SystemExit, and silently hides real bugs',
          'It prevents finally blocks from running',
          'It is removed in Python 3.12',
        ],
        correctIndex: 1,
        rationale:
          'Always catch specific Exception subclasses (e.g., ValueError, TimeoutError) so signals and unexpected bugs are never masked.',
      },
      {
        id: 'py-col-q6',
        domainSlug: 'foundation-python-oop',
        chapterId: 'python-collections-exceptions-pytest',
        difficulty: 'Applied',
        prompt: 'What is the time complexity of converting an unsorted Python list of N numbers into a valid min-heap via heapq.heapify(arr)?',
        options: [
          'O(1)',
          'O(log N)',
          'O(N) linear time via bottom-up Floyd’s algorithm',
          'O(N^2)',
        ],
        correctIndex: 2,
        rationale:
          'Bottom-up heap construction runs in O(N), which is faster than pushing N elements one by one in O(N log N).',
      },
      {
        id: 'py-col-q7',
        domainSlug: 'foundation-python-oop',
        chapterId: 'python-collections-exceptions-pytest',
        difficulty: 'System Design',
        prompt: 'In pytest, why should file-processing unit tests request the built-in tmp_path fixture instead of writing to ./test_output.json?',
        options: [
          'tmp_path compresses JSON automatically',
          'tmp_path gives every test an isolated, auto-cleaned temporary directory so parallel tests never collide or pollute the repo',
          'pytest blocks writing to relative paths',
          'tmp_path runs tests on a remote server',
        ],
        correctIndex: 1,
        rationale:
          'Isolated temp directories guarantee deterministic, repeatable tests with zero leftover artifacts in Git.',
      },
    ],
    vivaPrompts: [
      {
        id: 'py-col-v1',
        question: 'When should you use a Python list vs. deque vs. set vs. heapq?',
        modelAnswer:
          'I use list for indexed sequences and stacks (O(1) append/pop at the end), collections.deque for FIFO queues and BFS (O(1) popleft), set or dict whenever checking membership or deduplicating (O(1) average lookup), and heapq for priority queues and Top-K problems (O(log N) push/pop).',
        likelyFollowUp: 'Why does Python’s dict preserve insertion order since Python 3.7?',
      },
      {
        id: 'py-col-v2',
        question: 'Explain the exact execution order of try, except, else, and finally.',
        modelAnswer:
          'try runs the guarded operation. If an exception matches, except handles it; if no exception happens, else runs. Finally ALWAYS executes last—even if try or except hit a return statement—making it ideal for releasing locks or closing sockets.',
        likelyFollowUp: 'Why is a with context manager usually cleaner than manual try/finally?',
      },
      {
        id: 'py-col-v3',
        question: 'How do you write clean unit tests in pytest for a function that calls an external paid API?',
        modelAnswer:
          'I never hit the real external API inside unit tests—that makes tests slow, flaky, and costly. I use pytest’s monkeypatch or unittest.mock.patch (or Dependency Injection) to inject a fake client returning canned success, timeout, and 429 rate-limit responses, plus @pytest.mark.parametrize to cover edge cases cleanly.',
        likelyFollowUp: 'What is the difference between a unit test and an integration test?',
      },
      {
        id: 'py-col-v4',
        question: 'What is the difference between json.load() and json.loads() in Python?',
        modelAnswer:
          'The "s" stands for string: json.loads() parses a JSON string in memory into a Python dict/list, whereas json.load() reads directly from an open file-like stream object.',
        likelyFollowUp: 'What happens if you try to json.dumps() a Python datetime or set object?',
      },
      {
        id: 'py-col-v5',
        question: 'How does Python’s Timsort work and why does stability matter?',
        modelAnswer:
          'Timsort is a hybrid of Merge Sort and Insertion Sort running O(N log N) worst-case and O(N) on nearly-sorted data. Because it is stable, elements with equal sort keys retain their original relative order—allowing multi-key sorting cleanly.',
        likelyFollowUp: 'What is the difference between list.sort() and sorted()?',
      },
    ],
    flashcards: [
      {
        id: 'py-col-f1',
        front: 'BFS Queue Rule in Python',
        back: 'Always use collections.deque() with popleft() (O(1)), NEVER list.pop(0) (O(N)).',
        interviewTip: 'Also remember deque(maxlen=k) automatically evicts oldest items in O(1).',
      },
      {
        id: 'py-col-f2',
        front: 'list.sort() vs. sorted()',
        back: 'list.sort() mutates the list in-place and returns None. sorted(iterable) works on any iterable and returns a brand-new sorted list.',
        interviewTip: 'Never assign x = arr.sort() — x becomes None!',
      },
      {
        id: 'py-col-f3',
        front: 'Max-Heap Trick in Python',
        back: 'Python heapq is a Min-Heap only. Negate values (-x) when pushing and negate again when popping for Max-Heap behavior.',
        interviewTip: 'heapq.heapify(arr) builds a heap in O(N) time.',
      },
      {
        id: 'py-col-f4',
        front: 'Exception Chaining Syntax',
        back: 'Use raise CustomDomainError("msg") from original_exc so logs keep both the friendly domain error AND the original root stack trace.',
        interviewTip: 'Never write bare except: pass.',
      },
      {
        id: 'py-col-f5',
        front: '3 Essential pytest Tools',
        back: '1. @pytest.mark.parametrize (table-driven cases) · 2. tmp_path (isolated temp files) · 3. monkeypatch / pytest.raises (mocking & error assertions).',
        interviewTip: 'Mentioning parametrize + tmp_path signals real engineering maturity.',
      },
    ],
  },
];

export const FOUNDATION_DBMS_EXTRA_CHAPTERS: BookChapter[] = [
  {
    id: 'cn-http-dns-tcp-cors',
    number: '03',
    title: 'Computer Networks Core: DNS, TCP vs. UDP, HTTP/2, Cookies & CORS',
    estimatedMinutes: 65,
    mentalModel:
      'Every web request is a 4-stage relay race: DNS turns a domain name into an IP, TCP/TLS builds a reliable encrypted tunnel, HTTP frames your API payload, and browsers enforce Same-Origin Policy & CORS to protect users.',
    interviewerFocus:
      'What happens when you type a URL in the browser, TCP 3-way handshake vs. UDP trade-offs, HTTP/1.1 vs. HTTP/2 vs. HTTP/3, HTTP status codes (2xx/3xx/4xx/5xx), Cookie flags (HttpOnly, Secure, SameSite), and why CORS blocks browsers but not Postman.',
    plainEnglishGuide: {
      whyItMatters:
        'Whether you interview for Backend, Full Stack, Cloud, or Network Support at 4–7 LPA, "What happens when you type google.com and press Enter?" and "Why did my React frontend get a CORS error when Postman worked?" are guaranteed interview favorites.',
      everydayAnalogyTitle: 'Phonebook + Certified Mail + Building Security Desk',
      everydayAnalogy:
        'DNS is your phonebook turning "storebook.in" into a street address (IP). TCP is certified registered mail with delivery receipts and numbered boxes (reliable, ordered); UDP is tossing postcards fast without waiting for receipts (live video/gaming). CORS is a building lobby guard verifying whether an outside website is allowed to read your private response.',
      glossary: [
        {
          term: 'DNS Resolution Chain',
          plainMeaning:
            'Browser Cache → OS Cache → Recursive Resolver (ISP/8.8.8.8) → Root Server → TLD (.com/.in) → Authoritative Nameserver returning the IP (A/AAAA record).',
        },
        {
          term: 'TCP vs. UDP',
          plainMeaning:
            'TCP is connection-oriented (SYN, SYN-ACK, ACK), ordered, and retransmits lost packets (HTTP, SQL). UDP is connectionless with minimal overhead (DNS, WebRTC video, QUIC/HTTP3).',
        },
        {
          term: 'HTTP/1.1 vs. HTTP/2 vs. HTTP/3',
          plainMeaning:
            'HTTP/1.1 sends one text request per TCP socket at a time; HTTP/2 multiplexes many binary streams on ONE TCP connection; HTTP/3 moves to QUIC over UDP to kill TCP head-of-line blocking.',
        },
        {
          term: 'CORS (Cross-Origin Resource Sharing)',
          plainMeaning:
            'A browser security rule blocking JS on origin A (https://app.com) from reading API responses from origin B (https://api.com) unless the server explicitly responds with Access-Control-Allow-Origin.',
        },
        {
          term: 'Cookie Security Flags',
          plainMeaning:
            'HttpOnly blocks JavaScript document.cookie (stops XSS theft); Secure sends cookies over HTTPS only; SameSite=Lax/Strict stops cross-site CSRF.',
        },
      ],
    },
    conceptVisual: {
      kind: 'http-dns-cors',
      title: 'What Happens When You Type a URL: DNS → TCP/TLS → CORS → HTTP/2',
      caption:
        'End-to-end network lifecycle from browser address bar to encrypted multiplexed API response and browser CORS enforcement.',
      keyTakeawayCallout:
        'CORS is enforced strictly by the Browser (not curl or Postman) and is fixed on the SERVER via Access-Control-Allow-* headers—never by disabling browser security.',
    },
    diagram: {
      id: 'cn-http-cors',
      title: 'HTTP/1.1 Connection Pool vs. HTTP/2 Multiplexing Simulator',
      subtitle: 'Increase page assets to compare HTTP/1.1 6-socket head-of-line blocking against HTTP/2 single-socket multiplexing.',
      modes: [
        {
          label: 'HTTP/1.1 (Up to 6 TCP Sockets)',
          description: 'Text protocol limited to 6 concurrent connections per domain; slow responses block queued assets.',
        },
        {
          label: 'HTTP/2 (Single Multiplexed Socket)',
          description: 'Binary framing interleaves dozens of concurrent streams over 1 TLS connection with HPACK compression.',
        },
      ],
      slider: {
        label: 'Assets & API calls fetched',
        unit: 'reqs',
        min: 4,
        max: 40,
        step: 2,
        defaultValue: 16,
      },
      nodes: [
        { id: 'dns', label: 'DNS Resolver', sublabel: 'A / AAAA / CNAME', x: 30, y: 84, width: 148, height: 64, kind: 'service' },
        { id: 'tcp', label: 'TCP + TLS 1.3', sublabel: '3-Way + 1-RTT', x: 244, y: 84, width: 158, height: 64, kind: 'security' },
        { id: 'cors', label: 'CORS & Auth', sublabel: 'OPTIONS Preflight', x: 468, y: 84, width: 160, height: 64, kind: 'layer' },
        { id: 'api', label: 'HTTP/2 Server', sublabel: 'JSON + Cookies', x: 690, y: 84, width: 142, height: 64, kind: 'compute' },
      ],
      edges: [
        { id: 'cn1', from: 'dns', to: 'tcp', label: 'IP addr', activeInSteps: [0, 1] },
        { id: 'cn2', from: 'tcp', to: 'cors', label: 'TLS pipe', activeInSteps: [1, 2] },
        { id: 'cn3', from: 'cors', to: 'api', label: 'multiplex', activeInSteps: [2, 3] },
      ],
      steps: [
        {
          title: '1. Hierarchical DNS Resolution',
          summary: 'The browser checks local caches first; on a miss, the recursive resolver walks Root → TLD → Authoritative server and caches the IP for its TTL.',
          activeNodeIds: ['dns'],
          highlightMetricNote: 'DNS normally runs over UDP port 53 for speed (falls back to TCP for large records/DNSSEC).',
        },
        {
          title: '2. TCP 3-Way Handshake + TLS 1.3',
          summary: 'Client and server synchronize sequence numbers (SYN → SYN-ACK → ACK), then complete a 1-RTT TLS 1.3 handshake to negotiate AES-GCM encryption.',
          activeNodeIds: ['dns', 'tcp'],
          highlightMetricNote: 'TCP flow control (sliding window) protects slow receivers; congestion control protects routers.',
        },
        {
          title: '3. Browser CORS Preflight (OPTIONS)',
          summary: 'When React sends Authorization headers or JSON POST to another origin, the browser first sends an OPTIONS request asking the server for permission.',
          activeNodeIds: ['tcp', 'cors'],
          highlightMetricNote: 'Never combine Access-Control-Allow-Origin: * with Access-Control-Allow-Credentials: true — browsers reject it!',
        },
        {
          title: '4. HTTP/2 Response & Status Semantics',
          summary: 'The server returns semantic status codes (200/201/400/401/403/404/429/500) and HttpOnly/Secure/SameSite cookies cleanly.',
          activeNodeIds: ['cors', 'api'],
          highlightMetricNote: 'HTTP is stateless—sessions persist via signed Cookies or Bearer JWT headers on every request.',
        },
      ],
    },
    concepts: [
      {
        heading: 'The 60-Second Answer to "What Happens When You Type a URL?"',
        body: 'Interviewers love this open-ended question because it tests how clearly you connect DNS, TCP/IP, TLS, HTTP, and browser rendering into one coherent story.',
        steps: [
          '1. DNS Lookup: Browser cache → OS /etc/hosts → Recursive Resolver → Root → TLD → Authoritative server returns the server IP (e.g., 142.250.x.x).',
          '2. TCP 3-Way Handshake: Client sends SYN, server replies SYN-ACK, client replies ACK—establishing a reliable byte stream.',
          '3. TLS 1.3 Handshake: Client & server verify the server’s X.509 SSL certificate and exchange ephemeral ECDHE session keys in 1 RTT.',
          '4. HTTP Request & Response: Browser sends GET / HTTP/2; load balancer routes to a backend app server returning HTML/JSON + status 200 OK.',
          '5. Browser Rendering: Parses HTML into DOM, CSS into CSSOM, combines into Render Tree, runs Layout & Paint, and executes JS.',
        ],
        realWorldExample:
          'Knowing every hop lets you diagnose whether a slow page is caused by high DNS lookup time, slow TLS handshake, slow backend TTFB, or bloated frontend JS.',
        keyTakeaway:
          'Memorize the 5-step sequence: DNS → TCP 3-Way → TLS 1.3 → HTTP/2 Request → DOM/Render Paint.',
      },
      {
        heading: 'TCP vs. UDP & Why Both Exist',
        body: 'TCP and UDP sit at Transport Layer 4 on top of IP (Layer 3). Choosing between them is a classic latency vs. reliability trade-off.',
        steps: [
          'TCP: Connection-oriented (3-way handshake, 4-way FIN teardown), guarantees in-order byte delivery via sequence numbers/ACKs, automatic retransmission, flow control, and congestion control. Used by HTTP/1.1, HTTP/2, PostgreSQL, SSH.',
          'UDP: Connectionless fire-and-forget datagrams with an 8-byte header (vs. TCP’s 20+ bytes). Zero handshake delay, no head-of-line retries. Used by DNS lookups, Zoom/WebRTC video calls, online gaming, and QUIC/HTTP/3.',
        ],
        realWorldExample:
          'In a live Zoom call, retransmitting a 200ms-old dropped audio packet (TCP) makes speech stutter—UDP drops the stale frame cleanly so live audio stays crisp.',
        keyTakeaway:
          'TCP prioritizes zero data loss and order; UDP prioritizes real-time low latency.',
      },
      {
        heading: 'HTTP Methods, Idempotency & Status Code Mastery',
        body: 'Backend APIs communicate intent strictly through HTTP verbs and status codes—not by returning HTTP 200 with {"error": true}.',
        steps: [
          'Safe & Idempotent: GET (read-only), HEAD, OPTIONS.',
          'Idempotent (repeating N times leaves same server state): PUT (full replace), DELETE.',
          'Non-Idempotent by default: POST (creates a new resource each call unless guarded by an Idempotency-Key), PATCH.',
          'Status Code Families: 2xx Success (200 OK, 201 Created, 204 No Content), 3xx Redirect (301 Permanent, 302 Temporary, 304 Not Modified), 4xx Client Error (400 Bad Request, 401 Unauthenticated, 403 Forbidden, 404 Not Found, 409 Conflict, 422 Validation Error, 429 Too Many Requests), 5xx Server Error (500 Internal, 502 Bad Gateway, 503 Unavailable, 504 Gateway Timeout).',
        ],
        realWorldExample:
          'Returning 409 Conflict when registering an already-taken email (instead of 500 Internal Server Error) keeps error monitoring alerts clean and helps the React UI show a helpful message.',
        keyTakeaway:
          '401 = Who are you? (login needed). 403 = I know who you are, and you are NOT allowed.',
      },
      {
        heading: 'CORS & Same-Origin Policy Explained Simply (Fixing React + Backend Errors)',
        body: 'Two URLs share the same Origin ONLY if all three match: Protocol (https) + Domain (mymentor.app) + Port (443). When React on localhost:5173 calls FastAPI/Spring Boot on localhost:8000, the ports differ—triggering Cross-Origin rules.',
        steps: [
          'Why Postman works while Chrome fails: CORS is a protection enforced ONLY by web browsers to stop malicious websites from silently calling your logged-in bank API.',
          'Preflight OPTIONS: Requests with JSON Content-Type or Authorization headers trigger an automatic OPTIONS preflight asking the server which origins, methods, and headers are allowed.',
          'Server Fix: Configure CORSMiddleware (FastAPI) or CorsConfigurationSource (Spring) with an explicit allowlist (e.g., ["https://mymentor.vercel.app"]), NEVER "*" when allow_credentials=True.',
        ],
        realWorldExample:
          'When deploying myMentor frontend on Vercel and FastAPI backend on Render, adding the exact Vercel URL to FastAPI CORSMiddleware fixes CORS errors immediately.',
        keyTakeaway:
          'CORS protects users inside browsers; always fix it with an explicit origin allowlist on the backend.',
      },
      {
        heading: 'Cookies vs. Sessions vs. LocalStorage Security',
        body: 'Because HTTP is stateless, browsers carry identity on every request using either Cookies or Authorization headers.',
        steps: [
          'HttpOnly Cookie: Cannot be read by document.cookie in JavaScript—completely shields session/refresh tokens from XSS script theft.',
          'Secure Flag: Browser sends the cookie ONLY over encrypted HTTPS connections.',
          'SameSite=Lax (or Strict): Blocks cross-site third-party forms from silently attaching your cookie, neutralizing most CSRF attacks.',
          'localStorage: Convenient for non-sensitive UI preferences (dark mode, sidebar state), NEVER safe for long-lived auth refresh tokens if any XSS exists.',
        ],
        realWorldExample:
          'Store UI theme preferences in localStorage, short-lived access tokens in memory, and refresh tokens in HttpOnly + Secure + SameSite=Lax cookies.',
        keyTakeaway:
          'HttpOnly defeats XSS token theft; SameSite defeats CSRF; Secure enforces HTTPS.',
      },
    ],
    workedExample: {
      title: 'Debugging a Production React → FastAPI CORS + 401 Preflight Outage',
      scenario:
        'Your React app on https://app.storebook.in sends POST /api/orders with Authorization: Bearer <jwt> to https://api.storebook.in. Postman succeeds (201), but Chrome fails with "blocked by CORS policy: Response to preflight request doesn’t pass access control check (401)".',
      steps: [
        {
          stepTitle: 'Step 1: Spot Why Preflight Returned 401',
          detail: 'Browsers NEVER attach Authorization headers to automatic OPTIONS preflight requests. Your backend JWT Auth middleware intercepted OPTIONS before CORSMiddleware could reply 204 OK!',
        },
        {
          stepTitle: 'Step 2: Reorder Middleware & Whitelist Origin',
          detail: 'Place CORS middleware BEFORE authentication middleware (or permit HttpMethod.OPTIONS in Spring Security), and explicitly whitelist https://app.storebook.in with allowed headers ["Authorization", "Content-Type"].',
        },
        {
          stepTitle: 'Step 3: Cache Preflight With Access-Control-Max-Age',
          detail: 'Return Access-Control-Max-Age: 600 so Chrome caches the OPTIONS approval for 10 minutes instead of sending 2 requests on every API call.',
        },
      ],
      finalAnswer:
        'Allowing unauthenticated OPTIONS preflight through CORS middleware first fixes Chrome immediately while keeping POST /api/orders strictly JWT-protected.',
    },
    miniProject: {
      title: 'HTTP, DNS & CORS Diagnostic Playbook',
      estimatedMinutes: 30,
      goal:
        'Use curl, dig/nslookup, and browser DevTools Network tab to inspect live DNS records, TCP/TLS timing, HTTP/2 multiplexing, and a simulated CORS preflight exchange.',
      architectureSteps: [
        'Run curl -I -w "dns:%{time_namelookup} tcp:%{time_connect} tls:%{time_appconnect} ttfb:%{time_starttransfer}\\n" https://example.com to measure each network stage.',
        'Inspect a simulated CORS preflight using curl -X OPTIONS -H "Origin: https://frontend.local" -H "Access-Control-Request-Method: POST" against a local FastAPI or Express API.',
        'Verify response cookies set HttpOnly, Secure, and SameSite=Lax in DevTools Application tab.',
      ],
      deliverables: [
        'Documented breakdown of DNS/TCP/TLS/TTFB timings and verified CORS headers.',
      ],
    },
    comparisonTitle: 'Core Networking Protocols & Web Security Trade-offs',
    comparisonHeaders: ['Comparison', 'Characteristics', 'Interview Rule'],
    comparisonRows: [
      {
        dimension: 'TCP vs. UDP',
        optionA: 'TCP: reliable, ordered, handshake + retries',
        optionB: 'UDP: connectionless, ultra-low latency, no retries',
        interviewRule: 'TCP for APIs/DBs/files; UDP for live video, gaming, DNS, HTTP/3.',
      },
      {
        dimension: 'HTTP/1.1 vs. HTTP/2 vs. HTTP/3',
        optionA: '1.1: 1 req/socket · 2: multiplexed over 1 TCP',
        optionB: '3: QUIC over UDP (zero TCP head-of-line blocking)',
        interviewRule: 'HTTP/2 fixes HTTP HoL; HTTP/3 fixes TCP packet-loss HoL on mobile.',
      },
      {
        dimension: 'HTTP 401 vs. 403',
        optionA: '401 Unauthorized: missing/invalid identity (login)',
        optionB: '403 Forbidden: valid identity, insufficient role/permission',
        interviewRule: 'Always explain AuthN (401) vs. AuthZ (403) cleanly.',
      },
      {
        dimension: 'HttpOnly Cookie vs. localStorage',
        optionA: 'HttpOnly Cookie: invisible to JS (safe from XSS)',
        optionB: 'localStorage: readable by any JS on the page',
        interviewRule: 'Keep refresh tokens in HttpOnly Secure SameSite cookies.',
      },
    ],
    codeBlueprint: {
      title: 'Explicit Production CORS Configuration (FastAPI & Spring Boot Pattern)',
      language: 'python',
      snippet: `from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Place CORSMiddleware outermost so OPTIONS preflight never hits auth guards
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://mymentor.vercel.app",
        "http://localhost:5173",
    ],
    allow_credentials=True,          # Never pair True with allow_origins=["*"]!
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type", "Idempotency-Key"],
    max_age=600,                     # Cache preflight approval for 10 min
)`,
      explanation:
        'Shows production-safe CORS: explicit origin allowlist, credentials compatibility, exact allowed headers, and preflight caching.',
    },
    pitfalls: [
      'Setting Access-Control-Allow-Origin: * together with Access-Control-Allow-Credentials: true—browsers explicitly block this combination.',
      'Thinking CORS is a server firewall that stops hackers using curl or Python scripts—it ONLY runs inside web browsers.',
      'Blocking OPTIONS preflight requests inside JWT auth middleware, breaking every cross-origin browser request.',
      'Confusing HTTP 502 Bad Gateway (upstream server returned invalid response) with 504 Gateway Timeout (upstream timed out).',
    ],
    quiz: [
      {
        id: 'cn-q1',
        domainSlug: 'foundation-dbms-os',
        chapterId: 'cn-http-dns-tcp-cors',
        difficulty: 'Foundational',
        prompt: 'Why does a cross-origin POST request succeed in Postman yet fail with a CORS error in Google Chrome?',
        options: [
          'Postman bypasses TCP handshakes',
          'CORS and Same-Origin Policy are enforced strictly by web browsers, not CLI/API clients like Postman or curl',
          'Chrome does not support JSON POST requests',
          'Postman automatically guesses the server secret key',
        ],
        correctIndex: 1,
        rationale:
          'Browsers enforce CORS to stop malicious web pages from reading cross-origin responses using a victim’s browser session.',
      },
      {
        id: 'cn-q2',
        domainSlug: 'foundation-dbms-os',
        chapterId: 'cn-http-dns-tcp-cors',
        difficulty: 'Foundational',
        prompt: 'What is the exact sequence of packets in a TCP 3-Way Handshake?',
        options: [
          'ACK → SYN → FIN',
          'SYN → SYN-ACK → ACK',
          'GET → 200 OK → CLOSE',
          'DNS → TLS → HTTP',
        ],
        correctIndex: 1,
        rationale:
          'The client initiates with SYN, the server acknowledges and synchronizes with SYN-ACK, and the client confirms with ACK.',
      },
      {
        id: 'cn-q3',
        domainSlug: 'foundation-dbms-os',
        chapterId: 'cn-http-dns-tcp-cors',
        difficulty: 'Applied',
        prompt: 'Which cookie attribute prevents malicious injected JavaScript (XSS) from stealing a session cookie via document.cookie?',
        options: [
          'SameSite=None',
          'Max-Age=86400',
          'HttpOnly',
          'Domain=*',
        ],
        correctIndex: 2,
        rationale:
          'HttpOnly instructs the browser to include the cookie on HTTP requests while hiding it completely from JavaScript DOM APIs.',
      },
      {
        id: 'cn-q4',
        domainSlug: 'foundation-dbms-os',
        chapterId: 'cn-http-dns-tcp-cors',
        difficulty: 'Applied',
        prompt: 'How does HTTP/3 (QUIC) improve performance over HTTP/2 on lossy mobile networks?',
        options: [
          'It disables TLS encryption completely',
          'It runs over UDP with independent stream recovery so one dropped packet no longer stalls all other multiplexed streams (no TCP HoL blocking)',
          'It compresses images into WebP on routers',
          'It opens 64 parallel TCP sockets',
        ],
        correctIndex: 1,
        rationale:
          'In HTTP/2 over a single TCP connection, one lost TCP packet pauses every stream waiting for retransmission; QUIC over UDP recovers streams independently.',
      },
      {
        id: 'cn-q5',
        domainSlug: 'foundation-dbms-os',
        chapterId: 'cn-http-dns-tcp-cors',
        difficulty: 'Foundational',
        prompt: 'A logged-in regular user calls DELETE /api/admin/users/5. Which HTTP status code should the backend return?',
        options: [
          '401 Unauthorized',
          '403 Forbidden',
          '301 Moved Permanently',
          '502 Bad Gateway',
        ],
        correctIndex: 1,
        rationale:
          'The user IS authenticated (so not 401), but lacks the ADMIN role required for the endpoint → 403 Forbidden.',
      },
      {
        id: 'cn-q6',
        domainSlug: 'foundation-dbms-os',
        chapterId: 'cn-http-dns-tcp-cors',
        difficulty: 'Applied',
        prompt: 'Why is UDP preferred over TCP for live WebRTC video conferencing?',
        options: [
          'UDP guarantees 100% packet delivery in order',
          'Retransmitting stale dropped video frames adds unacceptable latency; UDP delivers real-time frames with minimal overhead',
          'TCP cannot carry binary video bytes',
          'UDP bypasses IP routing',
        ],
        correctIndex: 1,
        rationale:
          'In real-time media, late packets are useless—low latency matters more than retransmitting a 200ms-old frame.',
      },
      {
        id: 'cn-q7',
        domainSlug: 'foundation-dbms-os',
        chapterId: 'cn-http-dns-tcp-cors',
        difficulty: 'System Design',
        prompt: 'An Nginx reverse proxy forwards a request to a Python API that takes 65 seconds while Nginx’s proxy_read_timeout is 60 seconds. Which status code does Nginx return?',
        options: [
          '404 Not Found',
          '429 Too Many Requests',
          '504 Gateway Timeout',
          '304 Not Modified',
        ],
        correctIndex: 2,
        rationale:
          '504 Gateway Timeout specifically indicates the reverse proxy did not receive a timely response from the upstream backend server.',
      },
    ],
    vivaPrompts: [
      {
        id: 'cn-v1',
        question: 'Walk me through everything that happens when you type https://storebook.in into Chrome.',
        modelAnswer:
          'First, the browser resolves storebook.in to an IP via DNS (checking browser/OS caches, then recursive resolver → Root → TLD → Authoritative). Next it establishes a TCP 3-way handshake (SYN, SYN-ACK, ACK) and completes a 1-RTT TLS 1.3 handshake verifying the certificate and agreeing on AES-GCM keys. Then Chrome sends an HTTP/2 GET request, receives HTML/CSS/JS, builds the DOM/CSSOM/Render Tree, and paints the page.',
        likelyFollowUp: 'What does a 304 Not Modified response mean during repeat page visits?',
      },
      {
        id: 'cn-v2',
        question: 'Explain CORS in plain English and why OPTIONS requests happen.',
        modelAnswer:
          'Browsers enforce Same-Origin Policy so random websites cannot secretly read your private API data across different domains or ports. When my React app sends a JSON POST or Authorization header to another origin, Chrome sends an automatic OPTIONS preflight first; my backend replies with Access-Control-Allow-Origin listing my exact frontend URL, and Chrome then allows the real request.',
        likelyFollowUp: 'Why can’t you set Access-Control-Allow-Origin: * when sending HttpOnly cookies?',
      },
      {
        id: 'cn-v3',
        question: 'Compare TCP and UDP and give 2 real applications for each.',
        modelAnswer:
          'TCP is connection-oriented, ordered, and retransmits lost packets—ideal for HTTP APIs, PostgreSQL, and file transfers where every byte must arrive intact. UDP is connectionless with tiny headers and no retransmission stalls—ideal for DNS queries, live Zoom/WebRTC calls, and HTTP/3 QUIC.',
        likelyFollowUp: 'How does TCP prevent a fast sender from overwhelming a slow receiver?',
      },
      {
        id: 'cn-v4',
        question: 'What is the difference between PUT, PATCH, and POST in REST APIs?',
        modelAnswer:
          'POST creates a new resource and is not idempotent by default. PUT replaces the entire resource at a known URI and IS idempotent. PATCH applies a partial update to specific fields.',
        likelyFollowUp: 'How do you make a POST /payments endpoint safe against client retries?',
      },
      {
        id: 'cn-v5',
        question: 'Explain the three security flags you should put on an authentication cookie.',
        modelAnswer:
          'HttpOnly prevents JavaScript from reading the cookie (stopping XSS theft), Secure restricts transmission to HTTPS only, and SameSite=Lax or Strict stops cross-site third-party requests from attaching the cookie (defeating CSRF).',
        likelyFollowUp: 'What is the difference between a Session Cookie and a Persistent Cookie?',
      },
    ],
    flashcards: [
      {
        id: 'cn-f1',
        front: 'What defines an Origin?',
        back: 'Protocol + Domain + Port (e.g., https://app.com:443). Changing ANY ONE triggers Cross-Origin (CORS) checks.',
        interviewTip: 'localhost:3000 and localhost:8000 are DIFFERENT origins!',
      },
      {
        id: 'cn-f2',
        front: 'HTTP/1.1 → HTTP/2 → HTTP/3',
        back: '1.1: text, 1 req per TCP · 2: binary multiplexing on 1 TCP · 3: QUIC over UDP (eliminates TCP packet-loss head-of-line blocking).',
        interviewTip: 'Also mention HPACK header compression in HTTP/2.',
      },
      {
        id: 'cn-f3',
        front: '502 vs. 503 vs. 504',
        back: '502 Bad Gateway (invalid upstream response) · 503 Service Unavailable (overloaded/maintenance) · 504 Gateway Timeout (upstream too slow).',
        interviewTip: 'Super common in backend debugging and support interviews.',
      },
      {
        id: 'cn-f4',
        front: '3 Must-Have Cookie Flags',
        back: 'HttpOnly (blocks JS/XSS) · Secure (HTTPS only) · SameSite=Lax/Strict (blocks CSRF).',
        interviewTip: 'Always specify these in auth design answers.',
      },
      {
        id: 'cn-f5',
        front: 'DNS Record Types',
        back: 'A (IPv4) · AAAA (IPv6) · CNAME (alias to another domain) · MX (mail server) · TXT (SPF/DKIM/domain verification).',
        interviewTip: 'Remember TTL controls how long resolvers cache each record.',
      },
    ],
  },
  {
    id: 'sql-joins-ctes-windows',
    number: '04',
    title: 'Core SQL Mastery: JOINs, GROUP BY, Subqueries, CTEs & Window Functions',
    estimatedMinutes: 75,
    mentalModel:
      'SQL is declarative set math: think in table transformations—JOIN combines sets, WHERE filters rows, GROUP BY collapses buckets, CTEs name intermediate steps cleanly, and Window Functions rank or aggregate WITHOUT collapsing rows.',
    interviewerFocus:
      'INNER vs. LEFT vs. SELF JOIN, finding unmatched rows (Anti-Join), GROUP BY + HAVING pitfalls, CTEs (WITH) vs. Subqueries, ROW_NUMBER() vs. RANK() vs. DENSE_RANK(), LAG()/LEAD(), and solving the classic Nth Highest Salary & Top-3 per Department queries.',
    plainEnglishGuide: {
      whyItMatters:
        'Almost EVERY 4–7 LPA fresher interview includes at least 2 live SQL query questions—most famously "Find the 2nd highest salary", "Top 3 earners per department", "Customers with 0 orders", or "Duplicate emails". Mastering JOINs + CTEs + Window Functions lets you solve 95% of them on the first try.',
      everydayAnalogyTitle: 'GROUP BY Folds the Spreadsheet; Window Functions Add a Side Column',
      everydayAnalogy:
        'Imagine a class marksheet with 60 students across 3 sections. GROUP BY folds all 60 rows down into just 3 summary rows (Section A avg, B avg, C avg)—individual student names disappear. A Window Function (OVER PARTITION BY section) keeps all 60 student rows intact and simply adds a new column showing each student’s rank inside their section!',
      glossary: [
        {
          term: 'Anti-Join Pattern',
          plainMeaning:
            'Using LEFT JOIN ... WHERE right_table.id IS NULL (or NOT EXISTS) to find missing relationships—like "Customers who have NEVER placed an order."',
        },
        {
          term: 'CTE (WITH clause)',
          plainMeaning:
            'A named temporary result set scoped to one SQL query, turning deeply nested unreadable subqueries into clean top-to-bottom steps.',
        },
        {
          term: 'ROW_NUMBER vs. RANK vs. DENSE_RANK',
          plainMeaning:
            'On [90, 80, 80, 70]: ROW_NUMBER gives 1,2,3,4; RANK gives 1,2,2,4 (skips 3); DENSE_RANK gives 1,2,2,3 (no gaps—gold standard for Nth highest salary).',
        },
        {
          term: 'LAG() / LEAD()',
          plainMeaning:
            'Window functions that peek at the previous or next row’s value within a partition—perfect for day-over-day revenue growth without slow self-joins.',
        },
        {
          term: 'COALESCE(a, b)',
          plainMeaning:
            'Returns the first non-NULL value from its arguments—essential for turning NULL sums from LEFT JOINs into 0.',
        },
      ],
    },
    conceptVisual: {
      kind: 'sql-joins-windows',
      title: 'SQL JOIN Semantics & Window Function Tie Behavior',
      caption:
        'Left: INNER JOIN vs. LEFT JOIN and the Anti-Join pattern. Right: exact numeric difference between ROW_NUMBER, RANK, and DENSE_RANK on tied salaries.',
      keyTakeawayCallout:
        'Use CTE + DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) to solve any "Top-K per group" or "Nth highest" SQL interview problem cleanly.',
    },
    diagram: {
      id: 'sql-join-window',
      title: 'Correlated Subquery vs. Single-Pass CTE + Window Function',
      subtitle: 'Compare repeated row-by-row correlated subqueries against a single-pass Window Function query.',
      modes: [
        {
          label: 'Correlated Subquery',
          description: 'Conceptually re-evaluates inner query per outer row and is hard to read/maintain.',
        },
        {
          label: 'CTE + Window Function',
          description: 'Computes per-partition ranks or running totals in one crisp sorted scan.',
        },
      ],
      slider: {
        label: 'Employee rows analyzed',
        unit: 'rows',
        min: 1000,
        max: 50000,
        step: 2000,
        defaultValue: 12000,
      },
      nodes: [
        { id: 'join', label: 'FROM & JOIN', sublabel: 'Combine Tables', x: 30, y: 84, width: 146, height: 64, kind: 'data' },
        { id: 'where', label: 'WHERE Filter', sublabel: 'Prune Raw Rows', x: 242, y: 84, width: 152, height: 64, kind: 'layer' },
        { id: 'win', label: 'OVER (PARTITION)', sublabel: 'DENSE_RANK / LAG', x: 460, y: 84, width: 168, height: 64, kind: 'compute' },
        { id: 'cte', label: 'Outer CTE Filter', sublabel: 'WHERE rnk <= 3', x: 690, y: 84, width: 142, height: 64, kind: 'service' },
      ],
      edges: [
        { id: 'sq1', from: 'join', to: 'where', label: 'joined rows', activeInSteps: [0, 1] },
        { id: 'sq2', from: 'where', to: 'win', label: 'filtered set', activeInSteps: [1, 2] },
        { id: 'sq3', from: 'win', to: 'cte', label: 'ranked CTE', activeInSteps: [2, 3] },
      ],
      steps: [
        {
          title: '1. Join Tables With Explicit ON Conditions',
          summary: 'Choose INNER JOIN for strict matches or LEFT JOIN when preserving unmatched parents (always put right-table filters in ON, not WHERE, to avoid turning LEFT JOIN into INNER JOIN!).',
          activeNodeIds: ['join'],
          highlightMetricNote: 'A WHERE filter on a right-table column drops NULL rows and silently kills LEFT JOIN!',
        },
        {
          title: '2. Prune Early With WHERE',
          summary: 'Filter raw rows before grouping or windowing so the engine sorts far fewer rows.',
          activeNodeIds: ['join', 'where'],
          highlightMetricNote: 'WHERE runs before GROUP BY and Window Functions.',
        },
        {
          title: '3. Compute Window Metrics Inside CTE',
          summary: 'Evaluate DENSE_RANK(), SUM() OVER (), or LAG() inside a WITH ranked AS (...) CTE because SQL forbids window functions directly in WHERE.',
          activeNodeIds: ['where', 'win'],
          highlightMetricNote: 'Window functions execute during the SELECT stage—after WHERE and HAVING.',
        },
        {
          title: '4. Filter Ranked Output Cleanly',
          summary: 'The outer SELECT filters WHERE rnk <= 3 or WHERE rnk = 2 cleanly with zero duplicate tie bugs.',
          activeNodeIds: ['win', 'cte'],
          highlightMetricNote: 'Handles ties and missing Nth rows gracefully (returns empty set instead of wrong row).',
        },
      ],
    },
    concepts: [
      {
        heading: 'The Subtle LEFT JOIN + WHERE Trap & Anti-Join Pattern',
        body: 'Nine out of ten candidates fail a LEFT JOIN interview question because they filter the right table inside WHERE instead of ON.',
        steps: [
          'WRONG: SELECT c.name, o.id FROM customers c LEFT JOIN orders o ON c.id = o.cust_id WHERE o.status = "PAID" — because unmatched customers have o.status = NULL, WHERE drops them, turning LEFT JOIN into an INNER JOIN!',
          'RIGHT: Move right-table conditions into the ON clause: LEFT JOIN orders o ON c.id = o.cust_id AND o.status = "PAID".',
          'Anti-Join (Finding missing matches): SELECT c.id, c.name FROM customers c LEFT JOIN orders o ON c.id = o.cust_id WHERE o.id IS NULL.',
          'Self Join: Joining a table to itself (e.g., employees e JOIN employees m ON e.manager_id = m.id) to compare employee vs. manager salaries.',
        ],
        realWorldExample:
          'Finding inactive StoreBook users who registered in the last 30 days but placed 0 orders uses LEFT JOIN orders + WHERE o.id IS NULL.',
        keyTakeaway:
          'Put right-table filters in ON for LEFT JOINs; use WHERE right.id IS NULL for Anti-Joins.',
      },
      {
        heading: 'GROUP BY, HAVING & Finding Duplicate Records',
        body: 'Aggregating cleanly requires remembering one strict rule: every non-aggregated column in SELECT must appear in GROUP BY.',
        steps: [
          'Find duplicate emails: SELECT email, COUNT(*) AS cnt FROM users GROUP BY email HAVING COUNT(*) > 1.',
          'Always wrap LEFT JOIN aggregates in COALESCE(SUM(o.amount), 0) so customers with 0 orders display 0 instead of NULL.',
          'Conditional Aggregation (Pivot in 1 pass): SUM(CASE WHEN status = "PAID" THEN amount ELSE 0 END) avoids running 3 separate queries.',
        ],
        realWorldExample:
          'Generating an order dashboard showing paid_count, cancelled_count, and total_revenue in a single table scan uses conditional SUM(CASE WHEN ...).',
        keyTakeaway:
          'Conditional SUM(CASE WHEN ...) computes multiple filtered metrics in one fast pass.',
      },
      {
        heading: 'CTEs (WITH) vs. Subqueries & EXISTS vs. IN',
        body: 'Common Table Expressions (CTEs) make complex multi-step queries read like structured code instead of inside-out parentheses.',
        steps: [
          'NOT IN with NULL trap: WHERE id NOT IN (SELECT manager_id FROM emp) returns ZERO ROWS if manager_id contains even a single NULL! Always prefer NOT EXISTS instead.',
          'EXISTS short-circuits on the very first matching row and handles NULLs safely.',
          'Chain multiple CTEs cleanly: WITH active_orders AS (...), dept_totals AS (...) SELECT ...',
        ],
        realWorldExample:
          'Replacing NOT IN with NOT EXISTS eliminates one of the nastiest silent-empty-result bugs in production SQL.',
        keyTakeaway:
          'Never use NOT IN on a nullable subquery column—always use NOT EXISTS or LEFT JOIN ... IS NULL.',
      },
      {
        heading: 'Window Functions Mastery: ROW_NUMBER, RANK, DENSE_RANK',
        body: 'Window functions are the single highest-ROI SQL skill for placements—turning 20-line hacks into 6-line masterpieces.',
        steps: [
          'Syntax: FUNC() OVER (PARTITION BY group_col ORDER BY sort_col DESC).',
          'ROW_NUMBER(): Always unique 1, 2, 3, 4—ideal for deduplicating duplicate rows (keep WHERE rn = 1).',
          'RANK(): Ties get the same rank and leave gaps (1, 2, 2, 4).',
          'DENSE_RANK(): Ties get the same rank with NO gaps (1, 2, 2, 3)—the exact function for "2nd highest salary" or "Top 3 salaries per department".',
        ],
        realWorldExample:
          'Deleting duplicate user rows while keeping the earliest created_at record uses ROW_NUMBER() OVER (PARTITION BY email ORDER BY created_at ASC).',
        keyTakeaway:
          'Deduplication → ROW_NUMBER(). Top-N distinct values with ties → DENSE_RANK().',
      },
      {
        heading: 'Running Totals & Period-over-Period Trends (SUM OVER, LAG, LEAD)',
        body: 'Analytics and product-company SQL rounds love cumulative sums and month-over-month comparisons.',
        steps: [
          'Running Total: SUM(revenue) OVER (ORDER BY order_date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW).',
          '7-Day Moving Average: AVG(revenue) OVER (ORDER BY dt ROWS BETWEEN 6 PRECEDING AND CURRENT ROW).',
          'Month-over-Month Delta: revenue - LAG(revenue, 1) OVER (ORDER BY month) compares each month to the prior month cleanly without a slow self-join.',
        ],
        realWorldExample:
          'Computing daily user growth percentage on a StoreBook analytics chart takes 1 query using LAG(daily_signups) OVER (ORDER BY day).',
        keyTakeaway:
          'Use LAG()/LEAD() for consecutive-row comparisons and SUM() OVER (ORDER BY ...) for running totals.',
      },
    ],
    workedExample: {
      title: 'Solving "Top 3 Highest-Paid Employees Per Department" (Handling Ties Cleanly)',
      scenario:
        'Given employees(id, name, dept_id, salary) and departments(id, dept_name), return the department name, employee name, and salary for the top 3 distinct salary tiers in every department.',
      steps: [
        {
          stepTitle: 'Step 1: Choose DENSE_RANK Over LIMIT or ROW_NUMBER',
          detail: 'LIMIT 3 only works globally (not per department), and ROW_NUMBER drops tied 3rd-place earners arbitrarily. DENSE_RANK() OVER (PARTITION BY e.dept_id ORDER BY e.salary DESC) ranks every department independently and preserves ties.',
        },
        {
          stepTitle: 'Step 2: Wrap the Window Calculation in a CTE',
          detail: 'Because SQL cannot filter window functions directly in WHERE, compute rnk inside WITH ranked AS (... JOIN departments ...).',
        },
        {
          stepTitle: 'Step 3: Filter Outer CTE for rnk <= 3',
          detail: 'SELECT dept_name, name, salary FROM ranked WHERE rnk <= 3 ORDER BY dept_name, salary DESC.',
        },
      ],
      finalAnswer:
        'A single readable CTE + DENSE_RANK() query solves LeetCode #185 (Department Top Three Salaries) cleanly in O(N log N) time.',
    },
    miniProject: {
      title: 'Top-10 Interview SQL Queries Drill Sheet',
      estimatedMinutes: 45,
      goal:
        'Write and trace the 10 highest-frequency SQL placement queries on a realistic Employees + Orders + Customers schema so every pattern is muscle memory.',
      architectureSteps: [
        'Write #1–#3 (Aggregations): Duplicate emails (GROUP BY/HAVING), Employees earning more than their manager (Self-Join), Customers with 0 orders (Anti-Join).',
        'Write #4–#6 (Window Rankings): 2nd Highest Salary (DENSE_RANK), Top-3 Salaries per Department (PARTITION BY + DENSE_RANK), Deduplicate keeping newest row (ROW_NUMBER).',
        'Write #7–#8 (Time Trends): Running cumulative revenue (SUM OVER), Day-over-day temperature/revenue jump (LAG).',
        'Write #9–#10 (Conditionals): Monthly Paid vs. Cancelled pivot (SUM CASE WHEN), First-order conversion rate (CTE + MIN).',
      ],
      deliverables: [
        'Clean reusable queries.sql file covering every major fresher SQL interview archetype.',
      ],
    },
    comparisonTitle: 'SQL Pattern Selection Guide',
    comparisonHeaders: ['Interview Question Pattern', 'Best SQL Tool', 'Watch-Out Trap'],
    comparisonRows: [
      {
        dimension: 'Customers with 0 orders',
        optionA: 'LEFT JOIN ... WHERE o.id IS NULL',
        optionB: 'or WHERE NOT EXISTS (...)',
        interviewRule: 'Avoid NOT IN if the subquery column can contain NULL!',
      },
      {
        dimension: '2nd Highest / Top-K per Dept',
        optionA: 'CTE + DENSE_RANK() OVER (PARTITION BY ...)',
        optionB: 'Keep ties cleanly without gaps',
        interviewRule: 'Cannot put window function inside WHERE directly—wrap in CTE.',
      },
      {
        dimension: 'Deduplicate table rows',
        optionA: 'ROW_NUMBER() OVER (PARTITION BY key ORDER BY ts)',
        optionB: 'Filter WHERE rn = 1',
        interviewRule: 'Always specify deterministic ORDER BY tie-breaker (e.g., id).',
      },
      {
        dimension: 'Compare vs. Previous Day',
        optionA: 'LAG(val, 1) OVER (ORDER BY dt)',
        optionB: 'Single sorted pass, readable',
        interviewRule: 'First row returns NULL—handle via COALESCE or WHERE prev IS NOT NULL.',
      },
    ],
    codeBlueprint: {
      title: 'Top-3 Salaries Per Department + Day-over-Day Growth (CTE + Window Functions)',
      language: 'sql',
      snippet: `-- 1. Top 3 distinct salaries per department (handles ties cleanly)
WITH ranked_emp AS (
    SELECT
        d.dept_name,
        e.name,
        e.salary,
        DENSE_RANK() OVER (
            PARTITION BY e.dept_id
            ORDER BY e.salary DESC
        ) AS salary_rank
    FROM employees e
    JOIN departments d ON d.id = e.dept_id
)
SELECT dept_name, name, salary
FROM ranked_emp
WHERE salary_rank <= 3
ORDER BY dept_name, salary DESC;

-- 2. Customers with ZERO orders (safe Anti-Join)
SELECT c.id, c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;`,
      explanation:
        'Two of the top 3 most-asked SQL interview queries written with clean CTE structure, DENSE_RANK windowing, and a NULL-safe Anti-Join.',
    },
    pitfalls: [
      'Using WHERE col NOT IN (SELECT nullable_col ...) — if even one row in the subquery is NULL, SQL returns ZERO rows silently!',
      'Putting a filter on the right-hand table of a LEFT JOIN inside the WHERE clause, silently converting it into an INNER JOIN.',
      'Attempting to write WHERE DENSE_RANK() OVER (...) <= 3 directly—SQL rejects window functions in WHERE; always wrap in a CTE.',
      'Using LIMIT 1 OFFSET 1 for "2nd highest salary" without DISTINCT—fails whenever two employees tie for 1st place!',
    ],
    quiz: [
      {
        id: 'sql-q1',
        domainSlug: 'foundation-dbms-os',
        chapterId: 'sql-joins-ctes-windows',
        difficulty: 'Foundational',
        prompt: 'Given salaries [100, 90, 90, 80], what ranks do RANK() and DENSE_RANK() assign to 80?',
        options: [
          'Both assign 3',
          'RANK() assigns 4 (skips 3), while DENSE_RANK() assigns 3 (no gaps)',
          'RANK() assigns 3, while DENSE_RANK() assigns 4',
          'Both assign 4',
        ],
        correctIndex: 1,
        rationale:
          'Because two rows tie at rank 2, RANK() jumps to 4 whereas DENSE_RANK() continues sequentially to 3.',
      },
      {
        id: 'sql-q2',
        domainSlug: 'foundation-dbms-os',
        chapterId: 'sql-joins-ctes-windows',
        difficulty: 'Applied',
        prompt: 'Why does SELECT id FROM users WHERE id NOT IN (SELECT referrer_id FROM users) return ZERO rows if even one user has referrer_id IS NULL?',
        options: [
          'SQL forbids self-subqueries',
          'Comparing id != NULL yields UNKNOWN, making the whole NOT IN predicate falsy; use NOT EXISTS instead',
          'NULL sorts first and stops the query',
          'NOT IN only works on string columns',
        ],
        correctIndex: 1,
        rationale:
          'In SQL three-valued logic, x NOT IN (1, NULL) expands to x != 1 AND x != NULL → UNKNOWN → filtered out. NOT EXISTS handles NULLs safely.',
      },
      {
        id: 'sql-q3',
        domainSlug: 'foundation-dbms-os',
        chapterId: 'sql-joins-ctes-windows',
        difficulty: 'Applied',
        prompt: 'You run: SELECT c.name, o.id FROM customers c LEFT JOIN orders o ON c.id = o.cust_id WHERE o.status = "PAID". What happens to customers with zero orders?',
        options: [
          'They appear with NULL order IDs',
          'They are accidentally filtered OUT because o.status is NULL, turning the LEFT JOIN into an INNER JOIN',
          'SQL throws a syntax error',
          'Their status defaults to PAID',
        ],
        correctIndex: 1,
        rationale:
          'To keep unmatched customers while only joining PAID orders, move AND o.status = "PAID" into the LEFT JOIN ON clause.',
      },
      {
        id: 'sql-q4',
        domainSlug: 'foundation-dbms-os',
        chapterId: 'sql-joins-ctes-windows',
        difficulty: 'Foundational',
        prompt: 'How do Window Functions differ fundamentally from GROUP BY aggregations?',
        options: [
          'Window functions delete duplicate rows automatically',
          'GROUP BY collapses rows into one row per group, while Window Functions preserve every individual row and compute values over a partition',
          'Window functions cannot use SUM() or AVG()',
          'GROUP BY only works in PostgreSQL',
        ],
        correctIndex: 1,
        rationale:
          'Window functions let you display individual employee details right next to their department average or rank.',
      },
      {
        id: 'sql-q5',
        domainSlug: 'foundation-dbms-os',
        chapterId: 'sql-joins-ctes-windows',
        difficulty: 'Applied',
        prompt: 'Which SQL function cleanly compares each day’s revenue against the previous day’s revenue without a self-join?',
        options: [
          'COUNT(*) OVER ()',
          'LAG(revenue, 1) OVER (ORDER BY sale_date)',
          'COALESCE(revenue, 0)',
          'GROUP BY sale_date',
        ],
        correctIndex: 1,
        rationale:
          'LAG(col, 1) accesses the prior row’s value within the ordered window in a single pass.',
      },
      {
        id: 'sql-q6',
        domainSlug: 'foundation-dbms-os',
        chapterId: 'sql-joins-ctes-windows',
        difficulty: 'Foundational',
        prompt: 'Why does SELECT name, ROW_NUMBER() OVER (ORDER BY salary DESC) AS rn FROM emp WHERE rn = 1 fail in PostgreSQL and MySQL?',
        options: [
          'ROW_NUMBER() cannot sort descending',
          'WHERE executes before SELECT and Window Functions; wrap the window query in a CTE or subquery and filter in the outer WHERE',
          'Aliases cannot be named rn',
          'WHERE only supports <=',
        ],
        correctIndex: 1,
        rationale:
          'Window functions are evaluated after WHERE and GROUP BY, so filtering on a window result requires an outer query or CTE.',
      },
      {
        id: 'sql-q7',
        domainSlug: 'foundation-dbms-os',
        chapterId: 'sql-joins-ctes-windows',
        difficulty: 'System Design',
        prompt: 'You need both total paid revenue and total refunded revenue per month in a single table scan. Which idiom is cleanest?',
        options: [
          'Run two separate queries and merge them in Python',
          'Conditional aggregation: SUM(CASE WHEN status="PAID" THEN amt ELSE 0 END) and SUM(CASE WHEN status="REFUNDED" THEN amt ELSE 0 END)',
          'Use CROSS JOIN on the orders table',
          'Use DISTINCT on every column',
        ],
        correctIndex: 1,
        rationale:
          'Conditional aggregation pivots multiple status buckets in a single linear scan without redundant queries.',
      },
    ],
    vivaPrompts: [
      {
        id: 'sql-v1',
        question: 'Explain ROW_NUMBER(), RANK(), and DENSE_RANK() with a quick example.',
        modelAnswer:
          'For values [100, 90, 90, 80]: ROW_NUMBER gives unique 1, 2, 3, 4—great for deduplication. RANK gives 1, 2, 2, 4, skipping 3 after a tie. DENSE_RANK gives 1, 2, 2, 3 with no gaps—making it the safest choice for "Nth highest salary" or "Top 3 per department".',
        likelyFollowUp: 'Why can’t you filter on DENSE_RANK() inside the same query’s WHERE clause?',
      },
      {
        id: 'sql-v2',
        question: 'How do you find all customers who have NEVER placed an order—and which trap should you avoid?',
        modelAnswer:
          'I use either LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL (Anti-Join) or WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id). I specifically avoid NOT IN on nullable columns because a single NULL causes NOT IN to return zero rows.',
        likelyFollowUp: 'When can NOT EXISTS outperform LEFT JOIN?',
      },
      {
        id: 'sql-v3',
        question: 'What is a CTE (WITH clause) and why do senior engineers prefer it over nested subqueries?',
        modelAnswer:
          'A CTE names an intermediate query block at the top of a SQL statement so complex transformations read linearly top-to-bottom instead of nested inside-out. Recursive CTEs (WITH RECURSIVE) also let you traverse trees like manager hierarchies or category trees directly in SQL.',
        likelyFollowUp: 'Does a CTE persist in the database after the query finishes?',
      },
      {
        id: 'sql-v4',
        question: 'Why does LIMIT 1 OFFSET 1 sometimes return the wrong answer for "Find the 2nd highest salary"?',
        modelAnswer:
          'If two employees tie for the top salary (say ₹12L and ₹12L), ORDER BY salary DESC LIMIT 1 OFFSET 1 returns ₹12L again unless you use SELECT DISTINCT salary—and even better, DENSE_RANK() handles both global and per-department Nth highest queries uniformly.',
        likelyFollowUp: 'What if the table only has 1 unique salary—what should the query return?',
      },
      {
        id: 'sql-v5',
        question: 'What is a Self-Join? Give a real interview problem solved by it.',
        modelAnswer:
          'A Self-Join joins a table to another alias of itself—for instance, joining employees e to employees m ON e.manager_id = m.id WHERE e.salary > m.salary to find every employee who earns more than their direct manager.',
        likelyFollowUp: 'Which column needs an index to keep that self-join fast?',
      },
    ],
    flashcards: [
      {
        id: 'sql-f1',
        front: 'NOT IN + NULL Silent Bug',
        back: 'If a subquery returns ANY NULL, WHERE id NOT IN (...) evaluates to UNKNOWN and returns 0 rows! Use NOT EXISTS or LEFT JOIN ... IS NULL.',
        interviewTip: 'Mentioning SQL three-valued logic (TRUE/FALSE/UNKNOWN) impresses interviewers.',
      },
      {
        id: 'sql-f2',
        front: 'LEFT JOIN Filter Placement',
        back: 'Filters on the RIGHT table belong in the ON clause; putting them in WHERE drops unmatched NULL rows and silently makes it an INNER JOIN.',
        interviewTip: 'Exception: WHERE right.id IS NULL is the intentional Anti-Join.',
      },
      {
        id: 'sql-f3',
        front: 'DENSE_RANK vs. RANK vs. ROW_NUMBER',
        back: '[90, 80, 80, 70] → ROW_NUMBER: 1,2,3,4 · RANK: 1,2,2,4 · DENSE_RANK: 1,2,2,3.',
        interviewTip: 'Always wrap window results in a CTE before filtering in WHERE.',
      },
      {
        id: 'sql-f4',
        front: 'Find Duplicate Rows Formula',
        back: 'SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1.',
        interviewTip: 'To delete duplicates keeping lowest id, use ROW_NUMBER() OVER (PARTITION BY email ORDER BY id).',
      },
      {
        id: 'sql-f5',
        front: 'COALESCE() Best Practice',
        back: 'COALESCE(SUM(amount), 0) converts NULL aggregates from unmatched LEFT JOINs into clean 0s.',
        interviewTip: 'Remember: NULL + 100 equals NULL in SQL!',
      },
    ],
  },
];
