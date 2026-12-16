import type { RoleRehearsal } from './role-rehearsals';

export const FOUNDATION_REHEARSALS: Record<string, RoleRehearsal> = {
  'python-functions': {
    title: 'Follow references, return values and defaults',
    scenario: 'A function records an application and takes history=[] as a default. A second call unexpectedly sees the first entry. Explain the cause and the smallest safe fix.',
    reasoning: [
      'Python evaluates default expressions when the function is defined. Calls that omit history reuse the same list. Mutating that list changes what later calls can see.',
      'Use history=None and create an empty list inside when history is None. An explicit caller-owned empty list is a distinct case. Avoid history = history or [] if that identity matters.',
      'Decide whether the function modifies caller-owned history or returns a new list. Write two calls without arguments and one with a passed-in list to prove the contract.'
    ],
    followUp: 'Why does reassigning a parameter behave differently from calling append on it?',
    answer: 'Reassignment binds the local name to another object. append mutates the list both caller and function can still reference.'
  },
  'python-collections-exceptions-pytest': {
    title: 'Count application statuses and handle invalid input',
    scenario: 'Count statuses from a stream of records. Some records lack the status field. How do you define the missing-data rule and test it?',
    reasoning: [
      'Use a dictionary keyed by status. One pass takes average O(n) time and O(k) space for k distinct statuses. This works even when the input is a generator.',
      'Agree whether a missing status is rejected, skipped or counted as Unknown; user-visible metrics depend on that choice. Report malformed records explicitly when they must be corrected.',
      'Test first and repeated statuses, empty input, missing fields and a generator. Keep parsing separate from counting so you can exercise both contracts.'
    ],
    followUp: 'A broad except returns an empty dictionary after an unexpected disk error. Why is that risky?',
    answer: 'It reports the same apparent result as a successful read with no rows. Catch errors at the appropriate boundary and signal failure separately.'
  },
  'python-internals-generators': {
    title: 'Use a generator without promising it can be replayed',
    scenario: 'An export uses a generator to avoid storing a million rows. The first validation pass succeeds and the second export is empty. Explain the failure.',
    reasoning: [
      'A generator yields a value and pauses its execution state. Iterating consumes that state until StopIteration, after which the same generator yields nothing.',
      'If replay is needed, create a fresh generator from a stable source. If validation and export should see exactly the same data, use a snapshot or combine validation and writing in one pass.',
      'A generator helps when the rest of the pipeline is also bounded. Calling list(generator) at the next step materializes everything and removes that memory benefit.'
    ],
    followUp: 'When does a shallow copy still share data?',
    answer: 'It creates a new outer container while retaining references to nested objects. Mutating a shared nested list can be visible from both containers.'
  },
  'oop-solid-patterns': {
    title: 'Model a notification without spreading channel decisions',
    scenario: 'A job tracker sends email, then adds SMS. Every route now branches on channel. Refactor and explain how you would test the change.',
    reasoning: [
      'Let the service decide when to notify. Put the channel-specific delivery behind one small callable or interface, and inject the implementation into the service.',
      'Use a fake notifier in service tests and verify that no notification occurs if validation fails. Test the real integration separately with a controlled transport.',
      'If the database can roll back after notification, sending first is unsafe. Consider a transactionally saved outbox entry when reliable delivery is a requirement.'
    ],
    followUp: 'Would you add an abstract base class for every implementation?',
    answer: 'Use a boundary that describes real behavior. Python can accept a small callable or a Protocol when structural typing is useful. Introduce more machinery when it solves a real problem.'
  },
  'git-workflows-debugging': {
    title: 'Recover a bad shared commit and explain your reasoning',
    scenario: 'A bad commit reached main. Your local working tree has unrelated edits. How do you make a safe fix without losing work?',
    reasoning: [
      'Inspect status, diff and recent history. Identify your local changes and the specific shared commit before modifying either.',
      'Use a clean branch or worktree to prepare and test a revert. A revert creates a new commit that reverses the old change without rewriting published history.',
      'Test whether the revert conflicts with later useful changes. Treat permission to publish as a separate workflow decision.'
    ],
    followUp: 'What is the difference between fetch and pull?',
    answer: 'Fetch updates remote-tracking information. Pull fetches and then integrates according to the chosen strategy, such as merge or rebase.'
  },
  'sql-first-joins': {
    title: 'Keep rows with no match and count the right thing',
    scenario: 'Show every department and the number of active employees, including departments with zero active employees. Where does the active filter go?',
    reasoning: [
      'Start from departments and LEFT JOIN employees. Put the active condition in ON because it defines which child rows can match.',
      'Count e.id, not every joined output row. With no match the employee columns are NULL, so COUNT(e.id) is zero while COUNT(*) can be one.',
      'Trace a department with two active employees, a department with only an inactive employee and a department with no employees. Check the output grain is one row per department.'
    ],
    followUp: 'Why can joining projects as well make the employee count too high?',
    answer: 'A one-to-many project match can duplicate employee rows. Aggregate at the intended grain first, or use COUNT(DISTINCT e.id) when that matches the requirement.'
  },
  'dbms-normalization-acid': {
    title: 'Keep one seat from being sold twice',
    scenario: 'Two requests read one seat available and both insert a booking. Explain why normalizing tables or just adding a transaction may leave the bug.',
    reasoning: [
      'Normalization reduces redundancy and update anomalies. It does not enforce every concurrency rule automatically.',
      'Make the business invariant explicit. For a specific seat use a uniqueness constraint on the booking key, or an atomic conditional inventory update and check its row count.',
      'Combine the reservation and dependent writes in the transaction. Test concurrent calls at the actual database boundary, including what the losing request returns.'
    ],
    followUp: 'Which part of ACID addresses what concurrent operations can observe?',
    answer: 'Isolation. The selected isolation level and concurrency controls govern visibility and conflicts. Atomicity is about the commit or rollback of grouped work.'
  },
  'sql-joins-ctes-windows': {
    title: 'Return the latest status in each candidate group',
    scenario: 'An application has several status-history rows, including rows sharing a timestamp. Return one deterministic latest row per application.',
    reasoning: [
      'Use ROW_NUMBER partitioned by application ID, ordered by changed_at descending and then unique history ID descending.',
      'Window functions preserve the row shape so you still have the status columns. Filter to row number 1 in an outer query or CTE.',
      'MAX(changed_at) selects a value only. Joining back on that value without a tie-breaker may return multiple statuses.'
    ],
    followUp: 'When would DENSE_RANK be more appropriate?',
    answer: 'When the user explicitly wants all ties to share a rank and successive ranks to have no gaps, rather than exactly one row.'
  },
  'os-process-thread-basics': {
    title: 'Explain processes, threads and why workers disagree',
    scenario: 'One backend request updates a module-level dictionary, but the next request cannot see the data. The app has four worker processes. How do you diagnose it?',
    reasoning: [
      'Each process ordinarily has its own address space. Threads within one process can share objects while maintaining separate stacks and execution state.',
      'Log worker and request IDs in the controlled reproduction. Different workers can have different dictionary instances.',
      'Use shared persistent storage when later requests must agree. If the issue is concurrent operations on shared state, define the atomicity needed in that store.'
    ],
    followUp: 'What does a context switch save and restore?',
    answer: 'It changes the executing context by preserving the state needed to resume the previous task and restoring the next task’s state. Scheduler readiness and waiting on I/O are distinct.'
  },
  'os-processes-deadlocks-memory': {
    title: 'Find a deadlock instead of guessing the CPU is slow',
    scenario: 'Thread A owns lock X and waits for Y. Thread B owns lock Y and waits for X. Requests hang while CPU usage is low. What evidence would you inspect?',
    reasoning: [
      'Draw a wait cycle. A cannot release X until it gets Y, while B cannot release Y until it gets X. Both remain blocked.',
      'Inspect thread or task stacks, lock ownership and the time spent waiting. Low CPU is compatible with waiting, but is not proof of a deadlock by itself.',
      'Acquire locks in a consistent order or redesign to avoid holding one lock while waiting for another. Verify with a concurrent regression case.'
    ],
    followUp: 'Is a page fault an operating-system crash?',
    answer: 'Usually a page fault is a normal result of accessing a page not currently mapped or resident as needed. The OS can resolve it when the access is valid. Invalid access has different outcomes.'
  },
  'html-css-first-page': {
    title: 'Debug a responsive form with keyboard and mobile constraints',
    scenario: 'The form fits a laptop but clips on a phone and the Company field has no accessible label. How do you investigate?',
    reasoning: [
      'Use a semantic label associated with the input ID. Test submitting and moving focus with only a keyboard while checking the visible focus indicator.',
      'Inspect the computed width of the overflowing element and its ancestors. Check fixed widths, padding, min-width on flex children and long unbroken content before adding media queries.',
      'Use constraints such as max-width and flexible layout. Resize and zoom to see whether content and controls remain reachable.'
    ],
    followUp: 'Does required on the input protect your API from invalid requests?',
    answer: 'It gives Browser UX feedback. The server still validates any HTTP request, including one made without the form.'
  },
  'js-event-loop': {
    title: 'Predict Promise and timer order, then explain why',
    scenario: 'Predict the output before running the example. Explain the order without saying the timer is guaranteed to run exactly at zero milliseconds.',
    reasoning: [
      'The initial script executes on the current stack, logging A and D. Scheduling a timer registers later work; it does not interrupt that stack.',
      'The resolved promise queues its callback as a microtask. In this browser example the microtask runs after the current task before the timer callback.',
      'Don’t build ordering logic on timer delay. Align async boundaries with the real dependency and handle rejected promises intentionally.'
    ],
    followUp: 'Why can adding async to a function fail to fix a slow page?',
    answer: 'Its synchronous work still occupies the main thread. Split or move the measured CPU work; await only helps when the awaited operation can make progress asynchronously.',
    example: { code: "console.log('A');\nsetTimeout(() => console.log('B'), 0);\nPromise.resolve().then(() => console.log('C'));\nconsole.log('D');", output: 'A, D, C, B on separate lines' }
  },
  'web-typescript-boundaries': {
    title: 'Explain why a TypeScript cast did not fix a production crash',
    scenario: 'A frontend reads a status field after casting the JSON to Application. The server returned null. Where is the missing check?',
    reasoning: [
      'Type assertions change what the compiler assumes. The JSON value remains null at runtime.',
      'Treat raw JSON as unknown. Guard its shape and domain constraints, including fields and allowed values, before deriving UI state.',
      'Represent success and failure with distinct types. Test malformed records at the network boundary as well as valid ones.'
    ],
    followUp: 'Why is unknown usually preferable to any for external data?',
    answer: 'unknown forces a check before use. any removes most type checking and lets the assumption spread into application code.'
  },
  'web-rest-fetch': {
    title: 'Explain a browser request that fails in only one client',
    scenario: 'A GET works during direct API testing but the browser console shows a cross-origin error. What do you inspect before changing the network or backend?',
    reasoning: [
      'Compare method, URL, origin, request headers and whether cookies are expected. Use the Network panel to see whether the actual request or an OPTIONS preflight was sent.',
      'Check server response to the relevant request and compare the allowed origin and headers against the client. Inspect authentication independently.',
      'Keep the allowed origins narrow. The API still authorizes access even when a trusted frontend is permitted to read browser responses.'
    ],
    followUp: 'A POST times out after creating a database row. How can the client retry safely?',
    answer: 'Use a deliberate idempotency contract backed by the service. Check or repeat with the same request key so duplicate processing can be detected.'
  },
  'web-react-effects': {
    title: 'Fix a stale React search result',
    scenario: 'Typing a new search changes the UI briefly, then older results appear. How would you reproduce and correct it?',
    reasoning: [
      'Arrange controlled delays so the older request completes last. Track which search value belongs to each request.',
      'Cancel requests that no longer match the current selection when supported. Guard state application so an obsolete completion cannot replace current data.',
      'Model loading, empty, success and error states independently. Test out-of-order completion and unmount, rather than relying on happy-path speed.'
    ],
    followUp: 'Is debouncing enough to eliminate stale responses?',
    answer: 'No. Debouncing cuts the number of requests. Two requests can still overlap and finish out of order.'
  },
  'web-node-backend': {
    title: 'Diagnose a slow Node endpoint while other traffic waits',
    scenario: 'A synchronous CSV transformation takes 400 ms and unrelated requests slow down. Describe what you would measure and change.',
    reasoning: [
      'Measure CPU, event-loop delay and health-check latency at the same time. Separate CPU work from database or filesystem waiting.',
      'Move heavy transforms off the request’s shared JavaScript execution path when needed. Stream chunks, use Worker Threads for suitable CPU work or use a background queue when the result need not be immediate.',
      'Add limits, backpressure and failure handling so a worker solution does not create unbounded load.'
    ],
    followUp: 'What does await do when the operation is actually synchronous?',
    answer: 'The synchronous operation has already executed before you await its result. Await does not offload it automatically.'
  },
  'web-fullstack-testing': {
    title: 'Test a failed create without hiding state changes',
    scenario: 'An API returns a validation error and the UI shows it correctly, but a row still appears in the database. Which check is missing?',
    reasoning: [
      'A status or message assertion cannot prove side effects were absent. Record the initial fixture state and verify the rows after the request.',
      'Publish the error behavior and ensure validation runs before the write or the transaction rolls back. Add concurrent cases if two clients can create the same record.',
      'Use the UI test to assert the recovery flow. Use a narrower integration test to assert datastore mutations.'
    ],
    followUp: 'What would you include in logs while diagnosing it?',
    answer: 'Include a request ID, operation, result and relevant check outcomes. Exclude secrets, credentials and unnecessary private input.'
  }
};
