import { BookChapter } from '../core/models';

export const JAVA_BRANCH_EXTRA_CHAPTERS: BookChapter[] = [
  {
    id: 'java-collections-streams-exceptions',
    number: '04',
    title: 'Core Java: Collections Internals, HashMap Treeification, Strings, Exceptions & Streams',
    estimatedMinutes: 85,
    mentalModel:
      'Every Core Java interview checks whether you understand what happens underneath the Collections API: how HashMap hashes keys and upgrades crowded buckets to Red-Black Trees, why immutable Strings live in a shared pool, how Streams stay lazy until a terminal operation runs, and why checked exceptions must never be swallowed silently.',
    interviewerFocus:
      'HashMap put/get internal steps, equals() and hashCode() contract, ArrayList vs. LinkedList vs. CopyOnWriteArrayList, ConcurrentHashMap vs. Hashtable, String vs. StringBuilder vs. StringBuffer, Checked vs. Unchecked exceptions, try-with-resources, Streams intermediate vs. terminal operations, and Java 17/21 record classes.',
    plainEnglishGuide: {
      whyItMatters:
        'Before a Capgemini, TCS Digital, Infosys SP, or product-company panel asks you about Spring Boot, they spend 15 minutes grilling Core Java fundamentals. If you cannot trace a HashMap collision or explain why a mutable key breaks a HashMap, you fail the screening round even if your Spring Boot project works.',
      everydayAnalogyTitle: 'A Library With Numbered Shelves and Fast Filing Cabinets',
      everydayAnalogy:
        'Think of a Java HashMap as a library with 16 numbered shelves (buckets). When you bring a book (key), a fast formula (hashCode) tells you which shelf to walk straight to in 1 step instead of scanning all 10,000 books. If 8 books land on the exact same shelf, instead of stacking them in a slow pile (Linked List), Java 8 automatically rearranges that shelf into a neat alphabetical index tree (Red-Black Tree) so finding any book takes just a few hops.',
      glossary: [
        {
          term: 'HashMap Bucket & Load Factor (0.75)',
          plainMeaning:
            'A HashMap stores an internal array of buckets (default size 16). Once 75% of buckets are filled (12 entries), Java doubles the array to 32 and re-distributes entries so lookups stay O(1).',
        },
        {
          term: 'Treeification (Java 8+)',
          plainMeaning:
            'When a single HashMap bucket holds 8 or more colliding keys (and total table capacity is at least 64), Java converts that bucket from an O(N) Linked List into an O(log N) Red-Black Tree.',
        },
        {
          term: 'equals() & hashCode() Contract',
          plainMeaning:
            'If two objects are equal via equals(), they MUST return the exact same hashCode(). Violating this causes HashMap.get() to look in the wrong bucket and return null for an item you just inserted.',
        },
        {
          term: 'String Constant Pool (SCP)',
          plainMeaning:
            'A special area in the JVM Heap that stores unique String literals once. Writing String a = "java"; String b = "java"; points both variables to the exact same object in memory.',
        },
        {
          term: 'Checked vs. Unchecked Exception',
          plainMeaning:
            'Checked exceptions (like IOException or SQLException) must be caught or declared at compile time. Unchecked exceptions (RuntimeException like NullPointerException) happen due to programmer bugs and are not forced by the compiler.',
        },
        {
          term: 'Java Stream Pipeline (Lazy Evaluation)',
          plainMeaning:
            'Intermediate Stream operations like filter() and map() do ZERO work when called—they only build a recipe. Computation executes in a single fused pass only when a terminal operation like toList() or collect() runs.',
        },
      ],
    },
    conceptVisual: {
      kind: 'java-hashmap-streams',
      title: 'HashMap Bucket Treeification & Lazy Java Stream Pipeline',
      caption:
        'Left: How Java 8+ protects HashMap from O(N) collision attacks by converting chains of 8+ nodes into balanced Red-Black Trees. Right: How lazy Stream pipelines fuse filter() and map() into a single pass without intermediate ArrayList allocations.',
      keyTakeawayCallout:
        'HashMap resizes at 75% load factor and treeifies crowded buckets at 8+ collisions (when capacity >= 64), while Streams execute zero work until a terminal collector triggers one fused pass.',
    },
    diagram: {
      id: 'java-hashmap-streams',
      title: 'Interactive Lab: HashMap Collision Lookup & Java 8 Treeification',
      subtitle:
        'Simulate hash collisions inside a single bucket and compare Java 7 Linked-List scanning vs. Java 8+ Red-Black Tree lookup steps.',
      modes: [
        {
          label: 'Pre-Java 8 Linked List',
          description: 'Colliding keys chain linearly in O(N) scan time inside one bucket.',
        },
        {
          label: 'Java 8+ RB-Tree (>= 8)',
          description: 'Buckets with 8+ collisions upgrade to O(log N) Red-Black Trees.',
        },
      ],
      slider: {
        label: 'Colliding Keys in Same Bucket',
        unit: 'keys',
        min: 1,
        max: 20,
        step: 1,
        defaultValue: 12,
      },
      nodes: [
        { id: 'key', label: 'Key Object', sublabel: 'hash ^ (hash >>> 16)', x: 24, y: 84, width: 145, height: 64, kind: 'client' },
        { id: 'bucket', label: 'Bucket Array [16]', sublabel: '(n - 1) & hash', x: 210, y: 84, width: 150, height: 64, kind: 'layer' },
        { id: 'chain', label: 'Collision Chain / Tree', sublabel: 'equals() / RB-Tree', x: 400, y: 84, width: 165, height: 64, kind: 'compute' },
        { id: 'entry', label: 'Matched Value', sublabel: 'O(1) / O(log N)', x: 604, y: 84, width: 142, height: 64, kind: 'data' },
      ],
      edges: [
        { id: 'e1', from: 'key', to: 'bucket', label: 'Spread hash', activeInSteps: [0, 1] },
        { id: 'e2', from: 'bucket', to: 'chain', label: 'Index slot', activeInSteps: [1, 2] },
        { id: 'e3', from: 'chain', to: 'entry', label: 'Match key', activeInSteps: [2, 3] },
      ],
      steps: [
        {
          title: 'Step 1 · Spread Bits With Perturbation Hash',
          summary:
            'HashMap calls key.hashCode() and XORs the upper 16 bits with the lower 16 bits so poor hash functions spread collisions across buckets evenly.',
          activeNodeIds: ['key'],
          highlightMetricNote: 'Every custom Map key must override BOTH equals() and hashCode().',
        },
        {
          title: 'Step 2 · Bitwise Mask Finds Bucket Slot',
          summary:
            'Because capacity is always a power of two (16, 32, 64), Java computes index = (capacity - 1) & hash—much faster than modulo division (%).',
          activeNodeIds: ['key', 'bucket'],
          highlightMetricNote: 'Null keys always hash to bucket index 0 in HashMap (forbidden in ConcurrentHashMap).',
        },
        {
          title: 'Step 3 · Resolve Collisions (List vs. Tree)',
          summary:
            'If multiple keys map to the same slot, Java traverses nodes comparing hash and equals(). At 8+ collisions (table size >= 64), the list upgrades into a Red-Black Tree.',
          activeNodeIds: ['bucket', 'chain'],
          highlightMetricNote: 'Treeification cuts worst-case lookup from O(N) to O(log N).',
        },
        {
          title: 'Step 4 · Return Value or Trigger Resize',
          summary:
            'Once size exceeds capacity * 0.75 (threshold = 12 for 16), the table doubles in size and re-hashes existing entries to preserve O(1) lookup speed.',
          activeNodeIds: ['chain', 'entry'],
          highlightMetricNote: 'Pre-size HashMap when inserting thousands of known keys to avoid repeated resizes.',
        },
      ],
    },
    concepts: [
      {
        heading: 'HashMap Internals, equals()/hashCode() Contract & ConcurrentHashMap',
        body:
          'HashMap is the single most asked Core Java question in fresher interviews. Internally, it holds an array of Node<K,V> buckets (default capacity 16, load factor 0.75). When you call map.put(k, v), Java hashes the key, finds the bucket index using bitwise AND, and walks any existing nodes in that bucket using equals() to either update an existing key or append a new node. If the key is null, HashMap always stores it at bucket index 0.',
        steps: [
          'Always override BOTH equals() and hashCode() together on custom key classes—if two objects are equal, they must produce the same hashCode() or HashMap will search the wrong bucket.',
          'Make Map keys immutable (String, Integer, UUID, or Java record). If you mutate a field used in hashCode() after inserting the key, the object becomes permanently lost inside the map.',
          'Never use raw HashMap across multiple threads—concurrent resizing can corrupt buckets or lose writes. Use ConcurrentHashMap, which uses lock-free CAS (Compare-And-Swap) on empty buckets and fine-grained synchronized locks on just the single target bucket head instead of locking the entire table like legacy Hashtable.',
        ],
        realWorldExample:
          'In StoreBook, caching active product prices in a ConcurrentHashMap<Long, BigDecimal> lets 200 concurrent Tomcat threads read product metadata lock-free while safely updating individual product entries without stalling unrelated SKUs.',
        keyTakeaway:
          'HashMap gives O(1) average lookup via power-of-2 bucketing and O(log N) worst-case lookup via Java 8 Red-Black Treeification at 8 collisions; use ConcurrentHashMap for thread safety.',
      },
      {
        heading: 'ArrayList vs. LinkedList, Iterators & Fail-Fast vs. Fail-Safe',
        body:
          'ArrayList is backed by a contiguous Object[] array (default initial capacity 10, growing by 1.5x via Arrays.copyOf when full). Random index access get(i) is O(1) and CPU cache-friendly because elements sit side-by-side in memory. LinkedList is a doubly-linked list of separate Node objects scattered across the heap—so get(i) is O(N) and hurts CPU cache locality, even though inserting at the head/tail is O(1).',
        steps: [
          'Prefer ArrayList over LinkedList in 95% of real workloads; use ArrayDeque when you specifically need an O(1) queue or stack.',
          'Fail-Fast iterators (ArrayList, HashMap, HashSet) track an internal modCount counter. If you call list.remove(x) directly inside a for-each loop, the iterator throws ConcurrentModificationException immediately to prevent silent corruption.',
          'To safely delete while iterating, use iterator.remove() or list.removeIf(predicate). For read-heavy concurrent lists (like event listeners), CopyOnWriteArrayList provides a Fail-Safe snapshot iterator that never throws ConcurrentModificationException.',
        ],
        realWorldExample:
          'Removing expired promo codes from a list during checkout: calling promoList.remove(p) inside for (Promo p : promoList) crashes with ConcurrentModificationException, whereas promoList.removeIf(Promo::isExpired) removes every expired entry cleanly in one O(N) pass.',
        keyTakeaway:
          'ArrayList wins on random access and CPU cache speed; never modify a Fail-Fast collection directly inside a for-each loop—use removeIf() or Iterator.remove().',
      },
      {
        heading: 'String Immutability, String Constant Pool, StringBuilder & StringBuffer',
        body:
          'In Java, String is final and immutable—once created, its underlying byte[] array (Compact Strings since Java 9) can never be altered. Immutability unlocks three critical properties: safe sharing in the String Constant Pool (saving massive heap memory), cached hashCode() values (making String the ideal HashMap key), and automatic thread safety plus security for database URLs, class names, and file paths.',
        steps: [
          'String s1 = "book" and String s2 = "book" point to the exact same String Pool instance, so s1 == s2 is true. However, new String("book") forces a brand-new Heap object, so s1 == s3 is false while s1.equals(s3) is true.',
          'Never concatenate strings inside a loop with += because every iteration allocates a new String copy, turning N concatenations into O(N^2) time and garbage pressure.',
          'Use StringBuilder (mutable, unsynchronized, fastest) inside single-threaded methods and loops; only mention StringBuffer when asked about legacy synchronized thread-safe buffers.',
        ],
        realWorldExample:
          'Building a 10,000-row CSV export in a Spring Boot controller: appending lines with String += takes seconds and spikes Young Gen GC, while StringBuilder with pre-sized capacity finishes in under 3 milliseconds.',
        keyTakeaway:
          'Always compare Strings with .equals(), never ==; use StringBuilder inside loops because String immutability creates a new object on every += operation.',
      },
      {
        heading: 'Exception Hierarchy, Checked vs. Unchecked & try-with-resources',
        body:
          'Every Java exception inherits from Throwable, which splits into Error (unrecoverable JVM failures like OutOfMemoryError or StackOverflowError—never catch these) and Exception. Under Exception, subclasses of RuntimeException are Unchecked (NullPointerException, IllegalArgumentException, IndexOutOfBoundsException), while all other Exception subclasses (IOException, SQLException) are Checked and enforced by the compiler.',
        steps: [
          'Use Checked exceptions only when the caller can genuinely recover (e.g., retrying a missing file). In modern Spring Boot backends, domain errors like BookNotFoundException or InsufficientStockException extend RuntimeException so @Transactional automatically rolls back!',
          'CRITICAL TRAP: By default, Spring @Transactional ONLY rolls back on Unchecked RuntimeExceptions and Errors—it does NOT roll back on Checked Exceptions unless you explicitly configure rollbackFor = Exception.class.',
          'Always wrap JDBC Connections, InputStreams, and FileReaders in try-with-resources (any class implementing AutoCloseable) so Java automatically closes them cleanly even when an exception is thrown, avoiding connection leaks and suppressed-exception bugs.',
        ],
        realWorldExample:
          'In StoreBook, throwing a custom BookNotFoundException extends RuntimeException inside BookService lets Spring roll back cleanly and lets @RestControllerAdvice map it into a clean 404 JSON error response.',
        keyTakeaway:
          'Catch specific exceptions (never empty catch blocks), use try-with-resources for AutoCloseable resources, and extend RuntimeException for business errors so Spring transactions roll back cleanly.',
      },
      {
        heading: 'Java 8–21 Modernization: Lambdas, Streams, Optional, Records & Sealed Classes',
        body:
          'Modern Java interviews expect fluent Java 8 Streams and awareness of Java 17/21 language features. A Lambda expression implements any Functional Interface (an interface with exactly one abstract method, annotated @FunctionalInterface like Predicate<T>, Function<T,R>, Consumer<T>, Supplier<T>). Streams process data declaratively without mutating the source collection.',
        steps: [
          'Distinguish intermediate operations (filter, map, flatMap, sorted, distinct — lazy, return a Stream) from terminal operations (toList, collect, reduce, count, anyMatch — trigger execution once and close the stream).',
          'Use flatMap() whenever each element maps to a Stream/Collection and you want to flatten nested lists (e.g., all OrderItems across a List<Order>).',
          'Use Optional<T> strictly as a method return type (like Repository.findById()) to force callers to handle missing values via .orElseThrow() or .map()—never pass Optional as a method parameter or store it as a JPA entity field.',
          'Use Java 17 record DTOs (public record BookDto(Long id, String title, BigDecimal price) {}) to eliminate boilerplate getters, constructors, equals(), hashCode(), and toString() with built-in immutability.',
        ],
        realWorldExample:
          'Calculating top-selling categories in one readable pipeline: orders.stream().filter(Order::isPaid).flatMap(o -> o.items().stream()).collect(Collectors.groupingBy(Item::category, Collectors.summingDouble(Item::subtotal))).',
        keyTakeaway:
          'Streams are lazy, single-use pipelines; use flatMap to flatten nested collections, Optional only for return types, and Java 17 records for clean immutable DTOs.',
      },
    ],
    workedExample: {
      title: 'Debugging a "Disappearing Key" HashMap Bug & Rewriting Nested Loops With Streams',
      scenario:
        'An interviewer hands you a CustomerKey class used in a HashMap<CustomerKey, Order>. First, map.get(new CustomerKey(101, "utkarsh@mail.com")) returns null even though that exact ID was just put into the map. Second, they ask you to compute the total revenue per city for paid orders above Rs. 500 using Java Streams.',
      steps: [
        {
          stepTitle: 'Step 1 · Diagnose Missing hashCode() / equals()',
          detail:
            'By default, Object.hashCode() derives from the memory address and Object.equals() compares references (==). Two separate new CustomerKey(101, ...) instances get different hashCodes, land in different buckets, and map.get() returns null.',
        },
        {
          stepTitle: 'Step 2 · Fix Key Class Using Immutable Java Record',
          detail:
            'Convert CustomerKey into public record CustomerKey(long id, String email) {}. Records automatically generate final fields plus value-based equals() and hashCode() so identical values always hash to the exact same bucket and cannot be mutated later.',
        },
        {
          stepTitle: 'Step 3 · Build the Fused Stream Pipeline',
          detail:
            'Start with orders.stream(), apply .filter(o -> o.paid() && o.total().compareTo(BigDecimal.valueOf(500)) > 0), and collect with Collectors.groupingBy(Order::city, Collectors.reducing(BigDecimal.ZERO, Order::total, BigDecimal::add)).',
        },
        {
          stepTitle: 'Step 4 · Explain BigDecimal vs. double for Money',
          detail:
            'Bonus points: mention why financial amounts use BigDecimal instead of double (binary floating-point causes rounding errors like 0.1 + 0.2 = 0.30000000000000004).',
        },
      ],
      finalAnswer:
        'Converting the key into an immutable record restores the equals/hashCode contract and prevents post-insertion mutation bugs, while the lazy Stream + groupingBy collector computes exact BigDecimal city revenue in a single readable pass.',
    },
    miniProject: {
      title: 'Thread-Safe Order Analytics Engine (Java 21 Records, Streams & ConcurrentHashMap)',
      estimatedMinutes: 45,
      goal:
        'Build a zero-framework Core Java console & unit-tested analytics engine that ingests simulated store orders concurrently, aggregates revenue per category safely, and answers Top-K analytics queries via Streams.',
      architectureSteps: [
        'Define immutable Java record models: OrderItem(String sku, String category, BigDecimal price, int qty) and Order(String id, String city, boolean paid, List<OrderItem> items).',
        'Store live category totals inside a ConcurrentHashMap<String, BigDecimal> using atomic map.merge(category, amount, BigDecimal::add) across a 4-thread ExecutorService.',
        'Write Stream pipelines using flatMap(), groupingBy(), and Comparator.comparing() to find top 3 cities by revenue and detect duplicate SKUs with O(N) HashSet lookup.',
        'Add custom InvalidOrderException (extending RuntimeException) and try-with-resources CSV export using StringBuilder.',
      ],
      deliverables: [
        'Clean Java 21 package demonstrating HashMap/ConcurrentHashMap atomicity, Streams, Optional, records, and try-with-resources.',
        'Ready-to-speak live coding fluency for Capgemini / product-company Core Java rounds.',
      ],
    },
    comparisonTitle: 'Core Java Collections & String Decision Matrix',
    comparisonHeaders: ['Option A', 'Option B', 'Interview Selection Rule'],
    comparisonRows: [
      {
        dimension: 'Indexed List Access',
        optionA: 'ArrayList (O(1) get, contiguous array)',
        optionB: 'LinkedList (O(N) get, doubly-linked nodes)',
        interviewRule: 'Default to ArrayList for speed and CPU cache locality; use ArrayDeque for queues/stacks.',
      },
      {
        dimension: 'Map Thread Safety',
        optionA: 'ConcurrentHashMap (CAS + per-bucket lock, no null keys)',
        optionB: 'Hashtable / Collections.synchronizedMap (locks whole map)',
        interviewRule: 'Always pick ConcurrentHashMap for concurrent workloads; raw HashMap is strictly single-threaded.',
      },
      {
        dimension: 'Key Ordering in Maps',
        optionA: 'LinkedHashMap (preserves insertion or LRU access order, O(1))',
        optionB: 'TreeMap (sorted Red-Black Tree by key, O(log N))',
        interviewRule: 'Use LinkedHashMap(cap, 0.75f, true) for LRU caches; TreeMap when range queries or sorted keys are required.',
      },
      {
        dimension: 'String Building in Loops',
        optionA: 'StringBuilder (mutable, unsynchronized, O(N))',
        optionB: 'String += concatenation (immutable copies, O(N^2))',
        interviewRule: 'Use StringBuilder inside loops; StringBuffer only when asked about legacy synchronized classes.',
      },
      {
        dimension: 'Error Strategy',
        optionA: 'Unchecked RuntimeException (domain errors, rolls back @Transactional)',
        optionB: 'Checked Exception (IOException, forced try/catch by compiler)',
        interviewRule: 'Use custom RuntimeExceptions for REST/service business errors and wrap streams in try-with-resources.',
      },
    ],
    codeBlueprint: {
      title: 'Immutable Record Key, Atomic ConcurrentHashMap Merge & Fused Stream Analytics',
      language: 'java',
      snippet: `import java.math.BigDecimal;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

public record OrderItem(String sku, String category, BigDecimal price, int qty) {
    public BigDecimal subtotal() {
        return price.multiply(BigDecimal.valueOf(qty));
    }
}

public record Order(String id, String city, boolean paid, List<OrderItem> items) {}

public final class OrderAnalytics {
    private final ConcurrentHashMap<String, BigDecimal> liveTotals = new ConcurrentHashMap<>();

    // Atomic thread-safe update: never do get() then put() under concurrency!
    public void recordPayment(Order order) {
        if (!order.paid()) return;
        for (OrderItem item : order.items()) {
            liveTotals.merge(item.category(), item.subtotal(), BigDecimal::add);
        }
    }

    // Single lazy Stream pipeline flattening nested items -> revenue by category
    public Map<String, BigDecimal> revenueByCategory(List<Order> orders) {
        return orders.stream()
            .filter(Order::paid)
            .flatMap(o -> o.items().stream())
            .collect(Collectors.groupingBy(
                OrderItem::category,
                Collectors.reducing(BigDecimal.ZERO, OrderItem::subtotal, BigDecimal::add)
            ));
    }

    public Optional<String> topCategory(List<Order> orders) {
        return revenueByCategory(orders).entrySet().stream()
            .max(Map.Entry.comparingByValue())
            .map(Map.Entry::getKey);
    }
}`,
      explanation:
        'Notice three interview gold standards in 35 lines: Java 17 records give automatic immutable value-based equals/hashCode; ConcurrentHashMap.merge() updates totals atomically without race conditions; and flatMap() + groupingBy() computes exact BigDecimal totals in one clean Stream pass.',
    },
    pitfalls: [
      'Using == instead of .equals() to compare Strings or boxed Integers—Integer caching only covers -128 to 127, so Integer a = 200; Integer b = 200; evaluates a == b as false!',
      'Using a mutable entity object as a HashMap key and changing one of its fields afterward—its hashCode changes, making the entry unreachable forever.',
      'Forgetting that Java Streams can only be consumed ONCE—reusing the same Stream reference after a terminal operation throws IllegalStateException.',
      'Writing a parallelStream() blindly on small lists or blocking I/O calls—parallelStream shares the global ForkJoinPool.commonPool() and can starve the entire JVM.',
    ],
    quiz: [
      {
        id: 'java-c4-q1',
        domainSlug: 'fullstack-java',
        chapterId: 'java-collections-streams-exceptions',
        difficulty: 'Foundational',
        prompt:
          'Under what exact conditions does Java 8+ convert a HashMap bucket from a Linked List into a balanced Red-Black Tree?',
        options: [
          'As soon as any 2 keys collide in the same bucket',
          'When a bucket chain reaches 8 entries AND total table capacity is at least 64 (otherwise it resizes first)',
          'Only when you call map.treeify() manually',
          'Whenever the HashMap load factor exceeds 0.50',
        ],
        correctIndex: 1,
        rationale:
          'TREEIFY_THRESHOLD is 8 and MIN_TREEIFY_CAPACITY is 64. If capacity is below 64, HashMap doubles the table first to spread collisions before converting to a Red-Black Tree.',
      },
      {
        id: 'java-c4-q2',
        domainSlug: 'fullstack-java',
        chapterId: 'java-collections-streams-exceptions',
        difficulty: 'Foundational',
        prompt:
          'What happens if a custom class overrides equals() properly but forgets to override hashCode(), and you use it as a HashMap key?',
        options: [
          'The code fails to compile',
          'HashMap falls back to linear scan and still finds the key',
          'Two logically equal keys get different hashCodes, land in different buckets, and map.get() returns null',
          'Java automatically generates a value-based hashCode at runtime',
        ],
        correctIndex: 2,
        rationale:
          'Without overriding hashCode(), Object.hashCode() hashes memory addresses. Even though equals() returns true, HashMap looks in the wrong bucket and misses the key.',
      },
      {
        id: 'java-c4-q3',
        domainSlug: 'fullstack-java',
        chapterId: 'java-collections-streams-exceptions',
        difficulty: 'Applied',
        prompt:
          'Why does Integer x = 100; Integer y = 100; return true for (x == y), whereas Integer a = 200; Integer b = 200; returns false?',
        options: [
          'Java caches boxed Integer instances between -128 and 127 in IntegerCache, reusing references only in that range',
          'Numbers above 127 overflow signed byte variables',
          'The == operator automatically calls .equals() for values under 128',
          'JVM garbage collects objects above 127 immediately',
        ],
        correctIndex: 0,
        rationale:
          'Integer.valueOf() caches values from -128 to 127. Above 127, two distinct Heap objects are allocated—always compare wrapper objects with .equals().',
      },
      {
        id: 'java-c4-q4',
        domainSlug: 'fullstack-java',
        chapterId: 'java-collections-streams-exceptions',
        difficulty: 'Applied',
        prompt:
          'How does Java 8+ ConcurrentHashMap achieve much higher concurrency than legacy Hashtable?',
        options: [
          'It disables thread synchronization completely',
          'It uses lock-free CAS for empty buckets and locks only the single colliding bucket head node during writes, while reads are mostly lock-free',
          'It clones the entire map on every put() operation',
          'It runs all writes on a single background daemon thread',
        ],
        correctIndex: 1,
        rationale:
          'Hashtable locks the entire table on every get and put. Java 8 ConcurrentHashMap combines volatile reads, CAS insertion, and per-bucket head locking.',
      },
      {
        id: 'java-c4-q5',
        domainSlug: 'fullstack-java',
        chapterId: 'java-collections-streams-exceptions',
        difficulty: 'Applied',
        prompt:
          'What happens when you run list.stream().filter(x -> { System.out.println(x); return x > 5; }); WITHOUT chaining a terminal operation like .toList()?',
        options: [
          'Every item is printed immediately and filtered in place',
          'Nothing prints at all because intermediate Stream operations are lazy and only execute when a terminal operation is invoked',
          'The JVM throws a StreamNotClosedException',
          'It prints only the first element',
        ],
        correctIndex: 1,
        rationale:
          'Intermediate operations (filter, map, flatMap) merely record pipeline stages; zero elements are processed until a terminal operation triggers evaluation.',
      },
      {
        id: 'java-c4-q6',
        domainSlug: 'fullstack-java',
        chapterId: 'java-collections-streams-exceptions',
        difficulty: 'System Design',
        prompt:
          'Which exception type causes Spring @Transactional to automatically roll back a database transaction by default?',
        options: [
          'Only Checked Exceptions like IOException',
          'Unchecked exceptions (RuntimeException subclasses) and Errors—NOT Checked Exceptions unless rollbackFor is specified',
          'Every Throwable including custom Checked Exceptions automatically',
          'Transactions only roll back when System.exit() is called',
        ],
        correctIndex: 1,
        rationale:
          'Spring rolls back by default on unchecked RuntimeExceptions and Errors. Checked exceptions commit unless you configure @Transactional(rollbackFor = Exception.class).',
      },
      {
        id: 'java-c4-q7',
        domainSlug: 'fullstack-java',
        chapterId: 'java-collections-streams-exceptions',
        difficulty: 'Foundational',
        prompt:
          'Why is String immutable in Java, and what should you use instead when concatenating thousands of strings inside a loop?',
        options: [
          'Strings are immutable for String Pool sharing, cached hashCodes, and security; use StringBuilder inside single-threaded loops for O(N) performance',
          'Strings are immutable because Java cannot resize arrays; use LinkedList<Character> instead',
          'Strings are mutable by default unless declared final',
          'Use StringBuffer everywhere because StringBuilder throws NullPointerException',
        ],
        correctIndex: 0,
        rationale:
          'Immutability enables String Pool interning, thread safety, and safe HashMap keys. For loop concatenation, StringBuilder avoids O(N^2) temporary String copies.',
      },
    ],
    vivaPrompts: [
      {
        id: 'java-c4-v1',
        question: 'Walk me step by step through what happens internally when you call map.put("book", 499) on a Java HashMap.',
        modelAnswer:
          'First, HashMap calls key.hashCode() and applies a perturbation XOR (h ^ (h >>> 16)) to spread upper bits. Next, it locates the bucket slot via (capacity - 1) & hash inside the power-of-2 Node[] array (initial capacity 16). If the slot is empty, it inserts a new Node; if occupied, it traverses the chain comparing hash and equals() to update an existing key or append. If a bucket reaches 8 colliding nodes (and table capacity is at least 64), Java 8 converts that chain into a Red-Black Tree for O(log N) worst-case lookups. Finally, if total entries exceed capacity * 0.75 (12 initially), the array doubles to 32 and re-distributes entries.',
        likelyFollowUp: 'Why does ConcurrentHashMap forbid null keys and null values whereas HashMap allows one null key?',
      },
      {
        id: 'java-c4-v2',
        question: 'What is the difference between Fail-Fast and Fail-Safe iterators in Java?',
        modelAnswer:
          'Fail-Fast iterators (ArrayList, HashMap, HashSet) track an internal structural modification counter called modCount. If the collection is modified directly outside iterator.remove() during iteration, they immediately throw ConcurrentModificationException to stop silent data corruption. Fail-Safe iterators (CopyOnWriteArrayList, ConcurrentHashMap) work on an immutable snapshot or weakly consistent view so they never throw ConcurrentModificationException—at the trade-off that CopyOnWriteArrayList clones the entire backing array on every write, making it suitable only for read-heavy lists.',
        likelyFollowUp: 'How do you safely remove matching items from an ArrayList without triggering ConcurrentModificationException?',
      },
      {
        id: 'java-c4-v3',
        question: 'Explain the difference between map() and flatMap() in Java Streams with a concrete example.',
        modelAnswer:
          'Both map() and flatMap() are lazy intermediate operations, but map() performs a 1-to-1 transformation (for example, turning each Order into its BigDecimal total, producing Stream<BigDecimal>). By contrast, flatMap() performs a 1-to-many transformation where each element produces a Stream—such as order.items().stream()—and flattens all nested streams into a single continuous Stream<OrderItem> so downstream filters and collectors can process every item uniformly.',
        likelyFollowUp: 'Can you reuse the same Java Stream variable twice if you want both count() and max()?',
      },
      {
        id: 'java-c4-v4',
        question: 'Why do modern Java backends prefer Java 17 records for API DTOs instead of traditional POJOs or JPA @Entity classes?',
        modelAnswer:
          'Java records concisely declare shallowly immutable data carriers with auto-generated canonical constructors, accessor methods, value-based equals(), hashCode(), and toString(). That makes them ideal for Jackson REST request/response DTOs because payloads cannot be mutated accidentally. However, a JPA @Entity CANNOT be a record because Hibernate requires a non-final class, a no-argument constructor, and mutable fields to create lazy-loading proxies and perform dirty checking.',
        likelyFollowUp: 'If a record contains a List field, is that record deeply immutable by default?',
      },
      {
        id: 'java-c4-v5',
        question: 'How does try-with-resources prevent resource leaks better than a manual finally block?',
        modelAnswer:
          'Any object implementing AutoCloseable (like JDBC Connection, PreparedStatement, or BufferedReader) declared inside try (...) is guaranteed by the compiler to close in reverse declaration order upon exiting the block. Equally important, if both the try body and close() throw exceptions, try-with-resources keeps the original business exception as the primary error and attaches the close failure as a suppressed exception—whereas a manual finally block would overwrite and hide the real root cause.',
        likelyFollowUp: 'Why should domain exceptions in Spring Boot extend RuntimeException instead of checked Exception?',
      },
    ],
    flashcards: [
      {
        id: 'java-c4-f1',
        front: 'HashMap Default Capacity, Load Factor & Treeify Threshold',
        back: 'Initial capacity = 16, Load Factor = 0.75 (resizes at 12 entries), TREEIFY_THRESHOLD = 8 (when capacity >= 64), UNTREEIFY_THRESHOLD = 6.',
        interviewTip: 'Mention MIN_TREEIFY_CAPACITY = 64—interviewers love seeing you know it resizes before treeifying small tables.',
      },
      {
        id: 'java-c4-f2',
        front: 'equals() vs. hashCode() Contract Rule',
        back: 'If a.equals(b) is true, a.hashCode() MUST equal b.hashCode(). Equal hashCodes do NOT guarantee equals() is true (that is a hash collision).',
        interviewTip: 'Always add that Map keys should be immutable so their hashCode never shifts after insertion.',
      },
      {
        id: 'java-c4-f3',
        front: 'Why can’t a Java record be a JPA @Entity?',
        back: 'Records are final with immutable fields and no default no-arg constructor; Hibernate needs non-final classes and setters/proxies for lazy loading and dirty checking.',
        interviewTip: 'Pair this with: "Use records for Controller DTOs and standard classes for JPA Entities."',
      },
      {
        id: 'java-c4-f4',
        front: 'String vs. StringBuilder vs. StringBuffer',
        back: 'String: immutable, String Pool cached. StringBuilder: mutable, fastest, single-threaded. StringBuffer: mutable, synchronized (legacy thread-safe).',
        interviewTip: 'Mention Java 9+ Compact Strings (byte[] instead of char[]) for bonus JVM polish.',
      },
      {
        id: 'java-c4-f5',
        front: 'Atomic ConcurrentHashMap Pattern',
        back: 'Use map.computeIfAbsent() or map.merge(k, v, remappingFn) instead of separate get() + put() to avoid check-then-act race conditions.',
        interviewTip: 'Emphasize that ConcurrentHashMap is thread-safe per single method call, not across two separate calls.',
      },
    ],
  },
  {
    id: 'spring-cloud-jwt-storebook',
    number: '05',
    title: 'Spring Cloud Microservices, Stateless JWT Security, Eureka, API Gateway & JUnit/Mockito (StoreBook Playbook)',
    estimatedMinutes: 85,
    mentalModel:
      'In a real Spring Boot microservice system like StoreBook, clients NEVER talk directly to internal services on random ports. Every request enters one Spring Cloud API Gateway, passes a Stateless JWT Security Filter, resolves healthy service replicas dynamically via Netflix Eureka, transfers clean DTOs validated by Bean Validation, and stays regression-proof via fast JUnit 5 + Mockito tests and Postman contract collections.',
    interviewerFocus:
      'StoreBook architecture walkthrough, Spring Security 6 SecurityFilterChain + OncePerRequestFilter JWT flow, Netflix Eureka Service Discovery + client-side load balancing (lb://), Spring Cloud API Gateway routing & cross-cutting filters, Layered Controller-Service-Repository + DTOs + @RestControllerAdvice, and JUnit 5 / Mockito (@WebMvcTest vs. @SpringBootTest) + Postman testing.',
    plainEnglishGuide: {
      whyItMatters:
        'Your resume highlights both your StoreBook microservices project (Spring Boot, MySQL, Docker, Eureka, API Gateway, JWT Spring Security) and your Capgemini Exceller training (layered Controller-Service-Repository, DTOs, Postman testing of 25+ endpoints). Mastering this chapter lets you defend every single bullet on your resume with senior-level clarity.',
      everydayAnalogyTitle: 'An Airport Security Gate, Flight Directory & Terminal Shuttle',
      everydayAnalogy:
        'Imagine a busy international airport. Passengers (React frontend requests) never walk straight onto the tarmac to guess where their plane is parked. Everyone enters through ONE Front Gate (Spring Cloud API Gateway) where Security checks their boarding pass signature (Stateless JWT Filter). Then the Gate checks the Live Flight Board (Netflix Eureka) to see which runways currently have healthy planes (Order Service replicas) and shuttles the passenger straight there.',
      glossary: [
        {
          term: 'Spring Cloud API Gateway',
          plainMeaning:
            'The single public front door for all microservices. It handles routing (/api/books/** -> book-service), CORS, rate limiting, and JWT validation in one place instead of duplicating logic across every service.',
        },
        {
          term: 'Netflix Eureka (Service Registry)',
          plainMeaning:
            'A live phonebook where every microservice registers its current IP/port on startup and sends heartbeats every 30 seconds so other services can call lb://order-service by name instead of fragile hardcoded URLs.',
        },
        {
          term: 'Stateless JWT SecurityFilterChain',
          plainMeaning:
            'Spring Security 6 configuration with SessionCreationPolicy.STATELESS and a custom OncePerRequestFilter that verifies the Authorization: Bearer token on every request and populates SecurityContextHolder without storing server sessions.',
        },
        {
          term: 'DTO (Data Transfer Object)',
          plainMeaning:
            'A dedicated request/response class (ideally a Java record) that shields your JPA @Entity database schema from external API clients—preventing mass-assignment hacks and leaking fields like passwordHash.',
        },
        {
          term: '@RestControllerAdvice',
          plainMeaning:
            'A centralized global exception handler that catches domain exceptions like BookNotFoundException or MethodArgumentNotValidException across all controllers and converts them into consistent RFC-7807 / JSON error bodies.',
        },
        {
          term: '@WebMvcTest vs. @SpringBootTest',
          plainMeaning:
            '@WebMvcTest boots only the web controller slice with mocked services (runs in ~1 second); @SpringBootTest loads the entire Spring application context for full end-to-end integration tests.',
        },
      ],
    },
    conceptVisual: {
      kind: 'spring-microservices-storebook',
      title: 'StoreBook Microservices Architecture: API Gateway, JWT Filter, Eureka & Layered Services',
      caption:
        'End-to-end request lifecycle for StoreBook: React frontend calls API Gateway -> Stateless JWT Validation -> Eureka lb:// service lookup -> Controller-Service-Repository + DTOs -> MySQL inside Docker containers.',
      keyTakeawayCallout:
        'React calls ONLY API Gateway -> JWT Filter validates stateless Bearer tokens -> Eureka resolves healthy lb:// service replicas -> Thin Controllers hand @Valid DTOs to @Transactional Services.',
    },
    diagram: {
      id: 'java-spring-cloud-gateway',
      title: 'Interactive Lab: StoreBook API Gateway & Eureka Dynamic Discovery',
      subtitle:
        'Scale Book/Order microservice replicas and compare brittle hardcoded localhost URLs against Eureka lb:// dynamic load balancing + Gateway edge JWT protection.',
      modes: [
        {
          label: 'Hardcoded Static URLs',
          description: 'Brittle localhost:port links break whenever Docker containers restart or scale.',
        },
        {
          label: 'Eureka Discovery + API Gateway',
          description: 'Dynamic lb:// service discovery load-balances across healthy replicas with edge JWT checks.',
        },
      ],
      slider: {
        label: 'Healthy Microservice Replicas',
        unit: 'pods',
        min: 1,
        max: 6,
        step: 1,
        defaultValue: 3,
      },
      nodes: [
        { id: 'client', label: 'React / Postman', sublabel: 'Bearer JWT Header', x: 24, y: 84, width: 145, height: 64, kind: 'client' },
        { id: 'gateway', label: 'API Gateway', sublabel: 'JWT + Route + CORS', x: 210, y: 84, width: 148, height: 64, kind: 'security' },
        { id: 'eureka', label: 'Eureka Server', sublabel: 'Heartbeats & lb://', x: 398, y: 84, width: 152, height: 64, kind: 'service' },
        { id: 'svc', label: 'StoreBook Services', sublabel: 'Book/Order + MySQL', x: 590, y: 84, width: 156, height: 64, kind: 'data' },
      ],
      edges: [
        { id: 'e1', from: 'client', to: 'gateway', label: 'HTTPS + JWT', activeInSteps: [0, 1] },
        { id: 'e2', from: 'gateway', to: 'eureka', label: 'lb:// resolve', activeInSteps: [1, 2] },
        { id: 'e3', from: 'eureka', to: 'svc', label: 'Healthy pod', activeInSteps: [2, 3] },
      ],
      steps: [
        {
          title: 'Step 1 · Single Public Entry at API Gateway',
          summary:
            'React calls https://api.storebook.app/api/orders with Authorization: Bearer <JWT>. Internal Book and Order services stay hidden on a private Docker network.',
          activeNodeIds: ['client', 'gateway'],
          highlightMetricNote: 'Never expose internal microservice ports directly to public browsers.',
        },
        {
          title: 'Step 2 · Stateless Edge Security & Routing',
          summary:
            'API Gateway validates CORS, rate limits, and verifies JWT signature/expiry before routing /api/orders/** to lb://order-service.',
          activeNodeIds: ['gateway'],
          highlightMetricNote: 'SessionCreationPolicy.STATELESS scales horizontally with zero server session RAM.',
        },
        {
          title: 'Step 3 · Dynamic Discovery via Netflix Eureka',
          summary:
            'Eureka maintains a live registry of healthy container instances. If container #2 crashes, Eureka evicts it so traffic automatically shifts to healthy replicas.',
          activeNodeIds: ['gateway', 'eureka'],
          highlightMetricNote: 'Use lb://order-service logical names so scaling replicas needs zero config changes.',
        },
        {
          title: 'Step 4 · Clean Layered Execution (Controller -> Service -> JPA)',
          summary:
            'OrderController validates the Request DTO (@Valid), delegates business rules to OrderService (@Transactional), persists via OrderRepository, and returns a clean Response DTO.',
          activeNodeIds: ['svc'],
          highlightMetricNote: 'Centralize error JSON with @RestControllerAdvice and cap downstream timeouts with Resilience4j.',
        },
      ],
    },
    concepts: [
      {
        heading: 'Spring Security 6 Stateless JWT Architecture (No Legacy WebSecurityConfigurerAdapter)',
        body:
          'One instant way interviewers spot outdated tutorial knowledge is asking how you configure Spring Security in Spring Boot 3+. WebSecurityConfigurerAdapter was removed in Spring Security 6. Modern apps declare a SecurityFilterChain @Bean with CSRF disabled for stateless REST APIs, SessionCreationPolicy.STATELESS, BCryptPasswordEncoder, and a custom JwtAuthenticationFilter extending OncePerRequestFilter registered before UsernamePasswordAuthenticationFilter.',
        steps: [
          'On POST /api/auth/login, AuthenticationManager verifies credentials against UserDetailsService + BCryptPasswordEncoder and issues a signed JWT containing sub (userId), roles, iat, and short exp.',
          'On protected endpoints, JwtAuthenticationFilter extracts the Bearer token, validates signature and expiration, creates a UsernamePasswordAuthenticationToken with GrantedAuthorities, and stores it in SecurityContextHolder.',
          'Use @PreAuthorize("hasRole(\'ADMIN\')") on admin catalog routes and verify resource ownership inside the Service layer so User A cannot view User B’s StoreBook orders (preventing IDOR).',
        ],
        realWorldExample:
          'In StoreBook, public browsing routes (/api/books/** GET, /api/auth/**) use permitAll(), checkout routes require authenticated(), and inventory mutations require hasRole("ADMIN")—all enforced cleanly in one SecurityFilterChain bean.',
        keyTakeaway:
          'Modern Spring Security 6 uses SecurityFilterChain beans, SessionCreationPolicy.STATELESS, BCryptPasswordEncoder, and a OncePerRequestFilter JWT filter placed before UsernamePasswordAuthenticationFilter.',
      },
      {
        heading: 'Netflix Eureka Service Discovery & Spring Cloud API Gateway',
        body:
          'When you containerize microservices with Docker Compose or Kubernetes, IP addresses and ports change every time a container restarts or scales horizontally. Hardcoding http://localhost:8082 breaks immediately. Netflix Eureka solves this via Client-Side Service Discovery: each microservice runs a Eureka Client that registers its logical name (e.g., BOOK-SERVICE) and sends periodic heartbeats to Eureka Server.',
        steps: [
          'Spring Cloud API Gateway acts as the single public reverse proxy—mapping path predicates like /api/books/** to uri: lb://book-service (where lb:// triggers Spring Cloud LoadBalancer round-robin across healthy Eureka instances).',
          'Cross-cutting concerns—CORS headers, request correlation IDs (X-Request-Id), rate limiting, and JWT signature checks—live cleanly at the Gateway so downstream services focus purely on business logic.',
          'For synchronous service-to-service calls (e.g., Order Service checking stock in Book Service), use OpenFeign (@FeignClient("book-service")) or RestClient/WebClient paired with timeouts and a Resilience4j Circuit Breaker so a slow Book Service never cascades and freezes Order Service.',
        ],
        realWorldExample:
          'In StoreBook’s Docker Compose stack, starting two instances of book-service automatically registers both with eureka-server; API Gateway splits incoming /api/books traffic 50/50 with zero config edits.',
        keyTakeaway:
          'API Gateway centralizes routing and edge security, Eureka eliminates hardcoded container IPs via heartbeats and lb:// discovery, and Resilience4j timeouts stop cascading failures.',
      },
      {
        heading: 'Layered Architecture, DTO Validation & @RestControllerAdvice (Capgemini Exceller Standard)',
        body:
          'Enterprise Java teams like Capgemini evaluate whether your codebase separates responsibilities cleanly across Controller, Service, and Repository layers. Never inject a JpaRepository directly into a @RestController and never accept or return raw @Entity objects in HTTP JSON!',
        steps: [
          'Controller Layer (@RestController): Handles HTTP routing, parses DTOs with @Valid (Jakarta Bean Validation like @NotBlank, @Positive), and returns ResponseEntity<Dto> with proper status codes (201 Created, 204 No Content). Zero business logic.',
          'Service Layer (@Service): Owns business rules, orchestrates repositories, manages @Transactional boundaries, and maps between Entities and DTOs (via MapStruct or clean mapper methods).',
          'Repository Layer (@Repository / JpaRepository): Encapsulates database persistence, JPQL JOIN FETCH queries, and Spring Data derived queries.',
          'Global Error Handling (@RestControllerAdvice): Catches MethodArgumentNotValidException (400 field-error map), ResourceNotFoundException (404), and DataIntegrityViolationException (409 Conflict) into one uniform JSON envelope without leaking stack traces.',
        ],
        realWorldExample:
          'During your Capgemini Exceller training, returning raw JPA entities would expose internal foreign keys and cause Jackson infinite JSON recursion on bidirectional @OneToMany/@ManyToOne links—DTO records eliminate both bugs permanently.',
        keyTakeaway:
          'Keep Controllers thin, put business rules and @Transactional in Services, validate inputs with @Valid DTOs, and centralize JSON error responses in @RestControllerAdvice.',
      },
      {
        heading: 'Unit & Slice Testing With JUnit 5, Mockito & Contract Verification With Postman',
        body:
          'Freshers who can explain HOW they tested their Spring Boot APIs stand out immediately. Testing follows a fast pyramid: pure JUnit 5 + Mockito unit tests for Service business rules (milliseconds), @WebMvcTest slice tests for Controller validation & status codes (~1s), and automated Postman collections for end-to-end API contract verification.',
        steps: [
          'Service Unit Tests (@ExtendWith(MockitoExtension.class)): Annotate dependencies with @Mock and the target service with @InjectMocks. Stub repository calls with when(...).thenReturn(...) and assert outcomes plus verify(repo, times(1)).save(...).',
          'Controller Slice Tests (@WebMvcTest(BookController.class)): Use MockMvc to fire real JSON HTTP requests, verify @Valid 400 validation failures, check 401/403 security rules, and assert JSONPath fields without booting MySQL.',
          'Postman 25+ Endpoint Suites: Organize folders (Auth, Books, Orders, Admin), store {{baseUrl}} and {{accessToken}} in Environment Variables, auto-save the JWT inside the Login request’s Tests script, and assert both happy paths (200/201) and negative paths (400/401/403/404/409).',
        ],
        realWorldExample:
          'Explaining how you tested 25+ endpoints in Postman during Capgemini Exceller by automating JWT extraction via pm.environment.set("token", pm.response.json().accessToken) and verifying 400/404/409 edge cases proves genuine production discipline.',
        keyTakeaway:
          'Use Mockito unit tests for fast Service logic checks, @WebMvcTest + MockMvc for Controller HTTP contracts, and variable-driven Postman test suites for full-stack API verification.',
      },
      {
        heading: 'Containerizing StoreBook With Docker Compose & Externalized Profiles',
        body:
          'A microservice that only runs on your laptop with hardcoded localhost MySQL passwords fails production readiness. Spring Boot Profiles (application.yml + application-docker.yml) paired with environment variables (${DB_URL}, ${JWT_SECRET}) allow the exact same JAR to run locally against localhost or inside Docker Compose over an internal bridge network.',
        steps: [
          'Build each Spring Boot service with a Multi-Stage Dockerfile: Stage 1 uses maven:3.9-eclipse-temurin-21 to build the fat JAR; Stage 2 copies ONLY target/*.jar into eclipse-temurin:21-jre-alpine (cutting image size from ~700 MB to ~180 MB).',
          'In docker-compose.yml, connect mysql, eureka-server, api-gateway, book-service, and order-service on a shared user-defined bridge network so containers resolve each other by service name (e.g., jdbc:mysql://mysql:3306/storebook).',
          'Add Spring Boot Actuator (/actuator/health) and Docker healthcheck probes with depends_on: condition: service_healthy so services wait until MySQL and Eureka are truly ready before booting.',
        ],
        realWorldExample:
          'When an interviewer asks "How did StoreBook services talk inside Docker?", answer: "Over a custom Docker bridge network using service hostnames for MySQL and Eureka registration, with secrets injected via .env variables and Actuator healthchecks gating startup."',
        keyTakeaway:
          'Never bake secrets or localhost into JARs—externalize config via environment variables, shrink images with multi-stage JRE Dockerfiles, and gate startup with Actuator healthchecks.',
      },
    ],
    workedExample: {
      title: 'Defending StoreBook End-to-End in a 3-Minute Technical Interview Walkthrough',
      scenario:
        'An interviewer points to StoreBook on your resume and asks: "Walk me through what happens from the moment a user clicks Buy Now in React until the order is saved in MySQL—and what happens if Book Service goes down mid-checkout?"',
      steps: [
        {
          stepTitle: 'Step 1 · Frontend Request -> API Gateway Edge',
          detail:
            'React sends POST /api/orders with Authorization: Bearer <JWT> and an Idempotency-Key header. Spring Cloud API Gateway terminates CORS, verifies the JWT signature/expiry, and routes /api/orders/** via lb://order-service using Eureka’s live instance list.',
        },
        {
          stepTitle: 'Step 2 · Controller Validation & Service Transaction',
          detail:
            'OrderController validates CreateOrderRequest DTO (@Valid). OrderService extracts the authenticated userId from SecurityContextHolder (never trusting userId from JSON) and begins a @Transactional boundary.',
        },
        {
          stepTitle: 'Step 3 · Inter-Service Call & Resilience4j Protection',
          detail:
            'OrderService checks stock and prices via OpenFeign to lb://book-service with a strict 2-second timeout and Resilience4j Circuit Breaker. If Book Service is down, the circuit opens quickly and returns a clean 503 Service Unavailable via @RestControllerAdvice instead of hanging all Tomcat threads.',
        },
        {
          stepTitle: 'Step 4 · MySQL Commit & Clean 201 Response',
          detail:
            'Once stock is reserved atomically, OrderRepository persists the Order in MySQL, commits the transaction, and returns 201 Created with OrderResponseDto.',
        },
      ],
      finalAnswer:
        'Structuring your project pitch as Client -> Gateway/JWT -> Eureka Discovery -> Thin Controller/DTO -> @Transactional Service + Circuit Breaker -> MySQL immediately signals production-ready backend maturity.',
    },
    miniProject: {
      title: 'Mini-StoreBook: Stateless JWT Security, @RestControllerAdvice & Mockito Test Suite',
      estimatedMinutes: 55,
      goal:
        'Implement a clean, production-structured Book & Order Spring Boot 3 microservice module with Java 17 record DTOs, Stateless JWT filter, global exception handler, and JUnit 5 + Mockito tests.',
      architectureSteps: [
        'Create BookCreateRequest (@NotBlank title, @Positive price, @Min(0) stock) and BookResponse Java record DTOs separating HTTP contracts from BookEntity.',
        'Configure a Spring Security 6 SecurityFilterChain bean with SessionCreationPolicy.STATELESS, BCryptPasswordEncoder, public GET /api/books, and ADMIN-only POST/DELETE.',
        'Add @RestControllerAdvice mapping MethodArgumentNotValidException -> 400 field error map and BookNotFoundException -> 404 ProblemDetail JSON.',
        'Write 3 Mockito unit tests in BookServiceTest (happy path create, missing book throws 404, insufficient stock throws 409) plus 2 @WebMvcTest MockMvc tests verifying 400 validation and 401 unauthorized.',
      ],
      deliverables: [
        'Clean layered Spring Boot 3 repository directly mirroring your StoreBook + Capgemini Exceller resume claims.',
        'Exportable Postman collection with automated JWT environment variable chaining across happy and negative test cases.',
      ],
    },
    comparisonTitle: 'Spring Boot & Microservices Architecture Decision Matrix',
    comparisonHeaders: ['Option A', 'Option B', 'Interview Selection Rule'],
    comparisonRows: [
      {
        dimension: 'API Contracts',
        optionA: 'Java Record DTOs + @Valid',
        optionB: 'Exposing JPA @Entity directly in Controller',
        interviewRule: 'Always use DTOs to prevent mass assignment, password leaks, and lazy-loading JSON serialization errors.',
      },
      {
        dimension: 'Service Discovery',
        optionA: 'Netflix Eureka / K8s DNS (lb://service-name)',
        optionB: 'Hardcoded http://localhost:8082 URLs',
        interviewRule: 'Use dynamic discovery so scaling replicas or restarting Docker containers never breaks routing.',
      },
      {
        dimension: 'Spring Testing Layers',
        optionA: 'JUnit 5 + Mockito / @WebMvcTest (fast, isolated)',
        optionB: '@SpringBootTest (full context, slow)',
        interviewRule: 'Run 80% fast Mockito unit & @WebMvcTest slice tests; reserve @SpringBootTest for critical end-to-end flows.',
      },
      {
        dimension: 'Auth Session Model',
        optionA: 'Stateless JWT + SecurityFilterChain',
        optionB: 'Stateful JSESSIONID in server RAM',
        interviewRule: 'Stateless JWT scales horizontally across microservices behind API Gateway without sticky sessions.',
      },
      {
        dimension: 'Fault Tolerance',
        optionA: 'Timeouts + Resilience4j Circuit Breaker',
        optionB: 'Unbounded synchronous Feign/RestTemplate calls',
        interviewRule: 'Always cap downstream HTTP timeouts so one hung microservice cannot exhaust every thread in the caller.',
      },
    ],
    codeBlueprint: {
      title: 'Spring Security 6 Stateless Chain + Global @RestControllerAdvice + Mockito Service Test',
      language: 'java',
      snippet: `@Configuration
@EnableMethodSecurity
public class SecurityConfig {
    @Bean
    SecurityFilterChain filterChain(HttpSecurity http, JwtAuthFilter jwtFilter) throws Exception {
        return http
            .csrf(AbstractHttpConfigurer::disable)
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**", "/actuator/health").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/books/**").permitAll()
                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                .anyRequest().authenticated()
            )
            .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class)
            .build();
    }
}

@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(BookNotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleNotFound(BookNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
            .body(Map.of("error", "NOT_FOUND", "message", ex.getMessage()));
    }
}

@ExtendWith(MockitoExtension.class)
class BookServiceTest {
    @Mock BookRepository repo;
    @InjectMocks BookService service;

    @Test
    void throwsWhenBookMissing() {
        when(repo.findById(99L)).thenReturn(Optional.empty());
        assertThrows(BookNotFoundException.class, () -> service.getBookOrThrow(99L));
        verify(repo, times(1)).findById(99L);
    }
}`,
      explanation:
        'Three production Spring Boot 3 pillars in one compact reference: modern SecurityFilterChain without deprecated adapters, centralized @RestControllerAdvice JSON errors, and fast zero-database Mockito unit testing.',
    },
    pitfalls: [
      'Mentioning WebSecurityConfigurerAdapter in a 2025/2026 Java interview—it was completely removed in Spring Boot 3 / Spring Security 6 in favor of SecurityFilterChain @Bean.',
      'Returning JPA @Entity objects directly from @RestController—triggers Jackson infinite recursion on bidirectional relationships and exposes internal columns.',
      'Calling a downstream microservice synchronously with no timeout—if Book Service hangs for 60 seconds, all 200 Order Service Tomcat threads freeze and take down the entire platform.',
      'Writing only @SpringBootTest tests that boot Hibernate + MySQL for every single method, making CI pipelines crawl instead of using Mockito unit tests and @WebMvcTest slices.',
    ],
    quiz: [
      {
        id: 'java-c5-q1',
        domainSlug: 'fullstack-java',
        chapterId: 'spring-cloud-jwt-storebook',
        difficulty: 'Foundational',
        prompt:
          'In Spring Boot 3 / Spring Security 6, what replaced the removed WebSecurityConfigurerAdapter class for configuring stateless JWT security?',
        options: [
          'Declaring a SecurityFilterChain @Bean configured with SessionCreationPolicy.STATELESS and a OncePerRequestFilter',
          'Putting JWT secrets inside application.html',
          'Extending HttpServlet directly in every controller',
          'Enabling sticky Tomcat sessions in web.xml',
        ],
        correctIndex: 0,
        rationale:
          'Spring Security 6 uses component-based configuration via a SecurityFilterChain @Bean with lambda DSL and stateless session management.',
      },
      {
        id: 'java-c5-q2',
        domainSlug: 'fullstack-java',
        chapterId: 'spring-cloud-jwt-storebook',
        difficulty: 'Foundational',
        prompt:
          'What is the core role of Netflix Eureka in a Spring Cloud microservices architecture like StoreBook?',
        options: [
          'Replacing MySQL as the primary transactional database',
          'Maintaining a dynamic service registry via heartbeats so API Gateway and Feign clients discover healthy service instances by logical name (lb://)',
          'Compiling Java bytecode into Docker images',
          'Encrypting user passwords with BCrypt',
        ],
        correctIndex: 1,
        rationale:
          'Eureka tracks live IP/port addresses of registered microservices so services route dynamically via logical names without hardcoded URLs.',
      },
      {
        id: 'java-c5-q3',
        domainSlug: 'fullstack-java',
        chapterId: 'spring-cloud-jwt-storebook',
        difficulty: 'Applied',
        prompt:
          'Why should a Spring Boot @RestController accept and return dedicated DTOs instead of JPA @Entity classes?',
        options: [
          'JPA @Entity classes cannot be serialized by Jackson at all',
          'DTOs decouple the public API contract from DB tables, prevent mass-assignment attacks (e.g., role="ADMIN"), hide sensitive fields, and avoid LazyInitializationException',
          'DTOs bypass HTTP authentication checks automatically',
          'Spring Boot requires every entity to have 3 identical copies',
        ],
        correctIndex: 1,
        rationale:
          'Returning or binding raw entities leaks database columns, invites mass-assignment exploits, and triggers Hibernate lazy-loading or cyclic JSON errors.',
      },
      {
        id: 'java-c5-q4',
        domainSlug: 'fullstack-java',
        chapterId: 'spring-cloud-jwt-storebook',
        difficulty: 'Applied',
        prompt:
          'What is the key difference between @WebMvcTest and @SpringBootTest in Spring Boot testing?',
        options: [
          '@WebMvcTest loads only the web/controller layer with mocked services (fast slice test), whereas @SpringBootTest boots the full application context',
          '@WebMvcTest tests only MySQL stored procedures',
          '@SpringBootTest cannot use JUnit 5 assertions',
          'They are identical aliases for the same annotation',
        ],
        correctIndex: 0,
        rationale:
          '@WebMvcTest isolates the MVC slice (controllers, filters, @RestControllerAdvice, MockMvc) without loading JPA/DB beans, making controller tests blazingly fast.',
      },
      {
        id: 'java-c5-q5',
        domainSlug: 'fullstack-java',
        chapterId: 'spring-cloud-jwt-storebook',
        difficulty: 'System Design',
        prompt:
          'Why does Spring Cloud API Gateway validate/route requests at the edge instead of exposing every microservice directly to the browser?',
        options: [
          'Browsers cannot make HTTP requests to ports above 8080',
          'It provides a single public entry point for routing, CORS, rate limiting, and JWT edge checks while keeping internal services isolated on a private network',
          'Microservices cannot return JSON without an API Gateway',
          'API Gateway replaces the need for HTTPS/TLS',
        ],
        correctIndex: 1,
        rationale:
          'Centralizing cross-cutting edge concerns in API Gateway prevents duplicated boilerplate across services and reduces the public attack surface.',
      },
      {
        id: 'java-c5-q6',
        domainSlug: 'fullstack-java',
        chapterId: 'spring-cloud-jwt-storebook',
        difficulty: 'Applied',
        prompt:
          'In Mockito unit tests for a @Service class, what do @Mock and @InjectMocks do?',
        options: [
          '@Mock connects to a live production MySQL instance; @InjectMocks deletes test rows',
          '@Mock creates controllable fake collaborators (e.g., BookRepository) and @InjectMocks instantiates the real Service class injecting those mocks into it',
          'Both annotations start an embedded Tomcat server',
          '@InjectMocks disables all exception throwing in the service',
        ],
        correctIndex: 1,
        rationale:
          'Mockito isolates the Service under test by injecting fake @Mock repositories so you test pure business logic deterministically in milliseconds.',
      },
      {
        id: 'java-c5-q7',
        domainSlug: 'fullstack-java',
        chapterId: 'spring-cloud-jwt-storebook',
        difficulty: 'System Design',
        prompt:
          'Why is a Multi-Stage Dockerfile recommended when containerizing Spring Boot microservices?',
        options: [
          'It compiles the fat JAR in a Maven/JDK builder stage and copies only the JAR into a slim JRE Alpine runtime stage, cutting image size and attack surface dramatically',
          'Docker refuses to run Java without at least two FROM lines',
          'It automatically creates a MySQL database inside the same container',
          'It converts Java code into native Python bytecode',
        ],
        correctIndex: 0,
        rationale:
          'Shipping Maven, source code, and the full JDK into production bloats images (~700 MB+) and adds unnecessary tools; a multi-stage JRE runtime keeps containers lean and secure.',
      },
    ],
    vivaPrompts: [
      {
        id: 'java-c5-v1',
        question: 'Walk me through the architecture of your StoreBook project and why you used Eureka and API Gateway.',
        modelAnswer:
          'In StoreBook, the React frontend talks strictly to Spring Cloud API Gateway—giving us one public entry point for CORS, rate limiting, and JWT edge verification. Internal microservices (Book, Order, User) register with Netflix Eureka via 30-second heartbeats so API Gateway routes dynamically using lb://service-name without hardcoded container IPs. Each microservice follows strict Controller-Service-Repository layering with validated DTOs, Spring Data JPA over MySQL, and multi-stage Docker containers.',
        likelyFollowUp: 'What happens if Eureka Server goes down temporarily—do existing microservices immediately stop talking to each other?',
      },
      {
        id: 'java-c5-v2',
        question: 'How does your Stateless JWT filter work inside Spring Security 6 on every incoming request?',
        modelAnswer:
          'We configure a SecurityFilterChain @Bean with SessionCreationPolicy.STATELESS and register a custom JwtAuthenticationFilter extending OncePerRequestFilter before UsernamePasswordAuthenticationFilter. On every protected request, the filter extracts the Authorization: Bearer token, verifies its cryptographic signature and expiration, reads the subject and roles, and populates SecurityContextHolder for that single request lifecycle without storing any HTTP session in server memory.',
        likelyFollowUp: 'How do you handle immediate user logout or password reset if JWTs are stateless?',
      },
      {
        id: 'java-c5-v3',
        question: 'How do you handle validation errors and custom business exceptions cleanly across 25+ REST endpoints?',
        modelAnswer:
          'Every incoming request binds to a dedicated DTO record annotated with Jakarta Bean Validation (@NotBlank, @Email, @Positive) and @Valid in the Controller. A centralized @RestControllerAdvice catches MethodArgumentNotValidException (returning 400 Bad Request with a clean field-to-message map), ResourceNotFoundException (404), and ConflictException (409)—ensuring uniform RFC-7807 / JSON errors while never leaking internal stack traces or SQL messages.',
        likelyFollowUp: 'Why should we return 409 Conflict instead of 500 Internal Server Error on a duplicate email constraint violation?',
      },
      {
        id: 'java-c5-v4',
        question: 'What happens if Order Service calls Book Service synchronously and Book Service becomes very slow?',
        modelAnswer:
          'Without strict HTTP connect/read timeouts, Order Service’s Tomcat worker threads pile up waiting for Book Service—causing thread-pool exhaustion and cascading failure across the entire platform. We prevent this using bounded Feign/RestClient timeouts combined with a Resilience4j Circuit Breaker that opens fast after repeated failures and returns a graceful 503 response, while decoupling non-critical work like confirmation emails asynchronously via a message queue.',
        likelyFollowUp: 'Explain the three states of a Circuit Breaker: Closed, Open, and Half-Open.',
      },
      {
        id: 'java-c5-v5',
        question: 'Explain your testing workflow for Spring Boot APIs using JUnit 5, Mockito, and Postman.',
        modelAnswer:
          'We test in fast layers: JUnit 5 + Mockito (@Mock repositories + @InjectMocks service) verifies business logic and exception paths in milliseconds without touching MySQL. @WebMvcTest with MockMvc tests Controller routes, @Valid 400 failures, and security status codes in ~1 second. Finally, automated Postman collections with environment variables auto-chain JWT tokens across all 25+ endpoints to validate both happy paths (200/201) and error contracts (400/401/403/404/409).',
        likelyFollowUp: 'When would you use Testcontainers with @SpringBootTest instead of H2 in-memory database?',
      },
    ],
    flashcards: [
      {
        id: 'java-c5-f1',
        front: 'Spring Security 6 Modern Config Entry Point',
        back: 'Declare a SecurityFilterChain @Bean with SessionCreationPolicy.STATELESS + addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class).',
        interviewTip: 'Explicitly mention that WebSecurityConfigurerAdapter was removed in Spring Security 6.',
      },
      {
        id: 'java-c5-f2',
        front: 'What does lb://order-service mean in Spring Cloud Gateway?',
        back: 'It tells Gateway to look up healthy instances of ORDER-SERVICE in Eureka and client-side load balance across them dynamically.',
        interviewTip: 'Contrast this against fragile hardcoded localhost:8082 URLs inside Docker containers.',
      },
      {
        id: 'java-c5-f3',
        front: 'DTO vs. JPA @Entity Rule',
        back: 'Controllers speak DTOs (Java records + @Valid); Repositories speak @Entity. Services map between them inside @Transactional boundaries.',
        interviewTip: 'Cite three dangers of exposing Entities: mass assignment, leaking passwordHash, and infinite JSON loops.',
      },
      {
        id: 'java-c5-f4',
        front: '@WebMvcTest vs. @SpringBootTest',
        back: '@WebMvcTest boots only the MVC controller slice with MockMvc (~1s). @SpringBootTest boots the full application context for integration tests.',
        interviewTip: 'Always add Mockito unit tests (@ExtendWith(MockitoExtension.class)) as the fastest base of the testing pyramid.',
      },
      {
        id: 'java-c5-f5',
        front: 'Cascading Failure Defense in Microservices',
        back: 'Enforce strict HTTP timeouts + Resilience4j Circuit Breaker on synchronous inter-service calls; use async queues for non-blocking side effects.',
        interviewTip: 'This directly answers the #1 follow-up question on StoreBook.',
      },
    ],
  },
];
