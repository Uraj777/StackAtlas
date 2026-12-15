import { DomainBook } from '../core/models';

export const DOMAINS_PYTHON_BACKEND: DomainBook[] = [
  {
    slug: 'branch-python-backend',
    editionNumber: 'Vol. B1',
    title: 'Python Backend Engineering (FastAPI, Flask & Auth)',
    shortTitle: 'Python Backend',
    category: 'Full Stack',
    trackGroup: 'python-backend',
    trackLabel: 'Branch A · Python Backend',
    sprintHours: 5.0,
    tagline:
      'Production-ready Python backend mastery covering FastAPI ASGI & Pydantic v2, Flask App Factory & Gunicorn WSGI, JWT/RBAC security, SQLAlchemy 2.0, Alembic migrations, and pytest API testing—directly defending myMentor and TerraVault.',
    targetRoles: ['Python Backend Engineer', 'FastAPI / Flask Developer', 'Full Stack Python SDE'],
    coverPattern: 'pipeline',
    chapters: [
      {
        id: 'fastapi-pydantic-async-di',
        number: '01',
        title: 'FastAPI Architecture, Pydantic v2, Dependency Injection & Async Lifecycle',
        estimatedMinutes: 80,
        mentalModel:
          'FastAPI sits on Starlette (ASGI) + Pydantic v2 (Rust-powered validation): type hints simultaneously drive runtime JSON parsing, automatic OpenAPI docs, dependency injection trees, and non-blocking async concurrency.',
        interviewerFocus:
          'WSGI vs. ASGI, async def (event loop) vs. plain def (AnyIO threadpool) blocking trap, Pydantic v2 BaseModel & response_model stripping secrets, Depends() yield cleanup, BackgroundTasks vs. Celery, and resilient external LLM API calls (myMentor Gemini playbook).',
        plainEnglishGuide: {
          whyItMatters:
            'FastAPI is the fastest-growing Python backend framework in startups and product teams—and it powers your myMentor project with Google Gemini! Interviewers immediately probe whether you understand async vs. sync execution, Pydantic response filtering, and how you prevent slow external APIs from stalling your server.',
          everydayAnalogyTitle: 'A Single Super-Fast Waiter (Async) vs. One Waiter Per Table (Sync)',
          everydayAnalogy:
            'In an async FastAPI restaurant (Uvicorn event loop), one sharp waiter takes Table 1’s order, hands it to the kitchen (await db/Gemini), and immediately serves Tables 2, 3, and 4 while the food cooks. If that waiter stands frozen staring into the oven (calling blocking requests.get inside async def), the entire restaurant freezes!',
          glossary: [
            {
              term: 'ASGI vs. WSGI',
              plainMeaning:
                'WSGI (Flask/Gunicorn) handles synchronous request-response cycles. ASGI (FastAPI/Uvicorn) natively supports async/await concurrency, WebSockets, and Server-Sent Events (SSE).',
            },
            {
              term: 'Pydantic v2 BaseModel',
              plainMeaning:
                'Validates incoming JSON types and constraints at Rust speed, automatically returning HTTP 422 Unprocessable Entity with field-level errors on bad payloads.',
            },
            {
              term: 'response_model Filtering',
              plainMeaning:
                'Declaring response_model=UserPublic on a route guarantees FastAPI strips sensitive fields (like hashed_password) before sending JSON to the client.',
            },
            {
              term: 'Depends() & yield Cleanup',
              plainMeaning:
                'FastAPI’s built-in Dependency Injection tree resolves DB sessions, auth tokens, and pagination cleanly—and code after yield runs automatically after the response finishes (like finally).',
            },
            {
              term: 'BackgroundTasks vs. Celery/Redis Queue',
              plainMeaning:
                'BackgroundTasks runs lightweight post-response chores (sending an email) inside the same process; heavy or crash-critical jobs (PDF generation, billing) need a durable queue like Celery/Redis.',
            },
          ],
        },
        conceptVisual: {
          kind: 'fastapi-di-async',
          title: 'FastAPI ASGI Request Lifecycle: Uvicorn, Pydantic v2 & Depends()',
          caption:
            'Exact path of an incoming HTTP request through Uvicorn’s asyncio event loop, Rust-backed Pydantic validation, Depends() DI resolution, and safe response_model filtering.',
          keyTakeawayCallout:
            'Rule of thumb in FastAPI: use async def ONLY with true async I/O (httpx.AsyncClient, asyncpg); if using blocking libraries (requests, sync psycopg2), write plain def so FastAPI runs it in the threadpool!',
        },
        diagram: {
          id: 'py-fastapi-async',
          title: 'FastAPI Event Loop Lab: Blocking requests.get() vs. Async httpx.AsyncClient',
          subtitle: 'Scale concurrent users hitting an LLM/DB endpoint to see what happens when blocking I/O enters an async def route.',
          modes: [
            {
              label: 'Blocking requests.get inside async def',
              description: 'Stalls the single asyncio event loop—every other user waits in line sequentially!',
            },
            {
              label: 'Async await httpx.AsyncClient',
              description: 'Yields control while waiting on Gemini/Postgres so hundreds of requests run concurrently.',
            },
          ],
          slider: {
            label: 'Concurrent users calling /api/sensei',
            unit: 'users',
            min: 5,
            max: 100,
            step: 5,
            defaultValue: 35,
          },
          nodes: [
            { id: 'uv', label: 'Uvicorn ASGI', sublabel: 'asyncio Event Loop', x: 28, y: 84, width: 146, height: 64, kind: 'client' },
            { id: 'pyd', label: 'Pydantic v2', sublabel: 'Schema + 422', x: 238, y: 84, width: 148, height: 64, kind: 'security' },
            { id: 'di', label: 'Depends() DI', sublabel: 'DB + CurrentUser', x: 452, y: 84, width: 158, height: 64, kind: 'layer' },
            { id: 'ext', label: 'Postgres / Gemini', sublabel: 'Timeout + Retry', x: 676, y: 84, width: 156, height: 64, kind: 'compute' },
          ],
          edges: [
            { id: 'fa1', from: 'uv', to: 'pyd', label: 'parse JSON', activeInSteps: [0, 1] },
            { id: 'fa2', from: 'pyd', to: 'di', label: 'typed DTO', activeInSteps: [1, 2] },
            { id: 'fa3', from: 'di', to: 'ext', label: 'await I/O', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Uvicorn Accepts Non-Blocking Socket',
              summary: 'Uvicorn’s uvloop multiplexes thousands of open HTTP/1.1 & WebSocket connections without spawning a thread per socket.',
              activeNodeIds: ['uv'],
              highlightMetricNote: 'In production run multiple Uvicorn workers behind Gunicorn/Docker or uvicorn --workers N.',
            },
            {
              title: '2. Pydantic v2 Validates Request Contract',
              summary: 'Invalid email formats, negative prices, or missing fields fail fast with HTTP 422 before touching business logic or the DB.',
              activeNodeIds: ['uv', 'pyd'],
              highlightMetricNote: 'Use Field(min_length=1, max_length=2000) to block oversized prompt payloads.',
            },
            {
              title: '3. Resolve Depends() Tree & Cache Per Request',
              summary: 'FastAPI builds the dependency DAG (get_db → get_current_user → require_role), caching shared dependencies once per request.',
              activeNodeIds: ['pyd', 'di'],
              highlightMetricNote: 'Override any dependency cleanly during pytest with app.dependency_overrides.',
            },
            {
              title: '4. Non-Blocking Await & Safe Output Serialization',
              summary: 'External calls (Gemini/Supabase) use strict timeouts (e.g., 10s) + exponential backoff on 429s, and response_model filters outgoing JSON.',
              activeNodeIds: ['di', 'ext'],
              highlightMetricNote: 'Never trust external APIs to return quickly—always set explicit connect + read timeouts!',
            },
          ],
        },
        concepts: [
          {
            heading: 'The #1 FastAPI Interview Question: def vs. async def',
            body: 'FastAPI inspects every route function’s signature at startup and routes it through two completely different execution paths.',
            steps: [
              'async def endpoint: Executes directly on Uvicorn’s single-threaded asyncio event loop. Blazing fast ONLY when every I/O operation inside uses await (httpx.AsyncClient, async SQLAlchemy, aioredis).',
              'def endpoint (synchronous): FastAPI automatically dispatches it into an external AnyIO worker threadpool (default 40 threads) so blocking calls like psycopg2 or requests.get() do NOT freeze the event loop.',
              'The Fatal Trap: Putting synchronous time.sleep(5) or requests.get() inside an async def route blocks the ENTIRE event loop—all other users freeze for 5 seconds!',
            ],
            realWorldExample:
              'In myMentor, calling the Google Gemini API from an async def /api/sensei/chat route using httpx.AsyncClient (or asyncio.to_thread for a sync SDK call) keeps other students’ dashboard requests completely responsive.',
            keyTakeaway:
              'Async libraries → async def. Blocking sync libraries → plain def (never mix blocking I/O inside async def).',
          },
          {
            heading: 'Pydantic v2 Models: Input Schemas, Validators & Safe Output Filtering',
            body: 'Never reuse your SQLAlchemy ORM table class directly as both request body and response payload—separate Input DTOs from Output DTOs using Pydantic.',
            steps: [
              'Create distinct schemas: UserCreate (includes raw password), UserPublic (excludes password, sets model_config = ConfigDict(from_attributes=True)), and UserUpdate (all optional fields).',
              'Enforce domain invariants at the edge using Field(gt=0, max_length=500) and @field_validator("email").',
              'Attach response_model=UserPublic on @router.get(...) so even if the ORM object contains hashed_password or internal flags, FastAPI strips them automatically.',
            ],
            realWorldExample:
              'Without response_model, returning a SQLAlchemy User object directly can accidentally serialize password_hash into the API response JSON.',
            keyTakeaway:
              'Separate Create, Update, and Public Pydantic schemas so internal DB columns never leak over HTTP.',
          },
          {
            heading: 'Dependency Injection (Depends) & Lifespan Resource Management',
            body: 'FastAPI’s Depends() system eliminates global variables and makes every layer cleanly testable.',
            steps: [
              'Yield Dependencies: Write def get_db(): db = SessionLocal(); try: yield db; finally: db.close() so DB sessions ALWAYS close even if a route raises HTTPException.',
              'Composable Chains: require_admin depends on get_current_user, which depends on oauth2_scheme and get_db—FastAPI resolves and caches each dependency once per request.',
              'Lifespan Context Manager: Initialize shared httpx.AsyncClient connection pools and ML models inside @asynccontextmanager async def lifespan(app) instead of deprecated @app.on_event("startup").',
            ],
            realWorldExample:
              'Reusing a single httpx.AsyncClient stored in app.state during lifespan reuses TCP/TLS connections to Supabase and Gemini, cutting latency by 60–100ms per call.',
            keyTakeaway:
              'Use Depends() with yield for per-request DB cleanup, and lifespan() for app-wide connection pools.',
          },
          {
            heading: 'Clean Project Structure (APIRouter) & Centralized Error Handling',
            body: 'Dumping 25 routes into a single main.py becomes unmaintainable fast. Organize FastAPI services into clean layered modules mirroring Spring Boot’s Controller-Service-Repository discipline.',
            steps: [
              'routers/ (HTTP layer): thin APIRouter modules parsing schemas and returning status codes.',
              'services/ (Business layer): pure Python logic raising domain exceptions (e.g., ResourceNotFoundError, QuotaExceededError)—zero HTTP coupling.',
              'repositories/ (Data layer): SQLAlchemy queries only.',
              'Register custom @app.exception_handler(DomainError) in main.py to return consistent RFC-style JSON error envelopes without leaking stack traces.',
            ],
            realWorldExample:
              'Structuring myMentor into routers/auth.py, routers/sensei.py, services/gemini_service.py, and models/user.py lets you explain clean architecture fluently in interviews.',
            keyTakeaway:
              'Keep routers thin, business logic in services, and translate domain errors to HTTP status codes centrally.',
          },
          {
            heading: 'Defending External API Calls (Gemini LLM Resilience Playbook)',
            body: 'When interviewers see Google Gemini API on your resume (myMentor), they immediately ask: "What happens if Gemini is slow, rate-limits you with 429, or hallucinates invalid JSON?"',
            steps: [
              'Hard Timeouts: Always pass explicit timeout=httpx.Timeout(connect=3.0, read=15.0) so hung upstream sockets never exhaust server resources.',
              'Retries With Exponential Backoff + Jitter: Retry ONLY transient errors (429, 502, 503, timeouts)—never retry 400 Bad Request.',
              'Prompt Bounds & Rate Limiting: Cap input prompt length via Pydantic Field(max_length=4000) and apply per-user rate limits to protect your API key budget.',
              'Graceful Fallback & Structured Output: Ask Gemini for strict JSON schema output, validate the response with Pydantic, and return a helpful 503 fallback if upstream fails.',
            ],
            realWorldExample:
              'Mentioning timeouts, per-user rate limits, and server-side API key protection when discussing myMentor’s "Sensei" chatbot turns a student project into a production architecture story.',
            keyTakeaway:
              'Every external API call needs: server-side secret key, strict timeout, bounded retries, input length cap, and graceful 503 fallback.',
          },
        ],
        workedExample: {
          title: 'Fixing a Frozen FastAPI Endpoint & Designing a Resilient myMentor Chat Route',
          scenario:
            'Your myMentor POST /api/sensei/ask route is declared async def ask(payload: PromptIn), calls synchronous requests.post(GEMINI_URL) with no timeout, and returns the raw User ORM object containing password_hash. When 15 students chat at once, the entire backend freezes for 30 seconds.',
          steps: [
            {
              stepTitle: 'Step 1: Unblock the Event Loop',
              detail: 'Replace synchronous requests.post() with a shared lifespan-managed httpx.AsyncClient and await client.post(..., timeout=12.0). Now all 15 requests wait concurrently on I/O with near-zero CPU usage.',
            },
            {
              stepTitle: 'Step 2: Lock Input & Output Contracts with Pydantic v2',
              detail: 'Enforce prompt: str = Field(min_length=3, max_length=2000) on PromptIn, and set response_model=SenseiReply so only {answer, latency_ms} ever leaves the server.',
            },
            {
              stepTitle: 'Step 3: Handle Upstream 429/Timeout Gracefully',
              detail: 'Catch httpx.TimeoutException and upstream 429s to return HTTP 503 Service Unavailable with Retry-After header rather than crashing with a raw 500 traceback.',
            },
          ],
          finalAnswer:
            'Switching to awaited httpx.AsyncClient with explicit timeouts and strict Pydantic input/output schemas eliminates event-loop blocking, protects user secrets, and handles traffic bursts smoothly.',
        },
        miniProject: {
          title: 'Mini-myMentor Async Study-Coach API (FastAPI + Pydantic v2)',
          estimatedMinutes: 50,
          goal:
            'Build a modular FastAPI service with APIRouter, lifespan-managed httpx.AsyncClient, Pydantic v2 input/output DTOs, Depends() auth + DB session injection, and graceful upstream timeout handling.',
          architectureSteps: [
            'Scaffold app/main.py, app/routers/coach.py, app/schemas/coach.py, and app/services/llm_client.py.',
            'Define AskRequest(topic: str, question: str = Field(min_length=5, max_length=1500)) and AskResponse(answer: str, sources: list[str]).',
            'Implement a lifespan() context manager creating and closing a single shared httpx.AsyncClient(timeout=10.0).',
            'Wire a Depends(get_current_user) guard and a centralized @app.exception_handler returning clean JSON errors.',
            'Verify auto-generated Swagger docs at /docs and test both 200 OK and 422 validation errors.',
          ],
          deliverables: [
            'Layered FastAPI codebase ready to explain line-by-line during myMentor resume deep-dives.',
            'Zero blocking I/O inside async def routes and explicit 422/503 error contracts.',
          ],
        },
        comparisonTitle: 'FastAPI Execution & Background Work Decisions',
        comparisonHeaders: ['Design Choice', 'Behavior', 'Interview Decision Rule'],
        comparisonRows: [
          {
            dimension: 'async def vs. def Route',
            optionA: 'async def: runs directly on single asyncio event loop',
            optionB: 'def: runs in AnyIO threadpool (safe for blocking I/O)',
            interviewRule: 'Never put blocking sync DB/HTTP calls inside async def!',
          },
          {
            dimension: 'BackgroundTasks vs. Celery',
            optionA: 'BackgroundTasks: in-process, lightweight (lost on crash)',
            optionB: 'Celery + Redis/RabbitMQ: durable, retryable, separate workers',
            interviewRule: 'Use BackgroundTasks for fire-and-forget logs/emails; Celery for heavy or critical jobs.',
          },
          {
            dimension: 'FastAPI vs. Flask',
            optionA: 'FastAPI: ASGI native async, Pydantic validation, auto OpenAPI',
            optionB: 'Flask: minimalist WSGI, mature ecosystem, explicit extensions',
            interviewRule: 'FastAPI for typed async REST/AI APIs; Flask for lightweight WSGI/Jinja apps.',
          },
          {
            dimension: 'HTTP 400 vs. 422',
            optionA: '400 Bad Request: malformed JSON or business rule failure',
            optionB: '422 Unprocessable Entity: valid JSON failing Pydantic schema',
            interviewRule: 'FastAPI automatically returns 422 with exact field locations on schema errors.',
          },
        ],
        codeBlueprint: {
          title: 'Production FastAPI Pattern: Lifespan Pool, Pydantic v2, Depends() & Async Guard',
          language: 'python',
          snippet: `from contextlib import asynccontextmanager
from typing import Annotated
from fastapi import Depends, FastAPI, HTTPException, Request, status
from pydantic import BaseModel, Field
import httpx

class PromptIn(BaseModel):
    question: str = Field(min_length=5, max_length=1500)

class SenseiOut(BaseModel):
    answer: str
    model: str

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.http = httpx.AsyncClient(timeout=httpx.Timeout(connect=3.0, read=12.0))
    yield
    await app.state.http.aclose()

app = FastAPI(title="myMentor API", lifespan=lifespan)

def get_http(request: Request) -> httpx.AsyncClient:
    return request.app.state.http

@app.post("/api/sensei/ask", response_model=SenseiOut, status_code=status.HTTP_200_OK)
async def ask_sensei(
    payload: PromptIn,
    http: Annotated[httpx.AsyncClient, Depends(get_http)],
) -> SenseiOut:
    try:
        resp = await http.post("https://api.example.com/generate", json={"q": payload.question})
        resp.raise_for_status()
        return SenseiOut(answer=resp.json()["text"], model="gemini-flash")
    except httpx.TimeoutException as exc:
        raise HTTPException(status_code=504, detail="AI tutor timed out") from exc`,
          explanation:
            'Demonstrates modern FastAPI best practices: lifespan connection pooling, Annotated Depends(), strict Pydantic bounds, async non-blocking HTTP, and chained error handling.',
        },
        pitfalls: [
          'Calling synchronous requests.get() or sync SQLAlchemy inside async def—blocks the entire event loop for all concurrent users.',
          'Omitting response_model and accidentally returning ORM fields like hashed_password or internal admin flags.',
          'Creating a new httpx.AsyncClient() inside every request instead of reusing one pooled client via lifespan().',
          'Using FastAPI BackgroundTasks for payment webhooks or heavy ML jobs that must survive container restarts (use a durable queue instead).',
        ],
        quiz: [
          {
            id: 'fa-q1',
            domainSlug: 'branch-python-backend',
            chapterId: 'fastapi-pydantic-async-di',
            difficulty: 'Applied',
            prompt: 'What happens if you call synchronous requests.get("https://slow-api.com") inside a FastAPI async def endpoint?',
            options: [
              'FastAPI automatically converts requests.get into an async coroutine',
              'It blocks the entire Uvicorn asyncio event loop so NO other concurrent request can progress until it finishes',
              'FastAPI silently spawns a new OS process per request',
              'Pydantic throws HTTP 422',
            ],
            correctIndex: 1,
            rationale:
              'async def endpoints run directly on the single event loop; blocking sync I/O freezes it. Use httpx.AsyncClient with await, or declare the route with plain def.',
          },
          {
            id: 'fa-q2',
            domainSlug: 'branch-python-backend',
            chapterId: 'fastapi-pydantic-async-di',
            difficulty: 'Foundational',
            prompt: 'How does FastAPI execute a route defined with plain synchronous def (instead of async def)?',
            options: [
              'It rejects the route at startup',
              'It runs it inside an external AnyIO worker threadpool so blocking sync I/O does not freeze the event loop',
              'It blocks the event loop just like async def',
              'It compiles the function to Rust',
            ],
            correctIndex: 1,
            rationale:
              'FastAPI intelligently offloads plain def routes to a threadpool, making sync drivers like psycopg2 safe to use without stalling ASGI.',
          },
          {
            id: 'fa-q3',
            domainSlug: 'branch-python-backend',
            chapterId: 'fastapi-pydantic-async-di',
            difficulty: 'Foundational',
            prompt: 'What HTTP status code does FastAPI return automatically when incoming JSON violates a Pydantic BaseModel type or Field constraint?',
            options: [
              '200 OK',
              '401 Unauthorized',
              '422 Unprocessable Entity',
              '502 Bad Gateway',
            ],
            correctIndex: 2,
            rationale:
              'FastAPI catches Pydantic ValidationError automatically and returns HTTP 422 with structured field-by-field error details.',
          },
          {
            id: 'fa-q4',
            domainSlug: 'branch-python-backend',
            chapterId: 'fastapi-pydantic-async-di',
            difficulty: 'Applied',
            prompt: 'Why is setting response_model=UserPublic on a FastAPI GET endpoint critical for security?',
            options: [
              'It encrypts the HTTP response with RSA',
              'It filters and validates outgoing data so sensitive ORM attributes like hashed_password are stripped before serialization',
              'It caches responses in Redis automatically',
              'It disables CORS checks',
            ],
            correctIndex: 1,
            rationale:
              'response_model acts as an explicit output allowlist, preventing accidental data leaks when returning database objects.',
          },
          {
            id: 'fa-q5',
            domainSlug: 'branch-python-backend',
            chapterId: 'fastapi-pydantic-async-di',
            difficulty: 'Applied',
            prompt: 'In a FastAPI yield dependency like def get_db(): db = Session(); try: yield db; finally: db.close(), when does db.close() execute?',
            options: [
              'Before the route handler starts',
              'Only if the route returns HTTP 200',
              'After the route handler finishes (even if an exception was raised), guaranteeing zero connection leaks',
              'Only when the server shuts down',
            ],
            correctIndex: 2,
            rationale:
              'FastAPI executes teardown code after yield once the response is built or an exception occurs, safely returning the DB connection to the pool.',
          },
          {
            id: 'fa-q6',
            domainSlug: 'branch-python-backend',
            chapterId: 'fastapi-pydantic-async-di',
            difficulty: 'System Design',
            prompt: 'When should you choose Celery + Redis over FastAPI’s built-in BackgroundTasks?',
            options: [
              'For logging a single analytics line',
              'For heavy CPU work or mission-critical jobs (billing, video encoding) that need retries, persistence across crashes, and horizontal worker scaling',
              'Whenever you need Swagger /docs to work',
              'BackgroundTasks cannot run after POST requests',
            ],
            correctIndex: 1,
            rationale:
              'BackgroundTasks runs in the API server’s RAM and disappears if the container restarts; Celery + Redis persists tasks durably across dedicated workers.',
          },
          {
            id: 'fa-q7',
            domainSlug: 'branch-python-backend',
            chapterId: 'fastapi-pydantic-async-di',
            difficulty: 'Applied',
            prompt: 'How do you replace the real database or Gemini client dependency during FastAPI pytest tests without editing route code?',
            options: [
              'Delete the route file temporarily',
              'Use app.dependency_overrides[get_db] = override_get_db',
              'Edit environment variables inside the browser',
              'Restart Uvicorn manually',
            ],
            correctIndex: 1,
            rationale:
              'app.dependency_overrides swaps any Depends() provider cleanly for isolated, fast, deterministic tests.',
          },
        ],
        vivaPrompts: [
          {
            id: 'fa-v1',
            question: 'Why did you choose FastAPI for myMentor instead of Django or Flask?',
            modelAnswer:
              'myMentor needed a high-concurrency REST API integrating React, PostgreSQL/Supabase, and async Google Gemini calls. FastAPI gave me native ASGI async/await support for non-blocking LLM waits, Pydantic v2 schema validation with auto-generated OpenAPI /docs for easy React integration, and clean Depends() dependency injection without Django’s monolithic ORM/template overhead.',
            likelyFollowUp: 'What happens if you accidentally use a blocking library inside an async def route?',
          },
          {
            id: 'fa-v2',
            question: 'Explain WSGI vs. ASGI in 30 seconds.',
            modelAnswer:
              'WSGI (used by classic Flask and Django) is a synchronous Python web server interface—one worker handles one request start-to-finish. ASGI (used by FastAPI and Starlette) is the asynchronous successor supporting async/await coroutines, WebSockets, and Server-Sent Events cleanly on an event loop.',
            likelyFollowUp: 'Why do we still run multiple Uvicorn workers on a 4-core CPU even with async/await?',
          },
          {
            id: 'fa-v3',
            question: 'How does FastAPI’s Depends() work under the hood, and how does it help testing?',
            modelAnswer:
              'Depends() declares a dependency graph on route parameters—like DB session, JWT user extraction, and role checks. FastAPI resolves the graph per request, caches shared sub-dependencies within the same request, and runs yield teardown blocks reliably. In pytest, app.dependency_overrides lets me swap real DBs or external APIs with fakes in 1 line.',
            likelyFollowUp: 'What does use_cache=False on Depends() do?',
          },
          {
            id: 'fa-v4',
            question: 'How do you protect your myMentor Gemini API endpoint from abuse and slow upstream responses?',
            modelAnswer:
              'First, the Gemini API key stays strictly on the FastAPI server in environment variables—never in React. Second, Pydantic caps prompt length and validates payloads. Third, I enforce per-user rate limiting, set explicit connect/read timeouts on httpx.AsyncClient, retry transient 429s with backoff, and return clean 503 fallbacks on outage.',
            likelyFollowUp: 'How would you stream Gemini responses token-by-token to React?',
          },
          {
            id: 'fa-v5',
            question: 'Why should you initialize shared clients inside FastAPI lifespan() instead of creating them inside each endpoint?',
            modelAnswer:
              'Creating a fresh httpx.AsyncClient inside every request opens a brand-new TCP + TLS handshake each time and risks socket leaks. Initializing one client inside lifespan() reuses persistent HTTP/2 keep-alive connections and closes them gracefully on server shutdown.',
            likelyFollowUp: 'What happens if a container receives SIGTERM during a deploy?',
          },
        ],
        flashcards: [
          {
            id: 'fa-f1',
            front: 'FastAPI async def vs. def Rule',
            back: 'Use async def ONLY with async I/O (await httpx/asyncpg). Use plain def for sync/blocking libraries so FastAPI runs them in the AnyIO threadpool.',
            interviewTip: 'This is the #1 most-asked FastAPI technical screening question.',
          },
          {
            id: 'fa-f2',
            front: 'response_model Security Role',
            back: 'Acts as an output allowlist that validates and strips sensitive fields (like hashed_password) before returning JSON.',
            interviewTip: 'Always define separate Input (Create) and Output (Public) Pydantic schemas.',
          },
          {
            id: 'fa-f3',
            front: 'Yield Dependency Pattern',
            back: 'Code before yield sets up the DB session; code in finally after yield closes it reliably even when exceptions occur.',
            interviewTip: 'Prevents Postgres connection pool exhaustion under load.',
          },
          {
            id: 'fa-f4',
            front: 'app.dependency_overrides',
            back: 'Swaps real DB sessions, auth guards, or external LLM clients with fakes during pytest TestClient runs without altering production routes.',
            interviewTip: 'Remember to call app.dependency_overrides.clear() after each test!',
          },
          {
            id: 'fa-f5',
            front: 'Lifespan vs. Startup Events',
            back: 'Use @asynccontextmanager async def lifespan(app) to create shared pools before yield and cleanly close them after yield.',
            interviewTip: 'Replaces deprecated @app.on_event("startup") / ("shutdown").',
          },
        ],
      },
      {
        id: 'flask-factory-blueprints-wsgi',
        number: '02',
        title: 'Flask Application Factory, Blueprints, Contexts & Production WSGI',
        estimatedMinutes: 70,
        mentalModel:
          'Flask starts minimal on purpose: scaling it cleanly to production requires four pillars—the Application Factory (create_app), modular Blueprints, request-scoped Contexts (g/request), and a multi-worker Gunicorn WSGI server behind Nginx.',
        interviewerFocus:
          'Why create_app() beats a global app = Flask(__name__), Blueprints for modular APIs, Application vs. Request Context (current_app, g, request), avoiding circular imports with db.init_app(app), Jinja auto-escaping & CSRF protection, and Gunicorn worker sizing (TerraVault playbook).',
        plainEnglishGuide: {
          whyItMatters:
            'Flask powers your TerraVault project and remains a staple in thousands of Python codebases. Interviewers know tutorial Flask apps break down into circular imports and single-threaded dev servers—showing you know App Factory, Blueprints, and Gunicorn immediately proves real-world skill.',
          everydayAnalogyTitle: 'A Modular House Floorplan Built by a Blueprint Factory',
          everydayAnalogy:
            'Creating app = Flask(__name__) at the top of one giant file is like welding every room together on a single concrete slab—you cannot test the kitchen separately or build a second house with different wiring. An Application Factory (create_app(TestConfig)) lets you stamp out clean dev, test, and production instances on demand, plugging in independent Blueprints (Auth room, Vault room) with zero circular wiring.',
          glossary: [
            {
              term: 'Application Factory (create_app)',
              plainMeaning:
                'A function that builds and configures the Flask app dynamically from a Config class (DevConfig / TestConfig / ProdConfig), preventing global state leaks and circular imports.',
            },
            {
              term: 'Blueprint',
              plainMeaning:
                'A reusable collection of related routes, error handlers, and URL prefixes (e.g., /api/vault) registered onto the main app inside create_app().',
            },
            {
              term: 'Application Context vs. Request Context',
              plainMeaning:
                'App Context exposes current_app and g (per-request scratchpad); Request Context exposes request (headers, JSON, args) and session—pushed automatically per HTTP request via ContextVars.',
            },
            {
              term: 'db.init_app(app)',
              plainMeaning:
                'Two-phase extension initialization: instantiate db = SQLAlchemy() in extensions.py with NO app bound, then bind it inside create_app() to eliminate circular imports completely.',
            },
            {
              term: 'Gunicorn WSGI Server',
              plainMeaning:
                'Production pre-fork WSGI server spawning (2 × CPU cores + 1) worker processes behind Nginx—replacing Flask’s unsafe single-threaded development server.',
            },
          ],
        },
        conceptVisual: {
          kind: 'flask-factory-wsgi',
          title: 'Production Flask Architecture: Nginx → Gunicorn → create_app() & Blueprints',
          caption:
            'How reverse-proxy buffering, multi-worker WSGI processes, deferred extension initialization, and modular Blueprints fit together in production.',
          keyTakeawayCallout:
            'Never deploy app.run(debug=True) in production (Werkzeug debugger allows Remote Code Execution!). Always serve create_app() via Gunicorn behind Nginx.',
        },
        diagram: {
          id: 'py-flask-wsgi',
          title: 'Flask Deployment Simulator: Dev Server vs. Multi-Worker Gunicorn WSGI',
          subtitle: 'Scale Gunicorn worker processes and compare Flask’s dev server against Nginx + Gunicorn + App Factory.',
          modes: [
            {
              label: 'Single-Process Dev Server',
              description: 'Werkzeug dev server handles minimal concurrency and exposes severe security risks if debug=True.',
            },
            {
              label: 'Nginx + Gunicorn Workers',
              description: 'Pre-fork WSGI workers run isolated Python processes across CPU cores behind Nginx buffering.',
            },
          ],
          slider: {
            label: 'Gunicorn worker processes',
            unit: 'workers',
            min: 1,
            max: 12,
            step: 1,
            defaultValue: 5,
          },
          nodes: [
            { id: 'ngx', label: 'Nginx Reverse Proxy', sublabel: 'TLS + Buffering', x: 28, y: 84, width: 156, height: 64, kind: 'security' },
            { id: 'gun', label: 'Gunicorn Master', sublabel: '2×CPU + 1 Workers', x: 248, y: 84, width: 158, height: 64, kind: 'compute' },
            { id: 'bp', label: 'Flask Blueprints', sublabel: 'create_app() + g', x: 472, y: 84, width: 160, height: 64, kind: 'service' },
            { id: 'db', label: 'PostgreSQL Pool', sublabel: 'SQLAlchemy Session', x: 692, y: 84, width: 140, height: 64, kind: 'data' },
          ],
          edges: [
            { id: 'fl1', from: 'ngx', to: 'gun', label: 'proxy_pass', activeInSteps: [0, 1] },
            { id: 'fl2', from: 'gun', to: 'bp', label: 'WSGI call', activeInSteps: [1, 2] },
            { id: 'fl3', from: 'bp', to: 'db', label: 'scoped_session', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Nginx Terminates TLS & Buffers Slow Clients',
              summary: 'Slow mobile connections never tie up scarce Gunicorn Python workers because Nginx buffers request/response bodies first.',
              activeNodeIds: ['ngx'],
              highlightMetricNote: 'Nginx also serves static JS/CSS/images directly at C speed.',
            },
            {
              title: '2. Gunicorn Pre-Forks Worker Processes',
              summary: 'Each Gunicorn worker has its own Python interpreter and GIL, utilizing all CPU cores cleanly (classic rule: 2 × CPU + 1 workers).',
              activeNodeIds: ['ngx', 'gun'],
              highlightMetricNote: 'Set --timeout 30 and --max-requests 1000 to recycle leaky workers automatically.',
            },
            {
              title: '3. Request Context Pushes request, session & g',
              summary: 'Flask matches the URL prefix to the right Blueprint, attaches per-request state on g (e.g., g.current_user), and runs before_request hooks.',
              activeNodeIds: ['gun', 'bp'],
              highlightMetricNote: 'g resets completely after every request—never leak state across requests!',
            },
            {
              title: '4. Teardown Hook Cleans Up DB Session',
              summary: 'Flask-SQLAlchemy’s teardown_appcontext automatically rolls back uncommitted errors and returns the connection to the pool.',
              activeNodeIds: ['bp', 'db'],
              highlightMetricNote: 'Always call db.session.rollback() inside except blocks before returning error JSON.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Application Factory & Solving Circular Imports Forever',
            body: 'Beginners write app = Flask(__name__) in app.py, then import app inside models.py while app.py imports models.py—crashing immediately with ImportError (circular import).',
            steps: [
              'Create extensions.py containing unbound instances: db = SQLAlchemy(), migrate = Migrate().',
              'Models and Blueprints import db ONLY from extensions.py—never from app.py.',
              'Inside __init__.py, define def create_app(config_cls=ProdConfig): initialize Flask, call db.init_app(app), and register Blueprints inside the function.',
              'Testing becomes trivial: call create_app(TestConfig) with an in-memory SQLite URI inside a pytest fixture.',
            ],
            realWorldExample:
              'Refactoring TerraVault into extensions.py + create_app() + blueprints/vault.py + blueprints/auth.py makes it effortless to scale features and write automated tests.',
            keyTakeaway:
              'Unbound extensions in extensions.py + create_app() factory = zero circular imports and instant testability.',
          },
          {
            heading: 'Blueprints, Error Handlers & Request Hooks',
            body: 'Blueprints split a Flask backend cleanly by domain feature while sharing centralized hooks and JSON error handlers.',
            steps: [
              'Register domain prefixes: app.register_blueprint(auth_bp, url_prefix="/api/v1/auth") and app.register_blueprint(vault_bp, url_prefix="/api/v1/vault").',
              'Use @app.before_request to attach a correlation request_id or authenticate tokens onto flask.g.',
              'Register JSON error handlers (@app.errorhandler(404), @app.errorhandler(500)) so API routes never return raw HTML error pages to a JavaScript frontend.',
            ],
            realWorldExample:
              'A single @app.errorhandler(ValidationError) turns bad request payloads across all 20 TerraVault endpoints into consistent {"error": "...", "code": 400} JSON.',
            keyTakeaway:
              'Blueprints group domain routes; global JSON errorhandlers prevent ugly HTML 500 pages in REST APIs.',
          },
          {
            heading: 'Understanding Flask Contexts: current_app, request, session & g',
            body: 'Why can you write from flask import request globally and still serve 50 concurrent users safely without mixing up User A’s JSON body with User B’s?',
            steps: [
              'request, current_app, g, and session are NOT plain global variables—they are Werkzeug ContextLocal proxies backed by Python contextvars, pointing to the current thread/task’s active request.',
              'flask.g lives ONLY for the duration of a single HTTP request (great for storing g.user or g.request_start_time).',
              'flask.session is a cryptographically SIGNED (not encrypted!) browser cookie using SECRET_KEY—anyone can Base64-decode it, so NEVER store secrets or raw passwords in session!',
            ],
            realWorldExample:
              'Running a standalone CLI script that touches DB models requires with app.app_context(): so current_app and SQLAlchemy know which Flask config to bind.',
            keyTakeaway:
              'Flask’s "globals" are per-request ContextVar proxies; flask.session is signed, NOT encrypted.',
          },
          {
            heading: 'Template Security (XSS) vs. CSRF Protection in Flask',
            body: 'Because Flask serves both Jinja2 server-rendered templates AND JSON REST APIs, interviewers check whether you know its built-in web security rules.',
            steps: [
              'XSS Defense: Jinja2 auto-escapes {{ user_input }} in .html files by default—NEVER mark untrusted user text with |safe or Markup().',
              'CSRF Defense: Cookie-authenticated forms need CSRF tokens (Flask-WTF CSRFProtect) + SameSite=Lax cookies.',
              'Strict JSON Parsing: Use request.get_json(silent=True) and validate every field explicitly (or use Pydantic/Marshmallow) so missing Content-Type headers return 400 cleanly instead of 500.',
            ],
            realWorldExample:
              'In TerraVault, returning jsonify(...) with validated input schemas and parameterized SQLAlchemy queries eliminates both XSS and SQL Injection.',
            keyTakeaway:
              'Never pass untrusted input to Jinja |safe; pair cookie sessions with CSRF tokens and SameSite=Lax.',
          },
          {
            heading: 'Production WSGI Deployment: Gunicorn + Nginx + Environment Hygiene',
            body: 'Flask’s built-in development server prints a bright red warning for a reason: it is single-process, lacks slow-client protection, and debug=True exposes an interactive Python shell in the browser!',
            steps: [
              'Start command: gunicorn "app:create_app()" --workers 4 --bind 0.0.0.0:8000 --timeout 30.',
              'Worker Formula: (2 × CPU cores) + 1 sync workers for standard I/O apps, or add --threads 2 for moderate I/O waits.',
              'Secrets Hygiene: Load SECRET_KEY and DATABASE_URL strictly from environment variables (os.environ["SECRET_KEY"])—fail fast at startup if missing in production.',
            ],
            realWorldExample:
              'Deploying TerraVault on Render uses gunicorn "wsgi:app" in the Procfile/Docker CMD with Render’s managed TLS proxy sitting in front.',
            keyTakeaway:
              'Always deploy Flask with Gunicorn + explicit SECRET_KEY env var + debug=False.',
          },
        ],
        workedExample: {
          title: 'Eliminating a Flask Circular Import & Securing a Production Deploy',
          scenario:
            'A TerraVault prototype puts app = Flask(__name__), db = SQLAlchemy(app), and all routes in app.py, runs app.run(debug=True) on Render, and crashes when moving models into models.py.',
          steps: [
            {
              stepTitle: 'Step 1: Break the Circular Import Cycle',
              detail: 'Create extensions.py with db = SQLAlchemy() (unbound). Both models.py and blueprints/vault.py import db from extensions.py.',
            },
            {
              stepTitle: 'Step 2: Wrap Initialization in create_app()',
              detail: 'In app/__init__.py, define create_app(config_obj) that calls db.init_app(app) and registers vault_bp and auth_bp cleanly.',
            },
            {
              stepTitle: 'Step 3: Switch to Production Gunicorn Command',
              detail: 'Disable debug mode, require SECRET_KEY from os.environ, and launch via gunicorn "app:create_app()" --workers 3 --bind 0.0.0.0:$PORT.',
            },
          ],
          finalAnswer:
            'Zero circular imports, effortless pytest isolation via create_app(TestConfig), and safe multi-worker production concurrency on Render/Docker.',
        },
        miniProject: {
          title: 'Mini-TerraVault Modular Blueprint Service (Flask + App Factory)',
          estimatedMinutes: 45,
          goal:
            'Build a clean Flask REST API structured with App Factory, extensions.py, two Blueprints (/api/auth and /api/items), JSON error handlers, and Gunicorn startup config.',
          architectureSteps: [
            'Create app/extensions.py (db = SQLAlchemy()) and app/config.py (DevConfig, TestConfig, ProdConfig).',
            'Implement app/__init__.py with create_app(config_class) binding db.init_app(app) and registering Blueprints.',
            'Build /api/items CRUD routes validating JSON bodies and returning semantic status codes (201, 400, 404).',
            'Add global @app.errorhandler(404) and @app.errorhandler(500) returning uniform JSON error payloads.',
            'Write 4 pytest tests using app.test_client() against TestConfig (in-memory SQLite).',
          ],
          deliverables: [
            'Clean TerraVault-style Flask App Factory repo with passing test_client() suite and Gunicorn Procfile.',
          ],
        },
        comparisonTitle: 'Flask Architecture & Deployment Comparisons',
        comparisonHeaders: ['Pattern', 'What Happens', 'Interview Rule'],
        comparisonRows: [
          {
            dimension: 'Global app vs. create_app()',
            optionA: 'Global: circular imports, single hardcoded config',
            optionB: 'Factory: clean Blueprints, multiple test/prod configs',
            interviewRule: 'Always structure real Flask apps using create_app().',
          },
          {
            dimension: 'flask.g vs. flask.session',
            optionA: 'g: server-side scratchpad reset after 1 HTTP request',
            optionB: 'session: signed browser cookie persisting across requests',
            interviewRule: 'Store per-request user/timing in g; never store secrets in session.',
          },
          {
            dimension: 'Flask Dev Server vs. Gunicorn',
            optionA: 'Dev server: 1 process, debug shell RCE risk',
            optionB: 'Gunicorn: pre-fork multi-worker WSGI server',
            interviewRule: 'Always run Gunicorn behind Nginx/cloud LB in production.',
          },
          {
            dimension: 'Flask vs. FastAPI',
            optionA: 'Flask: mature WSGI simplicity, Jinja2 + Blueprints',
            optionB: 'FastAPI: async ASGI, built-in Pydantic v2 + OpenAPI',
            interviewRule: 'Know both—explain clearly why TerraVault used Flask and myMentor used FastAPI.',
          },
        ],
        codeBlueprint: {
          title: 'Clean Flask App Factory + Blueprint + JSON Error Handler',
          language: 'python',
          snippet: `# app/extensions.py
from flask_sqlalchemy import SQLAlchemy
db = SQLAlchemy()

# app/__init__.py
from flask import Flask, jsonify
from .extensions import db
from .blueprints.vault import vault_bp

def create_app(config_object: str = "app.config.ProdConfig") -> Flask:
    app = Flask(__name__)
    app.config.from_object(config_object)

    db.init_app(app)  # Deferred init eliminates circular imports
    app.register_blueprint(vault_bp, url_prefix="/api/v1/vault")

    @app.errorhandler(404)
    def not_found(_err):
        return jsonify({"error": "Resource not found"}), 404

    @app.get("/health")
    def health():
        return jsonify({"status": "ok"}), 200

    return app`,
          explanation:
            'The canonical production Flask layout: unbound extensions, factory configuration, versioned Blueprints, and clean JSON error handling.',
        },
        pitfalls: [
          'Deploying app.run(debug=True) on a public server—Werkzeug’s interactive debugger lets attackers execute arbitrary Python code.',
          'Storing sensitive passwords or API keys inside flask.session—the cookie is only Base64-signed, meaning any user can decode and read it in 2 seconds.',
          'Forgetting db.session.rollback() after catching an IntegrityError—leaves the SQLAlchemy session in an aborted state for subsequent queries.',
          'Returning Flask’s default HTML 404/500 pages on a JSON REST API, crashing frontend response.json() parsers.',
        ],
        quiz: [
          {
            id: 'fl-q1',
            domainSlug: 'branch-python-backend',
            chapterId: 'flask-factory-blueprints-wsgi',
            difficulty: 'Foundational',
            prompt: 'Why is the Application Factory pattern (create_app) paired with db.init_app(app) recommended for Flask apps?',
            options: [
              'It makes Flask run on ASGI automatically',
              'It eliminates circular imports and lets you instantiate isolated Dev, Test, and Prod app instances cleanly',
              'It encrypts the database automatically',
              'It removes the need for Gunicorn',
            ],
            correctIndex: 1,
            rationale:
              'Deferred extension initialization prevents circular imports between models and app startup while allowing clean pytest fixtures with TestConfig.',
          },
          {
            id: 'fl-q2',
            domainSlug: 'branch-python-backend',
            chapterId: 'flask-factory-blueprints-wsgi',
            difficulty: 'Applied',
            prompt: 'What is the security danger of storing an internal API secret inside Flask’s default client-side flask.session?',
            options: [
              'Session cookies cannot hold strings',
              'Default Flask sessions are cryptographically SIGNED (tamper-evident) but NOT encrypted—any user can Base64-decode and read the contents',
              'Sessions are sent in the URL query string',
              'Sessions expire after 1 second',
            ],
            correctIndex: 1,
            rationale:
              'Always treat client-side session cookies as readable by the user—store only non-sensitive IDs (e.g., user_id) and rely on SECRET_KEY signing for integrity.',
          },
          {
            id: 'fl-q3',
            domainSlug: 'branch-python-backend',
            chapterId: 'flask-factory-blueprints-wsgi',
            difficulty: 'Foundational',
            prompt: 'How long does data stored on flask.g (for example g.current_user) persist?',
            options: [
              'Forever until the server restarts',
              'Across all requests from the same user for 7 days',
              'Strictly for the duration of ONE single HTTP request (and its app context), then cleared automatically',
              'Only inside Jinja templates',
            ],
            correctIndex: 2,
            rationale:
              'flask.g is a per-request scratchpad backed by contextvars, preventing accidental state leakage between concurrent users.',
          },
          {
            id: 'fl-q4',
            domainSlug: 'branch-python-backend',
            chapterId: 'flask-factory-blueprints-wsgi',
            difficulty: 'Applied',
            prompt: 'Why is running app.run(debug=True) in production a critical security vulnerability?',
            options: [
              'It disables SQL indexes',
              'Werkzeug’s debugger exposes an interactive Python traceback console that can allow Remote Code Execution, and the dev server lacks production concurrency/hardening',
              'It blocks HTTPS certificates',
              'It prevents Blueprints from loading',
            ],
            correctIndex: 1,
            rationale:
              'Production Flask apps must always set debug=False and run behind a WSGI server like Gunicorn + Nginx.',
          },
          {
            id: 'fl-q5',
            domainSlug: 'branch-python-backend',
            chapterId: 'flask-factory-blueprints-wsgi',
            difficulty: 'Applied',
            prompt: 'How can importing from flask import request at module top level safely serve 100 simultaneous users without mixing up request payloads?',
            options: [
              'Flask only processes 1 request per minute',
              'request is a Werkzeug ContextLocal proxy backed by Python contextvars that resolves to each active thread/request’s own context',
              'Python locks the whole file until request finishes',
              'Flask copies the entire codebase per user',
            ],
            correctIndex: 1,
            rationale:
              'Context proxies dynamically look up the current execution context, giving clean syntax with full concurrency isolation.',
          },
          {
            id: 'fl-q6',
            domainSlug: 'branch-python-backend',
            chapterId: 'flask-factory-blueprints-wsgi',
            difficulty: 'Applied',
            prompt: 'Why does placing Nginx in front of Gunicorn improve Flask production stability?',
            options: [
              'Nginx rewrites Python into Java',
              'Nginx terminates TLS, serves static files rapidly, and buffers slow clients so precious Gunicorn WSGI workers aren’t stalled waiting on slow mobile uploads',
              'Nginx replaces PostgreSQL',
              'Gunicorn cannot speak HTTP/1.1',
            ],
            correctIndex: 1,
            rationale:
              'Sync Gunicorn workers should execute fast Python logic and return immediately; Nginx handles slow network buffering and TLS.',
          },
          {
            id: 'fl-q7',
            domainSlug: 'branch-python-backend',
            chapterId: 'flask-factory-blueprints-wsgi',
            difficulty: 'System Design',
            prompt: 'In Jinja2 templates, why is rendering {{ comment | safe }} on user-submitted text dangerous?',
            options: [
              'It breaks CSS Grid layout',
              'It disables Jinja’s automatic HTML escaping, opening a Stored XSS vulnerability where attackers inject <script> tags',
              'It triggers SQL injection',
              'It clears the user’s session cookie',
            ],
            correctIndex: 1,
            rationale:
              'Jinja2 escapes HTML automatically for safety; |safe overrides escaping and must NEVER be applied to untrusted user input.',
          },
        ],
        vivaPrompts: [
          {
            id: 'fl-v1',
            question: 'How did you structure TerraVault in Flask, and how would you scale it for a larger team?',
            modelAnswer:
              'I organize Flask using the Application Factory (create_app), unbound extensions in extensions.py (db.init_app) to eliminate circular imports, feature-based Blueprints with versioned /api/v1 prefixes, centralized JSON error handlers, and Gunicorn multi-worker WSGI deployment behind a reverse proxy.',
            likelyFollowUp: 'How would you decide between keeping TerraVault on Flask vs. migrating to FastAPI?',
          },
          {
            id: 'fl-v2',
            question: 'Explain Flask Application Context vs. Request Context and what flask.g is used for.',
            modelAnswer:
              'When an HTTP request arrives, Flask pushes an Application Context (exposing current_app and g) and a Request Context (exposing request and session) via contextvars. I use flask.g to attach per-request helpers like g.current_user or request IDs because Flask wipes g automatically when the request ends.',
            likelyFollowUp: 'When do you need to write with app.app_context(): manually?',
          },
          {
            id: 'fl-v3',
            question: 'Why shouldn’t you use Flask’s built-in server in production, and how do you size Gunicorn workers?',
            modelAnswer:
              'Flask’s dev server isn’t hardened for concurrent traffic and debug=True exposes Werkzeug’s code execution console. In production we deploy with Gunicorn behind Nginx, sizing sync workers roughly at (2 × CPU cores) + 1 so each process gets its own GIL across cores.',
            likelyFollowUp: 'What happens if you set 50 Gunicorn workers on a 512 MB RAM container?',
          },
          {
            id: 'fl-v4',
            question: 'Is Flask’s default session cookie encrypted? What should you store inside it?',
            modelAnswer:
              'No—it is cryptographically signed with HMAC using SECRET_KEY so clients cannot forge or tamper with it, but it is only Base64-encoded and fully readable. I store only minimal non-secret identifiers like user_id, and always set SESSION_COOKIE_HTTPONLY=True, SECURE=True, and SAMESITE="Lax".',
            likelyFollowUp: 'How would you implement immediate server-side session revocation?',
          },
          {
            id: 'fl-v5',
            question: 'How do you write automated tests for a Flask Blueprint API?',
            modelAnswer:
              'I create a pytest fixture calling create_app(TestConfig) pointed at an isolated SQLite or test Postgres DB, yield app.test_client(), and assert HTTP status codes, JSON shapes, and DB state cleanly after each request.',
            likelyFollowUp: 'What happens to your SQLAlchemy session if a route raises IntegrityError?',
          },
        ],
        flashcards: [
          {
            id: 'fl-f1',
            front: 'Zero Circular Imports in Flask',
            back: 'Put db = SQLAlchemy() in extensions.py (unbound), then call db.init_app(app) inside create_app().',
            interviewTip: 'Works identically for Flask-Migrate, Flask-JWT-Extended, and Flask-CORS.',
          },
          {
            id: 'fl-f2',
            front: 'Gunicorn Worker Sizing Formula',
            back: '(2 × CPU cores) + 1 workers behind Nginx (watch container RAM so each forked worker fits comfortably).',
            interviewTip: 'Mention --max-requests to prevent slow memory creep.',
          },
          {
            id: 'fl-f3',
            front: 'flask.g Lifetime',
            back: 'Lives strictly for ONE HTTP request via contextvars—perfect for g.current_user and g.request_id.',
            interviewTip: 'Never store cross-request caches in flask.g!',
          },
          {
            id: 'fl-f4',
            front: 'Flask Session Security Truth',
            back: 'Signed (tamper-proof via SECRET_KEY), NOT encrypted (Base64 readable). Never put secrets inside session.',
            interviewTip: 'Always enable HttpOnly, Secure, and SameSite=Lax.',
          },
          {
            id: 'fl-f5',
            front: 'Blueprint Benefit',
            back: 'Modularizes routes, templates, and URL prefixes (/api/v1/auth, /api/v1/vault) cleanly across team members.',
            interviewTip: 'Registered lazily inside create_app().',
          },
        ],
      },
      {
        id: 'python-auth-jwt-rbac',
        number: '03',
        title: 'Backend Authentication, Password Hashing, JWT Flows, RBAC & IDOR Defense',
        estimatedMinutes: 75,
        mentalModel:
          'Bulletproof backend auth layers four independent shields: slow salted password hashing (Argon2id/bcrypt), short-lived signed Access JWTs, revocable rotating HttpOnly Refresh Tokens, and server-side RBAC + resource ownership checks on every single query.',
        interviewerFocus:
          'Why SHA-256 fails for passwords (use Argon2id/bcrypt + salt), JWT structure (Header.Payload.Signature) & alg=none attack, Stateless JWT revocation problem & Dual-Token rotation, AuthN vs. AuthZ (401 vs. 403), RBAC dependencies, and stopping Horizontal IDOR.',
        plainEnglishGuide: {
          whyItMatters:
            'Authentication & Authorization show up in EVERY backend interview—whether Python (FastAPI/Flask) or Java (Spring Security in StoreBook). Explaining password salting, token revocation, and ownership checks clearly proves you can ship secure user-facing APIs on day one.',
          everydayAnalogyTitle: 'Festival Wristband (Access JWT) + Hotel Keycard Desk (Refresh Token)',
          everydayAnalogy:
            'Your Access JWT is a 15-minute stamped wristband letting you enter rides instantly without walking back to the lobby (stateless speed). Your Refresh Token is a locked hotel keycard checked at the front desk every 15 minutes—if someone steals your wristband, it expires in minutes; if you report a theft or click Logout, the front desk cancels your keycard immediately!',
          glossary: [
            {
              term: 'Salted Adaptive Hashing (Argon2id / bcrypt)',
              plainMeaning:
                'Appends a unique random salt per user and runs intentionally slow memory/CPU work so leaked DB hashes cannot be cracked by rainbow tables or GPU brute-force.',
            },
            {
              term: 'JWT (Header.Payload.Signature)',
              plainMeaning:
                'Three Base64URL parts: Header (alg), Payload (sub, role, exp—READABLE by anyone!), and cryptographic Signature (HS256 or RS256) proving integrity.',
            },
            {
              term: 'Refresh Token Rotation',
              plainMeaning:
                'Every time a 7-day Refresh Token mints a new 15-min Access JWT, the server revokes the old refresh token and issues a brand-new one—detecting stolen token replay instantly.',
            },
            {
              term: 'RBAC (Role-Based Access Control)',
              plainMeaning:
                'Checking the authenticated user’s role (USER, MENTOR, ADMIN) via a reusable server-side guard before executing privileged endpoints.',
            },
            {
              term: 'IDOR (Insecure Direct Object Reference)',
              plainMeaning:
                'When User #42 edits the URL to GET /api/notes/99 (owned by User #88) and the backend forgets to check WHERE id = 99 AND owner_id = current_user.id.',
            },
          ],
        },
        conceptVisual: {
          kind: 'auth-jwt-rbac',
          title: 'Production Auth: Argon2/bcrypt + Dual-Token JWT + RBAC & IDOR Guard',
          caption:
            'Complete authentication and authorization pipeline showing password verification, short-lived access tokens paired with rotating HttpOnly refresh cookies, and server-side ownership enforcement.',
          keyTakeawayCallout:
            'Never trust user_id sent in the JSON request body—ALWAYS derive current_user.id strictly from the verified server-side JWT or session!',
        },
        diagram: {
          id: 'py-auth-jwt',
          title: 'Token Security Lab: Long-Lived localStorage JWT vs. Rotating HttpOnly Dual-Token',
          subtitle: 'Adjust Access Token lifetime and compare blast radius & revocation safety.',
          modes: [
            {
              label: 'Long-Lived JWT in localStorage',
              description: 'Cannot be revoked on logout/compromise and can be stolen by any XSS script.',
            },
            {
              label: '15m Access + Rotating HttpOnly Refresh',
              description: 'Tiny exposure window, XSS-proof refresh cookie, and instant DB revocation on logout.',
            },
          ],
          slider: {
            label: 'Access token TTL',
            unit: 'min',
            min: 5,
            max: 180,
            step: 5,
            defaultValue: 15,
          },
          nodes: [
            { id: 'login', label: 'POST /auth/login', sublabel: 'Argon2id Verify', x: 26, y: 84, width: 150, height: 64, kind: 'client' },
            { id: 'mint', label: 'Token Issuer', sublabel: '15m JWT + Cookie', x: 242, y: 84, width: 156, height: 64, kind: 'security' },
            { id: 'guard', label: 'Depends(AuthZ)', sublabel: 'Verify Sig + Role', x: 462, y: 84, width: 158, height: 64, kind: 'layer' },
            { id: 'db', label: 'Scoped SQL Query', sublabel: 'AND owner_id=sub', x: 682, y: 84, width: 150, height: 64, kind: 'data' },
          ],
          edges: [
            { id: 'au1', from: 'login', to: 'mint', label: 'valid cred', activeInSteps: [0, 1] },
            { id: 'au2', from: 'mint', to: 'guard', label: 'Bearer JWT', activeInSteps: [1, 2] },
            { id: 'au3', from: 'guard', to: 'db', label: 'current_user', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Verify Password in Constant Time',
              summary: 'Hash the login password against the stored Argon2id/bcrypt hash; return generic "Invalid email or password" (401) so attackers cannot enumerate registered emails.',
              activeNodeIds: ['login'],
              highlightMetricNote: 'Rate-limit /auth/login by IP + email to stop credential stuffing.',
            },
            {
              title: '2. Issue Short Access JWT + Rotating Refresh Cookie',
              summary: 'Return a 15-minute signed JWT in JSON and store a hashed 7-day Refresh Token in PostgreSQL + an HttpOnly/Secure/SameSite=Lax cookie.',
              activeNodeIds: ['login', 'mint'],
              highlightMetricNote: 'Store ONLY the SHA-256 hash of the refresh token in the database—never plaintext.',
            },
            {
              title: '3. Enforce Signature, Expiry & RBAC Role',
              summary: 'Verify the JWT signature with an explicit algorithm allowlist (e.g., algorithms=["HS256"]), check exp, and verify role permissions (401 vs. 403).',
              activeNodeIds: ['mint', 'guard'],
              highlightMetricNote: 'Explicitly whitelisting algorithms defeats the classic alg="none" JWT bypass.',
            },
            {
              title: '4. Scope Every Database Query by Owner ID',
              summary: 'Execute WHERE note_id = :id AND user_id = :current_user_id so Horizontal IDOR is structurally impossible.',
              activeNodeIds: ['guard', 'db'],
              highlightMetricNote: 'Returning 404 when a user requests someone else’s private ID avoids leaking resource existence.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Password Security: Why MD5 & SHA-256 Fail (Use Argon2id / bcrypt)',
            body: 'SHA-256 is designed to be ultra-fast (billions of hashes per second on a single GPU)—making it terrible for passwords! Password hashing MUST be slow and salted.',
            steps: [
              'Always generate a unique cryptographically random Salt per user (Argon2id and bcrypt do this automatically and embed the salt right inside the output hash string).',
              'Salting ensures two users with the exact same password ("Pass@123") produce completely different hashes, defeating precomputed Rainbow Tables.',
              'Adaptive cost factors (bcrypt rounds=12 or Argon2id memory/time params) take ~100–250ms per check—unnoticeable at login, devastating to offline brute-force.',
            ],
            realWorldExample:
              'Use pwdlib / argon2-cffi or passlib[bcrypt] in Python, and BCryptPasswordEncoder in Spring Security (StoreBook).',
            keyTakeaway:
              'SHA-256 = file checksums & token hashes. Argon2id/bcrypt with per-user salt = user passwords.',
          },
          {
            heading: 'JWT Internals, Security Traps & How Logout Actually Works',
            body: 'A JWT looks like header.payload.signature. Because the signature proves nobody modified the payload, backend services can verify it without hitting the database on every single API call.',
            steps: [
              'Trap 1 — Readable Payload: Anyone can Base64-decode the middle section—NEVER put passwords, Aadhaar numbers, or API secrets in JWT claims.',
              'Trap 2 — Algorithm Confusion: Always specify algorithms=["HS256"] (or ["RS256"]) explicitly in jwt.decode()—never trust the header’s alg field blindly.',
              'Trap 3 — "How do you log out a stateless JWT?": Keep Access JWT TTL short (10–15 min) and store Refresh Tokens (hashed) in DB/Redis. Logout deletes the Refresh Token (and optionally blacklists the JWT jti in Redis until its 15-min expiry).',
            ],
            realWorldExample:
              'In StoreBook microservices, the Auth Service signs tokens with an RS256 Private Key while API Gateway / Order Service verify them with only the Public Key—no shared secret needed!',
            keyTakeaway:
              'Short-lived stateless Access JWT + DB-backed revocable Refresh Token combines speed with real logout security.',
          },
          {
            heading: 'Clean Reusable RBAC Guards in FastAPI & Flask',
            body: 'Never copy-paste if current_user.role != "admin": raise HTTPException(403) inside 20 routes—build a single composable role guard.',
            steps: [
              'FastAPI Pattern: Write a factory dependency def require_roles(*allowed: str): returning a Depends() function that inspects current_user.role and raises 403 Forbidden cleanly.',
              'Flask Pattern: Write a @roles_required("admin") decorator using @functools.wraps(fn) that checks g.current_user.role before calling the view.',
              'Always enforce roles on the SERVER—hiding an "Admin Delete" button in React is UI polish, NOT security!',
            ],
            realWorldExample:
              'In myMentor, @router.delete("/courses/{id}", dependencies=[Depends(require_roles("admin"))]) protects admin endpoints in 1 readable line.',
            keyTakeaway:
              'Centralized RBAC dependencies keep authorization declarative, auditable, and impossible to forget.',
          },
          {
            heading: 'Stopping IDOR (The #1 OWASP API Vulnerability)',
            body: 'Broken Object Level Authorization (IDOR) is #1 on the OWASP API Security Top 10 because authentication alone does NOT check ownership.',
            steps: [
              'Vulnerable code: GET /api/notes/501 executes SELECT * FROM notes WHERE id = 501 (any logged-in user can read any note!).',
              'Secure code: Execute SELECT * FROM notes WHERE id = :id AND owner_id = :current_user_id, extracting current_user_id strictly from the verified JWT.',
              'Use non-guessable UUIDv4/ULIDs for public resource IDs as defense-in-depth—while still ALWAYS checking owner_id in SQL!',
            ],
            realWorldExample:
              'In TerraVault or StoreBook, querying Order.query.filter_by(id=order_id, user_id=current_user.id).first_or_404() blocks horizontal privilege escalation completely.',
            keyTakeaway:
              'Never accept user_id from the request body for ownership; scope every SQL read/update/delete by verified JWT sub.',
          },
          {
            heading: 'Preventing Account Enumeration & Brute-Force Attacks',
            body: 'Small polish details in login/signup endpoints separate junior apps from security-conscious engineering.',
            steps: [
              'Return the exact same 401 message ("Invalid email or password") whether the email does not exist or the password is wrong—never tell attackers "Email not found!".',
              'Apply IP + account-level rate limiting (e.g., max 5 failed logins per minute) on /auth/login and /auth/forgot-password.',
              'Use secrets.compare_digest() for constant-time token comparison to avoid timing side-channel leaks.',
            ],
            realWorldExample:
              'Running a dummy bcrypt check when an email isn’t found prevents attackers from measuring response time differences to guess valid accounts.',
            keyTakeaway:
              'Generic 401 messages + rate limits + constant-time comparisons lock down login endpoints cleanly.',
          },
        ],
        workedExample: {
          title: 'Auditing & Hardening a Broken Login + Profile Update API',
          scenario:
            'Interviewer shows an API that hashes passwords with hashlib.sha256, issues a 30-day JWT stored in localStorage, and updates profiles via PUT /api/users/{id} without checking token ownership. Identify all 4 flaws and fix them.',
          steps: [
            {
              stepTitle: 'Step 1: Upgrade Password Hashing',
              detail: 'Replace unsalted SHA-256 with Argon2id (or bcrypt cost 12) so every user gets a unique random salt and GPU-resistant hashing.',
            },
            {
              stepTitle: 'Step 2: Shorten Access JWT & Add Rotating HttpOnly Refresh Cookie',
              detail: 'Drop Access JWT exp from 30 days to 15 minutes, store it in memory, and issue a 7-day Refresh Token inside an HttpOnly + Secure + SameSite=Lax cookie backed by a hashed DB row.',
            },
            {
              stepTitle: 'Step 3: Fix Horizontal IDOR & Mass Assignment',
              detail: 'In PUT /api/users/{id}, verify current_user.id == id (or role == "admin") -> else 403, and accept ONLY allowlisted fields (name, bio) via a Pydantic ProfileUpdate DTO so attackers cannot send {"role": "admin"}!',
            },
          ],
          finalAnswer:
            'All four critical flaws (weak hash, unrevocable XSS-exposed JWT, IDOR, and Mass Assignment) are eliminated using industry-standard backend patterns.',
        },
        miniProject: {
          title: 'Production Auth, Rotating Refresh & RBAC Guard Module',
          estimatedMinutes: 50,
          goal:
            'Implement a complete /auth/register, /auth/login, /auth/refresh (with token rotation), /auth/logout, and /admin/metrics (RBAC-protected) service with Argon2id hashing and ownership-scoped /notes CRUD.',
          architectureSteps: [
            'Hash passwords with Argon2id / bcrypt and verify generic 401 errors on failed logins.',
            'Mint 15-min HS256 Access JWTs containing sub, role, exp, and jti plus a 7-day random Refresh Token stored SHA-256 hashed in DB and sent as HttpOnly SameSite=Lax cookie.',
            'Build /auth/refresh that rotates the refresh token and revokes the whole family if an already-used token is replayed.',
            'Build require_roles("admin") dependency and ownership-scoped GET /notes/{id} preventing User A from reading User B’s notes.',
            'Write pytest tests verifying 401 (no token), 403 (wrong role), 404 (IDOR attempt), and successful logout revocation.',
          ],
          deliverables: [
            'Drop-in reusable Auth + RBAC module applicable to both myMentor and TerraVault.',
          ],
        },
        comparisonTitle: 'Authentication & Authorization Trade-offs',
        comparisonHeaders: ['Mechanism', 'Pros & Cons', 'Interview Rule'],
        comparisonRows: [
          {
            dimension: 'Argon2id / bcrypt vs. SHA-256',
            optionA: 'Argon2id/bcrypt: salted, slow, GPU/ASIC resistant',
            optionB: 'SHA-256: fast, unsalted—crackable at billions/sec',
            interviewRule: 'ALWAYS Argon2id/bcrypt for passwords; SHA-256 only for high-entropy tokens/files.',
          },
          {
            dimension: 'HS256 vs. RS256 JWT',
            optionA: 'HS256: single shared secret (fast, great for monolith)',
            optionB: 'RS256: private key signs, public key verifies (microservices)',
            interviewRule: 'Use RS256 when multiple microservices verify tokens issued by one Auth Service.',
          },
          {
            dimension: 'Stateful Session vs. Stateless JWT',
            optionA: 'Session (Redis): instant revocation, tiny cookie, 1 Redis hop',
            optionB: 'JWT: zero DB lookup per request, harder to revoke immediately',
            interviewRule: 'Hybrid (15m Access JWT + DB Refresh Token) gives the best of both worlds.',
          },
          {
            dimension: 'AuthN (401) vs. AuthZ (403)',
            optionA: 'AuthN: verifies WHO you are (login/JWT validity)',
            optionB: 'AuthZ: verifies WHAT you may access (RBAC + ownership)',
            interviewRule: 'Both are mandatory—never skip ownership checks after AuthN passes.',
          },
        ],
        codeBlueprint: {
          title: 'FastAPI Reusable RBAC Guard + IDOR-Safe Ownership Query',
          language: 'python',
          snippet: `from typing import Annotated
from fastapi import Depends, HTTPException, status
import jwt

SECRET_KEY = "load-from-env-in-prod"
ALGO = "HS256"

def get_current_user(token: str) -> dict:
    try:
        # Explicitly pin allowed algorithms to block alg="none" attacks!
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGO])
        return {"id": int(payload["sub"]), "role": payload["role"]}
    except jwt.PyJWTError as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token") from exc

def require_roles(*allowed_roles: str):
    def checker(user: Annotated[dict, Depends(get_current_user)]) -> dict:
        if user["role"] not in allowed_roles:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Insufficient role")
        return user
    return checker

# IDOR-Safe Ownership Check: always filter by BOTH note_id AND verified user["id"]!
# note = db.query(Note).filter_by(id=note_id, owner_id=user["id"]).first()`,
          explanation:
            'Pins the JWT verification algorithm, cleanly separates 401 vs. 403 via composable RBAC dependencies, and enforces ownership in SQL.',
        },
        pitfalls: [
          'Using hashlib.sha256() or MD5 to hash user passwords instead of salted Argon2id or bcrypt.',
          'Allowing mass assignment—passing raw **request.json directly into a User model lets attackers inject {"role": "admin"}!',
          'Skipping algorithms=["HS256"] in jwt.decode() or skipping exp claim validation.',
          'Checking authentication (valid JWT) while forgetting horizontal ownership (WHERE owner_id = current_user.id), leaving wide-open IDOR bugs.',
        ],
        quiz: [
          {
            id: 'auth-q1',
            domainSlug: 'branch-python-backend',
            chapterId: 'python-auth-jwt-rbac',
            difficulty: 'Foundational',
            prompt: 'Why should user passwords be hashed with Argon2id or bcrypt instead of SHA-256?',
            options: [
              'SHA-256 produces hashes that are too long for PostgreSQL',
              'Argon2id/bcrypt automatically apply unique per-user salts and intentionally slow work factors that resist rainbow tables and GPU brute-force attacks',
              'SHA-256 is reversible',
              'bcrypt encrypts the password so admins can read it later',
            ],
            correctIndex: 1,
            rationale:
              'SHA-256 is designed for blazing speed (billions of guesses/sec on GPUs); adaptive salted password hashes slow attackers dramatically.',
          },
          {
            id: 'auth-q2',
            domainSlug: 'branch-python-backend',
            chapterId: 'python-auth-jwt-rbac',
            difficulty: 'Foundational',
            prompt: 'Can an attacker read the claims inside a standard HS256-signed JWT without knowing your server’s SECRET_KEY?',
            options: [
              'No, HS256 encrypts the payload with AES-256',
              'Yes—the JWT payload is merely Base64URL-encoded (signed for tamper detection, NOT encrypted)',
              'Only if the token has expired',
              'Only on HTTP (not HTTPS)',
            ],
            correctIndex: 1,
            rationale:
              'JWT signatures guarantee integrity (nobody altered the claims), NOT confidentiality—never store sensitive secrets inside JWT claims.',
          },
          {
            id: 'auth-q3',
            domainSlug: 'branch-python-backend',
            chapterId: 'python-auth-jwt-rbac',
            difficulty: 'Applied',
            prompt: 'User #10 is logged in with a valid JWT and calls DELETE /api/notes/999 (which belongs to User #55). If the backend deletes note 999 without checking owner_id, what vulnerability occurred?',
            options: [
              'SQL Injection',
              'IDOR / Broken Object Level Authorization (BOLA)',
              'Clickjacking',
              'DNS Spoofing',
            ],
            correctIndex: 1,
            rationale:
              'IDOR happens whenever an authenticated user accesses or mutates another user’s record because the server omitted an ownership check.',
          },
          {
            id: 'auth-q4',
            domainSlug: 'branch-python-backend',
            chapterId: 'python-auth-jwt-rbac',
            difficulty: 'Applied',
            prompt: 'In a microservices architecture (like StoreBook), why is asymmetric RS256 preferred over symmetric HS256 for JWT signing?',
            options: [
              'RS256 tokens never expire',
              'Only the Auth Service holds the Private Key to sign tokens, while all downstream services verify them safely with a read-only Public Key',
              'RS256 works without HTTPS',
              'HS256 cannot store user roles',
            ],
            correctIndex: 1,
            rationale:
              'If a downstream service gets compromised under HS256, the shared secret lets attackers forge tokens for any user; under RS256 they only have the public verification key.',
          },
          {
            id: 'auth-q5',
            domainSlug: 'branch-python-backend',
            chapterId: 'python-auth-jwt-rbac',
            difficulty: 'Applied',
            prompt: 'What is the cleanest way to support immediate "Logout from all devices" in a JWT-based system?',
            options: [
              'Delete the token from React state only while leaving a 30-day JWT valid',
              'Keep Access JWT TTL short (10–15 min) and revoke the user’s DB-stored Refresh Tokens (optionally denying active Access jti in Redis until expiry)',
              'Restart the backend server after every logout',
              'Change the global SECRET_KEY for every user who logs out',
            ],
            correctIndex: 1,
            rationale:
              'Revoking DB-stored refresh tokens stops new access tokens immediately while short TTLs (or a tiny Redis jti denylist) cap any active token window.',
          },
          {
            id: 'auth-q6',
            domainSlug: 'branch-python-backend',
            chapterId: 'python-auth-jwt-rbac',
            difficulty: 'Applied',
            prompt: 'What is a **Mass Assignment** vulnerability in a Python/Java profile update endpoint?',
            options: [
              'Uploading a file larger than 10 MB',
              'Binding raw client JSON fields directly onto an ORM model so an attacker can inject restricted fields like {"role": "admin", "is_verified": true}',
              'Returning too many rows in a GET endpoint',
              'Running two SQL UPDATE statements in one transaction',
            ],
            correctIndex: 1,
            rationale:
              'Always validate and copy ONLY explicitly allowlisted fields from a dedicated Pydantic/Java Update DTO.',
          },
          {
            id: 'auth-q7',
            domainSlug: 'branch-python-backend',
            chapterId: 'python-auth-jwt-rbac',
            difficulty: 'System Design',
            prompt: 'Why should POST /auth/login return the same generic error ("Invalid email or password") whether the email does not exist or the password is wrong?',
            options: [
              'To save 10 bytes of JSON bandwidth',
              'To prevent Account Enumeration, where attackers probe which email addresses are registered on your platform',
              'Because HTTP 401 forbids custom messages',
              'To speed up SQL queries',
            ],
            correctIndex: 1,
            rationale:
              'Revealing "Email does not exist" hands attackers a free list of valid target accounts for phishing and credential stuffing.',
          },
        ],
        vivaPrompts: [
          {
            id: 'auth-v1',
            question: 'Walk me through how you would design login, token refresh, and logout securely from scratch.',
            modelAnswer:
              'On register, I hash passwords with Argon2id/bcrypt. On login, I verify the hash, issue a short-lived 15-minute signed Access JWT (sub, role, exp, jti), and set a 7-day random Refresh Token inside an HttpOnly, Secure, SameSite=Lax cookie while storing its SHA-256 hash in PostgreSQL. On /refresh, I rotate the refresh token; on /logout, I revoke the DB row immediately.',
            likelyFollowUp: 'What if an attacker steals and replays an already-rotated refresh token?',
          },
          {
            id: 'auth-v2',
            question: 'Why do we salt passwords? Doesn’t bcrypt already scramble them?',
            modelAnswer:
              'Without a unique random salt per user, two users with the same password produce identical hashes—so an attacker can use precomputed Rainbow Tables or crack thousands of accounts at once. bcrypt and Argon2id automatically generate a fresh cryptographic salt per user and embed it inside the stored hash string.',
            likelyFollowUp: 'Does a salt need to be kept secret?',
          },
          {
            id: 'auth-v3',
            question: 'How do you prevent IDOR across a REST API?',
            modelAnswer:
              'Never trust user_id passed in the request body or query params. Extract the verified user ID strictly from the server-validated JWT/session, and enforce ownership directly inside every database query (WHERE id = :resource_id AND owner_id = :current_user_id), plus write automated pytest tests asserting User A receives 403/404 on User B’s records.',
            likelyFollowUp: 'When should an IDOR check return 404 instead of 403?',
          },
          {
            id: 'auth-v4',
            question: 'What is the difference between Authentication (AuthN) and Authorization (AuthZ)?',
            modelAnswer:
              'Authentication verifies identity ("Who are you?") via password/OAuth/JWT and fails with HTTP 401. Authorization verifies permissions ("What are you allowed to do?") via RBAC roles and resource ownership and fails with HTTP 403.',
            likelyFollowUp: 'How do you handle a user whose role was downgraded from ADMIN to USER while their JWT is still valid?',
          },
          {
            id: 'auth-v5',
            question: 'Where should a React SPA store its authentication tokens, and why?',
            modelAnswer:
              'Keep the short-lived Access JWT in JavaScript memory (so it disappears on tab close and isn’t persisted in localStorage) and store the Refresh Token exclusively in an HttpOnly, Secure, SameSite=Lax cookie so XSS scripts cannot read it while silent refresh restores sessions on page reload.',
            likelyFollowUp: 'Why does SameSite=Lax protect cookies from CSRF?',
          },
        ],
        flashcards: [
          {
            id: 'auth-f1',
            front: 'JWT 3 Parts',
            back: 'Header (alg, typ) · Payload (sub, role, exp — Base64 READABLE!) · Signature (HMAC/RSA integrity proof).',
            interviewTip: 'Never store PII secrets inside JWT claims.',
          },
          {
            id: 'auth-f2',
            front: 'How to Revoke Stateless JWTs',
            back: 'Use short Access TTL (15m) + DB-backed rotating Refresh Tokens; optionally denylist revoked jti in Redis until expiry.',
            interviewTip: 'Also mention Refresh Token Reuse Detection.',
          },
          {
            id: 'auth-f3',
            front: 'Password Hash Golden Rule',
            back: 'Argon2id or bcrypt (slow + unique per-user salt). NEVER MD5 or plain SHA-256.',
            interviewTip: 'Salt does NOT need to be secret—its job is uniqueness per user.',
          },
          {
            id: 'auth-f4',
            front: 'IDOR Fix in One Line',
            back: 'Always scope queries by BOTH resource ID AND verified JWT user ID: WHERE id = :id AND owner_id = :jwt_sub.',
            interviewTip: 'Also guard against Mass Assignment with explicit Pydantic Update DTOs.',
          },
          {
            id: 'auth-f5',
            front: 'HS256 vs. RS256',
            back: 'HS256 = shared symmetric secret. RS256 = asymmetric private key signs, public key verifies (ideal for microservices).',
            interviewTip: 'Always pin algorithms=["..."] in jwt.decode().',
          },
        ],
      },
      {
        id: 'sqlalchemy-alembic-pytest',
        number: '04',
        title: 'SQLAlchemy 2.0 ORM, Fixing N+1 Queries, Alembic Migrations & API pytest Suites',
        estimatedMinutes: 75,
        mentalModel:
          'An ORM is a productivity multiplier—not magic: understanding SQLAlchemy’s Unit-of-Work Session, eager loading (selectinload) to eliminate N+1 storms, version-controlled Alembic migrations, and isolated pytest TestClient suites makes your Python backend rock-solid.',
        interviewerFocus:
          'SQLAlchemy 2.0 Mapped/mapped_column & select() syntax, Session lifecycle (flush vs. commit vs. rollback), N+1 query detection & selectinload vs. joinedload, why Alembic migrations beat create_all(), and FastAPI TestClient + dependency_overrides + SQLite/Postgres fixtures.',
        plainEnglishGuide: {
          whyItMatters:
            'Every Python backend job connects to PostgreSQL or MySQL via SQLAlchemy (or Django ORM). Interviewers love asking how you handle database schema changes without losing production data (Alembic), how you fix a slow endpoint firing 200 queries (selectinload), and how you run automated API tests in CI.',
          everydayAnalogyTitle: 'Git Commits for Your Database Schema (Alembic)',
          everydayAnalogy:
            'Base.metadata.create_all() only builds brand-new tables—it CANNOT safely add a column or rename a constraint on a live production database holding 100,000 customers. Alembic acts exactly like Git commits for your SQL tables: every schema change is a reviewable upgrade()/downgrade() script applied cleanly in order across dev, staging, and production.',
          glossary: [
            {
              term: 'flush() vs. commit()',
              plainMeaning:
                'flush() sends SQL statements to the DB inside the current open transaction (getting auto-generated IDs without finalizing). commit() permanently saves the transaction.',
            },
            {
              term: 'selectinload() vs. joinedload()',
              plainMeaning:
                'Eager-loading options defeating N+1 queries: selectinload fires 2 clean queries (parents + WHERE parent_id IN (...), ideal for one-to-many lists); joinedload uses a SQL LEFT OUTER JOIN (ideal for many-to-one).',
            },
            {
              term: 'Alembic Migration',
              plainMeaning:
                'Version-controlled Python migration scripts tracking every ALTER TABLE, CREATE INDEX, and constraint change cleanly in Git with upgrade() and downgrade() steps.',
            },
            {
              term: 'Connection Pool (pool_size / pool_pre_ping)',
              plainMeaning:
                'Reuses open TCP connections to PostgreSQL across requests; pool_pre_ping=True checks stale connections before running SQL (crucial for cloud DBs like Supabase!).',
            },
            {
              term: 'FastAPI TestClient + dependency_overrides',
              plainMeaning:
                'Runs real HTTP requests against your FastAPI app in-process without starting Uvicorn, swapping get_db for an isolated test transaction rolled back after every test.',
            },
          ],
        },
        conceptVisual: {
          kind: 'n-plus-one',
          title: 'Eliminating ORM N+1 Storms: Lazy Loop vs. Eager selectinload()',
          caption:
            'How fetching 50 users and iterating user.notes triggers 51 SQL round-trips unless fixed with selectinload(User.notes) (just 2 SQL queries).',
          keyTakeawayCallout:
            'Always enable SQL query logging during local testing (echo=True) to catch hidden N+1 loops before code review—and always enable pool_pre_ping=True on Supabase/cloud Postgres!',
        },
        diagram: {
          id: 'py-sqlalchemy-test',
          title: 'SQLAlchemy Query Lab: Lazy N+1 Loop vs. Eager selectinload()',
          subtitle: 'Scale parent records to compare lazy relationship queries against selectinload().',
          modes: [
            {
              label: 'Default Lazy Loading (N+1)',
              description: 'Fires 1 query for parents + 1 hidden SELECT per row while serializing children.',
            },
            {
              label: 'Eager selectinload() (2 Queries)',
              description: 'Fetches parents in query #1 and ALL children via IN (...) in query #2 regardless of N.',
            },
          ],
          slider: {
            label: 'Parent records fetched',
            unit: 'rows',
            min: 5,
            max: 100,
            step: 5,
            defaultValue: 30,
          },
          nodes: [
            { id: 'api', label: 'FastAPI / Flask', sublabel: 'Repository Call', x: 28, y: 84, width: 148, height: 64, kind: 'client' },
            { id: 'orm', label: 'SQLAlchemy 2.0', sublabel: 'selectinload()', x: 242, y: 84, width: 158, height: 64, kind: 'compute' },
            { id: 'pool', label: 'Pool + Pre-Ping', sublabel: 'Session Unit-of-Work', x: 464, y: 84, width: 162, height: 64, kind: 'layer' },
            { id: 'pg', label: 'PostgreSQL', sublabel: 'Alembic Migrated', x: 688, y: 84, width: 144, height: 64, kind: 'data' },
          ],
          edges: [
            { id: 'sa1', from: 'api', to: 'orm', label: 'select(User)', activeInSteps: [0, 1] },
            { id: 'sa2', from: 'orm', to: 'pool', label: '2 SQL ops', activeInSteps: [1, 2] },
            { id: 'sa3', from: 'pool', to: 'pg', label: 'ACID TX', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Construct Typed SQLAlchemy 2.0 Statement',
              summary: 'Use select(User).options(selectinload(User.notes)).limit(50) instead of legacy 1.x session.query().',
              activeNodeIds: ['api', 'orm'],
              highlightMetricNote: 'Every ORM value is automatically bound as a parameterized query—zero SQL injection.',
            },
            {
              title: '2. Borrow Healthy Connection From Pool',
              summary: 'pool_pre_ping=True verifies idle Supabase/RDS connections aren’t dropped before executing SQL.',
              activeNodeIds: ['orm', 'pool'],
              highlightMetricNote: 'Prevents intermittent "SSL connection has been closed unexpectedly" errors on Render/Supabase.',
            },
            {
              title: '3. Execute Parameterized Queries & Atomic Commit',
              summary: 'Use db.flush() when you need a newly inserted parent.id before inserting children inside the same transaction, then db.commit() once at the end.',
              activeNodeIds: ['pool', 'pg'],
              highlightMetricNote: 'On any exception, db.rollback() undoes all flushed work cleanly.',
            },
            {
              title: '4. Verify End-to-End via pytest TestClient',
              summary: 'Run automated HTTP tests with dependency_overrides pointing at an isolated test DB rolled back after each test case.',
              activeNodeIds: ['api', 'pg'],
              highlightMetricNote: 'Test 201 create, 409 duplicate, 401 unauthenticated, and 404 missing ID paths.',
            },
          ],
        },
        concepts: [
          {
            heading: 'SQLAlchemy 2.0 Essentials: Session Unit-of-Work, flush() vs. commit()',
            body: 'SQLAlchemy’s Session tracks every loaded and modified ORM object in memory (Identity Map) and batches SQL writes cleanly inside one transaction.',
            steps: [
              'session.add(order) stages the object in Python memory (no SQL sent yet).',
              'session.flush() executes the INSERT SQL inside the active transaction so order.id is populated immediately—allowing you to attach OrderItems referencing order.id before committing.',
              'session.commit() commits the entire transaction atomically; if anything fails beforehand, session.rollback() reverts everything.',
              'Always configure create_engine(DATABASE_URL, pool_pre_ping=True, pool_size=5, max_overflow=10) for cloud Postgres (like Supabase in myMentor/TerraVault).',
            ],
            realWorldExample:
              'Setting pool_pre_ping=True fixes the classic Render + Supabase idle-connection timeout error that bites almost every student deployment.',
            keyTakeaway:
              'flush() sends SQL inside the open transaction for IDs; commit() makes it permanent; rollback() cleans up failures.',
          },
          {
            heading: 'Defeating SQLAlchemy N+1 Queries (selectinload vs. joinedload)',
            body: 'Just like Hibernate in Java, SQLAlchemy defaults to lazy loading for relationships—firing hidden SELECT queries inside loops unless you explicitly specify eager loading.',
            steps: [
              'Use selectinload(User.projects) for 1-to-Many collections: runs 1 SELECT for users + 1 SELECT ... WHERE user_id IN (...) for all projects—no row multiplication!',
              'Use joinedload(Order.customer) for Many-to-1 single parents: fetches both in 1 SQL LEFT OUTER JOIN.',
              'In Async SQLAlchemy, implicit lazy loading actually raises MissingGreenlet error by design—forcing you to write clean explicit selectinload() queries.',
            ],
            realWorldExample:
              'Optimizing a dashboard returning 40 students and their study sessions with selectinload() cuts database round-trips from 41 down to 2.',
            keyTakeaway:
              '1-to-Many collections → selectinload(). Many-to-1 single parent → joinedload().',
          },
          {
            heading: 'Schema Migrations With Alembic (Never create_all in Production)',
            body: 'Base.metadata.create_all(engine) is ONLY for toy prototypes and test SQLite databases—it ignores new columns added to existing tables!',
            steps: [
              'Workflow: Edit SQLAlchemy model → run alembic revision --autogenerate -m "add_user_role" → INSPECT the generated migration file carefully → run alembic upgrade head.',
              'Safe Zero-Downtime Migrations: When adding a NOT NULL column to a live table, add it nullable first (or with a server_default), backfill existing rows, then enforce NOT NULL.',
              'Always commit alembic/versions/*.py files to Git so every teammate and CI container builds the exact same schema.',
            ],
            realWorldExample:
              'In interviews, explaining why you inspect autogenerated Alembic files (because Alembic cannot always tell a column rename apart from drop+add!) shows true production awareness.',
            keyTakeaway:
              'Alembic versions database schemas like Git; always review autogenerated scripts before running upgrade head.',
          },
          {
            heading: 'Testing FastAPI & Flask APIs Cleanly With pytest',
            body: 'An API without tests breaks silently whenever you refactor. Building a crisp pytest harness takes 25 lines and impresses every interviewer.',
            steps: [
              'Create a conftest.py fixture that creates an isolated test DB, yields a Session, overrides get_db via app.dependency_overrides, and tears down cleanly after each test.',
              'Use FastAPI’s TestClient(app) (or Flask’s app.test_client()) to send real POST/GET/DELETE requests and assert both status_code and JSON structure.',
              'Test the "Unhappy Paths" explicitly: invalid payload (422), missing token (401), wrong role (403), duplicate unique email (409), and missing resource (404).',
            ],
            realWorldExample:
              'Running pytest in GitHub Actions on every push catches broken Pydantic schemas or SQL regressions before Render ever deploys.',
            keyTakeaway:
              'Isolate the test DB via fixtures + dependency_overrides, and test both happy paths and 401/403/404/422 failure contracts.',
          },
          {
            heading: 'Structured Logging & Request Correlation IDs',
            body: 'Replacing scattered print("here 2") statements with structured JSON logging makes production debugging 10x faster.',
            steps: [
              'Use Python’s logging module with proper levels: DEBUG (local tracing), INFO (business milestones), WARNING (retries/429s), ERROR (unhandled failures with exc_info=True).',
              'Attach a unique X-Request-ID header in middleware so every log line for one slow request can be traced together across services.',
              'NEVER log raw passwords, JWT Authorization headers, or API keys!',
            ],
            realWorldExample:
              'Logging method, path, status_code, and duration_ms in a 10-line middleware immediately surfaces slow SQL endpoints in production logs.',
            keyTakeaway:
              'Structured logs with request IDs + zero secret leakage replace print() debugging completely.',
          },
        ],
        workedExample: {
          title: 'Fixing a Production N+1 Slowdown + Adding an Alembic Index & pytest Regression Test',
          scenario:
            'Your GET /api/courses endpoint returns 50 courses with lessons in 1.4 seconds because SQLAlchemy runs 51 queries, and a new difficulty column needs to be added safely without wiping existing Supabase rows.',
          steps: [
            {
              stepTitle: 'Step 1: Collapse 51 Queries to 2 with selectinload()',
              detail: 'Update the repository query to stmt = select(Course).options(selectinload(Course.lessons)).order_by(Course.created_at.desc()). Latency drops from 1,400ms to 38ms.',
            },
            {
              stepTitle: 'Step 2: Add Column Safely via Alembic Migration',
              detail: 'Add difficulty: Mapped[str] = mapped_column(String(20), server_default="beginner", nullable=False), run alembic revision --autogenerate -m "add_course_difficulty", review the script, and apply alembic upgrade head.',
            },
            {
              stepTitle: 'Step 3: Lock Behavior in pytest',
              detail: 'Add a TestClient test asserting GET /api/courses returns HTTP 200 with nested lessons and default difficulty="beginner" using an isolated test DB fixture.',
            },
          ],
          finalAnswer:
            'Queries drop 96% (51 → 2), schema evolves with zero data loss via Alembic, and pytest verifies the full HTTP-to-DB contract automatically.',
        },
        miniProject: {
          title: 'Full pytest + SQLAlchemy 2.0 + Alembic Integration Suite',
          estimatedMinutes: 45,
          goal:
            'Wire SQLAlchemy 2.0 models (User 1:N Notes), an Alembic migration adding a composite index, a selectinload() list route, and an isolated pytest TestClient suite testing CRUD + auth errors.',
          architectureSteps: [
            'Define User and Note models using SQLAlchemy 2.0 DeclarativeBase, Mapped[], and mapped_column().',
            'Initialize Alembic (alembic init alembic) and generate a clean migration creating both tables and an index on (owner_id, created_at).',
            'Implement GET /api/users/me/notes using selectinload() and pool_pre_ping=True.',
            'Build conftest.py overriding get_db with an in-memory SQLite engine (StaticPool) and write 6 tests covering 201/200/401/404/409/422.',
          ],
          deliverables: [
            'Zero-warning pytest suite passing in < 1 second with clean Alembic version history.',
          ],
        },
        comparisonTitle: 'SQLAlchemy & Migration Best Practices',
        comparisonHeaders: ['Topic', 'Option A vs. Option B', 'Interview Rule'],
        comparisonRows: [
          {
            dimension: 'selectinload vs. joinedload',
            optionA: 'selectinload: 2 clean queries using IN (...)',
            optionB: 'joinedload: 1 SQL LEFT OUTER JOIN',
            interviewRule: 'selectinload for 1-to-Many collections; joinedload for Many-to-1 parents.',
          },
          {
            dimension: 'flush() vs. commit()',
            optionA: 'flush(): sends SQL inside open TX (can still rollback)',
            optionB: 'commit(): permanently finalizes transaction in DB',
            interviewRule: 'Use flush() when you need an auto-generated FK ID mid-transaction.',
          },
          {
            dimension: 'create_all() vs. Alembic',
            optionA: 'create_all(): creates missing tables only (ignores ALTERs)',
            optionB: 'Alembic: versioned, reversible ALTER TABLE migrations',
            interviewRule: 'create_all() for throwaway tests ONLY; Alembic for all real environments.',
          },
          {
            dimension: 'Unit vs. Integration API Test',
            optionA: 'Unit: mocks DB/HTTP to test pure service logic fast',
            optionB: 'Integration: TestClient hits routes + real SQLite/Postgres',
            interviewRule: 'Combine both: many fast unit tests + focused TestClient integration tests.',
          },
        ],
        codeBlueprint: {
          title: 'SQLAlchemy 2.0 Eager Loading + Isolated FastAPI pytest Fixture',
          language: 'python',
          snippet: `from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload
from fastapi.testclient import TestClient
import pytest

# 1. N+1-free SQLAlchemy 2.0 repository query
def list_users_with_notes(db: Session, limit: int = 20):
    stmt = (
        select(User)
        .options(selectinload(User.notes))  # 2 SQL queries instead of N+1!
        .limit(limit)
    )
    return db.scalars(stmt).all()

# 2. Isolated pytest TestClient with dependency override
@pytest.fixture
def client(test_db_session: Session):
    def override_get_db():
        yield test_db_session

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as tc:
        yield tc
    app.dependency_overrides.clear()`,
          explanation:
            'Combines modern SQLAlchemy 2.0 selectinload() with clean FastAPI dependency_overrides teardown so tests never touch production databases.',
        },
        pitfalls: [
          'Relying on Base.metadata.create_all() in production—it silently skips newly added columns on existing tables.',
          'Forgetting pool_pre_ping=True when connecting to serverless/cloud PostgreSQL (Supabase/Neon/RDS), causing random stale-connection 500s.',
          'Leaving app.dependency_overrides populated after a test finishes—always call app.dependency_overrides.clear() in fixture teardown.',
          'Writing f"SELECT * FROM users WHERE email = \'{email}\'" inside sqlalchemy.text() instead of text("... WHERE email = :email").bindparams(email=email).',
        ],
        quiz: [
          {
            id: 'sa-q1',
            domainSlug: 'branch-python-backend',
            chapterId: 'sqlalchemy-alembic-pytest',
            difficulty: 'Foundational',
            prompt: 'What is the exact difference between session.flush() and session.commit() in SQLAlchemy?',
            options: [
              'They are identical synonyms',
              'flush() sends pending SQL inside the current transaction (populating auto IDs, still rollbackable), while commit() permanently persists the transaction',
              'commit() only saves to RAM while flush() writes to disk',
              'flush() drops the connection pool',
            ],
            correctIndex: 1,
            rationale:
              'flush() lets you obtain generated primary keys for dependent child inserts while preserving full ACID rollback safety until commit().',
          },
          {
            id: 'sa-q2',
            domainSlug: 'branch-python-backend',
            chapterId: 'sqlalchemy-alembic-pytest',
            difficulty: 'Applied',
            prompt: 'Which SQLAlchemy loader option cleanly eliminates N+1 queries on a 1-to-Many collection (User.notes) without duplicating parent rows in a giant JOIN?',
            options: [
              'lazy="select"',
              'selectinload(User.notes)',
              'session.expire_all()',
              'pool_pre_ping=True',
            ],
            correctIndex: 1,
            rationale:
              'selectinload() executes 1 query for parents and 1 query fetching all children via WHERE user_id IN (...), avoiding Cartesian JOIN bloat.',
          },
          {
            id: 'sa-q3',
            domainSlug: 'branch-python-backend',
            chapterId: 'sqlalchemy-alembic-pytest',
            difficulty: 'Foundational',
            prompt: 'Why cannot Base.metadata.create_all(engine) replace Alembic migrations in production?',
            options: [
              'create_all() only works with MySQL',
              'create_all() only creates brand-new tables—it does NOT alter existing tables to add columns, change types, or evolve constraints safely',
              'create_all() deletes all rows every startup',
              'Alembic replaces PostgreSQL completely',
            ],
            correctIndex: 1,
            rationale:
              'Alembic tracks incremental, reversible ALTER TABLE migrations in Git so production databases evolve without data loss.',
          },
          {
            id: 'sa-q4',
            domainSlug: 'branch-python-backend',
            chapterId: 'sqlalchemy-alembic-pytest',
            difficulty: 'Applied',
            prompt: 'Why should you enable pool_pre_ping=True on SQLAlchemy’s create_engine() when deploying against Supabase or AWS RDS?',
            options: [
              'It doubles query sorting speed',
              'It verifies a pooled DB connection is still alive before executing SQL, automatically reconnecting stale cloud sockets',
              'It enables automatic Redis caching',
              'It disables SSL verification',
            ],
            correctIndex: 1,
            rationale:
              'Cloud load balancers drop idle TCP sockets periodically; pool_pre_ping prevents sudden 500 OperationalError crashes on the next user request.',
          },
          {
            id: 'sa-q5',
            domainSlug: 'branch-python-backend',
            chapterId: 'sqlalchemy-alembic-pytest',
            difficulty: 'Applied',
            prompt: 'How do you safely pass user input into a raw SQL query via SQLAlchemy’s text() construct?',
            options: [
              'text(f"SELECT * FROM users WHERE name = \'{name}\'")',
              'db.execute(text("SELECT * FROM users WHERE name = :name"), {"name": name})',
              'text("SELECT * FROM users WHERE name = " + name)',
              'SQLAlchemy forbids raw SQL completely',
            ],
            correctIndex: 1,
            rationale:
              'Named bound parameters (:name) keep SQL structure completely separate from user data, preventing SQL Injection.',
          },
          {
            id: 'sa-q6',
            domainSlug: 'branch-python-backend',
            chapterId: 'sqlalchemy-alembic-pytest',
            difficulty: 'Applied',
            prompt: 'What happens in FastAPI pytest tests if you forget app.dependency_overrides.clear() after overriding get_current_user in one test?',
            options: [
              'Nothing—FastAPI clears overrides automatically',
              'The fake override leaks into subsequent tests, potentially causing auth security tests to falsely pass',
              'SQLite deletes the project folder',
              'pytest stops running immediately',
            ],
            correctIndex: 1,
            rationale:
              'Always clear dependency_overrides in a pytest yield fixture teardown so every test starts with clean production wiring.',
          },
          {
            id: 'sa-q7',
            domainSlug: 'branch-python-backend',
            chapterId: 'sqlalchemy-alembic-pytest',
            difficulty: 'System Design',
            prompt: 'Why should you ALWAYS inspect a script created by alembic revision --autogenerate before applying it to production?',
            options: [
              'Alembic generates syntax errors by default',
              'Autogenerate may misinterpret a column rename as DROP COLUMN + ADD COLUMN, permanently wiping live column data unless edited to alter_column',
              'Autogenerate drops primary keys',
              'Alembic cannot detect new tables',
            ],
            correctIndex: 1,
            rationale:
              'Alembic compares current DB metadata vs. models—a renamed column looks like a deleted old column plus a new column unless you manually review and fix it.',
          },
        ],
        vivaPrompts: [
          {
            id: 'sa-v1',
            question: 'How do you detect and fix an N+1 query problem in SQLAlchemy?',
            modelAnswer:
              'I turn on SQL logging (echo=True) or query-count assertions during tests to spot repeated child SELECTs inside a loop. Then I add .options(selectinload(Parent.children)) for 1-to-Many collections (collapsing N+1 into 2 queries) or joinedload() for Many-to-1 parents.',
            likelyFollowUp: 'Why is selectinload() usually safer than joinedload() for 1-to-Many collections with LIMIT?',
          },
          {
            id: 'sa-v2',
            question: 'Explain how Alembic handles database schema changes in a team.',
            modelAnswer:
              'Whenever we change a SQLAlchemy model, we run alembic revision --autogenerate, manually review the generated upgrade() and downgrade() steps (especially checking for renames or NOT NULL defaults), commit the migration file to Git, and run alembic upgrade head during CI/CD deployment.',
            likelyFollowUp: 'How do you safely add a NOT NULL column to a table that already has 1 million rows?',
          },
          {
            id: 'sa-v3',
            question: 'Explain the difference between session.flush() and session.commit().',
            modelAnswer:
              'flush() pushes pending ORM inserts/updates to the database inside the current open transaction so database defaults and primary keys are generated, while keeping rollback possible. commit() permanently finalizes the transaction.',
            likelyFollowUp: 'What happens if you don’t close a SQLAlchemy session after a request?',
          },
          {
            id: 'sa-v4',
            question: 'How do you test a FastAPI endpoint that writes to PostgreSQL without touching real production data?',
            modelAnswer:
              'I use a pytest fixture that binds a separate test database (in-memory SQLite or a dedicated Docker Postgres test DB), overrides get_db via app.dependency_overrides, invokes routes through FastAPI’s TestClient, and rolls back or resets tables after each test.',
            likelyFollowUp: 'When can SQLite behave differently from PostgreSQL in tests?',
          },
          {
            id: 'sa-v5',
            question: 'What causes "SSL connection closed unexpectedly" on Supabase/cloud Postgres with SQLAlchemy, and how do you fix it?',
            modelAnswer:
              'Cloud databases and PgBouncer close idle connections after a timeout while SQLAlchemy’s pool still holds stale references. Enabling pool_pre_ping=True and setting pool_recycle=300 makes SQLAlchemy transparently verify and refresh connections before running queries.',
            likelyFollowUp: 'How should you size pool_size if you run 4 Gunicorn workers?',
          },
        ],
        flashcards: [
          {
            id: 'sa-f1',
            front: 'selectinload vs. joinedload',
            back: 'selectinload = 2 queries via IN (...) (best for 1-to-Many lists). joinedload = 1 LEFT OUTER JOIN (best for Many-to-1 single object).',
            interviewTip: 'Both completely eliminate N+1 query storms.',
          },
          {
            id: 'sa-f2',
            front: 'pool_pre_ping=True',
            back: 'Pings pooled DB connections before checkout so idle cloud Postgres (Supabase/RDS) timeouts never cause random 500 crashes.',
            interviewTip: 'Pair with pool_recycle=300 for rock-solid cloud reliability.',
          },
          {
            id: 'sa-f3',
            front: 'Alembic Golden Warning',
            back: 'ALWAYS inspect alembic --autogenerate scripts—a column rename can generate DROP + ADD and wipe live data!',
            interviewTip: 'Never use Base.metadata.create_all() in production.',
          },
          {
            id: 'sa-f4',
            front: 'flush() vs. commit()',
            back: 'flush() runs SQL inside open TX (populates parent.id, still rollbackable). commit() persists permanently.',
            interviewTip: 'Always call db.rollback() on caught DB exceptions.',
          },
          {
            id: 'sa-f5',
            front: 'Safe Raw SQL in SQLAlchemy',
            back: 'Use text("SELECT ... WHERE email = :email") with bound param dict—NEVER Python f-strings inside SQL.',
            interviewTip: 'Parameterized queries make SQL injection impossible.',
          },
        ],
      },
    ],
  },
];
