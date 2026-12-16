export interface WorkedLesson {
  title: string;
  concept: string;
  steps: string[];
  prompt: string;
  answer: string;
  interview: string;
}

export const WORKED_LESSONS: Record<string, WorkedLesson> = {
  "python-functions": {
    "title": "Trace inputs, locals and return values",
    "concept": "A parameter is a name inside a function. Calling the function gives each parameter a value. A local name belongs to that particular call. A return value is what the caller receives.",
    "steps": [
      "Calling total(30, 4) binds price to 30 and fee to 4 inside that call.",
      "Python evaluates price + fee as 34. The return statement ends the call and gives the value back.",
      "In invoice = total(30, 4), the caller assigns 34 to invoice. If the function only prints 34, invoice becomes None."
    ],
    "prompt": "Change price to 0. What should invoice contain? Then replace return with print and predict both the output and invoice.",
    "answer": "With return it contains 4. With print the screen shows 4 and invoice contains None.",
    "interview": "Return data so callers can compose and test it. Print at the program boundary when displaying the result."
  },
  "python-internals-generators": {
    "title": "Understand what a Python name points to",
    "concept": "An object is a value with an identity. A variable is a name bound to an object. Assigning one variable to another copies the reference to the object. It does not copy the object.",
    "steps": [
      "Let a = [[1]] and b = a. Both names point to the same outer list.",
      "Now set c = a.copy(). c points to a different outer list, but its first element still points to the same inner list.",
      "After c[0].append(2), both a and c display [[1, 2]]. After c.append([3]), only c has the second inner list.",
      "A generator also changes when work happens: creating (x*x for x in numbers) creates an iterator, then next() advances it; iterating to exhaustion does not reset it."
    ],
    "prompt": "Predict a after c[0] = [9] and explain how that differs from c[0].append(9).",
    "answer": "Replacing an element in c changes its own outer list. Appending changes the shared inner list that a can still see.",
    "interview": "Use is for identity and == for value equality. Explain precisely which object is shared, then choose whether to copy the outer structure or the nested data."
  },
  "python-collections-exceptions-pytest": {
    "title": "Choose storage from the operations you need",
    "concept": "A list is an ordered sequence. A set answers membership. A dict associates a key with a value. Start by writing down what the caller must observe before switching structures.",
    "steps": [
      "Given events ['open', 'close', 'open'], a list retains all three records in their original order.",
      "A set can tell you whether 'open' occurred. It drops repetitions and does not promise the original order.",
      "A dict built by incrementing counts gives {'open': 2, 'close': 1}. It answers a different question than the set.",
      "If your function needs both ordered events and quick membership, keep the list and a set deliberately. Explain the memory trade-off."
    ],
    "prompt": "How do you detect duplicate IDs while returning every original row unchanged?",
    "answer": "Walk the original rows in order and maintain a separate set of seen IDs. A duplicate flag or error can be emitted without removing a row.",
    "interview": "State the data contract, the dominant operation, time and memory costs, and one test that would catch a change in semantics."
  },
  "dsa-first-complexity": {
    "title": "Count work before naming the complexity",
    "concept": "Big-O describes how work grows with input size. Fix what n measures and count how often the most relevant operation executes.",
    "steps": [
      "An exhaustive duplicate search compares each element with the elements after it. For four distinct items it makes 3+2+1=6 comparisons.",
      "For n distinct items it makes n(n−1)/2 comparisons, so the dominant term grows quadratically.",
      "A set-based scan checks membership once per item and stores each new item. Its average time is linear and its extra memory can also grow linearly.",
      "Early return changes some inputs. A duplicate at positions 0 and 1 can stop both methods early, so specify the case you are analyzing."
    ],
    "prompt": "Why is a loop of n iterations that scans a list on each iteration different from a loop that checks a set?",
    "answer": "The cost of its body differs. A list membership scan can grow linearly, while a set lookup is normally constant time on average.",
    "interview": "Define n, distinguish worst case from average case, and justify extra memory. Translate the trade-off into an example such as deduplicating incoming events."
  },
  "sql-first-joins": {
    "title": "Build a join one row at a time",
    "concept": "A join combines rows from two tables. An outer join preserves rows even when the other table has no match. A join on one customer ID can emit many rows when that customer has many orders.",
    "steps": [
      "Customers are Ana and Bo. Ana has orders 10 and 11. Bo has none.",
      "An inner join produces two rows, both Ana. A left join produces those same two rows plus Bo with a NULL order ID.",
      "Grouped by customer, COUNT(o.id) gives Ana 2 and Bo 0, because the Bo order ID is NULL. COUNT(*) would count the preserved row and give Bo 1.",
      "To keep customers with zero paid orders, put o.status = 'paid' in ON. Putting it in WHERE removes rows without a matching paid order."
    ],
    "prompt": "An interviewer says the join returns duplicate customers. What do you clarify?",
    "answer": "Ask whether they want one row per order or one row per customer. Aggregate only if the required result is per customer.",
    "interview": "State result grain before writing SQL. Use a tiny missing-match example to show how ON, WHERE and COUNT alter the result."
  },
  "sql-joins-ctes-windows": {
    "title": "Separate row selection, grouping and ranking",
    "concept": "GROUP BY collapses rows to a group summary. Window functions calculate over comparable rows while keeping each row in the output. A CTE gives an intermediate result a name.",
    "steps": [
      "Start with salaries 100, 90, 90 and 70 in a department.",
      "GROUP BY department plus MAX returns one row containing 100. DENSE_RANK retains all four employees and gives ranks 1, 2, 2 and 3.",
      "ROW_NUMBER returns 1, 2, 3 and 4. Add employee ID to the order if ties must be resolved repeatably.",
      "Calculate the ranks in a CTE, then filter its output. Choose a left join when departments without employees must still appear."
    ],
    "prompt": "A prompt says top 2 per department. What should you ask first?",
    "answer": "Ask whether 2 means two rows or two distinct salary ranks. The two interpretations return different numbers of rows when salaries tie.",
    "interview": "Define the output grain, show one tie case, specify the ordering and explain how you keep departments with no employees."
  },
  "dbms-normalization-acid": {
    "title": "Keep a business rule true when two requests overlap",
    "concept": "A transaction groups database work. Atomicity concerns all-or-nothing changes. Isolation concerns how concurrent transactions interact. A business invariant is a rule that must hold after commits, such as stock never becoming negative.",
    "steps": [
      "Stock is 1. Two requests each read 1 before either writes.",
      "A plain application-level if check lets both believe stock is available. Merely putting the two statements in transactions may leave the race, depending on the database and isolation settings.",
      "Use a conditional update that subtracts only when stock > 0 and check the affected row count. Record the order in the same successful transaction.",
      "If an error occurs after updating stock, roll back both stock and order. A client retry after a timeout needs a separate idempotency policy."
    ],
    "prompt": "Does a foreign key by itself prevent this race?",
    "answer": "No. A foreign key checks whether a referenced row exists. This race is about a condition spanning concurrent writes.",
    "interview": "State the invariant, describe the losing request, and name a concurrent test. Discuss database-specific retries instead of promising every engine behaves identically."
  },
  "os-processes-deadlocks-memory": {
    "title": "Explain why a program can wait without the CPU being busy",
    "concept": "A process provides a running program with an address space and resources. A thread is a schedulable execution path inside that process. Threads in one process typically share heap memory but have their own stacks.",
    "steps": [
      "A thread sends a database request and blocks waiting for a response. The scheduler can let another runnable thread use the CPU.",
      "Two threads updating the same counter may each read 5, add 1 and write 6. One increment is lost because read-modify-write was not coordinated.",
      "A lock can protect the counter. Two locks can instead deadlock when A holds lock 1 while waiting for 2 and B does the opposite.",
      "Acquire locks in a consistent order or redesign the critical section. For a slow service, measure runnable work, CPU use and blocked workers before guessing."
    ],
    "prompt": "A service has normal CPU use but users wait for seconds. Is adding CPU your first move?",
    "answer": "Check waiting on I/O or locks, queue depth and worker saturation first. CPU can be idle while requests are blocked.",
    "interview": "Distinguish a race from a deadlock, explain shared versus per-thread state, and use a concrete schedule."
  },
  "http-first-request": {
    "title": "Follow one request from URL to response",
    "concept": "The URL selects a target and resource. HTTP describes the request and response sent after the underlying connection is ready. The method describes intent, headers carry metadata and the body carries data when present.",
    "steps": [
      "For GET /jobs/42, the server routes the path to a handler, checks access and loads job 42.",
      "If the item exists, return 200 and a representation. If it is missing, return 404. If input is invalid, document the endpoint’s chosen error status and body.",
      "For POST /jobs, validate the body and persist once. A 201 response can include a Location pointing to the new resource.",
      "If the client times out after the commit, the outcome is unknown to the client. An idempotency key can let it repeat a request without creating another job."
    ],
    "prompt": "Is an endpoint idempotent when it returns a different response on the second call?",
    "answer": "It can be. Idempotency concerns the intended server effect, so a second DELETE can return a different status without causing another deletion.",
    "interview": "Describe a request using method, path, headers and body. Justify status codes and describe retries without relying only on framework defaults."
  },
  "fastapi-pydantic-async-di": {
    "title": "Trace validation and resource lifetime in an API",
    "concept": "A schema describes the shape of data. A dependency supplies something a handler needs, such as a service or database session. An async handler lets the event loop handle other work at an await point while compatible I/O is pending.",
    "steps": [
      "POST /jobs sends title and company fields. Validate input before asking the service to write a record.",
      "A dependency can open a database session and close it when the request’s scope ends. The service controls where related changes commit or roll back.",
      "An awaitable client waiting on the database can yield execution. A blocking SDK call inside an async handler can occupy the event-loop thread instead.",
      "A timeout can leave the client unsure whether the server committed. Decide how errors are translated and whether the operation can safely be retried."
    ],
    "prompt": "Your async route calls a blocking library and p95 rises. What do you measure?",
    "answer": "Measure the dependency duration and event-loop lag. Compare unrelated lightweight endpoints under concurrent load, then test an async client or bounded blocking executor.",
    "interview": "Trace request validation, dependency lifetime, service and persistence. Explain why async is helpful for waiting and why a failure boundary matters."
  },
  "flask-factory-blueprints-wsgi": {
    "title": "Build a Flask route into a maintainable service",
    "concept": "An app factory is a function that creates a configured Flask application. A blueprint groups related routes. A service handles a use case, while data access reads and writes persistence.",
    "steps": [
      "Create an app in a test configuration and register an articles blueprint under a prefix. The prefix and route pattern form the request path.",
      "The handler parses inputs and checks access. The service decides whether a revision can be created and needs any related writes.",
      "If article and revision writes must agree, define one transaction boundary. Return a response only after deciding whether that operation succeeded.",
      "TerraVault’s app factory is a useful concrete starting point. Trace its blueprint registration in the source before describing any route-level guarantees."
    ],
    "prompt": "Why avoid creating the Flask app as a global in every module?",
    "answer": "Factories make configuration explicit, keep dependencies easier to initialize in one place, and let tests create a configured app without reusing production state.",
    "interview": "Identify an actual route or factory in the project, describe who owns validation and persistence, and name a test for a failed write."
  },
  "sqlalchemy-alembic-pytest": {
    "title": "Connect an object save to a database transaction",
    "concept": "An ORM maps rows to objects. A session keeps track of pending database work. A flush sends pending SQL to the database; a commit makes the transaction durable according to the database’s guarantees.",
    "steps": [
      "Add a new customer object to the session. It is pending work, not yet proof of a committed row.",
      "Flush can send the insert and populate an ID. A later statement can still fail and roll back the insert.",
      "Commit once when a use case requiring multiple writes succeeds. Use a new session in a test to check what another transaction can observe.",
      "Use schema migrations for durable structural changes. In a rolling deploy, ensure both old and new versions can work during the transition."
    ],
    "prompt": "A new ID exists on the object after flush. Does that prove the request saved its changes?",
    "answer": "No. The transaction can still roll back. Verify the commit outcome or observe committed state from another appropriate transaction.",
    "interview": "Explain flush versus commit, define the transaction boundary, and test an error half-way through a multi-write operation."
  },
  "java-first-collections": {
    "title": "Choose a collection by the question it must answer",
    "concept": "A List stores ordered values. A Set describes membership without duplicates. A Map associates keys with values. Generics describe what types a particular collection accepts.",
    "steps": [
      "An ArrayList of books preserves repeated entries and their order. Use it for a reading queue.",
      "A HashSet of book IDs answers whether an ID has been seen. Do not rely on its iteration order.",
      "A HashMap from ID to count records a number for each ID. Keep the key stable and decide how duplicates should update counts.",
      "Use a concrete loop first, then rewrite with a Stream only if the transformation is clearer."
    ],
    "prompt": "What goes wrong if the fields used in a HashMap key’s hash change after insertion?",
    "answer": "The key may no longer be found in the bucket selected by its new hash. Use a stable ID or immutable key.",
    "interview": "Name one operation that drives the choice and one behavioral constraint. For hashed collections, explain the equality contract."
  },
  "spring-boot-architecture": {
    "title": "Walk one Spring request from HTTP to the database",
    "concept": "A controller maps HTTP to a method. A service holds business behavior. A repository handles persistence. Dependency injection means an object receives collaborators instead of constructing them itself.",
    "steps": [
      "GET /books/42 reaches a controller method. Parse the path value and delegate to a service.",
      "The service checks business rules and calls the repository. Convert the result to the API shape before returning it.",
      "For a write that touches inventory and orders, put the transaction boundary around the complete service operation. A rollback test should check both tables.",
      "In standard proxy-based Spring AOP, a method calling an annotated method on the same object can bypass that proxy. Test behavior at the actual entry point."
    ],
    "prompt": "Where would you put stock validation and what happens when two requests race?",
    "answer": "Place the rule in the service and enforce the invariant with a database-level strategy such as a conditional update or appropriate locking. Test two concurrent buyers.",
    "interview": "Sketch the request path, state the service invariant and transaction boundary, then explain the rollback and concurrency tests."
  },
  "hibernate-jpa-performance": {
    "title": "See the SQL your object access triggers",
    "concept": "An entity represents database data. An association is a link to related data. Lazy loading can defer a query until the related value is read. That is useful when you might never need it.",
    "steps": [
      "Query one page of orders. This produces one SQL statement for that page.",
      "While serializing the orders, reading order.customer can issue more queries. Twenty-five distinct uncached customers could mean 25 more statements.",
      "Verify the query count. For a small response, select exactly the fields it needs. If fetching a to-many association, paginating parent IDs first avoids the joined row multiplication problem.",
      "Run the same page before and after the change and compare both result correctness and query count."
    ],
    "prompt": "Why not make every relation eager?",
    "answer": "It can over-fetch and does not guarantee a single SQL query. Choose a fetch plan for the endpoint.",
    "interview": "Explain what triggers each SQL query, how you measured it, and what fetching strategy preserves API behavior."
  },
  "jvm-concurrency": {
    "title": "Follow two threads updating one value",
    "concept": "A thread executes instructions. The JVM provides rules about what changes are visible between threads and when. Atomic means an operation behaves as one indivisible action to other participants.",
    "steps": [
      "Two Java threads run count++. The expression reads count, adds one and writes the value back.",
      "Both may read 7 and both may write 8, although two increments should yield 9. Visibility alone does not make the compound operation atomic.",
      "For a simple shared counter, AtomicInteger can perform the update atomically. For a multi-field invariant, use synchronization or redesign the ownership model.",
      "Choose a separate test for concurrency. A test that calls the method twice on one thread cannot reveal this interleaving."
    ],
    "prompt": "Why is volatile int count insufficient for count++?",
    "answer": "Volatile provides visibility and ordering guarantees for reads and writes of that field, not one atomic increment across the read, calculation and write.",
    "interview": "Name the interleaving and the invariant. Distinguish atomicity from visibility before choosing a tool."
  },
  "react-first-state": {
    "title": "Understand a render as a snapshot",
    "concept": "A component function describes what the UI should look like for its current props and state. A render sees one snapshot. An event handler created in that render closes over those values.",
    "steps": [
      "Start count at 0. The current render creates an event handler that reads count as 0.",
      "Two calls of setCount(count + 1) each enqueue 1. The visible count is 1 after React processes that work.",
      "Two calls of setCount(n => n + 1) calculate from queued state: first 0 → 1, then 1 → 2.",
      "For a filter derived from props and state, compute the filtered list during render. Save actual choices such as the search text in state."
    ],
    "prompt": "How would you verify the two increments?",
    "answer": "Simulate one click and assert the number shown on screen is 2. Test the behavior of the component rather than just whether the setter was called.",
    "interview": "Say what the handler sees, what updates are queued and what is visible after re-rendering."
  },
  "js-event-loop": {
    "title": "Follow a callback from scheduling to execution",
    "concept": "The call stack holds the JavaScript work currently executing. A task includes work such as a timer callback. A Promise reaction generally runs as a microtask after the current stack empties.",
    "steps": [
      "Log A synchronously. Schedule a timer to log B. Schedule a Promise reaction to log C. Log D synchronously.",
      "The current stack finishes after A and D. The Promise callback runs at the microtask checkpoint, so C comes next. The timer callback runs later and prints B.",
      "Callbacks can finish in a different order than they were requested. In search, the older 'ca' result can arrive after 'cat' and overwrite the screen.",
      "Cancel obsolete requests where possible or track an ID and ignore stale responses before updating UI state."
    ],
    "prompt": "Does setTimeout(fn, 0) promise that fn runs the instant you call it?",
    "answer": "No. It schedules future execution after the current work, and delay can increase depending on the event loop and browser.",
    "interview": "Trace A D C B, then give a practical race condition and a deterministic test that resolves the requests out of order."
  },
  "supervised-optimization": {
    "title": "Start with a baseline and a split you can trust",
    "concept": "Supervised learning uses examples with known labels. A model makes a prediction, a loss measures error during training, and evaluation estimates how it performs on unseen data.",
    "steps": [
      "Suppose you predict whether an application gets a response. Choose only inputs available at prediction time.",
      "Split chronologically if future applications are the intended test. Fit preprocessing and the model using training data, and use validation to choose settings.",
      "Compare with a baseline such as predicting the majority label. Accuracy alone is weak when responses are rare.",
      "Keep the holdout separate until evaluation. If you repeatedly tune against it, it becomes another validation set."
    ],
    "prompt": "Why is training on the final interview outcome a problem if the app predicts an initial response?",
    "answer": "The final outcome is future information unavailable at prediction time. It can inflate offline metrics without helping the production model.",
    "interview": "Define the label, time of prediction, split strategy, baseline and metric before discussing the model family."
  },
  "iam-oauth-jwt": {
    "title": "Separate signing in, getting access and checking permissions",
    "concept": "Authentication establishes identity. Authorization decides what an authenticated identity can do. A token can carry a claim, but the service still determines whether that claim applies to the current resource.",
    "steps": [
      "A client receives an access token for an API. The API validates the token before relying on its claims.",
      "The token may say a caller is a customer. That still does not grant access to every customer order. Check ownership or a deliberately defined admin permission for the particular record.",
      "Use expiry and other applicable validation for the token type. Decide how revocation and account changes are enforced for your app.",
      "Test a missing credential, an authorized owner, a valid identity without permission and a privileged identity where the policy permits it."
    ],
    "prompt": "A user is signed in but cannot edit a colleague’s record. Why is this expected?",
    "answer": "Authentication succeeded. Authorization for that resource and action failed.",
    "interview": "Keep authentication, token validation and resource authorization distinct. Show what you would verify at each layer."
  },
  "docker-deep-dive-compose": {
    "title": "Distinguish the image, the running container and persisted data",
    "concept": "An image contains the filesystem and metadata used to start a program. A container is a running or stopped instance of that image. Durable application data needs a separate storage location when it should survive container replacement.",
    "steps": [
      "Build one image for an API and start it twice with different configuration. The image can stay the same.",
      "Inside the API container, localhost refers to that API container. To use the database on the Compose network, use its service name and internal port.",
      "The browser runs on the host. It needs an exposed host address and a published port, not the internal Compose service hostname.",
      "Attach a named volume at the database’s data directory, replace the container and verify rows survive. Take care not to delete the volume during routine restarts."
    ],
    "prompt": "If a service starts before the database is ready, what can you change?",
    "answer": "Check health or retry startup connections with a bound. A started container is not proof its application is ready.",
    "interview": "Trace from the browser and from the API container separately, then describe which files survive replacement."
  },
  "caching-load-balancing": {
    "title": "Decide what you can cache before creating a cache",
    "concept": "A cache stores a copy so future reads can be served faster. The database or authoritative service still owns the canonical value. A load balancer distributes requests across available backends.",
    "steps": [
      "A catalogue request spends most of its time reading product descriptions. Measure and confirm repeat reads before adding a cache.",
      "On a cache miss, load the description from the source and store it with an expiration. On a hit, avoid the database query.",
      "Prices and inventory can have stricter freshness requirements than descriptions. Revalidate authoritative values when committing a checkout.",
      "When many requests miss the same expired item, simultaneous refreshes can multiply backend load. Coalesce refreshes or use a bounded refresh policy."
    ],
    "prompt": "What do you test on day one of a cache rollout?",
    "answer": "Measure p95 latency and database request rate, then test cache misses, writes, expired entries and what happens when the cache is down.",
    "interview": "Specify what is cached, how fresh it must be, how an update reaches readers, and what metrics prove the change helped."
  },
  "kafka-event-streaming": {
    "title": "Follow one event through a retry",
    "concept": "A producer writes events to a topic. A partition stores one ordered sequence of records. A consumer reads them and records its progress as an offset. Delivery does not automatically make your database effect unique.",
    "steps": [
      "Event A says reduce inventory for line 42. A consumer receives A and updates stock.",
      "The worker crashes before recording progress. Another worker reads A again.",
      "In one database transaction, record the unique event ID and adjust stock. If the ID already exists, acknowledge the duplicate according to policy without subtracting again.",
      "If the effect is outside your database, use a system that can accept an idempotency key or track a durable workflow with retry and reconciliation."
    ],
    "prompt": "Can you promise all events across partitions arrive in one order?",
    "answer": "No. Ordering is per partition. Choose a partition key based on which related events need ordering.",
    "interview": "Explain the crash window, where you store the event ID and why the effect and deduplication record must agree."
  },
  "network-ip-ports": {
    "title": "Track address, service and protocol separately",
    "concept": "An IP address routes data toward a network endpoint. A port identifies a transport endpoint for a service. HTTPS uses TLS to protect the application exchange. DNS helps map a name to addressing information.",
    "steps": [
      "Start with https://example.org:8443/jobs. The host name, explicit destination port and path answer different questions.",
      "Name resolution supplies an IP address. A connection targets that IP and port; for HTTPS over TCP, TLS negotiation follows before the HTTP request.",
      "A successful ping cannot prove that the target application is listening on 8443. It tests a different kind of traffic.",
      "If the port works but the browser reports a certificate mismatch, the service is reachable. Investigate which name the certificate covers."
    ],
    "prompt": "One laptop resolves the name differently from another. Where do you look first?",
    "answer": "Compare DNS answers, configured resolvers and any local hosts override. Check that both users are actually requesting the same hostname.",
    "interview": "State what each layer tells you. Use an observable symptom to narrow the fault instead of listing commands without a hypothesis."
  },
  "osi-tcp-tls13": {
    "title": "Diagnose the earliest failing step",
    "concept": "A web request may need name resolution, a transport connection, a secure handshake and an application exchange. Identify the earliest stage without evidence of success.",
    "steps": [
      "A request fails to resolve the hostname. The client cannot choose an IP for that name. Check the expected DNS record and resolver response.",
      "If TCP fails to connect after resolution, check reachability, service listening and policy for that destination port.",
      "If TCP connects but TLS fails, check server name, trust chain and time. If HTTP gives a 500, the connection and TLS likely completed and the app returned an error.",
      "Track both success and failure evidence. An application returning JSON with status 401 is a different problem from a TCP timeout."
    ],
    "prompt": "Is the sequence identical for HTTP/3?",
    "answer": "No. HTTP/3 uses QUIC rather than the TCP setup described here. State which protocol you are tracing before drawing conclusions.",
    "interview": "Walk through each stage and say how you know it passed. Stop at the first stage that actually failed."
  },
  "star-method-behavioral": {
    "title": "Build a project answer you can defend",
    "concept": "A good project answer starts with one concrete problem, a personal decision, and evidence. Give the interviewer enough context to ask technical follow-ups.",
    "steps": [
      "Situation: a service had a user-facing failure or repeated manual work. Pick one real occurrence.",
      "Task: state what you owned and what constraints mattered. Action: explain alternatives and why you chose the implementation you did.",
      "Result: use measured evidence if it exists, or describe the exact test and observed behavior. Do not invent scale or business metrics.",
      "For TerraVault or myMentor, point to the route you can actually open and trace. Clearly label which improvement is a proposal."
    ],
    "prompt": "What if you do not have production usage metrics?",
    "answer": "Describe verifiable evidence such as an integration test, reproducible example or deployment outcome. State what you would measure next.",
    "interview": "Tell one truthful story in about a minute, then be ready to open the code and explain a trade-off and a limitation."
  },
  "itil-incident-problem-change": {
    "title": "Triage by scope, impact and evidence",
    "concept": "An incident is a service interruption or degradation. A problem describes a cause or potential cause of incidents. A change is a modification to a service or its environment that may affect the service.",
    "steps": [
      "One user cannot access a tool. Ask what happened, when it started, and whether a colleague can reproduce it.",
      "If many users are affected after deployment, record the common symptoms and the timeline. Establish impact and escalate through the incident process.",
      "Restoring a service can be the first priority. Track the suspected cause separately if it needs longer investigation.",
      "If a rollback is proposed, follow the organization’s change and incident process. Record what evidence shows service recovered."
    ],
    "prompt": "Why not reset every password when one user sees a sign-in error?",
    "answer": "That symptom alone does not identify the cause. Verify affected scope and recent changes before applying broad, disruptive actions.",
    "interview": "Start with scope and impact, name the first safe checks, distinguish restoration from root-cause work, and explain escalation."
  }
};
