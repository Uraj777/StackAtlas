import type { DesignLesson } from './system-design-lessons';

export const FULLSTACK_LESSONS: DesignLesson[] = [
  {
    id: 'web-typescript-boundaries', title: 'TypeScript types, unions and runtime validation',
    intro: 'TypeScript checks your assumptions before execution. It does not validate production JSON merely because you put a type on the response. Use an object type to describe what a validated application contains, a literal union to restrict its status, and unknown for untrusted incoming data. Narrow with guards before reading fields.',
    example: `type Status = 'Applied' | 'Interview';
type Application = { id: number; status: Status };

function isApplication(value: unknown): value is Application {
  if (typeof value !== 'object' || value === null) return false;
  if (!('id' in value) || !('status' in value)) return false;
  return typeof value.id === 'number' && Number.isSafeInteger(value.id)
    && value.id > 0 && (value.status === 'Applied' || value.status === 'Interview');
}

for (const body of [{ id: 3, status: 'Interview' }, { id: '3', status: 'Interview' }, null]) {
  console.log(isApplication(body));
}`,
    result: 'true, false, false on separate lines. Once the guard returns true, TypeScript narrows the value to Application.',
    tradeoff: 'A type assertion can silence a compiler warning without changing the value. Use unknown and a runtime validator at HTTP boundaries. Generics express a relationship, for example an ApiResult<T> can hold a validated value of T on success. The generic alone cannot discover or validate T at runtime.',
    task: 'Extend the model with a discriminated ApiResult union that separates successful data from a failure message. Explain which check makes reading data safe.',
    solution: 'Declare { ok: true; data: T } | { ok: false; error: string }. Check result.ok before accessing data. Test null, a missing status, an unexpected status and non-integer IDs.',
    check: ['What does casting response JSON as Application guarantee at runtime?', 'It adds no runtime validation', 'It verifies the ID before the app reads it', 'It converts every field to the declared type']
  },
  {
    id: 'web-rest-fetch', title: 'Browser HTTP, REST and reliable fetch',
    intro: 'A browser fetch sends an HTTP method and URL, headers, and sometimes a body. A REST API puts resource names in the path and uses methods to communicate intent. A 404 or 500 is still an HTTP response: fetch generally resolves and lets you check response.ok. Transport failures and certain browser restrictions reject the promise.',
    example: `async function getApplication(
  id: number,
  fetcher: typeof fetch = fetch
): Promise<unknown> {
  const response = await fetcher('/api/applications/' + id, {
    headers: { Accept: 'application/json' },
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('Request failed: ' + response.status);
  return response.json();
}`,
    result: '200 JSON → parsed unknown value; 404 → null; 500 → thrown application error; network failure → rejected promise.',
    tradeoff: 'For creates, send the declared Content-Type and handle validation and duplicate-safe retries deliberately. For cross-origin requests, the browser may send a preflight before the actual request. CORS governs browser cross-origin access and the API still authorizes its data. For HTTP 204, skip JSON parsing because there is no body.',
    task: 'Describe UI states for a 404, timeout, invalid JSON, and 401. Which ones should be retried automatically?',
    solution: 'Show not found for 404, a recoverable network message for timeout, an unexpected response error for invalid JSON, and a sign-in flow for 401 as appropriate. Retry only bounded transient failures with care about operation idempotency.',
    check: ['How do you recognize a received HTTP 500 in fetch?', 'Inspect response.ok or the status', 'Only handle the catch branch', 'Inspect whether the request used JSON']
  },
  {
    id: 'web-react-effects', title: 'React effects, cleanup and stale requests',
    intro: 'A React render calculates what the UI should look like from the state and props of that render. An effect synchronizes with something outside React, such as a network request or subscription. Use ordinary render logic for derived values and an event handler for a user-triggered write.',
    example: `useEffect(() => {
  const controller = new AbortController();

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/applications?status=' + encodeURIComponent(status), {
        signal: controller.signal,
      });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data: unknown = await response.json();
      if (!Array.isArray(data) || !data.every(isApplication)) throw new Error('Invalid data');
      if (!controller.signal.aborted) setApplications(data);
    } catch (error) {
      if (!controller.signal.aborted) setError(String(error));
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }

  void load();
  return () => controller.abort();
}, [status]);`,
    result: 'When status changes, cleanup aborts the older request. Only the active request may update these states. This snippet belongs in a component and assumes the isApplication guard from the TypeScript chapter.',
    tradeoff: 'If the Interview request finishes before the older Applied request, unguarded setters can show the wrong list. Cancel where supported and ignore superseded results before applying them. If a framework loader or query library owns cancellation and caching, reuse its lifecycle instead of implementing both.',
    task: 'Test a slow Applied response and a fast Interview response. Then test empty results and a failed response.',
    solution: 'Use a controlled mock transport where you choose response order. Assert the selected status and the rendered rows agree, failed requests display a retryable error, and no rows produces an empty state instead of a spinner.',
    check: ['If filteredRows is derived only from current state, where should you normally compute it?', 'During render; memoize only when useful', 'In an effect that writes it into separate state on every render', 'In an unrelated network request']
  },
  {
    id: 'web-node-backend', title: 'Node.js request flow and event-loop bottlenecks',
    intro: 'Node runs JavaScript outside the browser. HTTP requests enter a handler, which validates input and may await database or file I/O. JavaScript can start serving other work while an asynchronous I/O operation is pending. Expensive synchronous JavaScript still blocks progress on that event loop.',
    example: `import { createServer } from 'node:http';

const server = createServer((request, response) => {
  if (request.method !== 'GET' || request.url !== '/health') {
    response.writeHead(404).end();
    return;
  }

  response.writeHead(200, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify({ status: 'ok' }));
});
server.listen(3000, '127.0.0.1');`,
    result: 'Run this as server.mjs with Node, then open http://127.0.0.1:3000/health. The response is 200 and {"status":"ok"}. Other paths return 404.',
    tradeoff: 'Framework middleware can handle repetitive validation, parsing and errors. An async function does not itself move a CPU-heavy loop off the event loop. Measure event-loop delay and handler duration before choosing a Worker Thread, separate process or background job. Bound concurrency so a database pool is not overwhelmed.',
    task: 'A JSON export causes even /health to stall. How would you prove whether the problem is CPU work or database I/O?',
    solution: 'Compare event-loop delay and CPU with connection-pool waits and query durations. Try streaming a smaller bounded result or moving measured CPU-heavy work into a worker, and compare latency of unrelated requests.',
    check: ['What happens if an async route executes a large synchronous CPU loop before awaiting?', 'That work can still block other JavaScript on the event loop', 'The async keyword automatically puts it on a worker', 'Node guarantees that unrelated requests are unaffected']
  },
  {
    id: 'web-fullstack-testing', title: 'Test the whole feature from browser to database',
    intro: 'A full-stack feature has boundaries: a user action, a UI state, an API request, a validation and authorization decision, and a datastore operation. Different tests can observe each boundary. Start by writing the behavior in user terms, then test the lowest layer that can prove each rule.',
    example: 'Submit a duplicate application, return 409, show an inline message, and keep the stored count at one.',
    result: 'Unit test the business response, use an integration fixture to enforce uniqueness, and use a UI test to prove the message is shown.',
    tradeoff: 'A mocked backend makes it easy to simulate a slow or failed response but cannot prove the real database constraint. A small number of end-to-end tests catches broken wiring while unit and integration cases cover branches more cheaply. Use deterministic fixtures instead of shared live accounts.',
    task: 'Plan one happy path and three failure cases for a create-and-refresh flow.',
    solution: 'Test valid creation and updated list, validation failure with no write, duplicate conflict with one stored row, and an ambiguous network failure where a retry uses the same idempotency key.',
    check: ['Which test best proves that two concurrent clients cannot both insert the same unique record?', 'An integration test against the actual constraint', 'A snapshot of the button label', 'A unit test that mocks persistence to always succeed']
  }
];
