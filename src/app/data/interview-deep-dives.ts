export interface InterviewDeepDive {
  title: string;
  prompt: string;
  answer: string;
  walkthrough: string;
  followUps: [question: string, answer: string][];
  rubric: string;
  lab?: { language: string; code: string; observe: string };
}

export const INTERVIEW_DEEP_DIVES: Record<string, InterviewDeepDive> = {
  "python-internals-generators": {
    "title": "Python · lifetime, aliasing and iteration",
    "prompt": "A request handler accumulates tags with a default argument of []. A second request sees the first request’s tags. Explain the result, propose a fix, then explain whether a shallow copy is enough for nested lists.",
    "answer": "Default arguments are evaluated when the function is defined. Every omitted argument uses that same list. Use None as the default and create a list inside the function. A shallow copy creates a new outer container and still shares nested objects.",
    "walkthrough": "Trace f('a') → ['a'] and f('b') → ['a','b']. With the fix, the calls return ['a'] and ['b']. For rows = [[1]], compare rows.copy()[0] is rows[0], which is True. Appending to that inner list changes what both outer lists observe.",
    "followUps": [
      [
        "When is a generator better than a list?",
        "When processing items once or stopping early, it can avoid materializing every output. Repeated traversal and random indexing often favor a list."
      ],
      [
        "Does deepcopy solve every ownership problem?",
        "No. It has time and memory costs and may be inappropriate for external resources or objects meant to be shared. Decide which fields actually need independent ownership."
      ]
    ],
    "rubric": "Explain when the object is created, distinguish outer and inner references, and justify which copy you need.",
    "lab": {
      "language": "Python",
      "code": "def unsafe_add(tag, tags=[]):\n    tags.append(tag)\n    return tags\n\ndef safe_add(tag, tags=None):\n    if tags is None:\n        tags = []\n    tags.append(tag)\n    return tags\n\nassert unsafe_add(\"a\") == [\"a\"]\nassert unsafe_add(\"b\") == [\"a\", \"b\"]\nassert safe_add(\"a\") == [\"a\"]\nassert safe_add(\"b\") == [\"b\"]\n\nnested = [[1]]\nouter_copy = nested.copy()\nouter_copy[0].append(2)\nassert nested == [[1, 2]]\nprint(\"shared default and nested alias reproduced\")",
      "observe": "The second unsafe call receives the old list. Copying the outer list still lets you change the shared inner list."
    }
  },
  "python-collections-exceptions-pytest": {
    "title": "Python · indexing and test design",
    "prompt": "An application checker loops through 20,000 applicants and calls `name in invited_list` for every applicant. How would you change it and prove the behavior stays correct?",
    "answer": "Build a set from the invitations once and check membership against that set. If there are n applicants and m invite entries, worst-case list checks do O(nm) comparisons, while the set approach is O(n+m) average time and O(m) extra space.",
    "walkthrough": "For invited=['Ana','Bo','Ana'] and applicants=['Bo','Cy','Bo'], membership still matches Bo twice if you iterate applicants in order. Converting the applicants themselves to a set would change results.",
    "followUps": [
      [
        "What if each name corresponds to a score?",
        "Use a mapping when the score is needed. Define a duplicate-key policy, such as first value wins or collect all scores."
      ],
      [
        "Which tests catch a subtle regression?",
        "Repeated applicants, duplicate invite entries, an empty invitation list and names differing only in case. Decide whether case normalization belongs in the contract."
      ]
    ],
    "rubric": "State both input sizes, preserve result order and duplicates, and name a specific edge case."
  },
  "git-workflows-debugging": {
    "title": "Git · recovering a shared branch",
    "prompt": "A bad commit already reached a shared main branch. A teammate asks you to reset main to yesterday. What do you do and how do you verify recovery?",
    "answer": "Prefer a revert commit on a shared branch. It records an undo without rewriting commits colleagues have already pulled. Check for dependent changes, run tests, and watch whether the original issue is resolved after deployment.",
    "walkthrough": "Review `git show` for the commit, create a revert on a branch, resolve any conflicts, inspect the inverse diff and submit it through the normal review process. If three commits depend on each other, reason about the order or build a targeted fix.",
    "followUps": [
      [
        "When would reset be reasonable?",
        "For unpublished local changes when you understand what will happen to the index and working tree. Use a backup branch before rewriting uncertain history."
      ],
      [
        "What if the bad commit exposed a secret?",
        "A revert does not remove historical copies. Rotate or revoke the credential immediately and follow the repository’s incident procedure."
      ]
    ],
    "rubric": "Distinguish history from current files and explain how tests and deployment evidence confirm recovery."
  },
  "fastapi-pydantic-async-di": {
    "title": "FastAPI · blocking calls and request lifetime",
    "prompt": "An async endpoint makes a blocking third-party call. Under load, even unrelated requests slow down. How would you diagnose and fix it?",
    "answer": "A blocking call can occupy the event-loop thread inside an async handler. Measure where time is spent, use an async-compatible client for I/O or isolate blocking work with a bounded thread pool. Set explicit timeouts and keep request-owned resources scoped to the request.",
    "walkthrough": "Compare a lightweight health endpoint and the slow endpoint under concurrent requests. If both stall, inspect the async handler for blocking calls. Test with a controlled slow dependency and measure whether replacing it restores responsiveness.",
    "followUps": [
      [
        "Does async help CPU-heavy work?",
        "Async improves overlap for compatible I/O. CPU-intensive work still consumes CPU and may need a process or job worker."
      ],
      [
        "What if the request commits data and then the external service fails?",
        "Define which action owns the transaction. If the external side effect must follow a committed write, use a durable job or outbox and make retries safe."
      ]
    ],
    "rubric": "Separate blocking I/O from CPU work, state a measurement, and explain timeout and failure handling.",
    "lab": {
      "language": "Python · event-loop reproduction",
      "code": "import asyncio\nimport time\n\nasync def check(blocking):\n    ticks = []\n\n    async def work():\n        if blocking:\n            time.sleep(0.1)\n        else:\n            await asyncio.sleep(0.1)\n        ticks.append(\"work finished\")\n\n    async def heartbeat():\n        await asyncio.sleep(0.02)\n        ticks.append(\"heartbeat\")\n\n    await asyncio.gather(work(), heartbeat())\n    return ticks\n\nasync def main():\n    print(\"blocking:\", await check(True))\n    print(\"yielding:\", await check(False))\n\nasyncio.run(main())",
      "observe": "The blocking call delays the heartbeat. With the yielding call, the heartbeat runs while work is waiting. This isolates the event-loop behavior without making network calls."
    }
  },
  "flask-factory-blueprints-wsgi": {
    "title": "Flask · factories, validation and persistence",
    "prompt": "In a TerraVault-style Flask service, an endpoint creates an article revision. Trace the request and describe what happens if the final database write fails.",
    "answer": "A route receives the request, validates the input and checks ownership. The service writes the revision and any related record in one transaction when they must succeed together. Commit once. On failure, roll back and return an appropriate error without leaking internal details.",
    "walkthrough": "TerraVault’s public source shows an app factory that initializes extensions and registers blueprints. Use that as the entry point in your explanation. A transactional revision scenario is an interview exercise, whose exact behavior should be confirmed in the relevant service before claiming it as implemented.",
    "followUps": [
      [
        "Why use an app factory?",
        "It postpones construction and extension binding until configuration is known, which helps instantiate separate test and production apps."
      ],
      [
        "How would you test cross-user access?",
        "Create records owned by two users. Verify an authorized request works and verify another user cannot read or mutate the private record."
      ]
    ],
    "rubric": "Walk through actual Flask entry points, describe transaction ownership and distinguish repository evidence from a proposed design."
  },
  "sqlalchemy-alembic-pytest": {
    "title": "Backend · migrations and backward compatibility",
    "prompt": "You need to rename a required database column while old and new app instances may run together. How do you avoid breaking writes?",
    "answer": "Use an expand-and-contract migration. Add the new nullable field, deploy compatible readers and writers, backfill in batches, verify parity, enforce the constraint when safe, and only remove the original field once old versions are gone.",
    "walkthrough": "Example: introduce display_name beside name. Deploy a transition that writes both, backfill older rows, verify no missing new values and switch reads. A rollback remains possible while old data is maintained.",
    "followUps": [
      [
        "Why avoid one big transaction for the backfill?",
        "It can hold locks longer, increase log volume and make interruptions expensive. Small batches make progress observable and retries easier."
      ],
      [
        "What would you measure before enforcement?",
        "Null counts, mismatch counts, old application instances still running, replication lag, lock wait time and traffic error rates."
      ]
    ],
    "rubric": "Describe rollout and rollback, and state when the old column can safely be removed."
  },
  "java-collections-streams-exceptions": {
    "title": "Java · HashMap and Streams",
    "prompt": "A HashMap lookup fails after a customer object is edited. The same object instance was used to put and get the entry. How can this happen?",
    "answer": "If the mutated field participates in equals or hashCode, the key may now map to a different hash or no longer be equal under the original semantics. Use immutable key fields or a stable ID as the key.",
    "walkthrough": "Insert a key whose hash is derived from email and then change that email. The map stored the entry using the insertion hash. A later lookup may search elsewhere. In a code review, compare every field used by equals and hashCode.",
    "followUps": [
      [
        "What is the equals and hashCode contract?",
        "Equal objects must have equal hashes. Unequal objects may share a hash, so the map still compares keys for equality."
      ],
      [
        "When should you prefer a loop to a Stream?",
        "When the logic needs explicit state, exits early in several ways, or a loop is easier to test and explain. Prefer pure transformations in Stream operations."
      ]
    ],
    "rubric": "Give a concrete example and explain why an immutable key prevents the bug.",
    "lab": {
      "language": "Java · save as Main.java",
      "code": "import java.util.HashMap;\nimport java.util.Objects;\n\nclass Main {\n    static final class Customer {\n        int id;\n        Customer(int id) { this.id = id; }\n        @Override public boolean equals(Object other) {\n            return other instanceof Customer customer && id == customer.id;\n        }\n        @Override public int hashCode() { return Objects.hash(id); }\n    }\n\n    public static void main(String[] args) {\n        var customer = new Customer(1);\n        var contacts = new HashMap<Customer, String>();\n        contacts.put(customer, \"Ana\");\n        customer.id = 2;\n        System.out.println(\"Iterated key: \" + contacts.keySet().iterator().next().id);\n        System.out.println(\"Lookup: \" + contacts.get(customer));\n        var stable = new HashMap<Integer, String>();\n        stable.put(1, \"Ana\");\n        System.out.println(\"Stable key lookup: \" + stable.get(1));\n    }\n}",
      "observe": "On OpenJDK the mutated key appears during iteration, but direct lookup returns null. Treat mutable hash keys as incorrect usage rather than relying on any specific failure shape."
    }
  },
  "spring-boot-architecture": {
    "title": "Spring Boot · transactions and API contracts",
    "prompt": "An order endpoint creates an order and updates stock, but on failure the order survives. Trace what you would check before changing annotations.",
    "answer": "Check whether both writes share a transaction manager and boundary. Put the business transaction on a service method invoked across the Spring proxy, make rollback behavior explicit for the exception class, and verify conflicting writes or retries cannot overdraw stock.",
    "walkthrough": "Controller → service → repositories. Start a test where the stock write fails and assert neither write persists. Also check whether a caught exception prevents rollback and whether a service calls its own annotated method directly.",
    "followUps": [
      [
        "What changes with self-invocation?",
        "With the normal proxy-based configuration, a call from one method to another on the same object bypasses the proxy. Annotation advice may never run on that call."
      ],
      [
        "Why is read-check-write unsafe under concurrency?",
        "Two transactions can read available stock before either commits. Use a conditional update, a lock, or an optimistic version with conflict handling and a test for concurrent orders."
      ]
    ],
    "rubric": "State the transaction boundary, a rollback test, and a concurrency strategy."
  },
  "hibernate-jpa-performance": {
    "title": "Hibernate · N+1 and pagination",
    "prompt": "A paginated orders page returns 25 orders and triggers 26 SQL statements when serializing customer details. How do you confirm the cause and fix it without breaking pagination?",
    "answer": "Count SQL for one reproducible request. The usual cause is one order query plus one lazy association query per distinct customer. Use a projection or a query-specific fetch plan to read the exact fields. Validate the pagination SQL and query count after the change.",
    "walkthrough": "Start with one query selecting the fields for an order card. If the page needs child items too, first paginate order IDs, then fetch their details in a second bounded query and restore page order.",
    "followUps": [
      [
        "Why not set every relationship eager?",
        "It changes fetch behavior across unrelated queries and can load much more data. It can also still yield multiple queries depending on the provider and query shape."
      ],
      [
        "Why be careful joining a to-many relationship in a page?",
        "The SQL result repeats the parent for each child. A row limit can cut off parents or leave the ORM doing expensive work. Separate pagination and detail fetching when needed."
      ]
    ],
    "rubric": "Use query count as evidence, explain row multiplication, and state how you preserve the API’s order and page size."
  },
  "sql-joins-ctes-windows": {
    "title": "SQL · outer joins and window functions",
    "prompt": "Return every department and its three highest-paid employees if any exist. Equal salaries share a rank. What happens to an empty department or a tie for third place?",
    "answer": "Rank employees within each department using DENSE_RANK ordered by salary descending. Left-join the ranked rows to departments and move the rank filter into the ON clause to preserve empty departments. A tie in third place may return more than three employees.",
    "walkthrough": "Example salaries 100, 90, 90, 80 yield dense ranks 1, 2, 2, 3. `rank <= 3` keeps four employees. Put `r.rank <= 3` in `ON`; a `WHERE` filter would discard the NULL right-side row for empty departments.",
    "followUps": [
      [
        "What if exactly three rows are required?",
        "Use ROW_NUMBER and add a deterministic tie-breaker such as employee ID. Clarify this requirement before choosing the function."
      ],
      [
        "How would you test the query?",
        "Include an empty department, two tied employees, a department with fewer than three employees and a tie at the cutoff."
      ]
    ],
    "rubric": "Say whether ties may increase result size and point to the exact position of the filter.",
    "lab": {
      "language": "SQL · SQLite or PostgreSQL",
      "code": "WITH departments(id) AS (VALUES (1), (2)), \nemployees(name, department_id, salary) AS (\n  VALUES ('A', 1, 100), ('B', 1, 90), ('C', 1, 90), ('D', 1, 80)\n),\nranked AS (\n  SELECT name, department_id, salary,\n         DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS salary_rank\n  FROM employees\n)\nSELECT d.id, r.name, r.salary, r.salary_rank\nFROM departments d\nLEFT JOIN ranked r ON r.department_id = d.id AND r.salary_rank <= 3\nORDER BY d.id, r.salary_rank, r.name;",
      "observe": "Department 1 returns A, B, C and D with ranks 1, 2, 2 and 3. Department 2 returns one row with NULL employee fields. Move the filter to WHERE and watch department 2 disappear."
    }
  },
  "dbms-normalization-acid": {
    "title": "DBMS · concurrent writes",
    "prompt": "Two requests each see one item in stock and both report a successful purchase. Which invariant should hold and how would you protect it?",
    "answer": "The number of committed purchases cannot exceed available stock. Use a transaction and an atomic conditional update such as `UPDATE inventory SET stock = stock - 1 WHERE id = ? AND stock > 0`, then check whether one row was updated before recording success.",
    "walkthrough": "Start with stock=1. A updates it to 0. B finds the condition false after A’s committed update, or encounters a retryable conflict depending on the isolation level and database. Record the order only in a successful transaction.",
    "followUps": [
      [
        "Is a transaction by itself enough?",
        "No. The isolation level and the actual read/write pattern determine whether concurrent transactions can both act on stale reads."
      ],
      [
        "What if a client retries after a timeout?",
        "Use an idempotency key with a uniqueness constraint and return the stored result for a valid duplicate request."
      ]
    ],
    "rubric": "State an invariant, explain what losing requests do, and give one retry or concurrency test."
  },
  "js-event-loop": {
    "title": "JavaScript · ordering and stale work",
    "prompt": "Predict the logs for `console.log('A'); setTimeout(() => console.log('B'), 0); Promise.resolve().then(() => console.log('C')); console.log('D');` in a browser. Then explain how a newer search result can be overwritten by an older request.",
    "answer": "The order is A, D, C, B. Synchronous code runs first, then the queued promise callback runs as a microtask before the timer task. Network requests can finish in an order different from the order you started them.",
    "walkthrough": "If 'ca' is slow and 'cat' is fast, 'cat' may update the UI first, then 'ca' may overwrite it. Cancel the obsolete request or track a sequence number and ignore stale responses.",
    "followUps": [
      [
        "Does a 0 ms timer execute immediately?",
        "It schedules a future task. The current call stack and the microtask checkpoint run before its callback."
      ],
      [
        "How would you test this race?",
        "Control two promises. Resolve the second request first, then resolve the first and assert the second result is still rendered."
      ]
    ],
    "rubric": "Explain the order and propose a reproducible race test.",
    "lab": {
      "language": "JavaScript · browser console or Node.js",
      "code": "const observed = [];\nobserved.push(\"A\");\nsetTimeout(() => {\n  observed.push(\"B\");\n  console.log(observed.join(\" \"));\n  if (observed.join(\" \") !== \"A D C B\") throw new Error(\"Unexpected order\");\n}, 0);\nPromise.resolve().then(() => observed.push(\"C\"));\nobserved.push(\"D\");",
      "observe": "The final log is A D C B. Change the promise callback to a direct push and predict the new order before running it."
    }
  },
  "react-first-state": {
    "title": "React · batching and derived state",
    "prompt": "A button handler calls `setCount(count + 1)` twice. The count increases by one. Why, and what needs to change?",
    "answer": "The handler reads count from the current render snapshot. Both calls enqueue the same next value. When the next value depends on the previous queued value, use `setCount(n => n + 1)` both times.",
    "walkthrough": "At count=0, two `setCount(count + 1)` calls queue 1 and 1. Two functional updaters receive 0 and then 1, producing 2. Assert the visible button text after one click.",
    "followUps": [
      [
        "When do you need useEffect for filtered results?",
        "If a filter can be computed from current props and state, derive it during render. An effect is for synchronizing with an external system."
      ],
      [
        "Why can index keys cause state bugs?",
        "If items reorder or an item is inserted, the index may now refer to a different item. Stable IDs let React preserve the intended element identity."
      ]
    ],
    "rubric": "Give the numeric trace and explain how to test the visible result."
  },
  "evaluation-mlops": {
    "title": "Machine learning · metrics and leakage",
    "prompt": "On a 2% positive dataset, a model reports 98% accuracy and a stakeholder wants to ship it. What do you need to see first?",
    "answer": "Compare against an all-negative baseline, which already attains 98% accuracy. Inspect the confusion matrix, precision, recall and performance at thresholds that match the cost of misses and false alarms. Evaluate on a representative holdout.",
    "walkthrough": "For 1,000 examples, all-negative predicts 980 correctly and finds zero of the 20 positives. A model that finds 14 positives and raises 21 false alarms has recall 14/20 = 70% and precision 14/35 = 40%.",
    "followUps": [
      [
        "How can leakage inflate your metric?",
        "Future information, related rows across splits, or fit-on-all-data preprocessing gives the model evidence it would not have in production."
      ],
      [
        "What would you watch after launch?",
        "Track input distribution changes and leading indicators, then compare trained and live precision/recall when labels arrive."
      ]
    ],
    "rubric": "Calculate the baseline, name the cost trade-off, and describe a leakage-resistant split."
  },
  "security-test-record-ownership": {
    "title": "Defensive security · permission checks",
    "prompt": "A signed-in customer can view their order in the UI. What checks prove a request cannot read another customer’s order?",
    "answer": "Use server-side authentication and authorization for each request. Scope resource queries to the authenticated owner or authorize a distinct role. Keep deliberate, consistent responses for missing and unauthorized records.",
    "walkthrough": "Create customer A and customer B and one order each in a test database. Test that A can read A’s order, cannot read B’s order, and unauthenticated requests are denied. Assert response data as well as status.",
    "followUps": [
      [
        "Is hiding the other customer’s ID enough?",
        "No. Object identifiers do not grant permissions. The server must match the resource to the authenticated user or an allowed role."
      ],
      [
        "Does CORS implement resource authorization?",
        "No. CORS governs an aspect of browser cross-origin access. Backend permission checks still apply to every request."
      ]
    ],
    "rubric": "Test both positive and negative paths. Explain what the protected query uses as the source of identity."
  },
  "docker-deep-dive-compose": {
    "title": "Containers · networking and persistence",
    "prompt": "A frontend works outside Docker, but its API connection fails in Compose. The database also appears empty after recreating the stack. What do you check?",
    "answer": "Identify where the request starts: a browser on the host and a container have different meanings of localhost. Use Compose service names on the internal network and a published port for host access. Confirm persistent database storage is mounted where the database writes.",
    "walkthrough": "From the API container, database host `db` should resolve to the Compose service. From the browser, use the API’s exposed host endpoint. For persistence, inspect database volume mounts and verify whether the volume was removed or the config points to a different database.",
    "followUps": [
      [
        "Does depends_on mean the database is ready?",
        "Startup order alone does not imply readiness. Use a health check or make the application retry transient startup failures."
      ],
      [
        "How would you handle configuration differences?",
        "Pass environment-specific configuration at runtime, keep secrets out of the image, and check effective configuration without printing secret values."
      ]
    ],
    "rubric": "Name the caller’s network namespace, the relevant port, and the storage location."
  },
  "caching-load-balancing": {
    "title": "System design · read-heavy traffic",
    "prompt": "A catalogue endpoint slows down after traffic triples. Reads are repetitive and a stale price could mislead customers. How would you improve latency while keeping price behavior explicit?",
    "answer": "Measure latency and the database query first. Cache low-volatility catalogue metadata if it is a proven bottleneck. Decide acceptable freshness for prices, keep checkout authoritative, and invalidate or version cache entries when prices change.",
    "walkthrough": "Separate product descriptions and displayed price if their freshness needs differ. A read-through path can serve cached metadata but checkout must revalidate against current stock and price. Test cold-cache behavior and a price change during checkout.",
    "followUps": [
      [
        "What happens when a hot cache key expires?",
        "Many callers can stampede the backing service. Coalesce refreshes, spread expiration times and preserve a bounded stale-read policy only where acceptable."
      ],
      [
        "What would you track?",
        "P95 latency, database utilization, cache hit rate, error rate and discrepancies between display price and checkout price."
      ]
    ],
    "rubric": "Identify the source of truth, state freshness by field, and give measurements to validate the design."
  },
  "kafka-event-streaming": {
    "title": "Big data · duplicate events and ordering",
    "prompt": "A consumer debits inventory, crashes before marking the Kafka message as consumed, and receives it again. How do you prevent a second debit?",
    "answer": "Give each business event a stable identifier. Atomically record the event ID and apply its effect in the destination transaction. Commit the consumer offset after that transaction. On redelivery, the uniqueness check can show the effect already happened.",
    "walkthrough": "For event e17, the first attempt writes e17 and decrements stock. It crashes before offset commit. The second attempt finds e17 recorded and avoids changing stock again, then commits its offset.",
    "followUps": [
      [
        "Does Kafka provide one global order?",
        "Ordering is guaranteed within a partition. Use an appropriate key when events for the same entity must do their work in order."
      ],
      [
        "What if the effect is an external call?",
        "Use an idempotent external operation or a durable outbox with retry and reconciliation. A local database transaction cannot atomically commit an arbitrary remote API."
      ]
    ],
    "rubric": "Identify both crash windows and explain what makes processing a repeated event safe."
  },
  "osi-tcp-tls13": {
    "title": "Networking · diagnose one failed request",
    "prompt": "Two laptops are wired to the same LAN. One can reach the other by IP, but the browser cannot load a named HTTPS site hosted there. What sequence would you use to isolate the failure?",
    "answer": "Check name resolution, the destination IP and port, whether the service is listening, and TLS certificate identity or trust. A successful reachability check demonstrates one network path and says little about the service protocol.",
    "walkthrough": "If DNS resolves a name to the wrong address, fix the name mapping. If the name resolves correctly but port 443 refuses connections, inspect the service listener and firewall. If TCP connects and TLS fails, inspect the certificate and server name.",
    "followUps": [
      [
        "How do you distinguish refusal and timeout?",
        "Refusal usually means the destination responded that no listener accepted the connection. A timeout suggests packets or responses may be dropped, or the endpoint may be unresponsive."
      ],
      [
        "Which OSI layer does DNS operate at?",
        "DNS is an application protocol. It uses transport and network services underneath. The layers describe roles, not a single packet format for everything."
      ]
    ],
    "rubric": "Walk from DNS through TLS in order, giving an observable symptom at each stage."
  },
  "resume-project-deep-dive": {
    "title": "HR · follow-ups on your strongest project",
    "prompt": "Tell me about a project you built. The interviewer then asks what you personally owned, a trade-off you changed, and evidence that your change worked.",
    "answer": "Choose one feature with source or test evidence. State the problem, your decision, what you implemented, and what you measured or verified. Separate your work from the overall app and be precise about what remains incomplete.",
    "walkthrough": "For myMentor, start with one endpoint you can open in the repository, then trace its router, validation, service and persistence. For TerraVault, trace a real route from its blueprint and show a test or commit. Use StoreBook only for claims you can support in your checkout.",
    "followUps": [
      [
        "What would you change if usage grew tenfold?",
        "Name a measured bottleneck or a clear hypothesis, explain a modest first improvement and describe what would trigger the larger redesign."
      ],
      [
        "Tell me something that did not work.",
        "Describe the failure, how you identified it, what you changed and the regression check. Avoid inventing metrics when no measurement exists."
      ]
    ],
    "rubric": "Explain one concrete contribution, point to evidence and name a real limitation."
  },
  "itsm-first-triage": {
    "title": "Service desk · incident triage",
    "prompt": "A group reports that a shared tool stopped working after a deployment. One user says the error is an incorrect password. How do you triage the incident?",
    "answer": "Identify scope, timeline, impact and whether there is a common dependency. Separate individual symptoms from a widespread outage. Record facts, check recent changes and escalate with steps already tried and evidence.",
    "walkthrough": "Ask when it began, affected locations and whether multiple accounts fail identically. If a known good account from another department also fails, treat this as a service issue before mass-resetting passwords.",
    "followUps": [
      [
        "When does priority increase?",
        "When business impact or urgency increases, according to the organization’s priority matrix."
      ],
      [
        "How do incident and problem management differ?",
        "Incident management restores service. Problem management investigates causes and reduces repeats. A workaround may resolve the incident before the cause is known."
      ]
    ],
    "rubric": "State the first questions, evidence to gather, and what would trigger escalation."
  }
};

export const HANDBOOK_INTERVIEW_ENTRY: Record<string, string> = {
  "foundation-python-oop": "python-internals-generators",
  "foundation-dbms-os": "sql-joins-ctes-windows",
  "fullstack-js": "js-event-loop",
  "branch-python-backend": "fastapi-pydantic-async-di",
  "fullstack-java": "spring-boot-architecture",
  "ai-ml": "evaluation-mlops",
  "cybersecurity": "security-test-record-ownership",
  "cloud-devops": "docker-deep-dive-compose",
  "system-design": "caching-load-balancing",
  "big-data": "kafka-event-streaming",
  "network-security": "osi-tcp-tls13",
  "hr-behavioral": "resume-project-deep-dive",
  "service-desk-itsm": "itsm-first-triage"
};
