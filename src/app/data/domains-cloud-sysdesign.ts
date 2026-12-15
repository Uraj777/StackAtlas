import { DomainBook } from '../core/models';

export const DOMAINS_CLOUD_SYSDESIGN: DomainBook[] = [
  {
    slug: 'cloud-devops',
    editionNumber: 'Vol. 07',
    title: 'Cloud & DevOps Engineering',
    shortTitle: 'Cloud & DevOps',
    category: 'Infrastructure',
    sprintHours: 3.0,
    tagline:
      'Master Docker layers, Kubernetes Pod orchestration, CI/CD Canary/Blue-Green deployments, Terraform IaC, VPCs, and observability.',
    targetRoles: ['DevOps Engineer', 'Cloud Engineer', 'Site Reliability Engineer (SRE)', 'Platform Engineer'],
    coverPattern: 'cluster',
    chapters: [
      {
        id: 'docker-kubernetes',
        number: '01',
        title: 'Containers, Docker Multi-Stage Builds & Kubernetes Orchestration',
        estimatedMinutes: 60,
        mentalModel:
          'Containers isolate processes using Linux namespaces and cgroups without a guest OS kernel. Kubernetes reconciles desired YAML state continuously via Deployments, Services, Probes, and HPA.',
        interviewerFocus:
          'Container vs. VM, Docker multi-stage caching, Kubernetes Pod vs. Deployment vs. Service, Liveness vs. Readiness probes, and CPU/Memory limits (OOMKilled).',
        diagram: {
          id: 'cloud-k8s-pods',
          title: 'Kubernetes Traffic Routing & Horizontal Autoscaling',
          subtitle: 'Adjust cluster CPU load and compare Fixed Replicas vs. Horizontal Pod Autoscaler (HPA).',
          modes: [
            { label: 'Fixed 2 Replicas', description: 'Traffic spikes saturate fixed pods and trigger CPU throttling.' },
            { label: 'HPA + Readiness Probes', description: 'Autoscaler adds pods dynamically while readiness gates traffic.' },
          ],
          slider: { label: 'Cluster CPU demand', unit: '%', min: 15, max: 98, step: 5, defaultValue: 45 },
          nodes: [
            { id: 'ing', label: 'Ingress / LB', sublabel: 'TLS + Host Routing', x: 24, y: 120, width: 132, height: 74, kind: 'security' },
            { id: 'svc', label: 'K8s Service', sublabel: 'Stable ClusterIP', x: 192, y: 120, width: 136, height: 74, kind: 'service' },
            { id: 'dep', label: 'Deployment + HPA', sublabel: 'Reconcile replicas', x: 364, y: 120, width: 140, height: 74, kind: 'compute' },
            { id: 'pods', label: 'Container Pods', sublabel: 'Liveness / Readiness', x: 536, y: 120, width: 124, height: 74, kind: 'data' },
          ],
          edges: [
            { id: 'ck1', from: 'ing', to: 'svc', label: 'L7 route', activeInSteps: [0, 1] },
            { id: 'ck2', from: 'svc', to: 'dep', label: 'Ready endpoints', activeInSteps: [1, 2] },
            { id: 'ck3', from: 'dep', to: 'pods', label: 'Scale / heal', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Linux Namespaces & Multi-Stage Docker',
              summary: 'Docker uses Linux namespaces (PID/Net isolation) and cgroups (CPU/RAM caps). Multi-stage builds compile in an SDK image and copy only the binary into a tiny distroless non-root runtime.',
              activeNodeIds: ['pods'],
              highlightMetricNote: 'Order Dockerfile layers from least-changed (dependencies) to most-changed (source code) for cache hits.',
            },
            {
              title: '2. Ingress & Stable Service Abstraction',
              summary: 'Pod IPs are ephemeral and change on restart. A Kubernetes Service provides a stable DNS name and virtual IP load-balancing across healthy pods matching its label selector.',
              activeNodeIds: ['ing', 'svc'],
              highlightMetricNote: 'ClusterIP (internal), NodePort (dev), LoadBalancer / Ingress (production).',
            },
            {
              title: '3. Liveness vs. Readiness Probes',
              summary: 'Failing a Readiness probe removes the pod from Service endpoints (stops sending traffic while booting or warming cache). Failing a Liveness probe kills and restarts a deadlocked container.',
              activeNodeIds: ['svc', 'pods'],
              highlightMetricNote: 'Never point Liveness probe at an external DB—a DB hiccup would restart every healthy app pod!',
            },
            {
              title: '4. Requests, Limits & HPA Self-Healing',
              summary: 'Scheduler places pods based on requests. Exceeding CPU limits throttles the pod; exceeding memory limits triggers OOMKilled (Exit Code 137).',
              activeNodeIds: ['dep', 'pods'],
              highlightMetricNote: 'Exit Code 137 = OOMKilled; CrashLoopBackOff = container keeps exiting immediately.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Containers vs. Virtual Machines',
            body: 'VMs virtualize hardware and boot a full guest OS kernel (GBs of RAM, minutes to start). Containers share the host Linux kernel and isolate processes via namespaces/cgroups (MBs, milliseconds to start).',
            keyTakeaway: 'Containers offer lighter density and speed; VMs provide stronger kernel-level isolation for multi-tenant untrusted workloads.',
          },
          {
            heading: 'Liveness vs. Readiness Probe Rule',
            body: 'Readiness asks: "Am I ready to serve user traffic right now?" Liveness asks: "Am I deadlocked and need a restart?" Startup probes give slow-booting JVM apps extra grace time before Liveness kicks in.',
            keyTakeaway: 'Never fail a Liveness probe because a downstream database is temporarily down.',
          },
        ],
        comparisonTitle: 'Kubernetes Workload & Probe Reference',
        comparisonHeaders: ['Primary Mechanism', 'Counterpart / Limit', 'Interview Rule'],
        comparisonRows: [
          { dimension: 'Readiness vs. Liveness', optionA: 'Readiness pulls pod from LB pool', optionB: 'Liveness kills & restarts container', interviewRule: 'Keep Liveness strictly local to process health.' },
          { dimension: 'Deployment vs. StatefulSet', optionA: 'Deployment: stateless, random pod names', optionB: 'StatefulSet: stable ordinal IDs + PVCs', interviewRule: 'Use StatefulSet for Kafka, Zookeeper, or DB clusters.' },
          { dimension: 'Requests vs. Limits', optionA: 'Requests: guaranteed scheduling floor', optionB: 'Limits: hard ceiling (CPU throttle / RAM OOMKill)', interviewRule: 'Missing limits allows noisy neighbors to crash nodes.' },
        ],
        codeBlueprint: {
          title: 'Hardened Multi-Stage Non-Root Dockerfile',
          language: 'dockerfile',
          snippet: `FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
USER node
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["node", "dist/server.js"]`,
          explanation: 'Copying package.json first maximizes layer cache hits, multi-stage strips dev tools/secrets, and USER node drops root privileges.',
        },
        pitfalls: [
          'Running containers as root or baking .env secrets into Docker image layers (secrets persist in layer history!).',
          'Checking external DB connectivity inside a Kubernetes Liveness probe, triggering cluster-wide restart storms.',
        ],
        quiz: [
          {
            id: 'cloud-c1-q1',
            domainSlug: 'cloud-devops',
            chapterId: 'docker-kubernetes',
            difficulty: 'Foundational',
            prompt: 'What happens when a Kubernetes Pod fails its Readiness probe (while Liveness passes)?',
            options: [
              'Kubernetes immediately kills and restarts the container',
              'Kubernetes removes the Pod IP from the Service endpoints so no new traffic routes to it until it recovers',
              'The entire Worker Node shuts down',
              'The Deployment scales replicas to 0',
            ],
            correctIndex: 1,
            rationale: 'Readiness controls traffic routing without killing a pod that is merely warming up or temporarily busy.',
          },
          {
            id: 'cloud-c1-q2',
            domainSlug: 'cloud-devops',
            chapterId: 'docker-kubernetes',
            difficulty: 'Applied',
            prompt: 'A production pod keeps restarting with CrashLoopBackOff and last termination status Exit Code 137. What happened?',
            options: [
              'Syntax error in YAML',
              'The container exceeded its memory limit and was killed by the Linux OOM killer (SIGKILL)',
              'Port 80 was blocked by DNS',
              'The Docker image expired',
            ],
            correctIndex: 1,
            rationale: '128 + 9 (SIGKILL) = 137, the classic Kubernetes OOMKilled signature.',
          },
          {
            id: 'cloud-c1-q3',
            domainSlug: 'cloud-devops',
            chapterId: 'docker-kubernetes',
            difficulty: 'Foundational',
            prompt: 'Why should COPY package.json and RUN npm ci appear BEFORE COPY . . in a Dockerfile?',
            options: [
              'Docker refuses to copy source code before JSON files',
              'It preserves Docker build layer cache for dependencies whenever only application source files change',
              'It runs containers as non-root automatically',
              'It encrypts node_modules',
            ],
            correctIndex: 1,
            rationale: 'Docker invalidates all subsequent layers once a layer changes; stable dependency layers belong early.',
          },
          {
            id: 'cloud-c1-q4',
            domainSlug: 'cloud-devops',
            chapterId: 'docker-kubernetes',
            difficulty: 'System Design',
            prompt: 'Why is checking PostgreSQL health inside a Kubernetes Liveness probe an anti-pattern?',
            options: [
              'Liveness probes cannot execute TCP checks',
              'A brief DB blip would cause Kubernetes to kill and restart all healthy app pods simultaneously, worsening the outage',
              'PostgreSQL rejects health queries',
              'Liveness probes only run once at boot',
            ],
            correctIndex: 1,
            rationale: 'Restarting stateless app pods cannot fix a down database and creates a thundering herd on recovery.',
          },
        ],
        vivaPrompts: [
          {
            id: 'cloud-c1-v1',
            question: 'How do containers achieve isolation without booting a full operating system like a VM?',
            modelAnswer:
              'Containers are regular Linux processes sharing the host kernel, isolated using two kernel primitives: Namespaces (which give each container its own view of PIDs, filesystem mounts, network interfaces, and users) and cgroups (which enforce strict CPU, memory, and I/O quotas).',
            likelyFollowUp: 'What security risk does sharing the host kernel create compared to VMs?',
          },
          {
            id: 'cloud-c1-v2',
            question: 'How do you debug a Pod stuck in Pending vs. CrashLoopBackOff?',
            modelAnswer:
              'For Pending, run kubectl describe pod to check Scheduler events—usually insufficient node CPU/RAM requests, unsatisfied node affinity/taints, or an unbound PVC. For CrashLoopBackOff, inspect kubectl logs --previous and exit codes (137 = OOMKilled, 1 = app config/missing env var crash).',
            likelyFollowUp: 'What is the difference between a Deployment and a StatefulSet?',
          },
        ],
      },
      {
        id: 'cicd-canary-iac',
        number: '02',
        title: 'CI/CD Pipelines, Canary vs. Blue-Green & Infrastructure as Code',
        estimatedMinutes: 60,
        mentalModel:
          'Safe velocity comes from immutable build artifacts ("build once, promote everywhere"), declarative IaC (Terraform state), zero-downtime DB migrations (expand-contract), and progressive Canary rollouts.',
        interviewerFocus:
          'Rolling vs. Blue-Green vs. Canary deployments, zero-downtime database schema migrations, Terraform state locking, and GitOps.',
        diagram: {
          id: 'cloud-cicd-canary',
          title: 'Canary Progressive Rollout & Automated SLO Rollback',
          subtitle: 'Shift Canary traffic % and toggle Healthy v2 vs. Faulty v2 to see SLO error-budget auto-rollback.',
          modes: [
            { label: 'Faulty v2 Release', description: 'Hidden regression raises 5xx rate as canary traffic grows, triggering rollback.' },
            { label: 'Healthy v2 Release', description: 'SLO stays green as traffic shifts progressively 5% -> 25% -> 100%.' },
          ],
          slider: { label: 'Canary v2 traffic weight', unit: '%', min: 5, max: 100, step: 5, defaultValue: 15 },
          nodes: [
            { id: 'ci', label: 'CI Build & Scan', sublabel: 'Immutable image + SBOM', x: 24, y: 120, width: 134, height: 74, kind: 'compute' },
            { id: 'iac', label: 'IaC / GitOps', sublabel: 'Terraform + ArgoCD', x: 192, y: 120, width: 136, height: 74, kind: 'service' },
            { id: 'router', label: 'Traffic Splitter', sublabel: 'v1 Stable / v2 Canary', x: 364, y: 120, width: 140, height: 74, kind: 'security' },
            { id: 'slo', label: 'SLO Gate', sublabel: 'p99 + 5xx Auto-revert', x: 536, y: 120, width: 124, height: 74, kind: 'data' },
          ],
          edges: [
            { id: 'cd1', from: 'ci', to: 'iac', label: 'Signed digest', activeInSteps: [0, 1] },
            { id: 'cd2', from: 'iac', to: 'router', label: 'Sync manifest', activeInSteps: [1, 2] },
            { id: 'cd3', from: 'router', to: 'slo', label: 'Metrics check', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Build Once, Scan, Sign Artifact',
              summary: 'CI runs lint, unit tests, SAST/SCA dependency scans, and pushes one immutable SHA-pinned container image promoted identically through dev -> staging -> prod.',
              activeNodeIds: ['ci'],
              highlightMetricNote: 'Never rebuild fresh images per environment—promote the exact tested digest.',
            },
            {
              title: '2. Declarative IaC & Remote State Lock',
              summary: 'Terraform tracks real cloud resources in remote encrypted state (S3/GCS) with a lock table so concurrent CI pipelines never corrupt infrastructure.',
              activeNodeIds: ['iac'],
              highlightMetricNote: 'Always review terraform plan in PRs before terraform apply.',
            },
            {
              title: '3. Progressive Canary Traffic Split',
              summary: 'Route 5% of live traffic to v2 first while v1 serves 95%. Both versions run simultaneously—meaning database schema changes MUST stay backward-compatible!',
              activeNodeIds: ['router'],
              highlightMetricNote: 'Use Expand-and-Contract DB migrations: add new column -> backfill -> switch code -> drop old column later.',
            },
            {
              title: '4. Automated SLO Verification & Rollback',
              summary: 'If canary 5xx error rate or p99 latency crosses threshold, shift 100% traffic back to v1 automatically within seconds.',
              activeNodeIds: ['router', 'slo'],
              highlightMetricNote: 'Measure DORA metrics: Deployment Frequency, Lead Time, Change Failure Rate, MTTR.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Zero-Downtime DB Migrations (Expand-and-Contract)',
            body: 'Never rename or drop a column in a single release while old v1 pods are still running! Instead: (1) Expand—add the new column and dual-write, (2) Backfill historical rows, (3) Deploy v2 reading the new column, (4) Contract—drop the old column in a later release.',
            keyTakeaway: 'Knowing Expand-and-Contract immediately separates senior engineers from fresh grads in deployment interviews.',
          },
          {
            heading: 'Blue-Green vs. Canary Deployments',
            body: 'Blue-Green spins up a full duplicate Green environment and flips 100% traffic at the load balancer (instant rollback, 2× peak infrastructure cost). Canary shifts a small percentage (1–5%) incrementally to limit blast radius with low extra cost.',
            keyTakeaway: 'Blue-Green gives instant cutover; Canary gives minimal blast radius with real traffic validation.',
          },
        ],
        comparisonTitle: 'Deployment Strategy Comparison',
        comparisonHeaders: ['Rollback Speed & Blast Radius', 'Infrastructure Cost', 'When to Pick'],
        comparisonRows: [
          { dimension: 'Rolling Update', optionA: 'Gradual pod replacement; slower rollback', optionB: 'Low (~1–2 extra pods)', interviewRule: 'Good default for low-risk stateless apps.' },
          { dimension: 'Blue-Green', optionA: 'Instant LB flip; 100% cutover blast radius', optionB: 'High (2× full fleet temporarily)', interviewRule: 'Great when you need clean environment switch.' },
          { dimension: 'Canary', optionA: 'Instant weight revert; tiny 1–5% blast radius', optionB: 'Low (only canary slice)', interviewRule: 'Gold standard for high-traffic production services.' },
        ],
        codeBlueprint: {
          title: 'Terraform Remote State with Locking',
          language: 'hcl',
          snippet: `terraform {
  backend "s3" {
    bucket         = "org-terraform-state-prod"
    key            = "payments/terraform.tfstate"
    region         = "us-east-1"
    encrypt        = true
    dynamodb_table = "terraform-state-locks"
  }
}`,
          explanation: 'Stores Terraform state centrally with encryption and distributed locking so two engineers never run concurrent conflicting applies.',
        },
        pitfalls: [
          'Deploying :latest container tags in Kubernetes—makes rollbacks non-deterministic (always pin immutable SHA digests).',
          'Running destructive ALTER TABLE DROP COLUMN during the same deploy while v1 pods still query that column.',
        ],
        quiz: [
          {
            id: 'cloud-c2-q1',
            domainSlug: 'cloud-devops',
            chapterId: 'cicd-canary-iac',
            difficulty: 'Applied',
            prompt: 'You need to rename column full_name to display_name on a live production table with zero downtime during a rolling deploy. What is the safe pattern?',
            options: [
              'Run ALTER TABLE RENAME COLUMN right before deploying v2',
              'Expand-and-Contract: add display_name, dual-write & backfill, switch reads to display_name, and drop full_name in a later deploy',
              'Lock the table in read-only mode for 20 minutes',
              'Delete the database and restore from backup',
            ],
            correctIndex: 1,
            rationale: 'Both v1 and v2 coexist during rollout; Expand-and-Contract keeps both code versions compatible at every step.',
          },
          {
            id: 'cloud-c2-q2',
            domainSlug: 'cloud-devops',
            chapterId: 'cicd-canary-iac',
            difficulty: 'Foundational',
            prompt: 'Why is deploying :latest Docker image tags in production Kubernetes manifests an anti-pattern?',
            options: [
              'Kubernetes cannot pull :latest over HTTPS',
              ':latest is mutable—restarts or rollbacks may pull a different version than what passed staging tests',
              ':latest doubles image size',
              'It disables readiness probes',
            ],
            correctIndex: 1,
            rationale: 'Pin immutable version tags or SHA256 digests so every replica and rollback is reproducible.',
          },
          {
            id: 'cloud-c2-q3',
            domainSlug: 'cloud-devops',
            chapterId: 'cicd-canary-iac',
            difficulty: 'Foundational',
            prompt: 'What is the main advantage of Canary deployment over Blue-Green deployment?',
            options: [
              'Zero monitoring needed',
              'Validates the new release on a small slice (1–5%) of real production traffic with minimal blast radius and lower peak infra cost',
              'Requires no load balancer',
              'Eliminates backward-compatible schemas',
            ],
            correctIndex: 1,
            rationale: 'Canary detects production regressions early before exposing 100% of users.',
          },
          {
            id: 'cloud-c2-q4',
            domainSlug: 'cloud-devops',
            chapterId: 'cicd-canary-iac',
            difficulty: 'Applied',
            prompt: 'Why does Terraform require remote state locking (e.g. DynamoDB or GCS lock)?',
            options: [
              'To speed up Docker builds',
              'To prevent two concurrent terraform apply runs from racing and corrupting infrastructure state',
              'To encrypt HTTP responses',
              'To replace Git version control',
            ],
            correctIndex: 1,
            rationale: 'State locking guarantees serialized mutations against shared cloud infrastructure.',
          },
        ],
        vivaPrompts: [
          {
            id: 'cloud-c2-v1',
            question: 'What are the 4 DORA metrics used to measure engineering delivery health?',
            modelAnswer:
              'Deployment Frequency (how often you ship to prod), Lead Time for Changes (commit to prod), Change Failure Rate (percentage of deploys causing incidents), and Mean Time to Recovery / MTTR (how fast you recover from an outage). High-performing teams optimize speed AND stability together.',
            likelyFollowUp: 'How does GitOps (ArgoCD/Flux) prevent configuration drift in Kubernetes?',
          },
          {
            id: 'cloud-c2-v2',
            question: 'Why should CI build an artifact once and promote it, rather than rebuilding per environment?',
            modelAnswer:
              'Rebuilding in production can pull slightly newer transitive dependencies or base image layers than what passed staging tests, creating unreproducible bugs. Promoting the exact signed immutable container digest with environment-specific runtime config guarantees byte-for-byte parity.',
            likelyFollowUp: 'How do you inject secrets safely into containers at runtime?',
          },
        ],
      },
      {
        id: 'cloud-vpc-observability',
        number: '03',
        title: 'Cloud Architecture: Multi-AZ VPCs, IAM Least Privilege & Observability',
        estimatedMinutes: 60,
        mentalModel:
          'Resilient cloud apps span multiple Availability Zones (not single servers), isolate data in private subnets, use short-lived IAM Roles instead of static keys, and pair Metrics, Logs, and Distributed Traces.',
        interviewerFocus:
          'Region vs. Availability Zone, Public vs. Private Subnets + NAT Gateway, IAM Roles vs. static credentials, and the 3 Pillars of Observability (Metrics, Logs, Traces) + SLI/SLO/Error Budgets.',
        diagram: {
          id: 'cloud-vpc-iam',
          title: 'Multi-AZ Cloud VPC & Observability Topology',
          subtitle: 'Scale Availability Zones (1 to 3) and toggle Public SG vs. Private Subnet + IAM Role hardening.',
          modes: [
            { label: 'Basic Single-Tier SG', description: 'Looser public exposure or static keys stored in env files.' },
            { label: 'Private Subnet + IAM Role', description: 'Zero public DB IPs, NAT egress, short-lived OIDC/IAM instance roles.' },
          ],
          slider: { label: 'Active Availability Zones', unit: 'AZs', min: 1, max: 3, step: 1, defaultValue: 3 },
          nodes: [
            { id: 'alb', label: 'Multi-AZ ALB', sublabel: 'Public Subnet + IGW', x: 24, y: 120, width: 132, height: 74, kind: 'security' },
            { id: 'app', label: 'App Fleet (Private)', sublabel: 'IAM Role + NAT', x: 192, y: 120, width: 140, height: 74, kind: 'compute' },
            { id: 'rds', label: 'Multi-AZ DB', sublabel: 'Sync Standby Replica', x: 368, y: 120, width: 136, height: 74, kind: 'data' },
            { id: 'otel', label: 'OpenTelemetry', sublabel: 'Metrics / Logs / Traces', x: 536, y: 120, width: 124, height: 74, kind: 'service' },
          ],
          edges: [
            { id: 'cv1', from: 'alb', to: 'app', label: 'Cross-AZ route', activeInSteps: [0, 1] },
            { id: 'cv2', from: 'app', to: 'rds', label: 'Private SG', activeInSteps: [1, 2] },
            { id: 'cv3', from: 'app', to: 'otel', label: 'trace_id span', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Public vs. Private Subnets across AZs',
              summary: 'Place only load balancers and NAT Gateways in public subnets (routes to Internet Gateway). Run app containers and databases in private subnets across ≥ 2–3 Availability Zones.',
              activeNodeIds: ['alb', 'app'],
              highlightMetricNote: 'An Availability Zone is an isolated physical data center with independent power & cooling.',
            },
            {
              title: '2. Short-Lived IAM Roles (No Static Keys)',
              summary: 'Grant compute workloads least-privilege IAM Roles (auto-rotated STS tokens) rather than committing AWS_SECRET_ACCESS_KEY strings to config files.',
              activeNodeIds: ['app'],
              highlightMetricNote: 'Use Secrets Manager / KMS for third-party API keys with automatic rotation.',
            },
            {
              title: '3. Multi-AZ Database High Availability',
              summary: 'Synchronous standby replication across AZs automates failover in ~30–60s during a zone outage (RTO/RPO targets). Cross-region backups guard against full-region disasters.',
              activeNodeIds: ['rds'],
              highlightMetricNote: 'RPO = max acceptable data loss; RTO = max acceptable downtime.',
            },
            {
              title: '4. Three Pillars of Observability + SLOs',
              summary: 'Metrics (Prometheus) alert on symptoms ("p99 > 500ms"), Distributed Traces (OpenTelemetry) pinpoint which microservice slowed down, and Structured JSON Logs explain exact root cause.',
              activeNodeIds: ['otel'],
              highlightMetricNote: 'Use RED metrics for services: Rate, Errors, Duration.',
            },
          ],
        },
        concepts: [
          {
            heading: 'SLI vs. SLO vs. SLA & Error Budgets',
            body: 'SLI is the raw measurement (e.g., 99.94% of requests < 200ms). SLO is your internal reliability target (99.9%). SLA is the external customer contract with financial penalties (99.5%). Error Budget = 100% − SLO (for 99.9%, ~43 min/month)—when exhausted, freeze feature releases and focus on reliability.',
            keyTakeaway: 'SRE interviews almost always ask SLI vs. SLO vs. SLA and how Error Budgets resolve dev-vs-ops conflict.',
          },
          {
            heading: 'RPO vs. RTO in Disaster Recovery',
            body: 'RPO (Recovery Point Objective) is how much data loss you can tolerate (e.g., 5 minutes -> backup frequency). RTO (Recovery Time Objective) is how fast systems must come back online after a disaster.',
            keyTakeaway: 'Lower RPO/RTO dramatically increases architecture cost—always align with business impact.',
          },
        ],
        comparisonTitle: 'Observability Pillars & SRE Metrics',
        comparisonHeaders: ['Question It Answers', 'Best Practice', 'Interview Rule'],
        comparisonRows: [
          { dimension: 'Metrics', optionA: '"Is the system broken right now?" (Trends & alerts)', optionB: 'Track RED (Rate, Errors, Duration) & USE (Utilization, Saturation, Errors)', interviewRule: 'Alert on user-impacting SLO burn, not noisy CPU spikes.' },
          { dimension: 'Distributed Traces', optionA: '"Which hop in 12 microservices caused the 2s delay?"', optionB: 'Propagate W3C traceparent header via OpenTelemetry', interviewRule: 'Sample 100% of error/slow traces, tail-sample normal ones.' },
          { dimension: 'Structured Logs', optionA: '"Why exactly did request X fail?"', optionB: 'JSON logs with trace_id; strictly scrub PII/tokens', interviewRule: 'Never log Authorization headers or passwords.' },
        ],
        codeBlueprint: {
          title: 'Least-Privilege IAM Policy Document',
          language: 'json',
          snippet: `{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject", "s3:PutObject"],
    "Resource": "arn:aws:s3:::orders-invoices-prod/*"
  }]
}`,
          explanation: 'Grants read/write strictly to one specific S3 bucket prefix instead of dangerous "Action": "s3:*" on "Resource": "*".',
        },
        pitfalls: [
          'Alerting on-call engineers at 3 AM for "CPU > 80%" when user latency and error rates are completely healthy.',
          'Confusing Availability Zones (independent data centers within one region) with Regions (independent geographic areas).',
        ],
        quiz: [
          {
            id: 'cloud-c3-q1',
            domainSlug: 'cloud-devops',
            chapterId: 'cloud-vpc-observability',
            difficulty: 'Foundational',
            prompt: 'Why should cloud workloads use attached IAM Instance/Pod Roles instead of static IAM access keys in .env files?',
            options: [
              'IAM Roles make S3 transfers free',
              'IAM Roles issue short-lived auto-rotated temporary credentials with zero long-lived secrets to leak in Git or logs',
              'Static keys cannot access databases',
              'IAM Roles bypass VPC routing tables',
            ],
            correctIndex: 1,
            rationale: 'Eliminating static credentials is one of the highest-impact cloud security controls.',
          },
          {
            id: 'cloud-c3-q2',
            domainSlug: 'cloud-devops',
            chapterId: 'cloud-vpc-observability',
            difficulty: 'Applied',
            prompt: 'A service has a 99.9% monthly availability SLO. What happens in SRE practice when an outage burns 100% of the month’s Error Budget?',
            options: [
              'Delete the monitoring alerts until next month',
              'Pause risky feature launches and prioritize reliability, testing, and resilience fixes until budget recovers',
              'Lower the SLA silently without telling customers',
              'Disable autoscaling',
            ],
            correctIndex: 1,
            rationale: 'Error budgets create an objective, data-driven balance between feature velocity and production reliability.',
          },
          {
            id: 'cloud-c3-q3',
            domainSlug: 'cloud-devops',
            chapterId: 'cloud-vpc-observability',
            difficulty: 'Foundational',
            prompt: 'How do instances inside a Private VPC Subnet download OS security patches from the internet without being directly reachable from the internet?',
            options: [
              'Attach a Public IP directly to the database',
              'Route outbound 0.0.0.0/0 traffic through a NAT Gateway placed in a Public Subnet',
              'Open inbound port 0–65535 on the Security Group',
              'Disable DNS resolution',
            ],
            correctIndex: 1,
            rationale: 'A NAT Gateway permits outbound-initiated connections while blocking unsolicited inbound internet traffic.',
          },
          {
            id: 'cloud-c3-q4',
            domainSlug: 'cloud-devops',
            chapterId: 'cloud-vpc-observability',
            difficulty: 'Applied',
            prompt: 'Which disaster recovery metric defines the maximum acceptable amount of DATA LOSS measured in time?',
            options: ['RTO', 'RPO (Recovery Point Objective)', 'MTTR', 'SLI'],
            correctIndex: 1,
            rationale: 'RPO = max acceptable data loss (backup/replication lag); RTO = max acceptable downtime to restore service.',
          },
        ],
        vivaPrompts: [
          {
            id: 'cloud-c3-v1',
            question: 'Distinguish SLI, SLO, and SLA using a concrete example.',
            modelAnswer:
              'An SLI is the actual indicator you measure—say, percentage of /checkout HTTP requests succeeding under 300ms (currently 99.94%). The SLO is your team’s internal target—99.9% over 30 days. The SLA is the legal customer contract—99.5%, below which you issue billing credits. Always keep SLO stricter than SLA so you catch trouble before breaching contracts.',
            likelyFollowUp: 'Why is 100% availability almost always the wrong SLO target?',
          },
          {
            id: 'cloud-c3-v2',
            question: 'How do Metrics, Logs, and Distributed Traces work together during an outage?',
            modelAnswer:
              'Metrics trigger the page ("checkout error rate spiked to 4%"). Distributed Traces let you open a failing request and immediately see which downstream hop (e.g., Inventory gRPC service) timed out after 1.8s. You then filter Structured Logs by that exact trace_id to read the precise exception stack trace.',
            likelyFollowUp: 'Why shouldn’t you log high-cardinality IDs like user_id as Prometheus metric labels?',
          },
        ],
      },
    ],
  },
  {
    slug: 'system-design',
    editionNumber: 'Vol. 08',
    title: 'System Design & Databases',
    shortTitle: 'System Design',
    category: 'Infrastructure',
    sprintHours: 3.5,
    tagline:
      'Master caching strategies, CDNs, SQL vs. NoSQL, CAP theorem, consistent hashing, rate limiters, and high-availability design.',
    targetRoles: ['Software Engineer (SDE 1/2)', 'Backend Architect', 'Distributed Systems Dev', 'Full Stack SDE'],
    coverPattern: 'ring',
    chapters: [
      {
        id: 'caching-load-balancing',
        number: '01',
        title: 'Scalability, Load Balancing, Caching Patterns & CDN Design',
        estimatedMinutes: 70,
        mentalModel:
          'Most internet workloads are 90%+ reads. Scale horizontally with stateless app servers behind load balancers, offload static media to CDNs, and shield databases with Redis caching + stampede locks.',
        interviewerFocus:
          'Horizontal vs. vertical scaling, Cache-Aside vs. Write-Through, Cache Stampede (thundering herd), Cache Penetration, LRU/LFU eviction, and L4 vs. L7 load balancing.',
        diagram: {
          id: 'sd-caching',
          title: 'Multi-Tier Caching & Origin DB Shield Simulator',
          subtitle: 'Adjust Redis cache hit ratio % and toggle Cache-Aside vs. Write-Through to watch Origin DB QPS and P95 latency.',
          modes: [
            { label: 'Cache-Aside (Lazy)', description: 'Reads populate Redis on miss; fast writes, risk of hot-key stampede without locking.' },
            { label: 'Write-Through + Jitter', description: 'Writes update cache + DB together; jittered TTLs prevent simultaneous expiration.' },
          ],
          slider: { label: 'Redis cache hit ratio', unit: '%', min: 30, max: 98, step: 2, defaultValue: 90 },
          nodes: [
            { id: 'cdn', label: 'Global CDN Edge', sublabel: 'Static & public GETs', x: 24, y: 120, width: 132, height: 74, kind: 'client' },
            { id: 'lb', label: 'L7 Load Balancer', sublabel: 'Stateless App Fleet', x: 190, y: 120, width: 138, height: 74, kind: 'service' },
            { id: 'redis', label: 'Redis Cluster', sublabel: 'Sub-ms LRU Cache', x: 364, y: 120, width: 136, height: 74, kind: 'compute' },
            { id: 'db', label: 'Primary + Replicas', sublabel: 'Source of Truth', x: 534, y: 120, width: 126, height: 74, kind: 'data' },
          ],
          edges: [
            { id: 'sd1', from: 'cdn', to: 'lb', label: 'Dynamic API', activeInSteps: [0, 1] },
            { id: 'sd2', from: 'lb', to: 'redis', label: 'GET key (1ms)', activeInSteps: [1, 2] },
            { id: 'sd3', from: 'redis', to: 'db', label: 'Miss -> origin', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. CDN Edge Offloading',
              summary: 'Serve images, videos, JS bundles, and cacheable public GET feeds from CDN PoPs geographically closest to users—slashing latency and origin bandwidth.',
              activeNodeIds: ['cdn'],
              highlightMetricNote: 'Always place CDN first in read-heavy global system designs (URL shortener, feed, e-commerce).',
            },
            {
              title: '2. Stateless App Fleet & Load Balancing',
              summary: 'Never store user sessions in local server RAM—keep app instances stateless so L7 Load Balancers can distribute requests freely and autoscale instantaneously.',
              activeNodeIds: ['lb'],
              highlightMetricNote: 'Prefer Least Connections or Weighted Round Robin when request latencies vary.',
            },
            {
              title: '3. Cache-Aside vs. Write-Through',
              summary: 'Cache-Aside checks Redis first; on miss, reads DB and populates Redis with TTL. On updates, write to DB first and DELETE (invalidate) the cache key rather than racing to overwrite it.',
              activeNodeIds: ['redis'],
              highlightMetricNote: 'At 95% hit rate, Redis shields your DB from 95% of read QPS!',
            },
            {
              title: '4. Defeating Cache Stampede & Penetration',
              summary: 'When a viral key expires, 10,000 requests hit the DB simultaneously (Cache Stampede). Mitigate with single-flight mutex locks, probabilistic early refresh, and randomized TTL jitter. Cache empty results briefly (or use a Bloom Filter) against non-existent key floods (Cache Penetration).',
              activeNodeIds: ['redis', 'db'],
              highlightMetricNote: 'Mentioning Cache Stampede + TTL jitter immediately impresses senior interviewers.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Cache Invalidation & The Three Failure Modes',
            body: 'Cache Stampede (Thundering Herd): one hot key expires and thousands of misses hammer the DB—fix with single-flight locking. Cache Avalanche: millions of keys expire at the exact same second—fix with random TTL jitter (±10%). Cache Penetration: attackers query non-existent IDs that miss cache every time—fix with Bloom Filters or short negative caching.',
            keyTakeaway: 'Knowing Stampede vs. Avalanche vs. Penetration covers 90% of caching follow-up questions.',
          },
          {
            heading: 'Read Replicas & Replication Lag',
            body: 'Scaling read-heavy SQL starts with asynchronous Read Replicas. Beware Read-After-Write inconsistency (user updates profile, refreshes, and hits a lagging replica showing old data)—fix by routing a user’s own reads to Primary for a few seconds after a write.',
            keyTakeaway: 'Always address replication lag whenever proposing Read Replicas.',
          },
        ],
        comparisonTitle: 'Caching Pattern Trade-offs',
        comparisonHeaders: ['Best Fit', 'Trade-off', 'Interview Rule'],
        comparisonRows: [
          { dimension: 'Cache-Aside (Lazy)', optionA: 'General read-heavy apps', optionB: 'First request pays cache-miss penalty; brief staleness possible', interviewRule: 'Most common production Redis pattern.' },
          { dimension: 'Write-Through', optionA: 'Strong read-after-write consistency', optionB: 'Higher write latency + caches rarely-read keys', interviewRule: 'Pair with LRU eviction to bound RAM.' },
          { dimension: 'Write-Back (Behind)', optionA: 'Extreme write throughput (view counters, IoT)', optionB: 'Risk of data loss if cache node crashes before DB flush', interviewRule: 'Only when minor loss is acceptable or WAL-backed.' },
        ],
        codeBlueprint: {
          title: 'Cache-Aside with Randomized TTL Jitter (TypeScript)',
          language: 'typescript',
          snippet: `async function getProduct(id: string) {
  const key = \`product:\${id}\`;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  const row = await db.products.findUnique({ where: { id } });
  const ttlSeconds = 300 + Math.floor(Math.random() * 60); // Jitter prevents avalanche
  await redis.set(key, JSON.stringify(row ?? null), 'EX', row ? ttlSeconds : 30);
  return row;
}`,
          explanation: 'Adds random 0–60s jitter to prevent synchronized mass expiration, and briefly caches null misses (30s) to mitigate cache penetration.',
        },
        pitfalls: [
          'Proposing Redis without setting an eviction policy (allkeys-lru) and TTL—causing Redis OOM crashes.',
          'Forgetting Read-After-Write lag when introducing async database read replicas.',
        ],
        quiz: [
          {
            id: 'sd-c1-q1',
            domainSlug: 'system-design',
            chapterId: 'caching-load-balancing',
            difficulty: 'Applied',
            prompt: 'A viral celebrity profile key expires in Redis, causing 15,000 simultaneous requests to miss cache and crash PostgreSQL. What is this failure and its fix?',
            options: [
              'SQL Injection; fix with prepared statements',
              'Cache Stampede (Thundering Herd); fix with single-flight locking / request coalescing or probabilistic early refresh',
              'Split-Brain; fix with Raft',
              'N+1 problem; fix with JOIN FETCH',
            ],
            correctIndex: 1,
            rationale: 'Single-flight locking allows only ONE request to recompute and repopulate Redis while others wait briefly.',
          },
          {
            id: 'sd-c1-q2',
            domainSlug: 'system-design',
            chapterId: 'caching-load-balancing',
            difficulty: 'Foundational',
            prompt: 'Why add random jitter (e.g., 300 + random(0..60) seconds) to Redis cache TTLs loaded during batch warmups?',
            options: [
              'To encrypt Redis values',
              'To prevent Cache Avalanche where millions of keys expire at the exact same second and spike DB load',
              'To make LRU eviction deterministic',
              'To reduce JSON payload size',
            ],
            correctIndex: 1,
            rationale: 'Staggering expiration smooths DB refill traffic evenly over time.',
          },
          {
            id: 'sd-c1-q3',
            domainSlug: 'system-design',
            chapterId: 'caching-load-balancing',
            difficulty: 'Applied',
            prompt: 'A user updates their bio (written to Primary DB), refreshes immediately, and still sees their old bio from a Read Replica. How do you fix this cleanly?',
            options: [
              'Remove all Read Replicas permanently',
              'Route the author’s own reads to Primary for a short window after writing (Read-Your-Own-Writes consistency)',
              'Disable browser caching only',
              'Switch Primary to UDP',
            ],
            correctIndex: 1,
            rationale: 'Sticky-to-primary on recent writes preserves read-replica scalability for everyone else while keeping UX consistent.',
          },
          {
            id: 'sd-c1-q4',
            domainSlug: 'system-design',
            chapterId: 'caching-load-balancing',
            difficulty: 'Applied',
            prompt: 'Attackers flood /products/random-fake-id-999 with non-existent IDs that miss Redis every single time and hit your DB. What mitigates Cache Penetration?',
            options: [
              'Increase Redis RAM to 1 TB',
              'Place a Bloom Filter in front of cache/DB (and/or cache short-TTL negative null markers)',
              'Switch from LRU to FIFO',
              'Enable Gzip compression',
            ],
            correctIndex: 1,
            rationale: 'A Bloom Filter rejects definitely-absent keys in O(1) memory without touching the database.',
          },
        ],
        vivaPrompts: [
          {
            id: 'sd-c1-v1',
            question: 'When updating a record under Cache-Aside, why is it safer to DELETE the cache key than to SET the new value in cache?',
            modelAnswer:
              'Under concurrent updates, Thread A and Thread B can write to the DB in order A -> B, but finish their Redis SET calls out of order B -> A—leaving stale data A stuck in Redis until TTL expires. Invalidating (deleting) the key after the DB commit ensures the next read fetches the fresh authoritative state cleanly.',
            likelyFollowUp: 'Can a concurrent read-miss + write still race with delete, and how do you handle it?',
          },
          {
            id: 'sd-c1-v2',
            question: 'How do you perform back-of-the-envelope capacity estimation quickly in a System Design interview?',
            modelAnswer:
              'Memorize 4 anchor numbers: 1 day ≈ 100k seconds (86,400), so 100M daily requests ≈ 1,000 average QPS and ~3,000–5,000 peak QPS. 1 KB per row × 100M rows = 100 GB storage. A tuned single Postgres node comfortably handles ~5–10k QPS; Redis handles ~100k+ QPS per node. Keep estimates rounded and tie them directly to architecture choices.',
            likelyFollowUp: 'At what scale do you actually need database sharding instead of vertical scaling + read replicas?',
          },
        ],
      },
      {
        id: 'databases-cap-sharding',
        number: '02',
        title: 'SQL vs. NoSQL, CAP Theorem, Sharding & Consistent Hashing',
        estimatedMinutes: 70,
        mentalModel:
          'Choose SQL when relational integrity and ACID transactions dominate; choose NoSQL when massive horizontal write scale or flexible access patterns dominate. When sharding, Consistent Hashing with Virtual Nodes minimizes data movement.',
        interviewerFocus:
          'CAP & PACELC theorem, SQL vs. Document vs. Wide-Column vs. Key-Value, Consistent Hashing ring + virtual nodes, and picking a shard key without hot spots.',
        diagram: {
          id: 'sd-cap-sharding',
          title: 'Consistent Hashing Ring & CAP Partition Trade-off',
          subtitle: 'Scale active shards and compare Naive hash(k)%N modulo reshuffling against a Consistent Hash Ring.',
          modes: [
            { label: 'Modulo hash(k) % N (AP)', description: 'Adding 1 shard invalidates/moves ~80–90% of all keys across nodes.' },
            { label: 'Consistent Hash Ring (CP)', description: 'Virtual nodes on a 0..2³² ring move only ~1/N keys when scaling.' },
          ],
          slider: { label: 'Active cluster shards', unit: 'shards', min: 3, max: 16, step: 1, defaultValue: 8 },
          nodes: [
            { id: 'router', label: 'Shard Router', sublabel: 'Hash Ring Lookup', x: 24, y: 120, width: 132, height: 74, kind: 'service' },
            { id: 's1', label: 'Shard A (VNodes)', sublabel: 'Quorum W+R > N', x: 192, y: 74, width: 142, height: 64, kind: 'compute' },
            { id: 's2', label: 'Shard B (VNodes)', sublabel: 'Async / Sync Repl', x: 192, y: 176, width: 142, height: 64, kind: 'compute' },
            { id: 'coord', label: 'Consensus / Raft', sublabel: 'Leader Election', x: 374, y: 120, width: 136, height: 74, kind: 'security' },
            { id: 'store', label: 'LSM / B-Tree Disk', sublabel: 'WAL + Compaction', x: 540, y: 120, width: 120, height: 74, kind: 'data' },
          ],
          edges: [
            { id: 'ch1', from: 'router', to: 's1', label: 'Clockwise ring', activeInSteps: [0, 1] },
            { id: 'ch2', from: 'router', to: 's2', label: '1/N rebalance', activeInSteps: [1, 2] },
            { id: 'ch3', from: 's1', to: 'coord', label: 'Quorum ack', activeInSteps: [2, 3] },
            { id: 'ch4', from: 'coord', to: 'store', label: 'Durable WAL', activeInSteps: [3] },
          ],
          steps: [
            {
              title: '1. Why Naive Modulo Sharding Fails',
              summary: 'With shard = hash(key) % N, adding 1 node changes N -> N+1, remapping almost every key in the cluster and triggering catastrophic cache misses or TB-scale migrations.',
              activeNodeIds: ['router'],
              highlightMetricNote: 'Consistent Hashing places both servers and keys on a circular ring.',
            },
            {
              title: '2. Consistent Hashing + Virtual Nodes',
              summary: 'Each key walks clockwise to the first server on the ring. Adding a node moves ONLY ~1/N keys from its immediate neighbor. Adding 100+ Virtual Nodes per physical server eliminates uneven ring slices.',
              activeNodeIds: ['router', 's1', 's2'],
              highlightMetricNote: 'Powers DynamoDB, Cassandra, Discord, and distributed Redis clusters.',
            },
            {
              title: '3. CAP Theorem & Quorum Math',
              summary: 'Network Partitions (P) are inevitable in distributed systems—so during a partition choose Consistency (reject writes/reads without quorum, e.g. payments) or Availability (accept writes and reconcile later, e.g. shopping cart/social likes).',
              activeNodeIds: ['coord'],
              highlightMetricNote: 'Strong Quorum formula: W + R > N (e.g., N=3, W=2, R=2 guarantees latest read).',
            },
            {
              title: '4. Storage Engines: B-Tree vs. LSM-Tree',
              summary: 'Relational DBs (Postgres/MySQL) use B-Trees (fast in-place reads/updates). Write-heavy NoSQL (Cassandra/RocksDB) use LSM-Trees (append to WAL + MemTable -> sorted SSTables) for blistering sequential writes.',
              activeNodeIds: ['store'],
              highlightMetricNote: 'Never shard prematurely—exhaust indexing, caching, and vertical scaling first.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Choosing the Right Database Family',
            body: 'Relational SQL (PostgreSQL) for structured schemas, joins, and ACID ledgers. Document (MongoDB) for nested evolving catalog objects. Key-Value (Redis/DynamoDB) for sub-ms session/profile lookups. Wide-Column (Cassandra) for massive append-heavy time-series/messaging writes.',
            keyTakeaway: 'Start with PostgreSQL by default unless specific scale/access requirements justify NoSQL.',
          },
          {
            heading: 'Avoiding Celebrity / Hot-Shard Keys',
            body: 'Sharding a social feed by user_id works evenly until a 100M-follower celebrity posts; sharding by monotonically increasing timestamp routes 100% of writes to the newest shard.',
            keyTakeaway: 'Pick high-cardinality, uniformly distributed shard keys aligned with your primary query pattern.',
          },
        ],
        comparisonTitle: 'Storage & Consistency Trade-offs',
        comparisonHeaders: ['Option A', 'Option B', 'Interview Rule'],
        comparisonRows: [
          { dimension: 'CAP during partition', optionA: 'CP (Bank ledger, inventory, locks)', optionB: 'AP (Social feed, likes, shopping cart)', interviewRule: 'You never sacrifice P in real distributed networks.' },
          { dimension: 'Storage engine', optionA: 'B-Tree (Read-optimized, ACID SQL)', optionB: 'LSM-Tree (Write-optimized, Cassandra/RocksDB)', interviewRule: 'LSM converts random writes into sequential disk appends.' },
          { dimension: 'Multi-shard joins', optionA: 'Expensive scatter-gather across network', optionB: 'Denormalize or co-locate by tenant/user shard key', interviewRule: 'Keep related entities on the same shard whenever possible.' },
        ],
        codeBlueprint: {
          title: 'Quorum Consistency Configuration (N=3, W=2, R=2)',
          language: 'text',
          snippet: `Replication Factor N = 3
Write Quorum      W = 2   (Must persist on 2 of 3 replicas)
Read Quorum       R = 2   (Must read from 2 of 3 replicas, pick highest version)

Check: W + R = 4 > N (3)  =>  Guaranteed overlap with latest write!`,
          explanation: 'Because any 2-node write set and 2-node read set in a 3-node group MUST intersect on at least 1 node, strong read consistency holds while tolerating 1 node failure.',
        },
        pitfalls: [
          'Saying "we will pick C and A and skip P"—network partitions ALWAYS happen in distributed systems, so the real choice is CP vs. AP.',
          'Proposing sharding on a 50 GB database that easily fits on one vertically scaled PostgreSQL server.',
        ],
        quiz: [
          {
            id: 'sd-c2-q1',
            domainSlug: 'system-design',
            chapterId: 'databases-cap-sharding',
            difficulty: 'Foundational',
            prompt: 'Why does Consistent Hashing add "Virtual Nodes" (multiple hash positions per physical server) on the hash ring?',
            options: [
              'To encrypt network traffic between shards',
              'To distribute key ranges evenly across physical nodes and prevent hot spots when nodes join or leave',
              'To replace SQL primary keys',
              'To eliminate replication completely',
            ],
            correctIndex: 1,
            rationale: 'With only 1 point per server on the ring, random hashing creates wildly uneven shard sizes; 100+ vnodes smooth variance dramatically.',
          },
          {
            id: 'sd-c2-q2',
            domainSlug: 'system-design',
            chapterId: 'databases-cap-sharding',
            difficulty: 'Foundational',
            prompt: 'In a distributed store with Replication Factor N = 3, which quorum setting guarantees strongly consistent reads while still surviving 1 node outage?',
            options: ['W = 1, R = 1', 'W = 2, R = 2 (since W + R > N)', 'W = 3, R = 3', 'W = 0, R = 1'],
            correctIndex: 1,
            rationale: 'W=2, R=2 satisfies W + R > 3 and still succeeds if 1 of the 3 replicas is down (unlike W=3 which breaks availability on 1 outage).',
          },
          {
            id: 'sd-c2-q3',
            domainSlug: 'system-design',
            chapterId: 'databases-cap-sharding',
            difficulty: 'Applied',
            prompt: 'Why do write-heavy databases like Cassandra and RocksDB use LSM-Trees instead of B-Trees?',
            options: [
              'LSM-Trees execute SQL joins faster',
              'LSM-Trees convert random writes into fast sequential appends (WAL + MemTable -> sorted SSTables)',
              'LSM-Trees require zero disk space',
              'B-Trees cannot store strings',
            ],
            correctIndex: 1,
            rationale: 'Appending sequentially avoids random disk page writes, giving LSM-Trees superior write throughput at the cost of background compaction.',
          },
          {
            id: 'sd-c2-q4',
            domainSlug: 'system-design',
            chapterId: 'databases-cap-sharding',
            difficulty: 'System Design',
            prompt: 'Why is sharding an ingestion database purely by current_date a dangerous shard key choice?',
            options: [
              'Dates cannot be hashed',
              '100% of live write traffic hits today’s single hot shard while older shards sit idle',
              'It disables B-Tree indexes',
              'It prevents SQL backups',
            ],
            correctIndex: 1,
            rationale: 'Monotonic time keys create extreme write hotspots on the newest partition; shard by a high-cardinality hash key instead.',
          },
        ],
        vivaPrompts: [
          {
            id: 'sd-c2-v1',
            question: 'How would you explain the CAP theorem accurately without falling into the "pick 2 of 3" trap?',
            modelAnswer:
              'In any multi-node network, partitions (dropped packets or split links) are unavoidable. So CAP really says: *when a network partition occurs*, you must choose between Consistency (rejecting requests rather than returning stale data—like a bank ledger) and Availability (serving every non-failing node even if replicas diverge temporarily—like a social feed). PACELC extends this by noting even without partitions, there is a Latency vs. Consistency trade-off.',
            likelyFollowUp: 'What is Split-Brain and how do Raft/Paxos quorums prevent it?',
          },
          {
            id: 'sd-c2-v2',
            question: 'When should a team actually shard PostgreSQL, and what breaks once you shard?',
            modelAnswer:
              'Only shard after exhausting proper indexing, query tuning, caching, read replicas, and vertical scaling—typically when single-node write throughput or multi-terabyte storage hits hardware ceilings. Sharding breaks cross-shard SQL JOINs, cross-shard ACID transactions (requiring 2PC or Sagas), and complicates schema migrations and rebalancing.',
            likelyFollowUp: 'How does the Saga pattern replace distributed ACID transactions across microservices?',
          },
        ],
      },
      {
        id: 'rate-limiting-async-ha',
        number: '03',
        title: 'Rate Limiting, Message Queues, Circuit Breakers & High Availability',
        estimatedMinutes: 70,
        mentalModel:
          'Resilient distributed systems shed excess load gracefully at the edge (Token Bucket rate limiters), decouple spiky work via async queues, and prevent cascading outages with Timeouts, Retries with Jitter, and Circuit Breakers.',
        interviewerFocus:
          'Design a distributed Rate Limiter (Token Bucket vs. Sliding Window + Redis Lua), Circuit Breaker states, Exponential Backoff with Jitter, and the Transactional Outbox pattern.',
        diagram: {
          id: 'sd-rate-limiter',
          title: 'Distributed Rate Limiter & Circuit Breaker Flow',
          subtitle: 'Increase burst traffic req/s and toggle Sliding Window vs. Token Bucket to inspect HTTP 429 load shedding.',
          modes: [
            { label: 'Sliding Window (400/s)', description: 'Eliminates edge-of-minute 2× burst spikes cleanly.' },
            { label: 'Token Bucket (600/s)', description: 'Allows controlled short bursts while enforcing average steady rate.' },
          ],
          slider: { label: 'Incoming burst traffic', unit: 'req/s', min: 100, max: 950, step: 50, defaultValue: 450 },
          nodes: [
            { id: 'gw', label: 'API Gateway', sublabel: '429 + Retry-After', x: 24, y: 120, width: 132, height: 74, kind: 'security' },
            { id: 'redis', label: 'Redis Lua Script', sublabel: 'Atomic token refill', x: 192, y: 120, width: 140, height: 74, kind: 'compute' },
            { id: 'queue', label: 'Async Queue', sublabel: 'Load leveling + DLQ', x: 368, y: 120, width: 136, height: 74, kind: 'data' },
            { id: 'cb', label: 'Circuit Breaker', sublabel: 'Closed / Open / Half', x: 536, y: 120, width: 124, height: 74, kind: 'service' },
          ],
          edges: [
            { id: 'rl1', from: 'gw', to: 'redis', label: 'Atomic check', activeInSteps: [0, 1] },
            { id: 'rl2', from: 'gw', to: 'queue', label: '202 Accepted', activeInSteps: [1, 2] },
            { id: 'rl3', from: 'queue', to: 'cb', label: 'Protected call', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Edge Rate Limiting (HTTP 429)',
              summary: 'Throttle abusive clients or sudden bursts at the API Gateway before requests consume app threads or database connections. Return 429 Too Many Requests + Retry-After + X-RateLimit-Remaining.',
              activeNodeIds: ['gw'],
              highlightMetricNote: 'Always pick Token Bucket or Sliding Window Counter over naive Fixed Window.',
            },
            {
              title: '2. Atomic Distributed Counters (Redis Lua)',
              summary: 'Reading and decrementing a counter across multiple gateways in separate calls causes race conditions! Execute check-and-decrement atomically inside a single-threaded Redis Lua script.',
              activeNodeIds: ['gw', 'redis'],
              highlightMetricNote: 'Fail-open vs. fail-closed: decide what happens if Redis itself blips.',
            },
            {
              title: '3. Async Queue Load Leveling',
              summary: 'For non-blocking work (emails, video processing, webhook fanout), enqueue immediately and return 202 Accepted so workers drain spikes smoothly at steady DB capacity.',
              activeNodeIds: ['queue'],
              highlightMetricNote: 'Use Transactional Outbox to publish events reliably alongside SQL commits.',
            },
            {
              title: '4. Circuit Breaker & Backoff with Jitter',
              summary: 'When a downstream service fails repeatedly, the Circuit Breaker trips OPEN to fail fast (protecting caller thread pools), then probes in HALF-OPEN. Retries MUST use Exponential Backoff + Random Jitter to avoid synchronized retry storms.',
              activeNodeIds: ['cb'],
              highlightMetricNote: 'Plain retries without jitter multiply outage traffic into a Retry Storm!',
            },
          ],
        },
        concepts: [
          {
            heading: 'Why Naive Fixed-Window Rate Limiters Fail',
            body: 'If your limit is 100 req/min and a client sends 100 requests at 00:59 and 100 more at 01:01, a Fixed Window allows 200 requests in 2 seconds (2× burst!). Token Bucket and Sliding Window Counter eliminate boundary bursts.',
            keyTakeaway: 'Knowing the boundary-burst flaw is the #1 test in "Design a Rate Limiter" interviews.',
          },
          {
            heading: 'Exponential Backoff + Jitter & Circuit Breakers',
            body: 'If 10,000 clients retry at exactly 1s, 2s, 4s after a blip, synchronized waves hammer the recovering server back down (Retry Storm). Adding random Jitter spreads retries smoothly, while a Circuit Breaker (Closed -> Open -> Half-Open) stops calling dead dependencies until they heal.',
            keyTakeaway: 'Always combine Timeouts + Bounded Retries with Jitter + Circuit Breakers + Bulkheads.',
          },
        ],
        comparisonTitle: 'Rate Limiting Algorithms',
        comparisonHeaders: ['Burst Handling', 'Memory / Precision', 'When to Pick'],
        comparisonRows: [
          { dimension: 'Token Bucket', optionA: 'Allows configured burst up to bucket size', optionB: 'Tiny O(1) memory (tokens + timestamp)', interviewRule: 'Top choice for public APIs (Stripe/AWS style).' },
          { dimension: 'Leaky Bucket', optionA: 'Smooths output to strict constant drip rate', optionB: 'FIFO queue; drops overflow', interviewRule: 'Best when downstream needs uniform steady rate.' },
          { dimension: 'Sliding Window Counter', optionA: 'Prevents boundary 2× spikes via weighted overlap', optionB: 'O(1) memory (2 adjacent counters)', interviewRule: 'Best memory-efficient accurate approximation.' },
        ],
        codeBlueprint: {
          title: 'Atomic Token Bucket Check (Redis Lua Pattern)',
          language: 'lua',
          snippet: `-- Executed atomically on Redis (no GET/SET race conditions)
local tokens = tonumber(redis.call("HGET", KEYS[1], "tokens")) or tonumber(ARGV[1])
local last_ts = tonumber(redis.call("HGET", KEYS[1], "ts")) or tonumber(ARGV[3])
local refill = math.floor((tonumber(ARGV[3]) - last_ts) * tonumber(ARGV[2]))
tokens = math.min(tonumber(ARGV[1]), tokens + refill)
if tokens < 1 then return 0 end
redis.call("HSET", KEYS[1], "tokens", tokens - 1, "ts", ARGV[3])
return 1`,
          explanation: 'Running refill and decrement inside one Redis Lua script guarantees atomic accuracy across dozens of API gateway instances.',
        },
        pitfalls: [
          'Implementing distributed rate limiting with separate redis.get() then redis.set() calls (broken under concurrent race conditions).',
          'Retrying non-idempotent POST requests without an Idempotency-Key or retrying indefinitely without jitter.',
        ],
        quiz: [
          {
            id: 'sd-c3-q1',
            domainSlug: 'system-design',
            chapterId: 'rate-limiting-async-ha',
            difficulty: 'Foundational',
            prompt: 'Why is a naive Fixed-Window rate limiter (100 req/min) vulnerable to short traffic spikes?',
            options: [
              'It requires O(N) memory per request',
              'A client can send 100 requests at second 59 and 100 at second 61, pushing 2× the limit in 2 seconds across the window boundary',
              'It blocks all HTTP GET requests',
              'It cannot run in Redis',
            ],
            correctIndex: 1,
            rationale: 'Boundary bursts defeat fixed windows; Token Bucket or Sliding Window Counter prevents this.',
          },
          {
            id: 'sd-c3-q2',
            domainSlug: 'system-design',
            chapterId: 'rate-limiting-async-ha',
            difficulty: 'Applied',
            prompt: 'Why must distributed Redis rate limiters use a Lua script (or atomic INCR/EXPIRE) instead of separate GET and SET calls?',
            options: [
              'Lua compresses integers better',
              'Separate GET + SET across multiple API gateways creates race conditions where concurrent requests read the same stale count and bypass limits',
              'Redis forbids SET after GET',
              'Lua runs on client browsers',
            ],
            correctIndex: 1,
            rationale: 'Redis executes Lua scripts atomically on its single command thread, eliminating read-modify-write races.',
          },
          {
            id: 'sd-c3-q3',
            domainSlug: 'system-design',
            chapterId: 'rate-limiting-async-ha',
            difficulty: 'Applied',
            prompt: 'Why add random Jitter to Exponential Backoff when retrying failed microservice calls?',
            options: [
              'To encrypt failed payloads',
              'To prevent thousands of clients from retrying in lockstep waves that knock a recovering server back offline (Retry Storm)',
              'To skip Circuit Breakers',
              'To bypass TCP congestion control',
            ],
            correctIndex: 1,
            rationale: 'Jitter desynchronizes retries across time, giving struggling downstream services room to recover.',
          },
          {
            id: 'sd-c3-q4',
            domainSlug: 'system-design',
            chapterId: 'rate-limiting-async-ha',
            difficulty: 'System Design',
            prompt: 'What are the three states of a Circuit Breaker protecting a downstream dependency?',
            options: [
              'Idle, Busy, Dead',
              'Closed (normal), Open (fail-fast without calling downstream), and Half-Open (send limited probe requests to test recovery)',
              'Sync, Async, Cached',
              'Primary, Standby, Read-Only',
            ],
            correctIndex: 1,
            rationale: 'Tripping Open protects caller thread pools from hanging on a broken dependency, while Half-Open safely restores traffic.',
          },
        ],
        vivaPrompts: [
          {
            id: 'sd-c3-v1',
            question: 'How does the Transactional Outbox pattern solve the "dual-write problem" between PostgreSQL and Kafka?',
            modelAnswer:
              'If a service writes an order to Postgres and then calls Kafka separately, a crash between the two leaves the DB committed with no Kafka event (or vice versa). With Transactional Outbox, you insert the order AND an outbox_events row in the exact same ACID Postgres transaction. A background relay (or Debezium CDC) reliably tails the outbox table and publishes to Kafka with at-least-once delivery.',
            likelyFollowUp: 'Since the relay is at-least-once, what must downstream Kafka consumers guarantee?',
          },
          {
            id: 'sd-c3-v2',
            question: 'Walk through the high-level 4-step framework you use to crush any 45-minute System Design interview.',
            modelAnswer:
              'First (5 min): clarify functional & non-functional requirements (scale, latency, consistency vs. availability) and run quick capacity math. Second (10 min): define core APIs and data schema. Third (15 min): draw the high-level architecture (CDN, LB, stateless services, Redis, DB, async queues). Fourth (15 min): deep-dive bottlenecks—sharding, hot keys, rate limiting, failure recovery, and observability.',
            likelyFollowUp: 'How do you handle a celebrity hot-key problem in a social media feed?',
          },
        ],
      },
    ],
  },
];
