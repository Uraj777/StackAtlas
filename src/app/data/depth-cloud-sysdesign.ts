import { ChapterDepthPack } from '../core/models';

export const DEPTH_CLOUD_SYSDESIGN: Record<string, ChapterDepthPack> = {
  'cloud-devops/docker-kubernetes': {
    plainEnglishGuide: {
      whyItMatters:
        'Cloud, DevOps, and Backend interviews routinely ask: "What is the difference between a Docker container and a Virtual Machine?", "How does Kubernetes heal crashed pods?", and "Why is my pod stuck in CrashLoopBackOff?" Mastering these fundamentals makes modern deployment crystal clear.',
      everydayAnalogyTitle: 'Shipping Containers vs. Entire Separate Houses',
      everydayAnalogy:
        'A Virtual Machine (VM) builds a whole separate house with its own plumbing, roof, and full Guest OS (gigabytes of RAM, minutes to boot). A Docker Container is like an apartment inside one shared building: every container shares the host Linux kernel while keeping its own locked room (Linux Namespaces) and its own electricity meter (cgroups CPU/RAM limits)—booting in under 1 second! Kubernetes is the automated building manager making sure 3 apartments stay running 24/7.',
      glossary: [
        { term: 'Docker Image vs. Container', plainMeaning: 'An Image is a read-only blueprint (layered filesystem + app code); a Container is a live running process created from that image.' },
        { term: 'Namespaces & cgroups', plainMeaning: 'Linux kernel features powering Docker: Namespaces isolate what a container sees (PIDs, network, files); cgroups cap how much CPU/RAM it can consume.' },
        { term: 'Kubernetes Pod', plainMeaning: 'The smallest deployable unit in Kubernetes—wraps 1 (or tightly coupled) container sharing one Pod IP and storage volumes.' },
        { term: 'Deployment & Service', plainMeaning: 'Deployment ensures N healthy Pod replicas stay running; Service gives those changing Pods one permanent internal DNS name & virtual IP.' },
        { term: 'Readiness vs. Liveness Probe', plainMeaning: 'Readiness asks "Can this Pod receive user traffic right now?"; Liveness asks "Is this process frozen/deadlocked so K8s should kill and restart it?"' },
      ],
    },
    conceptVisual: {
      kind: 'k8s-anatomy',
      title: 'Kubernetes Traffic Flow — Ingress → ClusterIP Service → Ready Pods',
      caption: 'See why clients NEVER hardcode ephemeral Pod IPs and how Readiness Probes stop half-booted Pods from receiving live user traffic.',
      keyTakeawayCallout: 'Never make a Liveness Probe depend on an external database! If Postgres hiccups for 5 seconds, a bad Liveness check causes Kubernetes to restart ALL your pods simultaneously in a crash storm.',
    },
    deepConcepts: [
      {
        heading: 'How Docker Layers & Multi-Stage Builds Make Images 10× Smaller & Safer',
        body: 'Freshers often build 1.2 GB Node/Java Docker images containing build compilers, source code, and root privileges. Interviewers love candidates who write clean multi-stage Dockerfiles.',
        steps: [
          'Layer Caching: Every Dockerfile line (FROM, COPY, RUN) creates a cached layer. Put rarely-changing lines FIRST (COPY package.json && RUN npm ci) and frequently-changing lines LAST (COPY . .) so builds take 3 seconds instead of 4 minutes!',
          'Multi-Stage Build: Stage 1 ("builder") uses a full JDK/Node SDK image to compile your app; Stage 2 ("runtime") copies ONLY the compiled JAR/dist folder into a tiny slim/distroless image (~80 MB instead of 1 GB) with zero shell/curl tools for hackers!',
          'Security: Always add USER nonroot (never run containers as root UID 0) and NEVER bake .env secrets into Docker images—inject them at runtime via K8s Secrets or KMS.',
        ],
        realWorldExample: 'Switching a Java Spring Boot Dockerfile from a single-stage maven image (920 MB) to a two-stage eclipse-temurin:21-jre-alpine build dropped image size to 165 MB and sped up Kubernetes autoscaling by 5×.',
        keyTakeaway: 'Order Dockerfile commands from least-changed to most-changed, use Multi-Stage builds, and run as a non-root user.',
      },
      {
        heading: 'Kubernetes Architecture: Control Plane vs. Worker Nodes (Plain English)',
        body: 'Kubernetes follows a simple declarative loop: you declare the desired state in YAML ("Run 3 replicas of orders-api:v2"), and K8s continuously reconciles reality to match it.',
        steps: [
          'Control Plane (The Brain): API Server (receives kubectl/YAML), etcd (distributed database storing cluster state), Scheduler (picks which node has free CPU/RAM for a new Pod), and Controller Manager (replaces dead pods automatically).',
          'Worker Nodes (The Muscle): kubelet (node agent starting containers via containerd) and kube-proxy (wires Service IP networking rules).',
          'HPA (Horizontal Pod Autoscaler): Automatically adds or removes Pod replicas (e.g., 2 → 10 pods) whenever CPU or custom requests-per-second crosses your threshold.',
        ],
        realWorldExample: 'If Worker Node #2 suddenly loses power, the Controller Manager detects missing heartbeats and the Scheduler automatically launches replacement Pods on healthy Worker Nodes #1 and #3.',
        keyTakeaway: 'Kubernetes is a self-healing Reconciliation Loop: Desired State (YAML in etcd) vs. Actual State (Pods on Nodes).',
      },
      {
        heading: 'Debugging Pods Like a Production SRE (Pending vs. CrashLoopBackOff vs. OOMKilled)',
        body: 'This is the #1 practical Kubernetes fresher question! Memorize the exact command and meaning for each pod failure state:',
        steps: [
          'Pending: Pod was NEVER even scheduled onto a node. Run kubectl describe pod — usually insufficient cluster CPU/RAM requests, unsatisfied node taints/affinity, or unbound storage PVC.',
          'ImagePullBackOff: Kubelet cannot download your Docker image — check image tag typo or missing private registry imagePullSecrets.',
          'CrashLoopBackOff + Exit Code 137: Container exceeded its memory limit and Linux OOM-Killer killed it (SIGKILL = 128 + 9 = 137!). Raise memory limit or fix app memory leak.',
          'CrashLoopBackOff + Exit Code 1: App crashed on startup (missing env var, wrong DB password) — run kubectl logs <pod> --previous to read the exact stack trace from the crashed run!',
        ],
        realWorldExample: 'Exit Code 137 immediately tells an SRE "Out Of Memory Kill" before even opening Grafana dashboards!',
        keyTakeaway: 'Pending → kubectl describe pod; CrashLoopBackOff → kubectl logs --previous + check Exit Code (137 = OOMKilled).',
      },
    ],
    workedExample: {
      title: 'Diagnosing a Kubernetes Production Outage Step-by-Step',
      scenario: 'Interviewer says: "You deployed a new version of payment-api to Kubernetes. kubectl get pods shows 2 pods in CrashLoopBackOff (Exit Code 137) and 1 pod stuck in Pending. Walk me through your exact diagnosis and fix."',
      steps: [
        { stepTitle: 'Step 1: Fix CrashLoopBackOff (Exit Code 137)', detail: 'Exit Code 137 means Linux OOMKilled the container for crossing its memory limit. Inspect kubectl describe pod and memory metrics, check if JVM -XX:MaxRAMPercentage or Node heap exceeds the K8s memory limit, fix any leak or raise limits.memory.' },
        { stepTitle: 'Step 2: Fix the Pending Pod', detail: 'Run kubectl describe pod <pending-pod> and read the bottom Events table—likely "0/3 nodes are available: Insufficient memory" because requests.memory was set too high or the cluster needs Cluster Autoscaler to add a node.' },
        { stepTitle: 'Step 3: Prevent Repeat Incidents', detail: 'Set realistic requests (guaranteed scheduling floor) and limits (hard ceiling), add Readiness Probes so traffic only hits healthy pods, and set PodDisruptionBudget (minAvailable: 1).' },
      ],
      finalAnswer: 'Exit 137 = OOMKilled (tune app heap / K8s memory limit); Pending = scheduling constraint (check describe events for CPU/RAM capacity or taints).',
    },
    extraPitfalls: [
      'Confusing Docker containers with Virtual Machines—containers share the host OS kernel (no separate guest OS per container!).',
      'Setting CPU limits too aggressively on bursty latency-sensitive services, causing invisible Linux CFS CPU throttling spikes even when the node has spare CPU.',
    ],
    extraQuiz: [
      {
        id: 'cld-c1-q5',
        domainSlug: 'cloud-devops',
        chapterId: 'docker-kubernetes',
        difficulty: 'Foundational',
        prompt: 'What is the fundamental architectural difference between a Docker Container and a Virtual Machine (VM)?',
        options: [
          'Docker containers cannot run Linux binaries',
          'Each VM runs a full separate Guest OS on a hypervisor, whereas containers share the host OS kernel using Linux Namespaces and cgroups',
          'VMs start in 50 milliseconds while containers take 5 minutes',
          'Containers cannot connect to networks',
        ],
        correctIndex: 1,
        rationale: 'Sharing the host kernel makes containers megabytes small and millisecond fast while keeping process/file/resource isolation.',
      },
      {
        id: 'cld-c1-q6',
        domainSlug: 'cloud-devops',
        chapterId: 'docker-kubernetes',
        difficulty: 'Applied',
        prompt: 'Which Kubernetes Service type exposes an internal backend microservice ONLY inside the cluster (invisible from the public internet)?',
        options: [
          'LoadBalancer',
          'ClusterIP (the default internal virtual IP)',
          'NodePort on port 80',
          'ExternalDNS',
        ],
        correctIndex: 1,
        rationale: 'ClusterIP gives pods a stable internal DNS name and virtual IP reachable only inside the cluster; external traffic enters via an Ingress or LoadBalancer.',
      },
      {
        id: 'cld-c1-q7',
        domainSlug: 'cloud-devops',
        chapterId: 'docker-kubernetes',
        difficulty: 'Applied',
        prompt: 'Which Kubernetes workload resource should you choose for a clustered database or Kafka broker that needs stable network identities (pod-0, pod-1) and dedicated persistent disks?',
        options: [
          'Stateless Deployment',
          'StatefulSet (with volumeClaimTemplates)',
          'ConfigMap',
          'CronJob',
        ],
        correctIndex: 1,
        rationale: 'StatefulSets provide predictable ordinal hostnames, ordered startup/scaling, and stable per-pod PersistentVolumeClaims.',
      },
    ],
    extraViva: [
      {
        id: 'cld-c1-v3',
        question: 'Explain the difference between a Kubernetes Deployment, Service, and Ingress in simple terms.',
        modelAnswer:
          'A Deployment manages stateless Pod replicas and handles rolling updates and self-healing when pods crash. Because Pod IPs change every time a pod restarts, a Service gives those pods one permanent internal DNS name and load-balances across healthy ready pods. An Ingress sits at the cluster edge to terminate HTTPS TLS and route external URLs like /api or /web to the right internal Services.',
        likelyFollowUp: 'What is the difference between ClusterIP, NodePort, and LoadBalancer Service types?',
      },
      {
        id: 'cld-c1-v4',
        question: 'Why are Multi-Stage Dockerfiles considered a best practice for both speed and security?',
        modelAnswer:
          'A Multi-Stage Dockerfile compiles code in a heavy SDK builder stage (with Maven/npm/gcc) and copies ONLY the final compiled binary into a minimal runtime stage (like distroless or alpine). That shrinks image sizes by 70–90% for faster scaling AND removes compilers, shells, and package managers so attackers have almost zero tools if they ever compromise the container.',
        likelyFollowUp: 'Why should you never store database passwords inside a Dockerfile ENV line?',
      },
      {
        id: 'cld-c1-v5',
        question: 'What is the difference between ConfigMap and Secret in Kubernetes—and are K8s Secrets encrypted automatically?',
        modelAnswer:
          'ConfigMaps store non-sensitive configuration like feature flags or API URLs, while Secrets hold passwords, TLS certs, and API keys. Crucial catch: Kubernetes Secrets are ONLY Base64-encoded by default—not encrypted—unless you enable Encryption at Rest for etcd and ideally sync them from AWS Secrets Manager, GCP Secret Manager, or HashiCorp Vault!',
        likelyFollowUp: 'How do pods get updated when a secret rotates?',
      },
    ],
    flashcards: [
      { id: 'cld-c1-f1', front: 'Two Linux kernel primitives powering Docker?', back: 'Namespaces (isolation of PID/net/fs) + cgroups (CPU & RAM limits).', interviewTip: 'Containers share the host Linux kernel.' },
      { id: 'cld-c1-f2', front: 'Kubernetes Exit Code 137 means what?', back: 'OOMKilled (SIGKILL) — container exceeded its memory limit!', interviewTip: 'Debug with kubectl describe pod & check limits.memory.' },
      { id: 'cld-c1-f3', front: 'Readiness vs. Liveness Probe?', back: 'Readiness removes pod from Service traffic; Liveness kills & restarts the container.', interviewTip: 'Never check external DB inside a Liveness probe!' },
      { id: 'cld-c1-f4', front: 'Deployment vs. StatefulSet?', back: 'Deployment = interchangeable stateless web pods. StatefulSet = stable pod-0/pod-1 identities + dedicated PVCs (DBs/Kafka).', interviewTip: 'Use DaemonSet for 1 agent per node (logs/metrics).' },
      { id: 'cld-c1-f5', front: 'Are Kubernetes Secrets encrypted by default?', back: 'NO — Base64 encoded only unless etcd encryption-at-rest + external secret manager (Vault/KMS) is enabled!', interviewTip: 'Classic DevOps security trick question.' },
    ],
  },

  'cloud-devops/cicd-canary-iac': {
    plainEnglishGuide: {
      whyItMatters:
        'Companies want freshers who ship code safely without breaking production at 5 PM on a Friday! Understanding CI/CD pipelines, Rolling vs. Blue-Green vs. Canary deployments, Zero-Downtime Database Migrations, and Terraform IaC gives you massive DevOps credibility.',
      everydayAnalogyTitle: 'Testing a New Recipe on 1 Table Before Serving the Whole Wedding',
      everydayAnalogy:
        'Rolling out untested code to 100% of users at once is like changing the curry recipe for 500 wedding guests without tasting it! A Canary Deployment serves the new recipe to just 5% of guests (1 table) first, monitors automated taste feedback (error rate & p99 latency), and either rolls back in 2 seconds or smoothly expands to 25% → 50% → 100%!',
      glossary: [
        { term: 'CI (Continuous Integration)', plainMeaning: 'Automatically building, linting, running unit/integration tests, and security-scanning every Pull Request before merge.' },
        { term: 'CD (Continuous Delivery / Deployment)', plainMeaning: 'Building an immutable versioned artifact ONCE and promoting that exact same SHA through Staging → Canary → Production.' },
        { term: 'Blue-Green Deployment', plainMeaning: 'Keeping two identical full environments (Blue=live v1, Green=new v2) and flipping Load Balancer traffic instantly with 1-second rollback.' },
        { term: 'Canary Deployment', plainMeaning: 'Routing a tiny fraction (1%–5%) of real traffic to v2, watching error/latency SLOs, and promoting gradually or auto-rolling back.' },
        { term: 'IaC (Terraform)', plainMeaning: 'Writing cloud infrastructure (VPCs, RDS, EKS, IAM) as version-controlled code in Git instead of clicking buttons manually in the AWS Console.' },
      ],
    },
    conceptVisual: {
      kind: 'canary-rollout',
      title: 'Progressive Canary Traffic Split — Minimizing Blast Radius to 5% With Auto-Rollback',
      caption: 'See how weighted load balancers safely validate v1.5 against live production traffic before promoting to 100% of users.',
      keyTakeawayCallout: 'Never rebuild a separate Docker image for Staging vs. Production—build ONE immutable image pinned by SHA digest and inject environment configs externally!',
    },
    deepConcepts: [
      {
        heading: 'How a Modern Production CI/CD Pipeline Works (Step-by-Step)',
        body: 'When you push a commit in a real engineering team, a disciplined pipeline protects production automatically:',
        steps: [
          '1. PR Checks (CI): Run formatter/linter, static type check, unit tests, and security scanners (SAST + dependency CVE check + secret leak scan so nobody commits AWS keys!).',
          '2. Build Once: Compile and build ONE immutable Docker image tagged with Git commit SHA (e.g., orders-api:sha-9f81c2, NEVER :latest!).',
          '3. Staging Verification: Deploy exact SHA to Staging and run automated smoke & API contract tests.',
          '4. Progressive Production Release (CD): Roll out via Canary (5% → 25% → 100%) with automated Prometheus/Datadog metric gates that abort and roll back if 5xx error rate rises.',
        ],
        realWorldExample: 'GitOps tools like ArgoCD continuously compare your Kubernetes cluster against your Git repo—if someone manually edits a live cluster setting, ArgoCD flags drift and restores the exact Git-approved state.',
        keyTakeaway: 'Build once, tag immutably with Git SHA, scan dependencies, and promote cleanly across environments.',
      },
      {
        heading: 'Zero-Downtime Database Migrations: The Expand-and-Contract Pattern',
        body: 'During a Rolling or Canary deploy, BOTH v1 and v2 app pods run at the EXACT SAME TIME sharing ONE database! Running a destructive ALTER TABLE RENAME COLUMN crashes every running v1 pod instantly.',
        steps: [
          'Phase 1 (Expand — Release 1): Add the NEW column (display_name) alongside the old column (full_name) as nullable—v1 keeps working untouched!',
          'Phase 2 (Dual-Write & Backfill — Release 2): Deploy code that writes to BOTH columns, backfill old historical rows in batches, then switch reads to display_name.',
          'Phase 3 (Contract — Release 3): Only AFTER 100% of v1 pods are gone and verified, safely drop the obsolete full_name column in a separate cleanup migration.',
        ],
        realWorldExample: 'Never run a blocking ALTER TABLE ADD COLUMN ... DEFAULT ... lock or CREATE INDEX without CONCURRENTLY on a 100M-row live PostgreSQL table—always use CREATE INDEX CONCURRENTLY so live checkout writes are never frozen!',
        keyTakeaway: 'Every database migration must stay backward-compatible with the currently running app version (Expand-and-Contract).',
      },
      {
        heading: 'Terraform Fundamentals: State Files, Locking & Preventing Infrastructure Drift',
        body: 'Why do teams use Terraform instead of manually clicking around AWS Console? Because clicking manually ("ClickOps") cannot be code-reviewed, reproduced for Disaster Recovery, or audited cleanly.',
        steps: [
          'Declarative Code (.tf): Describe what you want (VPC, 3 subnets, RDS instance). Run terraform plan in your PR to preview exact additions, modifications, and dangerous destroys BEFORE applying!',
          'Remote State (S3 / GCS): Terraform stores a JSON map linking your .tf code to real cloud resource IDs. NEVER commit terraform.tfstate to Git (it contains sensitive attributes!)—store it encrypted in remote object storage.',
          'State Locking (DynamoDB / native lock): Stops Alice and Bob from running terraform apply at the exact same second and corrupting cloud state.',
        ],
        realWorldExample: 'Terraform plan catching a subtle change that says "# aws_db_instance.main must be replaced (destroy & recreate)" in a PR review saves a company from accidentally deleting its production database!',
        keyTakeaway: 'Always store Terraform state remotely with encryption + locking, and review terraform plan in Pull Requests.',
      },
    ],
    workedExample: {
      title: 'Planning a Zero-Downtime Rename of a Live Database Column',
      scenario: 'Interviewer asks: "Your users table has 20 million rows and column `phone` must be renamed to `mobile_number` with ZERO downtime while serving 2,000 requests/sec. How do you deploy it?"',
      steps: [
        { stepTitle: 'Deploy 1 (Expand)', detail: 'Run migration adding nullable column mobile_number. Neither existing v1 code nor users experience any lock or error.' },
        { stepTitle: 'Deploy 2 (Dual-Write & Backfill)', detail: 'Deploy v2 code that writes to BOTH phone and mobile_number on every update/insert, and reads mobile_number ?? phone. Run a throttled background job backfilling historical rows in batches of 5,000.' },
        { stepTitle: 'Deploy 3 (Switch & Contract)', detail: 'Deploy v3 reading/writing strictly mobile_number. Once v2 is completely gone and rollback window passes, drop the old phone column cleanly in Deploy 4.' },
      ],
      finalAnswer: 'Use the 3-phase Expand-and-Contract pattern across backward-compatible deployments so v1 and v2 coexist safely without downtime.',
    },
    extraPitfalls: [
      'Using mutable :latest Docker tags in Kubernetes manifests—rollbacks become impossible because :latest keeps changing underneath you!',
      'Storing terraform.tfstate on a developer’s laptop or committing it into a Git repository.',
    ],
    extraQuiz: [
      {
        id: 'cld-c2-q5',
        domainSlug: 'cloud-devops',
        chapterId: 'cicd-canary-iac',
        difficulty: 'Foundational',
        prompt: 'An engineer manually opens a firewall port in the AWS Console instead of editing Terraform code. What happens during the next terraform plan?',
        options: [
          'Terraform deletes the entire AWS account',
          'Terraform detects Configuration Drift by comparing real cloud state against the .tf files and proposes reverting the manual rule back to the declared code',
          'Terraform silently rewrites your Git repository',
          'Nothing happens because Terraform ignores security groups',
        ],
        correctIndex: 1,
        rationale: 'Infrastructure as Code treats Git as the single source of truth; running terraform plan catches manual "ClickOps" drift before it causes security or reliability gaps.',
      },
      {
        id: 'cld-c2-q6',
        domainSlug: 'cloud-devops',
        chapterId: 'cicd-canary-iac',
        difficulty: 'Applied',
        prompt: 'Why should a CI/CD pipeline build ONE immutable container image and promote it from Staging to Production instead of rebuilding separately for Production?',
        options: [
          'Docker forbids building twice per day',
          'Rebuilding for Production could pull newer unverified dependencies or introduce differences, invalidating everything you just tested in Staging',
          'Staging does not support Docker',
          'It saves 100% of cloud billing',
        ],
        correctIndex: 1,
        rationale: 'The "Build Once, Deploy Anywhere" principle guarantees the exact tested binary SHA runs in production, differing only by external environment config.',
      },
      {
        id: 'cld-c2-q7',
        domainSlug: 'cloud-devops',
        chapterId: 'cicd-canary-iac',
        difficulty: 'Applied',
        prompt: 'Why should you use `CREATE INDEX CONCURRENTLY` when adding an index to a large live PostgreSQL table?',
        options: [
          'It skips creating the index on disk',
          'Standard CREATE INDEX locks out all INSERT/UPDATE/DELETE writes while scanning the table; CONCURRENTLY builds the index in the background without blocking live traffic',
          'It makes the index 10× smaller',
          'PostgreSQL requires it for primary keys',
        ],
        correctIndex: 1,
        rationale: 'Avoiding long table locks during production schema changes is essential for zero-downtime deployments.',
      },
    ],
    extraViva: [
      {
        id: 'cld-c2-v3',
        question: 'Explain the difference between Continuous Integration, Continuous Delivery, and Continuous Deployment.',
        modelAnswer:
          'Continuous Integration (CI) automatically builds and tests every PR merged into main. Continuous Delivery (CD) automatically prepares and verifies a release-ready artifact in Staging so a human can click deploy to Production anytime safely. Continuous Deployment removes the manual button—every commit passing all automated test and canary gates ships straight to Production automatically.',
        likelyFollowUp: 'How do Feature Flags decouple "deploying code" from "releasing a feature to users"?',
      },
      {
        id: 'cld-c2-v4',
        question: 'What is Infrastructure Drift in Terraform and how do you handle it?',
        modelAnswer:
          'Drift happens when someone manually edits a cloud resource in the AWS Console (like opening a Security Group port during an incident), making live cloud reality diverge from Git Terraform code. Running scheduled terraform plan checks detects drift early so the team either reverts the manual hack or codifies the approved change cleanly into Git.',
        likelyFollowUp: 'Why should you NEVER commit terraform.tfstate to Git?',
      },
      {
        id: 'cld-c2-v5',
        question: 'Why are Feature Flags so powerful during risky software launches?',
        modelAnswer:
          'Feature flags wrap new code behind a dynamic runtime toggle. You can deploy the code safely turned OFF, enable it only for internal staff first, roll it out to 10% of beta users, and turn it OFF in 1 second if a bug appears—without even waiting for a full CI/CD rollback deploy!',
        likelyFollowUp: 'What technical debt happens if teams forget to delete old feature flags?',
      },
    ],
    flashcards: [
      { id: 'cld-c2-f1', front: 'Rolling vs. Blue-Green vs. Canary?', back: 'Rolling = gradual pod swap; Blue-Green = 2× fleet instant flip; Canary = 5% traffic slice with automated metric gates.', interviewTip: 'Canary gives the smallest user blast radius.' },
      { id: 'cld-c2-f2', front: 'How rename a live SQL column with zero downtime?', back: 'Expand-and-Contract: 1. Add new column → 2. Dual-write & backfill → 3. Switch reads → 4. Drop old column later.', interviewTip: 'Never drop/rename while v1 pods still run.' },
      { id: 'cld-c2-f3', front: 'Why never deploy `:latest` container tags?', back: 'Mutable tag breaks deterministic rollbacks and reproducibility. Always pin immutable Git SHA digests.', interviewTip: 'Also verify Build Once, Deploy Anywhere.' },
      { id: 'cld-c2-f4', front: 'Why lock remote Terraform state?', back: 'Prevents two concurrent terraform apply runs from racing and corrupting cloud infrastructure state.', interviewTip: 'Store state encrypted in S3/GCS, never in Git!' },
      { id: 'cld-c2-f5', front: 'What is GitOps (e.g., ArgoCD)?', back: 'Git is the single source of truth; an in-cluster controller continuously syncs Kubernetes to match Git and fixes drift.', interviewTip: 'Pull-based deployments are safer than giving CI cluster-admin keys.' },
    ],
  },

  'cloud-devops/cloud-vpc-observability': {
    plainEnglishGuide: {
      whyItMatters:
        'Cloud & SRE interviews test two things relentlessly: can you lock down Cloud IAM & VPCs safely without leaking keys, and when production breaks at 2:00 AM, can you pinpoint the exact failing microservice in 3 minutes using Metrics, Logs, and Distributed Traces?',
      everydayAnalogyTitle: 'Car Dashboard vs. Diagnostic Scanner vs. Black Box Recorder',
      everydayAnalogy:
        'Metrics are your car’s dashboard gauges (speed, engine temp)—they flash a red warning light the second something is wrong ("Checkout p99 latency > 1s!"). Distributed Traces are the mechanic’s scanner showing WHICH exact cylinder misfired (Inventory DB took 1.69s out of 1.84s!). Structured Logs are the black-box recorder giving the exact error message and stack trace for that specific request ID.',
      glossary: [
        { term: 'IAM Role (Short-Lived Creds)', plainMeaning: 'Temporary auto-rotated cloud identity attached to a VM/Pod (IRSA/Workload Identity)—replaces dangerous permanent static API keys.' },
        { term: 'SLI / SLO / SLA', plainMeaning: 'SLI = actual measured score (99.94%); SLO = internal engineering target (99.9%); SLA = legal customer contract with refunds (99.5%).' },
        { term: 'Error Budget', plainMeaning: '100% − SLO (e.g., 0.1% of 30 days = ~43 minutes of allowed downtime/month). If burned out, freeze risky feature launches and fix reliability!' },
        { term: 'p50 vs. p95 vs. p99 Latency', plainMeaning: 'p99 = 99% of users are faster than this number, while the slowest 1% suffer worse—averages hide terrible tail latency!' },
        { term: 'OpenTelemetry (OTel)', plainMeaning: 'Open standard for collecting Metrics, Traces (traceparent header), and Structured JSON Logs without vendor lock-in.' },
      ],
    },
    conceptVisual: {
      kind: 'observability-trace',
      title: 'Distributed Trace Waterfall — Pinpointing a 1.69s Bottleneck Across Microservices',
      caption: 'See how Metrics alert you, a Distributed Trace isolates the exact slow downstream hop, and Structured Logs filtered by trace_id reveal the root exception.',
      keyTakeawayCallout: 'Never measure API speed using Mean (Average) latency alone! One fast 10ms cache hit + one 5,000ms outage average out deceptively—always track p95 and p99 tail latency!',
    },
    deepConcepts: [
      {
        heading: 'Why Average Latency Lies (p50 vs. p95 vs. p99 Explained Simply)',
        body: 'Suppose 99 requests finish in 20 ms and 1 checkout request hangs for 10,000 ms (10 seconds!). The average looks fine at 119 ms—yet your highest-paying checkout users are abandoning carts!',
        steps: [
          'p50 (Median): The typical user experience—half are faster, half are slower.',
          'p95 / p99 (Tail Latency): Exposes GC pauses, lock contention, cold starts, and slow database queries hitting your unluckiest 1–5% of requests.',
          'Microservice Amplification Math: If 1 page calls 10 backend services in parallel, and each has a 1% chance of being slow (p99), the chance that at least ONE call makes the whole page slow is 1 − 0.99¹⁰ ≈ 10%!',
        ],
        realWorldExample: 'Tracking RED metrics (Rate, Errors, Duration p50/p95/p99) per endpoint immediately exposes slow checkout endpoints that overall server averages hide.',
        keyTakeaway: 'Always specify p95 and p99 latency—never just averages—when setting API SLOs.',
      },
      {
        heading: 'Cloud IAM Best Practices & Stopping Credential Leaks',
        body: 'Leaked static AWS Access Keys committed accidentally to public GitHub repos get scraped and exploited by crypto-mining bots in under 60 seconds!',
        steps: [
          'Zero Static Keys on Servers: Attach IAM Roles (AWS Instance Profiles / EKS IRSA / GCP Workload Identity) so pods receive automatic short-lived temporary tokens rotated every hour.',
          'Least Privilege Policies: Never grant "Action": "*" or "Resource": "*". Grant strictly s3:GetObject on arn:aws:s3:::my-bucket/invoices/* only.',
          'Separate Accounts/Projects: Isolate Dev, Staging, and Production into completely separate cloud accounts so a fresher testing a script in Dev can NEVER accidentally delete Production!',
        ],
        realWorldExample: 'Using GitHub Actions OIDC federation lets CI deploy to AWS/GCP using temporary 15-minute tokens with ZERO long-lived secret keys stored in GitHub Secrets!',
        keyTakeaway: 'Prefer short-lived IAM Roles/OIDC + Least Privilege + separate Prod/Dev accounts.',
      },
      {
        heading: 'High Cardinality Trap & Smart Alerting (Alert on Symptoms, Not Noise)',
        body: 'Pager fatigue destroys SRE teams—if Slack pings 50 times a night because CPU hit 72% for 10 seconds while zero users were impacted, engineers start ignoring real outages!',
        steps: [
          'Alert on User-Impacting Symptoms (SLO Burn Rate): Page on-call when checkout error rate spikes or p99 crosses SLO—not on transient CPU spikes.',
          'Never put High-Cardinality IDs (like user_id, request_id, or email) as Prometheus metric labels! 10 million unique user_ids create 10 million time-series and crash Prometheus RAM immediately.',
          'Keep metric labels low-cardinality (service, endpoint_template, status_class="5xx") and put user_id & trace_id inside Structured JSON Logs and Distributed Traces instead!',
        ],
        realWorldExample: 'Labeling Prometheus with path="/users/12345" instead of route="/users/:id" explodes metric cardinality by millions and takes down monitoring right during a traffic spike.',
        keyTakeaway: 'Low-cardinality labels for Metrics; high-cardinality IDs (trace_id, user_id) for Logs and Traces.',
      },
    ],
    workedExample: {
      title: 'Calculating an SRE Error Budget & Designing Alerts for a Checkout API',
      scenario: 'Interviewer asks: "Your checkout API serves 1,000,000 requests per month with an SLO of 99.9% availability. How many failed requests are in your monthly Error Budget, and what do you do if 90% burns in week 1?"',
      steps: [
        { stepTitle: 'Step 1: Compute Error Budget', detail: 'SLO = 99.9% → Allowed failure budget = 0.1% = 0.001 × 1,000,000 = 1,000 failed requests per 30 days (or ~43.2 minutes of full downtime).' },
        { stepTitle: 'Step 2: Diagnose Rapid Burn', detail: 'If 900 failed requests occur in week 1 (high burn rate), fire a high-urgency page immediately, inspect Trace waterfalls + trace_id logs to pinpoint the bad deploy or failing DB dependency.' },
        { stepTitle: 'Step 3: Enforce Error Budget Policy', detail: 'Pause non-critical feature launches temporarily until the team completes a blameless postmortem, adds automated canary tests, and stabilizes reliability.' },
      ],
      finalAnswer: '99.9% SLO on 1M requests = 1,000 allowed failures/month (~43 min). Rapid burn triggers an SLO alert, root-cause tracing, and temporary feature freeze to prioritize reliability.',
    },
    extraPitfalls: [
      'Putting raw URLs with IDs (/orders/98723) or user_id into Prometheus metric labels—causes cardinality explosion and OOMs monitoring!',
      'Logging sensitive data (passwords, credit cards, JWT Authorization headers) into centralized log aggregators like Datadog/ELK.',
    ],
    extraQuiz: [
      {
        id: 'cld-c3-q5',
        domainSlug: 'cloud-devops',
        chapterId: 'cloud-vpc-observability',
        difficulty: 'Foundational',
        prompt: 'What is the exact relationship between SLI, SLO, and SLA?',
        options: [
          'They are three cloud server sizes',
          'SLI is the measured metric, SLO is your stricter internal target, and SLA is the external legal contract with customer penalties',
          'SLA must always be stricter than SLO',
          'SLI is only for database storage',
        ],
        correctIndex: 1,
        rationale: 'Keeping internal SLO (e.g., 99.9%) stricter than external SLA (e.g., 99.5%) ensures your team catches issues before breaching legal contracts.',
      },
      {
        id: 'cld-c3-q6',
        domainSlug: 'cloud-devops',
        chapterId: 'cloud-vpc-observability',
        difficulty: 'Applied',
        prompt: 'Why is adding `user_id` as a label on a Prometheus HTTP request counter a major production mistake?',
        options: [
          'Prometheus cannot store integers',
          'High-cardinality labels (millions of unique user IDs) create millions of distinct time-series, exhausting Prometheus RAM and crashing metrics collection',
          'Users can read Prometheus labels in CSS',
          'It slows down DNS resolution',
        ],
        correctIndex: 1,
        rationale: 'Use low-cardinality route templates and status codes for metrics, and place user_id / trace_id inside structured JSON logs and traces.',
      },
      {
        id: 'cld-c3-q7',
        domainSlug: 'cloud-devops',
        chapterId: 'cloud-vpc-observability',
        difficulty: 'Applied',
        prompt: 'Why is p99 latency much more informative than Mean (Average) latency for web APIs?',
        options: [
          'Mean latency is impossible to calculate',
          'Averages hide severe slowdowns suffered by the slowest 1% of requests (GC pauses, cold starts, DB lock waits), whereas p99 directly exposes tail latency',
          'p99 ignores all slow requests',
          'Mean latency only measures database speed',
        ],
        correctIndex: 1,
        rationale: 'Optimizing tail latency (p95/p99) protects your most active users who hit many API calls per session.',
      },
    ],
    extraViva: [
      {
        id: 'cld-c3-v3',
        question: 'Explain the RED method and USE method for monitoring production systems.',
        modelAnswer:
          'RED monitors request-driven microservices: Rate (requests/sec), Errors (failed reqs/sec), and Duration (p50/p95/p99 latency). USE monitors infrastructure resources (CPU, RAM, disk, network): Utilization (% busy), Saturation (queue length waiting), and Errors (hardware/kernel errors). Together they cover both user experience and machine bottlenecks.',
        likelyFollowUp: 'Which one should trigger an urgent 3 AM pager alert—CPU utilization at 85% or checkout error rate at 3%?',
      },
      {
        id: 'cld-c3-v4',
        question: 'How does Distributed Tracing correlate requests across 12 separate microservices?',
        modelAnswer:
          'When a request enters the API Gateway, OpenTelemetry generates a unique trace_id and injects the W3C traceparent HTTP header. Every downstream HTTP/gRPC call and Kafka event forwards that exact traceparent header, recording its own start time and duration as a Span. Collecting all spans by trace_id builds the full end-to-end waterfall timeline.',
        likelyFollowUp: 'Why do high-traffic companies sample traces instead of storing 100% of every healthy request?',
      },
      {
        id: 'cld-c3-v5',
        question: 'What is a Blameless Postmortem and why do top engineering orgs insist on it?',
        modelAnswer:
          'After an outage is resolved, a blameless postmortem focuses on systemic root causes (missing canary test, lacking DB lock guard, unclear runbook) rather than blaming the individual engineer who clicked deploy. That psychological safety encourages honest reporting, faster debugging, and real architectural safeguards so the same class of failure never happens again.',
        likelyFollowUp: 'What are the 4 key sections of a strong postmortem document?',
      },
    ],
    flashcards: [
      { id: 'cld-c3-f1', front: 'SLI vs. SLO vs. SLA?', back: 'SLI = measured value; SLO = internal target (stricter); SLA = legal customer contract.', interviewTip: '99.9% uptime allows ~43.2 min downtime/month.' },
      { id: 'cld-c3-f2', front: 'Three Pillars of Observability?', back: 'Metrics (when/alert), Distributed Traces (where/which hop), Structured JSON Logs (exact why/stack trace).', interviewTip: 'Link all 3 using trace_id!' },
      { id: 'cld-c3-f3', front: 'What does RED stand for?', back: 'Rate (req/s), Errors, Duration (p95/p99 latency) — golden signals for microservices.', interviewTip: 'Pair with USE for CPU/RAM/disk.' },
      { id: 'cld-c3-f4', front: 'Why avoid user_id in Prometheus labels?', back: 'High cardinality explodes time-series count and crashes Prometheus memory. Put user_id in logs/traces instead.', interviewTip: 'Use route template /users/:id, not /users/42.' },
      { id: 'cld-c3-f5', front: 'Why IAM Roles over static access keys?', back: 'Short-lived auto-rotated credentials bound to workload identity—zero hardcoded secrets to leak.', interviewTip: 'Use GitHub OIDC for CI/CD deployments too.' },
    ],
  },

  'system-design/caching-load-balancing': {
    plainEnglishGuide: {
      whyItMatters:
        'Even for fresher / SDE-1 interviews, companies ask High-Level Design (HLD) questions like "Design a URL Shortener (TinyURL)" or "Design an Instagram Feed." Scaling starts with 3 building blocks: Stateless Servers + Load Balancers, CDNs, and Redis Caching!',
      everydayAnalogyTitle: 'Desk Notebook vs. Walking to the Basement Archive',
      everydayAnalogy:
        'Reading a product price from PostgreSQL on disk is like walking down 5 flights of stairs to the basement archive (~20 ms). Keeping the top 10,000 hot product prices in Redis RAM is like keeping a sticky-note notebook right on your desk (~1 ms, 20× faster)! And a CDN is placing photocopies of your product photos inside local corner shops in every city worldwide (~10 ms)!',
      glossary: [
        { term: 'Vertical vs. Horizontal Scaling', plainMeaning: 'Vertical = buying a bigger machine (hits hardware ceiling & single point of failure); Horizontal = adding more stateless servers behind a Load Balancer.' },
        { term: 'L4 vs. L7 Load Balancer', plainMeaning: 'L4 routes blindly by IP/TCP port (ultra-fast); L7 inspects HTTP URLs, headers, and cookies (/api vs. /images) and terminates TLS.' },
        { term: 'Cache-Aside (Lazy Loading)', plainMeaning: 'App checks Redis first → Hit returns fast; Miss queries DB, saves result into Redis with a TTL, and returns.' },
        { term: 'Cache Stampede (Thundering Herd)', plainMeaning: 'When a viral hot key expires and 5,000 requests miss Redis simultaneously, slamming PostgreSQL all at once!' },
        { term: 'CDN (Content Delivery Network)', plainMeaning: 'Global edge servers caching static assets (images, JS, videos) close to users to slash latency and protect origin servers.' },
      ],
    },
    conceptVisual: {
      kind: 'cache-hierarchy',
      title: 'Multi-Layer Read Architecture — CDN Edge → Load Balancer → Redis → DB Replicas',
      caption: 'Understand how layering CDN caching + Redis RAM absorbs 95%+ of read load so your database stays calm even during massive traffic spikes.',
      keyTakeawayCallout: 'Always make your app servers STATELESS (store sessions in Redis, files in S3—never local disk!) so a Load Balancer can scale you from 2 to 50 servers effortlessly.',
    },
    deepConcepts: [
      {
        heading: 'The 3 Famous Redis Cache Failure Modes (And Exact Fixes Interviewers Love!)',
        body: 'Saying "just add Redis" is fresher-level. Knowing the 3 ways Redis caches break in production—and naming their exact defenses—makes you sound like a seasoned engineer!',
        steps: [
          '1. Cache Stampede / Breakdown (1 hot key expires): Thousands of concurrent misses hammer the DB for the same key. Fix: Singleflight / Per-key Mutex Lock (only 1 request queries DB while others wait 10ms) or Probabilistic Early Refresh.',
          '2. Cache Avalanche (1,000 keys expire at the exact same second): Happens after a batch warmup with fixed TTL=300s. Fix: Add Random TTL Jitter (300 + random(0..60)s) so expirations spread smoothly!',
          '3. Cache Penetration (Attackers query fake IDs like /item/fake-999999): Never in cache, never in DB, hits DB every single time! Fix: Cache negative "NOT_FOUND" placeholders with short TTL (30–60s) or place a Bloom Filter in front.',
        ],
        realWorldExample: 'When a celebrity tweet sent 80,000 clicks/sec to one product page and its 5-minute Redis key expired, singleflight locking kept PostgreSQL at 1 query instead of 80,000 simultaneous queries!',
        keyTakeaway: 'Memorize the trio: Stampede → Mutex/Singleflight; Avalanche → TTL Jitter; Penetration → Bloom Filter / Negative Caching.',
      },
      {
        heading: 'Cache Invalidation & Eviction Policies (How Not to Serve Stale Prices)',
        body: 'Phil Karlton famously said there are only two hard things in Computer Science: cache invalidation and naming things. Here is the clean practical rule:',
        steps: [
          'On Writes (Update Product Price): Update PostgreSQL FIRST, then DELETE (invalidate) the Redis key—do NOT blindly overwrite Redis concurrently because two racing updates can leave stale data stuck in cache!',
          'Always set a TTL (Time-To-Live) as a safety net so even if a delete fails during a network blip, stale data self-heals automatically.',
          'Always configure Redis maxmemory + eviction policy (allkeys-lru evicts Least Recently Used keys; allkeys-lfu evicts Least Frequently Used keys) so Redis NEVER crashes with OOM!',
        ],
        realWorldExample: 'Never use Redis without a memory ceiling and eviction policy—once RAM fills up, default noeviction causes EVERY new cache write to throw errors!',
        keyTakeaway: 'Update DB first → Delete cache key → Always pair with TTL + jitter + LRU/LFU eviction.',
      },
      {
        heading: 'Load Balancing Algorithms & Keeping App Servers 100% Stateless',
        body: 'Adding 10 backend servers does nothing if Server #1 stored user Alice’s login session in local RAM and the Load Balancer sends her next click to Server #2!',
        steps: [
          'Stateless Design: Keep user sessions in shared Redis, uploaded images in S3/GCS, and database records in Postgres—so ANY app server can handle ANY user request identically.',
          'Round Robin: Cycles 1 → 2 → 3 → 1 (simple, assumes equal servers and uniform request cost).',
          'Least Connections: Routes new requests to whichever server currently has the fewest active open requests (much better when some endpoints take 10ms and others take 2 seconds!).',
          'Active Health Checks: Load Balancer pings /health every 5s and automatically pulls crashed servers out of rotation.',
        ],
        realWorldExample: 'Avoid Sticky Sessions (pinning users to 1 server) unless required for stateful WebSockets—sticky sessions create uneven hotspots and lose sessions whenever a server deploys or restarts.',
        keyTakeaway: 'Stateless app tier + Least Connections L7 Load Balancer + Health Checks = effortless horizontal scaling.',
      },
    ],
    workedExample: {
      title: 'Back-of-the-Envelope Estimation for a URL Shortener (TinyURL)',
      scenario: 'Interviewer asks: "Estimate QPS and Redis RAM needed for a URL shortener handling 10 million new links/month and a 100:1 read-to-write ratio."',
      steps: [
        { stepTitle: 'Step 1: Write QPS', detail: '1 month ≈ 2.5 × 10⁶ seconds. 10M writes / 2.5M sec ≈ 4 writes/sec (peak ~12/sec — tiny for 1 Postgres primary!).' },
        { stepTitle: 'Step 2: Read QPS', detail: '100:1 read ratio → ~400 reads/sec average, ~1,200 reads/sec peak (very easy for Redis!).' },
        { stepTitle: 'Step 3: 80/20 Cache Sizing', detail: 'Each short→long URL entry is ~500 bytes. Caching the hottest 20% of daily traffic (~7M URLs) × 500 bytes ≈ 3.5 GB — easily fits inside ONE modest Redis cluster with a 95%+ hit rate!' },
        { stepTitle: 'Step 4: Redirect Status Code Catch', detail: 'Use HTTP 302 (Temporary Redirect) if you want analytics click tracking (hits your server/Redis every time) vs. HTTP 301 (Permanent Redirect) if you want browsers to cache the redirect and lower your server load!' },
      ],
      finalAnswer: 'Simple math reveals writes (~4/s) fit comfortably on 1 DB, hot reads (~1,200/s) fit in ~4 GB of Redis, and HTTP 301 vs. 302 trades analytics visibility vs. server load.',
    },
    extraPitfalls: [
      'Suggesting Sticky Sessions as a substitute for stateless Redis sessions—breaks autoscaling and causes uneven server hotspots.',
      'Caching private per-user responses (like /api/my-profile) inside a shared public CDN without Cache-Control: private, no-store—causing one user to see another user’s private data!',
    ],
    extraQuiz: [
      {
        id: 'sd-c1-q5',
        domainSlug: 'system-design',
        chapterId: 'caching-load-balancing',
        difficulty: 'Foundational',
        prompt: 'Why must horizontally scaled backend application servers be kept STATELESS?',
        options: [
          'Stateless servers cannot connect to databases',
          'So any server behind the Load Balancer can serve any user request interchangeably, allowing seamless autoscaling and zero-downtime restarts',
          'HTTP forbids storing data in Redis',
          'Stateless servers use no CPU',
        ],
        correctIndex: 1,
        rationale: 'Externalizing sessions to Redis and uploads to S3 eliminates fragile server-local state.',
      },
      {
        id: 'sd-c1-q6',
        domainSlug: 'system-design',
        chapterId: 'caching-load-balancing',
        difficulty: 'Applied',
        prompt: 'In a URL shortener (TinyURL), why would you return HTTP `302 Found` instead of HTTP `301 Moved Permanently` if product managers want accurate click analytics?',
        options: [
          '301 does not work in Chrome',
          'Browsers permanently cache 301 redirects locally and skip your server on repeat clicks, whereas 302 hits your server every time so you can count clicks accurately',
          '302 encrypts the destination URL',
          '301 deletes the Redis cache',
        ],
        correctIndex: 1,
        rationale: '301 saves server load at the cost of losing repeat click visibility; 302 keeps full analytics tracking.',
      },
      {
        id: 'sd-c1-q7',
        domainSlug: 'system-design',
        chapterId: 'caching-load-balancing',
        difficulty: 'Applied',
        prompt: 'Which Load Balancing algorithm works best when API endpoints vary wildly in duration (some finish in 5ms, others take 1.5 seconds)?',
        options: [
          'Random selection',
          'Least Connections (routes each new request to the server with the fewest currently active in-flight requests)',
          'Sending everything to Server #1 first',
          'Alphabetical DNS ordering',
        ],
        correctIndex: 1,
        rationale: 'Simple Round Robin can pile heavy slow requests onto one unlucky server; Least Connections naturally balances actual in-flight workload.',
      },
    ],
    extraViva: [
      {
        id: 'sd-c1-v3',
        question: 'Explain Cache Stampede, Cache Avalanche, and Cache Penetration in 45 seconds.',
        modelAnswer:
          'Cache Stampede is when ONE viral hot key expires and thousands of concurrent misses slam the database at once—fixed with singleflight mutex locking. Cache Avalanche is when THOUSANDS of keys expire at the exact same second—fixed by adding random TTL jitter. Cache Penetration is when attackers query fake non-existent IDs that miss Redis every time—fixed with short negative caching or a Bloom Filter.',
        likelyFollowUp: 'How does a Bloom Filter work and can it ever produce a False Negative?',
      },
      {
        id: 'sd-c1-v4',
        question: 'What is the difference between an L4 Load Balancer and an L7 Load Balancer?',
        modelAnswer:
          'An L4 Load Balancer operates at the TCP/UDP layer—it inspects only IP and port without decrypting HTTPS, making it blazingly fast for millions of raw connections. An L7 Load Balancer (like AWS ALB or Nginx) terminates TLS and reads HTTP paths, headers, and cookies—enabling smart routing like /api → api-service, /static → CDN, plus WAF and rate limiting.',
        likelyFollowUp: 'How does a Load Balancer avoid becoming a Single Point of Failure itself?',
      },
      {
        id: 'sd-c1-v5',
        question: 'When should you update the DB then DELETE the cache key vs. Write-Through caching?',
        modelAnswer:
          'In Cache-Aside, updating DB then deleting the cache key avoids concurrent race conditions where two writers overwrite Redis out of order and leave stale prices cached—the next reader lazily reloads fresh truth. Write-Through updates both cache and DB synchronously on every write, giving strong read-after-write freshness at the cost of higher write latency and caching cold keys that might never be read.',
        likelyFollowUp: 'How can Change Data Capture (CDC) keep Redis automatically synced with PostgreSQL?',
      },
    ],
    flashcards: [
      { id: 'sd-c1-f1', front: 'Cache Stampede vs. Avalanche vs. Penetration?', back: 'Stampede = 1 hot key expires (mutex/singleflight). Avalanche = many keys expire together (TTL jitter). Penetration = fake IDs miss cache (Bloom filter / negative cache).', interviewTip: 'Top system design caching triad!' },
      { id: 'sd-c1-f2', front: 'Why keep app servers stateless?', back: 'Store sessions in Redis & files in S3 so Load Balancers can autoscale and replace servers cleanly.', interviewTip: 'Avoid sticky sessions unless truly required.' },
      { id: 'sd-c1-f3', front: 'L4 vs. L7 Load Balancer?', back: 'L4 = TCP/IP fast packet forwarding; L7 = HTTP-aware routing (/api vs /web), TLS termination, cookies, WAF.', interviewTip: 'AWS NLB = L4; AWS ALB = L7.' },
      { id: 'sd-c1-f4', front: 'URL Shortener: HTTP 301 vs. 302?', back: '301 = permanent (browser caches, lower load); 302 = temporary (hits server every click for analytics).', interviewTip: 'Classic TinyURL interview differentiator.' },
      { id: 'sd-c1-f5', front: 'Safe Cache-Aside write order?', back: '1. Write to Database first → 2. DELETE cache key (never leave without TTL + LRU eviction!).', interviewTip: 'Avoids stale out-of-order concurrent overwrites.' },
    ],
  },

  'system-design/databases-cap-sharding': {
    plainEnglishGuide: {
      whyItMatters:
        'Almost every System Design interview asks: "SQL or NoSQL?", "How do we scale when 1 database fills up?", and "Explain CAP Theorem & Consistent Hashing." Learning these core trade-offs in plain English lets you design scalable databases with total confidence.',
      everydayAnalogyTitle: 'Splitting One Giant Phonebook Across 4 Librarians',
      everydayAnalogy:
        'When one database server gets too many reads, you hire photocopy assistants (Read Replicas). When it gets too many WRITES or too much data to fit on one disk, you split the giant A–Z phonebook into 4 separate books: A–F, G–M, N–S, T–Z (Horizontal Sharding)! Consistent Hashing is a smart circular ring so when a 5th librarian joins, you only move 1/5 of the entries instead of re-sorting the entire library!',
      glossary: [
        { term: 'SQL vs. NoSQL', plainMeaning: 'SQL (Postgres/MySQL) gives ACID transactions, schemas & joins; NoSQL covers Key-Value (Redis), Document (MongoDB), Wide-Column (Cassandra), and Graph (Neo4j).' },
        { term: 'Read Replicas', plainMeaning: 'Follower copies synced from the Primary DB to scale read-heavy traffic (watch out for Replication Lag!).' },
        { term: 'Horizontal Sharding', plainMeaning: 'Splitting rows across multiple independent database servers using a Shard Key so writes and storage scale beyond 1 machine.' },
        { term: 'CAP Theorem', plainMeaning: 'During a network Partition (P) between nodes, a distributed store must choose Consistency (reject stale reads: CP) OR Availability (return possibly stale data: AP).' },
        { term: 'Consistent Hashing', plainMeaning: 'Placing servers and keys on a virtual 0..2³²−1 ring with Virtual Nodes so adding/removing 1 shard moves only ~1/N of keys.' },
      ],
    },
    conceptVisual: {
      kind: 'hash-ring',
      title: 'Consistent Hashing Ring & Virtual Nodes — Minimal Data Movement When Scaling',
      caption: 'See why walking clockwise on a hash ring remaps only ~25% of keys when Shard 4 joins, compared to ~75%+ key disruption under naive hash(key) % N.',
      keyTakeawayCallout: 'Always mention Virtual Nodes (100–200 points per physical server on the ring)—without them, physical shards get uneven slices of the ring and hot servers overload!',
    },
    deepConcepts: [
      {
        heading: 'How to Answer "SQL vs. NoSQL?" Like a Senior Architect (Never Guess!)',
        body: 'Freshers often say "NoSQL scales better so always use MongoDB." Interviewers hate blanket answers—show structured trade-off thinking instead!',
        steps: [
          'Default to Relational SQL (PostgreSQL / MySQL) when you have structured relationships, joins, financial/inventory ACID transactions, or flexible ad-hoc queries—modern Postgres easily handles terabytes and tens of thousands of QPS!',
          'Pick Wide-Column NoSQL (Cassandra / DynamoDB) for massive write-heavy time-series, chat message histories, or simple key-based lookups needing horizontal multi-region writes.',
          'Pick Document DB (MongoDB) for rapidly evolving nested catalog specs (like e-commerce product attributes where laptops and shoes have totally different fields).',
          'Pick Key-Value (Redis) for sub-millisecond caching, leaderboards (Sorted Sets), and rate limiting; Search Engine (Elasticsearch/OpenSearch) for fuzzy full-text search!',
        ],
        realWorldExample: 'An e-commerce system uses Polyglot Persistence: PostgreSQL for Orders & Payments (ACID!), MongoDB or JSONB for Product Catalogs, Elasticsearch for Search, and Redis for Cart & Caching.',
        keyTakeaway: 'Start with PostgreSQL by default unless specific scale, access pattern, or write throughput justifies a specialized NoSQL store.',
      },
      {
        heading: 'Read Replicas & Solving Replication Lag ("Read-Your-Own-Writes")',
        body: 'In a typical 90% read / 10% write app, you send writes to 1 Primary DB and spread reads across 3 Read Replicas. Asynchronous replication is super fast—but creates a subtle bug!',
        steps: [
          'The Bug: User updates their profile bio (writes to Primary), immediately refreshes the page (reads from Replica 200ms behind), and panics thinking their edit vanished!',
          'Fix 1 (Read-Your-Own-Writes): Route reads of the user’s OWN recently edited data directly to the Primary for the next 5 seconds (or track a session write timestamp / LSN).',
          'Fix 2 (Sync vs. Async Replication): Use synchronous replication to 1 standby only for critical financial ledgers (zero data loss RPO=0, higher write latency), and async for non-critical social feeds.',
        ],
        realWorldExample: 'After posting a new comment on Instagram, your own browser reads from Primary (or optimistic local state) while your 5,000 followers read cleanly from fast Read Replicas 200ms later.',
        keyTakeaway: 'Never jump straight to Sharding—scale reads first with Indexes → Caching → Read Replicas, and shard ONLY when single-primary writes or storage max out!',
      },
      {
        heading: 'Choosing a Good Shard Key & Avoiding Hotspots (The Celebrity Problem)',
        body: 'Sharding is a last-resort scaling step because once you shard, cross-shard JOINs and distributed ACID transactions become painfully slow. Picking the right Shard Key makes or breaks your design:',
        steps: [
          'High Cardinality & Even Distribution: Sharding by user_id or order_id spreads writes evenly across all shards—sharding by country puts 80% of traffic on 1 shard!',
          'NEVER shard purely by created_at timestamp: 100% of live inserts today hammer the newest shard while old shards sit 0% idle!',
          'Watch out for Hot Partitions (Celebrity Problem): If Taylor Swift has 100M followers on one shard, add a shard salt or handle celebrity fan-out on read (hybrid push/pull model).',
        ],
        realWorldExample: 'In a multi-tenant B2B SaaS app, sharding by tenant_id keeps every query for a company inside 1 single shard so joins stay fast and local!',
        keyTakeaway: 'Scale ladder: Index → Redis Cache → Read Replicas → Vertical scale → Partitioning/Sharding (last resort!).',
      },
    ],
    workedExample: {
      title: 'Choosing CP vs. AP Under CAP Theorem for Two Real Features',
      scenario: 'Interviewer asks: "During a temporary cross-datacenter network partition, should (A) a UPI/Bank Wallet Balance Transfer and (B) a Social Media Like Counter choose CP or AP?"',
      steps: [
        { stepTitle: 'Explain P First', detail: 'Clarify immediately that Network Partitions (P) WILL happen in real distributed networks, so you NEVER "sacrifice P"—during a partition you choose between C (Consistency) and A (Availability).' },
        { stepTitle: 'Case A: Bank Wallet Transfer → Strictly CP', detail: 'Returning stale balance data during a partition risks double-spending money! Better to temporarily fail or pause transfers on the minority side until quorum agrees (Raft/Paxos/ACID primary).' },
        { stepTitle: 'Case B: Social Media Like Counter → Choose AP', detail: 'Showing 1,420 likes instead of 1,422 likes for 3 seconds hurts nobody, whereas showing an error screen ruins user experience—accept writes locally and reconcile via Eventual Consistency!' },
      ],
      finalAnswer: 'Bank wallet = CP (consistency over availability to prevent double-spend); Like counter = AP (high availability with eventual consistency).',
    },
    extraPitfalls: [
      'Saying "We pick CA (Consistency + Availability) and skip Partition Tolerance" in a distributed database—real networks ALWAYS have partitions; CA only exists on a single non-distributed server!',
      'Recommending Database Sharding immediately for a small app with 500,000 rows—always exhaust indexing, caching, and read replicas before adding sharding complexity.',
    ],
    extraQuiz: [
      {
        id: 'sd-c2-q5',
        domainSlug: 'system-design',
        chapterId: 'databases-cap-sharding',
        difficulty: 'Foundational',
        prompt: 'What is the proper scaling ladder BEFORE introducing horizontal database sharding?',
        options: [
          'Shard on day 1 with 100 tables',
          'Query optimization & B-Tree Indexes → Redis Caching → Read Replicas → Vertical scaling → Sharding only when single-node writes/storage hit hardware limits',
          'Switch from HTTPS to HTTP',
          'Remove all primary keys',
        ],
        correctIndex: 1,
        rationale: 'Sharding complicates joins, schema migrations, and transactions—always apply simpler high-leverage optimizations first.',
      },
      {
        id: 'sd-c2-q6',
        domainSlug: 'system-design',
        chapterId: 'databases-cap-sharding',
        difficulty: 'Applied',
        prompt: 'A user updates their shipping address, immediately reloads the page, and still sees the old address for 1 second before it updates. What caused this and how do you fix it?',
        options: [
          'SQL Injection; fix with WAF',
          'Asynchronous Read Replica Lag; fix with Read-Your-Own-Writes routing (read user’s own recent updates from Primary or track replication offset)',
          'DNS cache poisoning',
          'B-Tree index corruption',
        ],
        correctIndex: 1,
        rationale: 'Async replicas lag milliseconds to seconds behind the Primary; routing a user’s immediate self-reads to Primary fixes the UX glitch cleanly.',
      },
      {
        id: 'sd-c2-q7',
        domainSlug: 'system-design',
        chapterId: 'databases-cap-sharding',
        difficulty: 'Applied',
        prompt: 'You are designing a banking ledger with strict multi-account transfers vs. an IoT sensor stream ingesting 2M temperature readings/sec. Which database pairing fits best?',
        options: [
          'NoSQL Key-Value for banking; SQLite for IoT stream',
          'Relational SQL (PostgreSQL) with ACID transactions for the banking ledger; horizontally scalable LSM-tree NoSQL/Time-Series store (Cassandra/Timescale) for massive IoT writes',
          'Redis only with no disk persistence for banking',
          'CSV files on NFS for both',
        ],
        correctIndex: 1,
        rationale: 'Choose SQL when strong ACID consistency, foreign keys, and complex joins matter; choose distributed NoSQL when massive horizontal write throughput and flexible schemas dominate.',
      },
    ],
    extraViva: [
      {
        id: 'sd-c2-v3',
        question: 'Explain why you can never really choose "CA" in a distributed database across data centers.',
        modelAnswer:
          'In any multi-node network, cables get cut, switches drop packets, and garbage collection pauses happen—so Network Partitions (P) are a physical certainty, not an optional setting. When a partition splits two nodes, you only have two real choices: wait/reject requests to stay strictly Consistent (CP), or keep serving potentially stale data to stay Available (AP).',
        likelyFollowUp: 'What does PACELC add beyond CAP when there is NO network partition?',
      },
      {
        id: 'sd-c2-v4',
        question: 'How does Leaderless Quorum Replication (W + R > N) work in databases like Cassandra or DynamoDB?',
        modelAnswer:
          'With N=3 replicas per key, if a write must succeed on W=2 nodes and a read queries R=2 nodes, then W + R = 4 > 3 guarantees at least one node in the read set holds the latest version! Choosing W=1, R=1 gives ultra-fast eventual consistency; W=2, R=2 gives strong consistency while tolerating 1 node failure.',
        likelyFollowUp: 'What is a "Split-Brain" scenario in Leader-Follower replication and how do fencing tokens/quorums prevent it?',
      },
      {
        id: 'sd-c2-v5',
        question: 'What is the difference between B-Tree storage engines (PostgreSQL/MySQL) and LSM-Tree storage engines (Cassandra/RocksDB)?',
        modelAnswer:
          'B-Trees update fixed 8KB/16KB pages in-place on disk, making point reads and range scans super fast and predictable, at the cost of random disk I/O on heavy writes. LSM-Trees append writes sequentially into an in-memory MemTable and flush sorted immutable SSTables to disk with background compaction—giving blazingly fast write throughput at the cost of slightly slower reads across multiple SSTables (helped by Bloom Filters).',
        likelyFollowUp: 'Why do Bloom Filters make LSM-Tree reads much faster?',
      },
    ],
    flashcards: [
      { id: 'sd-c2-f1', front: 'Why can’t a distributed DB pick CA in CAP?', back: 'Network partitions (P) are inevitable in real networks—you must pick CP (consistency) or AP (availability) during a partition.', interviewTip: 'Payments = CP; Social likes/views = AP.' },
      { id: 'sd-c2-f2', front: 'Scaling order before Sharding?', back: '1. Indexes → 2. Redis Cache → 3. Read Replicas → 4. Vertical scale → 5. Sharding last!', interviewTip: 'Avoids premature cross-shard complexity.' },
      { id: 'sd-c2-f3', front: 'Why are Virtual Nodes needed in Consistent Hashing?', back: 'Evens out shard load across the ring and spreads re-balancing across all peers if 1 node dies.', interviewTip: 'Adding 1 shard moves only ~1/N keys.' },
      { id: 'sd-c2-f4', front: 'How fix "I updated my bio and reloaded to see old text"?', back: 'Read-Your-Own-Writes: route user’s own reads shortly after a write to the Primary DB instead of lagging Read Replicas.', interviewTip: 'Classic replication lag interview fix.' },
      { id: 'sd-c2-f5', front: 'Why is `created_at` a terrible database Shard Key?', back: '100% of current live writes hit the single newest shard (write hotspot) while older shards sit idle.', interviewTip: 'Prefer high-cardinality keys like user_id or tenant_id.' },
    ],
  },

  'system-design/rate-limiting-async-ha': {
    plainEnglishGuide: {
      whyItMatters:
        'Great systems don’t just work on sunny days—they survive flash sales, viral traffic spikes, and third-party payment outages! Mastering Rate Limiters, Async Message Queues, Retries with Jitter, Circuit Breakers, and the Transactional Outbox rounds out 100% of your System Design interview toolkit.',
      everydayAnalogyTitle: 'Bouncer at the Door + Fuse Box Inside the House',
      everydayAnalogy:
        'A Rate Limiter (Token Bucket) is the bouncer at a nightclub door letting in steady bursts while politely telling excess bots "429 Too Many Requests — try again in 5 seconds." A Message Queue (SQS/Kafka) is the ticket rail in a restaurant kitchen absorbing a sudden rush of 200 dinner orders so chefs cook steadily without burning the kitchen down. A Circuit Breaker is your home’s electrical fuse box: if a downstream payment API freezes, it trips OPEN immediately so one broken partner never melts all your app threads!',
      glossary: [
        { term: 'Rate Limiter (Token Bucket)', plainMeaning: 'Controls how many requests a user/IP/API-key can make per second—allows short bursts while protecting backend capacity.' },
        { term: 'Message Queue (Load Leveling)', plainMeaning: 'Decouples fast API responses (202 Accepted) from slow background jobs (emails, PDFs, video transcoding) processed by workers.' },
        { term: 'Circuit Breaker', plainMeaning: 'Detects a failing downstream dependency and fast-fails requests immediately (Open state) instead of letting 1,000 threads hang for 30s timeouts.' },
        { term: 'Exponential Backoff + Jitter', plainMeaning: 'Retrying failed calls after 1s → 2s → 4s PLUS random jitter so 10,000 clients do not retry at the exact same millisecond and DDoS a recovering server!' },
        { term: 'Transactional Outbox', plainMeaning: 'Saving a database record AND an outbox_events row in the SAME ACID transaction so a relay publishes reliably to Kafka with zero dual-write inconsistency.' },
      ],
    },
    conceptVisual: {
      kind: 'token-bucket',
      title: 'Resilient Traffic Architecture — Redis Token Bucket + Async Queue Smoothing',
      caption: 'See how edge Rate Limiting drops abusive floods with HTTP 429 while Async Queues absorb spiky heavy jobs so your database runs smoothly.',
      keyTakeawayCallout: 'Never retry immediately in a tight for-loop! Always pair Bounded Retries + Exponential Backoff + Random Jitter + Idempotency Keys.',
    },
    deepConcepts: [
      {
        heading: 'How to Design a Distributed Rate Limiter (Favorite SDE-1 System Design Prompt!)',
        body: '"Design an API Rate Limiter like Stripe or AWS API Gateway" is one of the top 5 System Design interview questions. Walk through it cleanly in 4 steps:',
        steps: [
          '1. Placement: Put it at the API Gateway / Edge middleware BEFORE requests consume app threads or database connections.',
          '2. Algorithm Choice: Pick Token Bucket (tiny O(1) memory, allows short natural bursts up to bucket capacity, refills steadily) or Sliding Window Log/Counter for strict boundary accuracy.',
          '3. Distributed State in Redis: Because you run 10 stateless API Gateways, store user counters centrally in Redis—and run the check-and-decrement inside an ATOMIC Redis Lua Script so two concurrent requests never race past the limit!',
          '4. Client-Friendly Response: Return HTTP 429 Too Many Requests along with X-RateLimit-Limit, X-RateLimit-Remaining, and Retry-After headers.',
        ],
        realWorldExample: 'Decide fail-open vs. fail-closed upfront: if Redis goes down for 10 seconds, a social app fails OPEN (let users browse) whereas a login/OTP endpoint fails CLOSED (prevent brute-force credential stuffing!).',
        keyTakeaway: 'API Gateway + Redis Token Bucket + Atomic Lua Script + HTTP 429 with Retry-After headers.',
      },
      {
        heading: 'Preventing Cascading Failures: Timeouts, Retries With Jitter & Circuit Breakers',
        body: 'In microservices, one slow dependency can quietly take down your ENTIRE platform in 30 seconds if you forget defensive defaults!',
        steps: [
          'Always Set Explicit Timeouts: Never make an HTTP call without connect + read timeouts (e.g., 2 seconds)—otherwise slow sockets hold threads forever until your whole server hangs!',
          'Retry ONLY Transient Errors (502, 503, 504, 429, network timeout) on IDEMPOTENT calls—NEVER retry 400 Bad Request or 401 Unauthorized!',
          'Add Exponential Backoff + Random Jitter: Wait random(0, base × 2^attempt) capped at max retries (3) so clients spread out instead of creating a Retry Storm.',
          'Circuit Breaker (Closed → Open → Half-Open): If >50% of calls to FraudService fail over 10s, trip OPEN to return fast fallback responses for 30s, then probe 1 test request in Half-Open to auto-recover!',
        ],
        realWorldExample: 'When an external SMS gateway slowed from 100ms to 25s, services with a 2s timeout + Circuit Breaker stayed 100% healthy, while a service with no timeout exhausted all 200 Tomcat threads and crashed checkout!',
        keyTakeaway: 'Every outbound microservice call needs 4 guards: Timeout + Bounded Jittered Retry + Circuit Breaker + Fallback.',
      },
      {
        heading: 'High Availability (HA), Multi-AZ vs. Multi-Region & RTO / RPO',
        body: 'Interviewers love checking if you know how real production systems stay up at 99.95% or 99.99% availability—and how backups are measured.',
        steps: [
          'Eliminate Single Points of Failure (SPOF): Run ≥2 app replicas across ≥2 Availability Zones (separate physical buildings with independent power/network), multi-AZ Primary + Standby DB, and redundant Load Balancers.',
          'RPO (Recovery Point Objective — "How much data can we afford to lose?"): RPO = 0 requires synchronous replication; RPO = 5 minutes allows async WAL backup archiving.',
          'RTO (Recovery Time Objective — "How fast must we come back online?"): Active-Active Multi-Region gives near-zero RTO (expensive!); Warm Standby gives minutes; Cold Backup restore takes hours (cheapest).',
        ],
        realWorldExample: '99.9% ("three nines") allows ~8.76 hours downtime/year; 99.99% ("four nines") allows only ~52.6 minutes/year—each extra nine costs dramatically more engineering complexity!',
        keyTakeaway: 'Always clarify RPO (max lost data) and RTO (max downtime) before proposing expensive Active-Active multi-region setups.',
      },
    ],
    workedExample: {
      title: 'Step-by-Step HLD Blueprint: Designing a Notification Service (Email/SMS/Push)',
      scenario: 'Interviewer asks: "Design a scalable Notification Service sending 50 million OTPs, order receipts, and marketing promotions per day across Email, SMS, and Push without ever delaying OTPs."',
      steps: [
        { stepTitle: 'Step 1: Separate Critical vs. Bulk Priority Queues', detail: 'NEVER put 1-second login OTPs in the same queue as 10 million promotional marketing emails! Create separate queues/topics: high-priority (OTP/security) and standard/bulk (marketing).' },
        { stepTitle: 'Step 2: API Gateway + Rate Limiting + Deduplication', detail: 'Validate payloads, enforce per-user rate limits (e.g., max 3 OTPs per 5 minutes via Redis Token Bucket), and deduplicate using event_id so duplicate retries never spam users.' },
        { stepTitle: 'Step 3: Channel Workers + Fallback Providers', detail: 'Dedicated Email/SMS/Push worker pools consume from queues, apply Exponential Backoff + Jitter on provider 5xx errors, switch to a backup SMS provider via Circuit Breaker on outage, and park permanent bounces in a Dead Letter Queue.' },
      ],
      finalAnswer: 'Isolate OTP vs. bulk queues, rate-limit & deduplicate at ingestion, decouple channel workers asynchronously with backoff/circuit-breaker fallbacks and DLQ observability.',
    },
    extraPitfalls: [
      'Implementing a distributed Redis rate limiter using separate GET then SET commands—breaks completely under concurrent requests; always use an atomic Lua script!',
      'Using synchronous HTTP calls for slow non-critical work like sending welcome emails or generating PDF invoices during checkout—move them to an Async Message Queue immediately.',
    ],
    extraQuiz: [
      {
        id: 'sd-c3-q5',
        domainSlug: 'system-design',
        chapterId: 'rate-limiting-async-ha',
        difficulty: 'Foundational',
        prompt: 'What is the key behavioral difference between a Token Bucket and a Leaky Bucket rate limiter?',
        options: [
          'Token Bucket only works in Python',
          'Token Bucket allows short controlled bursts up to bucket capacity while enforcing an average refill rate; Leaky Bucket drains requests at a strictly fixed constant outflow rate',
          'Leaky Bucket never drops requests',
          'They are identical algorithms',
        ],
        correctIndex: 1,
        rationale: 'Public REST APIs usually prefer Token Bucket because real users click in small bursts; strict downstream smoothing pipelines prefer Leaky Bucket.',
      },
      {
        id: 'sd-c3-q6',
        domainSlug: 'system-design',
        chapterId: 'rate-limiting-async-ha',
        difficulty: 'Applied',
        prompt: 'Why does every production asynchronous job queue (SQS, RabbitMQ, Kafka) configure a Dead Letter Queue (DLQ)?',
        options: [
          'To permanently delete all user emails',
          'To quarantine messages that repeatedly fail after N retries so they do not infinitely block healthy jobs while letting engineers inspect and replay them later',
          'To speed up DNS resolution',
          'To replace load balancers',
        ],
        correctIndex: 1,
        rationale: 'A DLQ isolates bad payloads or unexpected bug edge cases cleanly, preserving queue health and providing an audit trail for debugging.',
      },
      {
        id: 'sd-c3-q7',
        domainSlug: 'system-design',
        chapterId: 'rate-limiting-async-ha',
        difficulty: 'Applied',
        prompt: 'What is the difference between RPO and RTO in Disaster Recovery planning?',
        options: [
          'RPO is maximum acceptable data loss (measured in time back to last backup/sync); RTO is maximum acceptable downtime to restore service',
          'RPO measures CPU speed; RTO measures RAM size',
          'RPO applies only to frontend CSS',
          'They are identical metrics',
        ],
        correctIndex: 0,
        rationale: 'RPO answers "How much data can we lose?" while RTO answers "How long can we be down?"',
      },
    ],
    extraViva: [
      {
        id: 'sd-c3-v3',
        question: 'Explain the Token Bucket vs. Sliding Window Counter rate limiting algorithms.',
        modelAnswer:
          'Token Bucket fills a bucket with tokens at a steady rate up to a maximum burst capacity—each request consumes 1 token, allowing natural short bursts with tiny O(1) memory per user. Sliding Window Counter blends the previous and current time-window counts weighted by overlap—preventing the Fixed Window boundary spike where a user sends 2× the limit right across 11:59:59 and 12:00:01.',
        likelyFollowUp: 'What HTTP headers should you return alongside 429 Too Many Requests?',
      },
      {
        id: 'sd-c3-v4',
        question: 'When should microservices communicate synchronously (REST/gRPC) vs. asynchronously (Kafka/SQS)?',
        modelAnswer:
          'Use synchronous REST/gRPC when the user needs an immediate answer right now—like checking account balance or validating a login token. Use asynchronous queues when work can happen in the background, involves heavy bursts, or fans out to multiple independent consumers—like sending receipts, updating analytics, resizing videos, or notifying warehouses after checkout.',
        likelyFollowUp: 'How do you handle a Poison Pill job in an async queue like SQS?',
      },
      {
        id: 'sd-c3-v5',
        question: 'What is a Bulkhead pattern in resilient system design?',
        modelAnswer:
          'Named after watertight compartments in a ship’s hull, the Bulkhead pattern isolates thread pools, connection pools, or queues per downstream feature—for example giving Checkout its own dedicated connection pool separate from Recommendations. If Recommendations slows down and fills its pool, Checkout still has 100% of its resources and stays completely unaffected.',
        likelyFollowUp: 'How does Bulkhead complement Circuit Breakers?',
      },
    ],
    flashcards: [
      { id: 'sd-c3-f1', front: 'How build a distributed Rate Limiter?', back: 'API Gateway + Redis Token Bucket + Atomic Lua Script + HTTP 429 with Retry-After header.', interviewTip: 'Decide fail-open vs. fail-closed if Redis blips.' },
      { id: 'sd-c3-f2', front: '4 mandatory guards on every microservice call?', back: '1. Timeout  |  2. Bounded Retries + Exponential Backoff + Jitter  |  3. Circuit Breaker  |  4. Bulkhead/Fallback.', interviewTip: 'Stops 1 slow service from killing the whole app.' },
      { id: 'sd-c3-f3', front: 'What problem does Transactional Outbox solve?', back: 'Eliminates dual-write failure between Postgres and Kafka by writing order + outbox_event in 1 ACID DB transaction.', interviewTip: 'Relay/Debezium publishes events reliably with at-least-once delivery.' },
      { id: 'sd-c3-f4', front: 'RPO vs. RTO?', back: 'RPO = max acceptable DATA LOSS; RTO = max acceptable DOWNTIME to recover.', interviewTip: 'Always ask both in HA/DR design rounds.' },
      { id: 'sd-c3-f5', front: 'Why separate OTP queues from Marketing queues?', back: 'Queue isolation prevents millions of slow bulk promo emails from delaying 1-second login OTPs.', interviewTip: 'Classic Notification Service system design win.' },
    ],
  },
};
