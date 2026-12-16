import { FOUNDATION_REHEARSALS } from './foundation-rehearsals';

export interface RoleRehearsal {
  title: string;
  scenario: string;
  reasoning: string[];
  followUp: string;
  answer: string;
  example?: { code: string; output: string };
}

export const ROLE_REHEARSALS: Record<string, RoleRehearsal> = {
  ...FOUNDATION_REHEARSALS,
  'security-first-permissions': {
    title: 'Decide whether a signed-in user can see a record',
    scenario: 'Alice owns a document. Bob is signed in and has the same “member” role. Should Bob receive the document? Walk through the checks and name two test cases.',
    reasoning: [
      'Authentication establishes Bob’s identity. Authorization asks whether Bob can perform the requested action on this particular document. Being a member is not proof of ownership or sharing.',
      'On the server, enforce the rule before returning data. Verify Bob lacks access and Alice can read it. Add a write test that also checks the record stayed unchanged after denial.',
      'Explain access in terms of subject, action and resource. A role can provide broad permission while an ownership or membership check provides object-level permission.'
    ],
    followUp: 'What’s the difference between 401 and 403? Why might a private API choose 404?',
    answer: '401 means valid authentication credentials are required. 403 means the server refuses the action. A consistent 404 policy can hide whether a private record exists. Authorization still runs in every case.'
  },
  'iam-oauth-jwt': {
    title: 'Trace a login and a protected API call',
    scenario: 'A user can sign in, but then their access to a team is removed. Their signed access token still has time left. Explain why the API should deny the next request and how it can know.',
    reasoning: [
      'OAuth defines delegated authorization. OpenID Connect adds an identity layer. JWT is a format for carrying claims. These are different concepts even when used in the same system.',
      'At the API boundary, verify the token using trusted configuration, validate issuer, audience and expiry, and establish the identity. Determine current permission separately for actions that require immediately accurate team membership.',
      'A signed token can preserve a stale claim until it expires. Short lifetimes reduce the window, while a live membership check or an explicit revocation design can close it sooner at a cost in lookup work and state.'
    ],
    followUp: 'Can the app treat the token contents as private because it verifies the signature?',
    answer: 'A typical signed JWT protects integrity. Its claims can be readable. Avoid secrets in claims, use HTTPS and keep tokens out of logs.'
  },
  'applied-cryptography': {
    title: 'Choose the right tool for a password, a backup and an update',
    scenario: 'Explain how you would protect passwords in a database, a private backup on disk and a software package users download.',
    reasoning: [
      'Passwords need salted, deliberately expensive verification. Use a well-maintained password hashing library and its recommended settings. A unique salt avoids identical stored verifiers for identical passwords.',
      'Backups need confidentiality and integrity. Use established authenticated encryption and keep the key under separate access controls. Plan how authorized operators will recover a backup and rotate keys.',
      'A software signature lets the recipient check that content matches what the trusted signer signed. A plain hash only lets you compare against an independently trusted digest.'
    ],
    followUp: 'Does HTTPS replace password hashing or backup encryption?',
    answer: 'HTTPS protects data while it travels. Stored passwords and backups have their own exposure even when every connection uses HTTPS.'
  },
  'owasp-top-10': {
    title: 'Explain three web risks through the controls you would review',
    scenario: 'Review a job tracker’s comment box, data lookup and signed-in update form. Where would you look for injection, XSS and CSRF protections?',
    reasoning: [
      'At the database boundary, pass input as parameters in a prepared statement so values remain data. Choose sort columns and other structural choices from an allowlist of known expressions.',
      'At the render boundary, treat user-controlled comments as text. Use framework escaping and context-appropriate output handling. Only allow HTML if the product requires it and the content goes through a suitable sanitizer.',
      'At the state-changing request boundary, account for cookies that browsers attach automatically. Use the framework’s CSRF protection and appropriate SameSite cookie settings. Test the intended server decision with authorized fixtures.'
    ],
    followUp: 'Would CORS replace authorization or CSRF protection?',
    answer: 'Treat them as separate controls. CORS governs which origins can read certain responses through browser APIs. The server must authorize requests, and cookie-based state changes need their own CSRF design.'
  },
  'soc-siem-linux-ir': {
    title: 'Triage login failures followed by a success',
    scenario: 'A SIEM alert reports many failed logins and then a success for the same account. Give a two-minute triage answer before reading the walkthrough.',
    reasoning: [
      'Confirm which identity, system and time window generated the alert. Align timestamps and check whether the events really describe one sequence. A successful login event on its own does not establish compromise.',
      'Compare identity-provider history, MFA outcome, normal device or location for that account, and relevant activity after the login. Determine whether multiple accounts are affected. Record observed facts separately from your hypothesis.',
      'If evidence suggests misuse, escalate through the incident procedure. Where authorized, coordinate containment such as session revocation. Preserve evidence, then verify that recovery restored business access and stopped the suspicious activity.'
    ],
    followUp: 'The SIEM received no activity from that host after the login. Can you conclude nothing happened?',
    answer: 'Check logging and ingestion health first. A missing signal may indicate an outage, delayed logs, or limited visibility. Correlate another approved source and state the uncertainty.'
  },
  'network-first-connection': {
    title: 'Connect two computers without Wi-Fi',
    scenario: 'Two laptops have Ethernet ports. Neither has internet access. What is the simplest way to move data between them, and what would you check if it failed?',
    reasoning: [
      'Use Ethernet, directly if supported or via a switch. Assign unique IP addresses in the same subnet if there is no DHCP server. Local traffic can move without internet access or a gateway.',
      'Check link state, each IP address and mask, and local reachability. ARP helps an IPv4 host learn the local hardware address for its peer. On another subnet it normally resolves the next hop’s hardware address instead.',
      'Test the actual file transfer service. A process can be down, bound only to localhost, blocked by host policy or listening on a different port. A failed ping alone does not separate these possibilities.'
    ],
    followUp: 'An IP-based connection works, but using the hostname fails. Which checks can you move past?',
    answer: 'You have evidence that the tested IP and service are reachable. Investigate name resolution and confirm which address the failed hostname is resolving to.'
  },
  'osi-tcp-tls13': {
    title: 'Separate DNS, TCP, TLS and HTTP in a failing site visit',
    scenario: 'A site gives three different outcomes: unknown hostname, certificate-name error and HTTP 403. For each, name the earliest stage you would investigate.',
    reasoning: [
      'An unresolved hostname points to DNS or local name resolution. Verify the requested name, result and resolver before blaming the HTTP application.',
      'For ordinary HTTPS over TCP, the TCP connection is first established with SYN, SYN-ACK and ACK. TLS then negotiates protected communication and verifies server identity. A certificate-name error is a TLS failure and should be investigated without bypassing validation.',
      'HTTP 403 is an application-protocol response. For this request, the responding component can produce HTTP. Inspect the relevant gateway or application policy, identity and allowed action before treating it as a port issue.'
    ],
    followUp: 'Which OSI-level distinction helps explain why a switch and router do different work?',
    answer: 'An Ethernet switch commonly forwards local frames based on link-layer addresses. A router forwards packets between IP networks using network-layer routes.'
  },
  'java-first-collections': {
    title: 'Choose a collection and defend how equality works',
    scenario: 'Store application IDs in insertion order, find an application by ID, and track unique companies. Which collection fits each job? What would make a map key disappear?',
    reasoning: [
      'An ArrayList represents an ordered sequence and supports indexed access. A Map looks up values by keys. A Set models uniqueness. Identify the operation you need the most before choosing an implementation.',
      'For object references, == compares identity. equals can compare domain equality. If keys compare equal, their hash codes must match. Unrelated keys can share a hash code and still be distinguished by equality.',
      'If a Map key’s equality-relevant fields change after insertion, a later lookup may search in a different place. Use stable key values such as immutable IDs and keep mutable details in the value.'
    ],
    followUp: 'If asked for output in order of first occurrence, why might you choose LinkedHashMap?',
    answer: 'It preserves insertion order for the default configuration. HashMap makes no such ordering guarantee. Pick TreeMap if the requirement is sorted keys, with a different cost and order.'
  },
  'java-collections-streams-exceptions': {
    title: 'Code a frequency map and explain the Stream version',
    scenario: 'Count “Applied”, “Interview”, “Applied” and preserve the order of first appearance. Predict the result for the sample and an empty list. Give time and space costs.',
    reasoning: [
      'Start with an empty LinkedHashMap. For each status, add one to the previous count or start at zero. The first appearance defines the insertion order. The second Applied increments the existing entry without moving it.',
      'The collector version groups each status under its own key, chooses LinkedHashMap for the required output ordering, and counts the group. Stream intermediate operations are lazy. collect is the terminal operation here.',
      'For n statuses and k distinct keys, the loop has average O(n) time and uses O(k) space for the map. Define how null input or a null status should be treated before coding for those cases.'
    ],
    followUp: 'What is the difference between map and flatMap if the input is a list of orders?',
    answer: 'Mapping each order to its items produces one list per order. flatMap streams the individual items together. Checked exceptions have a separate concern: a lambda can propagate only exceptions allowed by its target interface, so plan where to handle or translate checked I/O errors.',
    example: {
      code: `import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

class Main {
    public static void main(String[] args) {
        var statuses = List.of("Applied", "Interview", "Applied");
        Map<String, Long> counts = new LinkedHashMap<>();
        for (String status : statuses) {
            counts.merge(status, 1L, Long::sum);
        }

        var streamed = statuses.stream().collect(Collectors.groupingBy(
            Function.identity(), LinkedHashMap::new, Collectors.counting()
        ));
        if (!counts.equals(streamed)) throw new AssertionError(streamed);
        System.out.println(counts);
    }
}`,
      output: '{Applied=2, Interview=1}'
    }
  },
  'spring-boot-architecture': {
    title: 'Walk through a Spring Boot endpoint and prove its behavior',
    scenario: 'Explain a POST that creates a student, employee or book. What happens with a valid request, missing required input and a duplicate unique key?',
    reasoning: [
      'Trace request JSON to the DTO, request validation, controller, business logic and persistence. Constructor injection makes the service’s dependencies explicit. Keep HTTP response mapping near the web boundary.',
      'For success, define a response such as 201 for a newly created resource. Invalid client input can return 400. For duplicates, define a uniqueness constraint so concurrent attempts cannot both pass a preliminary application check.',
      'Keep the business rule in a small service test. Exercise validation and the HTTP contract in a controller test. Use an integration test against the real persistence behavior to show the uniqueness constraint and transaction effects.'
    ],
    followUp: 'Why can a transaction annotation appear to be ignored on a same-class method call?',
    answer: 'In Spring’s default proxy mode, self-invocation does not pass through the proxy, so the inner call cannot create the transaction promised by its own annotation. Put the transaction on the actual external service boundary or separate the responsibility, and verify rollback with an integration test.'
  },
  'hibernate-jpa-performance': {
    title: 'Diagnose N+1 and show the missing-row SQL case',
    scenario: 'Your endpoint lists 20 employees with department details. The logs show far more queries than expected. Separately, write a report that includes departments with zero employees.',
    reasoning: [
      'JPA defines persistence APIs. Hibernate implements them. One query can load the employee list and subsequent lazy association access can cause extra queries. The exact total depends on shared departments and caching. Inspect query logs rather than claiming every list always makes exactly 21 queries.',
      'A targeted fetch join or DTO projection may remove unnecessary round trips. Fetching collections in a paginated query can multiply result rows. Measure the actual plan or consider paging IDs first then fetching details.',
      'For a department count, LEFT JOIN retains departments with no matching employee. COUNT(e.id) skips the null-extended row. COUNT(*) includes it and would report one for an empty department.'
    ],
    followUp: 'What happens if you put e.active = 1 in WHERE on that LEFT JOIN?',
    answer: 'Rows with no matching employee have NULL in employee columns and fail the WHERE predicate. Put the active filter in ON when you want to keep departments with zero active employees.',
    example: {
      code: `SELECT d.id, COUNT(e.id) AS active_employees
FROM department d
LEFT JOIN employee e ON e.department_id = d.id AND e.active = 1
GROUP BY d.id
ORDER BY d.id;`,
      output: 'Example fixture: department 1 has two active employees and department 2 has none. Output counts are 2 and 0.'
    }
  },
  'jvm-concurrency': {
    title: 'Explain a lost update and pick the right synchronization boundary',
    scenario: 'Two requests reserve the last copy of a book. Each checks stock and then subtracts one. Explain how both could succeed and what you would change.',
    reasoning: [
      'A check followed by a write is a read-modify-write operation. Both workers can read stock = 1 and both can decide to reserve. Even ending at stock = 0 does not prove the state is correct if two reservations were accepted.',
      'A synchronized block can protect operations sharing a lock inside one JVM. A database-backed application with multiple JVMs needs the rule at a shared boundary, such as a conditional update in a transaction and a check of the updated row count.',
      'volatile helps make writes visible and imposes ordering guarantees. It does not automatically make a series of operations atomic. An atomic type can handle some single-value operations; it cannot by itself protect a rule spanning multiple records.'
    ],
    followUp: 'When might you use virtual threads, and what resource limit remains?',
    answer: 'They can make many blocking I/O tasks cheaper to manage. A database connection pool and external service capacity remain limited. Bigger concurrency can increase waiting unless you control work at those boundaries.'
  }
};

export const ROLE_INTERVIEW_PATHS = {
  'foundation-python-oop': [
    ['foundation-python-oop', 'python-functions', 'Functions, references and mutable defaults'],
    ['foundation-python-oop', 'python-collections-exceptions-pytest', 'Collections, exceptions and tests'],
    ['foundation-python-oop', 'python-internals-generators', 'Generators and copying'],
    ['foundation-python-oop', 'oop-solid-patterns', 'OOP and testing collaborators'],
    ['foundation-python-oop', 'git-workflows-debugging', 'Git workflow and recovery']
  ],
  'foundation-dbms-os': [
    ['foundation-dbms-os', 'sql-first-joins', 'LEFT JOIN and correct counts'],
    ['foundation-dbms-os', 'dbms-normalization-acid', 'Normalization, ACID and concurrent writes'],
    ['foundation-dbms-os', 'sql-joins-ctes-windows', 'CTEs, joins and window functions'],
    ['foundation-dbms-os', 'os-process-thread-basics', 'Processes, threads and shared state'],
    ['foundation-dbms-os', 'os-processes-deadlocks-memory', 'Locks, deadlocks and paging']
  ],
  'fullstack-js': [
    ['fullstack-js', 'html-css-first-page', 'Accessible and responsive layouts'],
    ['fullstack-js', 'js-event-loop', 'JavaScript event-loop ordering'],
    ['fullstack-js', 'web-typescript-boundaries', 'TypeScript and runtime boundaries'],
    ['fullstack-js', 'web-rest-fetch', 'HTTP requests, REST and retries'],
    ['fullstack-js', 'web-react-effects', 'React effects and request races'],
    ['fullstack-js', 'web-node-backend', 'Node.js performance and I/O'],
    ['fullstack-js', 'web-fullstack-testing', 'Full-stack testing']
  ],
  cybersecurity: [
    ['network-security', 'network-first-connection', 'Ethernet and local connectivity'],
    ['network-security', 'osi-tcp-tls13', 'DNS, TCP, TLS and HTTP'],
    ['cybersecurity', 'security-first-permissions', 'Authentication and record permissions'],
    ['cybersecurity', 'iam-oauth-jwt', 'OAuth, tokens and current permissions'],
    ['cybersecurity', 'applied-cryptography', 'Hashing, encryption and signatures'],
    ['cybersecurity', 'owasp-top-10', 'Web security controls'],
    ['cybersecurity', 'soc-siem-linux-ir', 'Incident triage']
  ],
  'fullstack-java': [
    ['fullstack-java', 'java-first-collections', 'Collections, equals and hashCode'],
    ['fullstack-java', 'java-collections-streams-exceptions', 'Frequency maps and Streams'],
    ['fullstack-java', 'spring-boot-architecture', 'REST, Spring DI and testing'],
    ['fullstack-java', 'hibernate-jpa-performance', 'JPA, transactions and SQL joins'],
    ['fullstack-java', 'jvm-concurrency', 'Concurrency and lost updates']
  ]
} as const;

export type RoleInterviewBook = keyof typeof ROLE_INTERVIEW_PATHS;

export const ROLE_INTERVIEW_TITLES: Record<RoleInterviewBook, string> = {
  cybersecurity: 'Cybersecurity interview prep',
  'fullstack-java': 'Java developer interview prep',
  'foundation-python-oop': 'Python, OOP and Git interview prep',
  'foundation-dbms-os': 'SQL, DBMS and operating systems interview prep',
  'fullstack-js': 'TypeScript full-stack interview prep'
};

export function hasRoleInterviewPath(slug: string): slug is RoleInterviewBook {
  return Object.prototype.hasOwnProperty.call(ROLE_INTERVIEW_PATHS, slug);
}
