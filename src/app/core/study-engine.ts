import {
  BookChapter,
  DomainBook,
  DomainCategory,
  DomainProgressSummary,
  QuizQuestion,
  SearchMatchResult,
  SimulationReadout,
  TrackGroup,
} from './models';

export function filterDomains(
  domains: DomainBook[],
  category: DomainCategory | 'All',
  rawQuery: string,
  trackFilter: TrackGroup | 'All' | 'backend-tracks' = 'All',
): SearchMatchResult[] {
  const query = rawQuery.trim().toLowerCase();

  return domains
    .filter((d) => category === 'All' || d.category === category)
    .filter((d) => {
      if (trackFilter === 'All') return true;
      const group = d.trackGroup ?? 'specialized';
      if (trackFilter === 'backend-tracks') {
        return group === 'python-backend' || group === 'java-backend';
      }
      return group === trackFilter;
    })
    .map((domain) => {
      if (!query) {
        return { domain, matchedChapters: [] };
      }

      const domainMatches =
        domain.title.toLowerCase().includes(query) ||
        domain.tagline.toLowerCase().includes(query) ||
        domain.category.toLowerCase().includes(query) ||
        domain.targetRoles.some((role) => role.toLowerCase().includes(query));

      const matchedChapters = domain.chapters.filter(
        (ch) =>
          ch.title.toLowerCase().includes(query) ||
          ch.mentalModel.toLowerCase().includes(query) ||
          ch.interviewerFocus.toLowerCase().includes(query) ||
          ch.concepts.some(
            (c) =>
              c.heading.toLowerCase().includes(query) ||
              c.body.toLowerCase().includes(query),
          ) ||
          (ch.plainEnglishGuide?.glossary.some(
            (g) =>
              g.term.toLowerCase().includes(query) ||
              g.plainMeaning.toLowerCase().includes(query),
          ) ??
            false) ||
          (ch.workedExample?.title.toLowerCase().includes(query) ?? false),
      );

      if (domainMatches || matchedChapters.length > 0) {
        return { domain, matchedChapters };
      }
      return null;
    })
    .filter((entry): entry is SearchMatchResult => entry !== null);
}

export function getChapterKey(domainSlug: string, chapterId: string): string {
  return `${domainSlug}::${chapterId}`;
}

export function computeDomainProgress(
  domain: DomainBook,
  completedKeys: ReadonlySet<string>,
  quizAnswers: Readonly<Record<string, number>>,
): DomainProgressSummary {
  const totalChapters = domain.chapters.length;
  let completedCount = 0;
  let remainingMinutes = 0;
  let quizTotal = 0;
  let quizAnswered = 0;
  let quizCorrect = 0;

  for (const chapter of domain.chapters) {
    const key = getChapterKey(domain.slug, chapter.id);
    if (completedKeys.has(key)) {
      completedCount += 1;
    } else {
      remainingMinutes += chapter.estimatedMinutes;
    }

    for (const q of chapter.quiz) {
      quizTotal += 1;
      const chosen = quizAnswers[q.id];
      if (chosen !== undefined) {
        quizAnswered += 1;
        if (chosen === q.correctIndex) {
          quizCorrect += 1;
        }
      }
    }
  }

  const percentComplete =
    totalChapters === 0 ? 0 : Math.round((completedCount / totalChapters) * 100);
  const quizAccuracy =
    quizAnswered === 0 ? 0 : Math.round((quizCorrect / quizAnswered) * 100);

  return {
    completedCount,
    totalChapters,
    percentComplete,
    remainingMinutes,
    quizCorrect,
    quizAnswered,
    quizTotal,
    quizAccuracy,
  };
}

export function computeOverallStats(
  domains: DomainBook[],
  completedKeys: ReadonlySet<string>,
  quizAnswers: Readonly<Record<string, number>>,
): {
  totalDomains: number;
  totalChapters: number;
  completedChapters: number;
  totalQuestions: number;
  answeredQuestions: number;
  correctQuestions: number;
  accuracyPercent: number;
} {
  let totalChapters = 0;
  let completedChapters = 0;
  let totalQuestions = 0;
  let answeredQuestions = 0;
  let correctQuestions = 0;

  for (const domain of domains) {
    const summary = computeDomainProgress(domain, completedKeys, quizAnswers);
    totalChapters += summary.totalChapters;
    completedChapters += summary.completedCount;
    totalQuestions += summary.quizTotal;
    answeredQuestions += summary.quizAnswered;
    correctQuestions += summary.quizCorrect;
  }

  return {
    totalDomains: domains.length,
    totalChapters,
    completedChapters,
    totalQuestions,
    answeredQuestions,
    correctQuestions,
    accuracyPercent:
      answeredQuestions === 0
        ? 0
        : Math.round((correctQuestions / answeredQuestions) * 100),
  };
}

export function gradeQuizAnswer(
  question: QuizQuestion,
  selectedIndex: number,
): { isCorrect: boolean; label: string } {
  const isCorrect = selectedIndex === question.correctIndex;
  return {
    isCorrect,
    label: isCorrect ? 'Correct answer' : 'Review concept',
  };
}

export function flattenAllQuestions(domains: DomainBook[]): QuizQuestion[] {
  const list: QuizQuestion[] = [];
  for (const domain of domains) {
    for (const chapter of domain.chapters) {
      for (const question of chapter.quiz) {
        list.push(question);
      }
    }
  }
  return list;
}

export function findChapter(
  domains: DomainBook[],
  slug: string,
  chapterId?: string,
): { domain: DomainBook; chapter: BookChapter; chapterIndex: number } | null {
  const domain = domains.find((d) => d.slug === slug);
  if (!domain || domain.chapters.length === 0) {
    return null;
  }
  if (!chapterId) {
    return { domain, chapter: domain.chapters[0], chapterIndex: 0 };
  }
  const idx = domain.chapters.findIndex((c) => c.id === chapterId);
  const safeIdx = idx >= 0 ? idx : 0;
  return { domain, chapter: domain.chapters[safeIdx], chapterIndex: safeIdx };
}

/**
 * Deterministic simulation engine for all 24 interactive visual handbook diagrams.
 * Produces real-time technical metrics, dual-coded status, and contextual insights.
 */
export function evaluateDiagramSimulation(
  diagramId: string,
  stepIndex: number,
  modeIndex: 0 | 1,
  sliderValue: number,
): SimulationReadout {
  const isAlt = modeIndex === 1;

  switch (diagramId) {
    case 'ai-grad-descent': {
      const lr = sliderValue / 100;
      const epochs = isAlt ? Math.max(8, Math.round(12 / Math.max(lr, 0.02))) : Math.max(14, Math.round(28 / Math.max(lr, 0.02)));
      const diverges = lr > 0.65;
      const loss = diverges
        ? (1.4 + lr * 2.1).toFixed(2)
        : Math.max(0.06, 0.92 - stepIndex * 0.21 - (isAlt ? 0.08 : 0) + Math.abs(lr - 0.15) * 0.4).toFixed(2);
      return {
        status: diverges ? 'critical' : lr < 0.06 ? 'elevated' : 'nominal',
        statusLabel: diverges ? 'Diverging' : lr < 0.06 ? 'Slow convergence' : 'Converging',
        metrics: [
          { label: 'Learning rate', value: lr.toFixed(2) },
          { label: 'Validation loss', value: loss },
          { label: 'Est. epochs', value: diverges ? '∞' : `${epochs}` },
        ],
        liveInsight: diverges
          ? 'Step size overshoots the valley floor—loss oscillates upward. Interview fix: decay learning rate or apply Adam with gradient clipping.'
          : isAlt
            ? 'Adam adapts per-parameter step sizes using first and second moments, stabilizing noisy mini-batch gradients.'
            : 'Vanilla SGD moves strictly down the negative gradient; moderate learning rates balance speed and stability.',
      };
    }

    case 'ai-transformer': {
      const seqLen = sliderValue;
      const complexityOps = Math.round((seqLen * seqLen) / 1000);
      const kvCacheMb = Math.round(seqLen * (isAlt ? 0.14 : 0.42));
      const highMem = seqLen > 12000 && !isAlt;
      return {
        status: highMem ? 'elevated' : 'nominal',
        statusLabel: highMem ? 'Memory bound' : 'Optimal attention',
        metrics: [
          { label: 'Attention pairs', value: `${complexityOps}k` },
          { label: 'KV cache size', value: `${kvCacheMb} MB` },
          { label: 'Heads active', value: isAlt ? 'GQA (8 KV)' : 'MHA (32 KV)' },
        ],
        liveInsight: isAlt
          ? 'Grouped-Query Attention shares K/V heads across query groups, cutting KV-cache memory ~66% with minimal quality loss.'
          : 'Standard Multi-Head Attention scales O(N²) with sequence length; KV caching prevents recomputing past tokens during decoding.',
      };
    }

    case 'ai-threshold': {
      const threshold = sliderValue / 100;
      const precision = Math.min(99, Math.round(52 + threshold * 48 - (isAlt ? 6 : 0)));
      const recall = Math.max(18, Math.round(98 - threshold * 72 + (isAlt ? 5 : 0)));
      const f1 = Math.round((2 * precision * recall) / Math.max(1, precision + recall));
      const imbalanced = precision < 65 || recall < 55;
      return {
        status: imbalanced ? 'elevated' : 'nominal',
        statusLabel: imbalanced ? 'Skewed trade-off' : 'Balanced F1',
        metrics: [
          { label: 'Precision', value: `${precision}%` },
          { label: 'Recall', value: `${recall}%` },
          { label: 'F1 Score', value: `${f1}%` },
        ],
        liveInsight: isAlt
          ? 'With class imbalance (1% fraud), accuracy is misleading—interviewers look for PR-AUC and cost-weighted thresholds.'
          : `Raising threshold to ${threshold.toFixed(2)} reduces false positives (higher precision) at the expense of missed positives (lower recall).`,
      };
    }

    case 'sec-oauth-jwt': {
      const ttlMin = sliderValue;
      const riskHigh = ttlMin > 60 && !isAlt;
      return {
        status: riskHigh ? 'critical' : ttlMin > 30 ? 'elevated' : 'nominal',
        statusLabel: riskHigh ? 'High blast radius' : ttlMin > 30 ? 'Moderate exposure' : 'Hardened session',
        metrics: [
          { label: 'Access token TTL', value: `${ttlMin} min` },
          { label: 'Revocation', value: isAlt ? 'Immediate' : 'Until expiry' },
          { label: 'Signature', value: isAlt ? 'RS256 + PKCE' : 'HS256' },
        ],
        liveInsight: isAlt
          ? 'Short-lived access tokens paired with rotating HttpOnly refresh tokens and PKCE prevent token theft and replay attacks.'
          : 'Long-lived stateless JWTs cannot be easily revoked if leaked—always pair short TTLs with refresh token rotation.',
      };
    }

    case 'sec-owasp': {
      const payloadIntensity = sliderValue;
      const compromised = !isAlt;
      return {
        status: compromised ? 'critical' : 'nominal',
        statusLabel: compromised ? 'Exploit succeeds' : 'Attack neutralized',
        metrics: [
          { label: 'Injection attempts', value: `${payloadIntensity}/s` },
          { label: 'DB query status', value: compromised ? 'Tainted SQL' : 'Parameterized' },
          { label: 'CSP / Output', value: compromised ? 'Unescaped' : 'Encoded + CSP' },
        ],
        liveInsight: compromised
          ? 'String concatenation lets untrusted input alter SQL AST structure or inject executable DOM scripts.'
          : 'Prepared statements strictly separate SQL syntax from bound data parameters, making SQL injection structurally impossible.',
      };
    }

    case 'sec-crypto': {
      const keyBits = sliderValue;
      const weak = !isAlt && keyBits < 2048;
      const handshakeMs = isAlt ? Math.round(1.2 + keyBits / 320) : Math.round(8 + keyBits / 180);
      return {
        status: weak ? 'critical' : 'nominal',
        statusLabel: weak ? 'Deprecated strength' : 'Quantum-aware classical',
        metrics: [
          { label: 'Key strength', value: isAlt ? `ECC ${Math.round(keyBits / 8)}-bit` : `RSA ${keyBits}-bit` },
          { label: 'Handshake CPU', value: `${handshakeMs} ms` },
          { label: 'Bulk cipher', value: 'AES-256-GCM' },
        ],
        liveInsight: isAlt
          ? 'Elliptic Curve (ECDH/Ed25519) delivers equivalent security to RSA-3072 with ~10x smaller keys and faster TLS handshakes.'
          : 'Asymmetric keys exchange a symmetric session key; AES-GCM then encrypts payload traffic with integrity authentication.',
      };
    }

    case 'java-jvm-gc': {
      const allocMb = sliderValue;
      const pauseMs = isAlt
        ? Math.round(6 + allocMb * 0.04)
        : Math.round(28 + allocMb * 0.24);
      const gcPressure = pauseMs > 120;
      return {
        status: gcPressure ? 'critical' : pauseMs > 45 ? 'elevated' : 'nominal',
        statusLabel: gcPressure ? 'STW pause spike' : pauseMs > 45 ? 'Minor GC active' : 'Low-latency GC',
        metrics: [
          { label: 'Alloc rate', value: `${allocMb} MB/s` },
          { label: 'P99 GC pause', value: `${pauseMs} ms` },
          { label: 'Collector', value: isAlt ? 'ZGC / G1 Tuned' : 'Default Parallel' },
        ],
        liveInsight: isAlt
          ? 'Generational ZGC performs concurrent marking and relocation using colored pointers, keeping pauses sub-10ms even on large heaps.'
          : 'Most objects die young in Eden; surviving objects promote to Old Gen where Full GC triggers Stop-The-World latency spikes.',
      };
    }

    case 'java-spring-flow': {
      const rps = sliderValue;
      const poolUsage = Math.min(100, Math.round((rps / (isAlt ? 2800 : 800)) * 100));
      const saturated = poolUsage >= 85;
      return {
        status: saturated ? 'critical' : poolUsage >= 60 ? 'elevated' : 'nominal',
        statusLabel: saturated ? 'Thread pool saturated' : poolUsage >= 60 ? 'High concurrency' : 'Healthy throughput',
        metrics: [
          { label: 'Incoming traffic', value: `${rps} req/s` },
          { label: 'Worker pool', value: `${poolUsage}%` },
          { label: 'Concurrency', value: isAlt ? 'Virtual Threads' : '200 OS Threads' },
        ],
        liveInsight: isAlt
          ? 'Java 21 Virtual Threads unmount cleanly during blocking JDBC/HTTP calls, scaling Tomcat throughput without reactive rewrite.'
          : 'DispatcherServlet routes requests through Security Filters, Controller, @Transactional Service, and HikariCP DB pool.',
      };
    }

    case 'java-jpa-n1': {
      const orders = sliderValue;
      const sqlQueries = isAlt ? 1 : orders + 1;
      const latencyMs = isAlt ? Math.round(4 + orders * 0.08) : Math.round(6 + orders * 2.4);
      return {
        status: !isAlt && orders > 25 ? 'critical' : !isAlt ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'Single JOIN query' : 'N+1 query storm',
        metrics: [
          { label: 'Parent rows', value: `${orders}` },
          { label: 'SQL round-trips', value: `${sqlQueries}` },
          { label: 'Est. DB latency', value: `${latencyMs} ms` },
        ],
        liveInsight: isAlt
          ? 'JOIN FETCH / @EntityGraph collapses N+1 lazy-loading round-trips into one deterministic SQL query.'
          : `Fetching ${orders} orders triggers 1 initial SELECT plus ${orders} hidden lazy SELECTs inside the loop—classic Hibernate interview trap.`,
      };
    }

    case 'js-event-loop': {
      const blockingMs = sliderValue;
      const fps = blockingMs > 50 ? Math.max(8, Math.round(1000 / blockingMs)) : 60;
      const jank = blockingMs > 16;
      return {
        status: blockingMs > 60 ? 'critical' : jank ? 'elevated' : 'nominal',
        statusLabel: blockingMs > 60 ? 'Main thread blocked' : jank ? 'Frame drops' : '60 fps fluid',
        metrics: [
          { label: 'Sync task time', value: `${blockingMs} ms` },
          { label: 'Frame rate', value: `${fps} fps` },
          { label: 'Queue priority', value: isAlt ? 'Microtask first' : 'Macrotask next' },
        ],
        liveInsight: isAlt
          ? 'Microtasks (Promise.then, queueMicrotask) drain completely before the browser paints or picks the next setTimeout macrotask.'
          : 'Any synchronous computation above 16.6ms blocks rendering and input events; offload heavy work to Web Workers.',
      };
    }

    case 'js-ssr-hydration': {
      const bundleKb = sliderValue;
      const fcpMs = isAlt ? Math.round(180 + bundleKb * 0.2) : Math.round(320 + bundleKb * 1.6);
      const ttiMs = isAlt ? Math.round(fcpMs + bundleKb * 0.9) : Math.round(fcpMs + bundleKb * 1.1);
      return {
        status: ttiMs > 1800 ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'Fast First Paint' : ttiMs > 1800 ? 'Slow JS parse' : 'Client interactive',
        metrics: [
          { label: 'JS bundle', value: `${bundleKb} KB` },
          { label: 'First Paint (FCP)', value: `${fcpMs} ms` },
          { label: 'Interactive (TTI)', value: `${ttiMs} ms` },
        ],
        liveInsight: isAlt
          ? 'SSR streams pre-rendered HTML immediately for fast FCP and SEO, then hydrates event listeners incrementally.'
          : 'Pure CSR ships an empty shell until JS downloads, parses, and executes—code-splitting and lazy routes keep TTI fast.',
      };
    }

    case 'js-btree-index': {
      const rowsK = sliderValue;
      const pagesRead = isAlt ? Math.max(3, Math.ceil(Math.log2(rowsK * 1000) / 5)) : Math.round(rowsK * 12);
      const queryMs = isAlt ? (0.4 + pagesRead * 0.15).toFixed(1) : (pagesRead * 0.08).toFixed(1);
      return {
        status: !isAlt && rowsK > 200 ? 'critical' : !isAlt ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'O(log N) Index Seek' : 'O(N) Full Table Scan',
        metrics: [
          { label: 'Table rows', value: `${rowsK}k` },
          { label: 'Disk pages read', value: `${pagesRead}` },
          { label: 'Query time', value: `${queryMs} ms` },
        ],
        liveInsight: isAlt
          ? 'A B-Tree index navigates root -> branch -> leaf in ~3–4 disk reads regardless of millions of rows; covering indexes avoid heap lookups.'
          : 'Without a matching leftmost index prefix, Postgres/MySQL scans every page sequentially—watch for functions on indexed columns.',
      };
    }

    case 'bd-lambda-kappa': {
      const eventsK = sliderValue;
      const e2eSec = isAlt ? (0.4 + eventsK * 0.004).toFixed(1) : (18 + eventsK * 0.12).toFixed(1);
      return {
        status: !isAlt && eventsK > 300 ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'Unified Stream (Kappa)' : 'Batch + Speed (Lambda)',
        metrics: [
          { label: 'Ingest rate', value: `${eventsK}k evt/s` },
          { label: 'Data freshness', value: `${e2eSec} s` },
          { label: 'Codebases', value: isAlt ? '1 stream engine' : '2 (Batch + Stream)' },
        ],
        liveInsight: isAlt
          ? 'Kappa replays immutable event logs through a single streaming engine (Flink/Spark Structured Streaming), eliminating dual-code drift.'
          : 'Lambda guarantees exact batch recomputation over HDFS/S3 while serving approximate low-latency views from a speed layer.',
      };
    }

    case 'bd-spark-dag': {
      const skewPct = sliderValue;
      const stragglerSec = isAlt
        ? Math.round(12 + skewPct * 0.14)
        : Math.round(14 + skewPct * 1.45);
      const skewed = !isAlt && skewPct > 45;
      return {
        status: skewed ? 'critical' : skewPct > 30 && !isAlt ? 'elevated' : 'nominal',
        statusLabel: skewed ? 'Executor OOM / Straggler' : isAlt ? 'Salted & Balanced' : 'Balanced shuffle',
        metrics: [
          { label: 'Key skew', value: `${skewPct}%` },
          { label: 'Stage duration', value: `${stragglerSec} s` },
          { label: 'Strategy', value: isAlt ? 'Salting + AQE' : 'Default Hash Shuffle' },
        ],
        liveInsight: isAlt
          ? 'Key salting and Spark Adaptive Query Execution (AQE) split hot partitions and broadcast small join tables to avoid network shuffles.'
          : 'Wide transformations (groupByKey, join) trigger disk/network shuffles; one hot key stalls the entire stage on a single executor.',
      };
    }

    case 'bd-kafka-stream': {
      const consumers = sliderValue;
      const partitions = 6;
      const activeConsumers = Math.min(consumers, partitions);
      const idleConsumers = Math.max(0, consumers - partitions);
      const throughputK = activeConsumers * (isAlt ? 42 : 28);
      return {
        status: idleConsumers > 0 ? 'elevated' : 'nominal',
        statusLabel: idleConsumers > 0 ? `${idleConsumers} idle consumer(s)` : 'Full partition parallelism',
        metrics: [
          { label: 'Topic partitions', value: `${partitions}` },
          { label: 'Active / Idle', value: `${activeConsumers} / ${idleConsumers}` },
          { label: 'Throughput', value: `${throughputK}k msg/s` },
        ],
        liveInsight:
          idleConsumers > 0
            ? `A partition is owned by at most one consumer per group—adding consumers beyond ${partitions} partitions leaves ${idleConsumers} idle.`
            : 'Kafka guarantees strict message ordering within a single partition; partition keys (e.g., userId) keep related events ordered.',
      };
    }

    case 'net-tls-handshake': {
      const rttMs = sliderValue;
      const handshakeMs = isAlt ? rttMs : rttMs * 2;
      return {
        status: handshakeMs > 180 ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'TLS 1.3 (1-RTT)' : 'TLS 1.2 (2-RTT)',
        metrics: [
          { label: 'Network RTT', value: `${rttMs} ms` },
          { label: 'TLS setup time', value: `${handshakeMs} ms` },
          { label: 'Forward secrecy', value: isAlt ? 'Mandatory ECDHE' : 'Optional' },
        ],
        liveInsight: isAlt
          ? 'TLS 1.3 removes legacy RSA key exchange and sends key shares in ClientHello, cutting setup latency in half with mandatory Perfect Forward Secrecy.'
          : 'TCP 3-way handshake (SYN, SYN-ACK, ACK) takes 1 RTT before TLS begins; TLS 1.2 adds 2 additional RTTs before encrypted HTTP flows.',
      };
    }

    case 'net-zero-trust': {
      const lateralHops = sliderValue;
      const exposedNodes = isAlt ? 1 : Math.min(12, lateralHops * 2);
      return {
        status: !isAlt && exposedNodes >= 6 ? 'critical' : !isAlt ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'Micro-segmented mTLS' : 'Flat perimeter risk',
        metrics: [
          { label: 'Compromise hops', value: `${lateralHops}` },
          { label: 'Blast radius', value: `${exposedNodes} svc(s)` },
          { label: 'East-West auth', value: isAlt ? 'Strict mTLS' : 'Implicit IP trust' },
        ],
        liveInsight: isAlt
          ? 'Zero Trust assumes breach: every service-to-service call requires mutual TLS identity verification and least-privilege policy.'
          : 'Perimeter-only firewalls allow an attacker who bypasses the DMZ to pivot laterally across internal subnets unchecked.',
      };
    }

    case 'net-ddos-syn': {
      const synK = sliderValue;
      const backlogPct = isAlt ? Math.min(35, Math.round(synK * 0.25)) : Math.min(100, Math.round(synK * 1.4));
      return {
        status: backlogPct >= 90 ? 'critical' : backlogPct >= 55 ? 'elevated' : 'nominal',
        statusLabel: backlogPct >= 90 ? 'SYN backlog exhausted' : isAlt ? 'SYN Cookies active' : 'Under load',
        metrics: [
          { label: 'SYN flood rate', value: `${synK}k/s` },
          { label: 'Half-open table', value: `${backlogPct}%` },
          { label: 'Mitigation', value: isAlt ? 'SYN Cookies + Anycast' : 'Stateful backlog' },
        ],
        liveInsight: isAlt
          ? 'SYN Cookies encode connection state cryptographically in the TCP sequence number, allocating zero server memory until the final ACK arrives.'
          : 'Spoofed SYN packets fill the kernel half-open queue waiting for ACKs that never arrive, blocking legitimate users.',
      };
    }

    case 'cloud-k8s-pods': {
      const cpuPct = sliderValue;
      const targetReplicas = isAlt ? Math.min(10, Math.max(2, Math.ceil(cpuPct / 22))) : 2;
      const overloaded = !isAlt && cpuPct > 80;
      return {
        status: overloaded ? 'critical' : cpuPct > 65 && !isAlt ? 'elevated' : 'nominal',
        statusLabel: overloaded ? 'Pod CPU throttling' : isAlt ? 'HPA auto-scaled' : 'Fixed replicas',
        metrics: [
          { label: 'Cluster CPU', value: `${cpuPct}%` },
          { label: 'Running Pods', value: `${targetReplicas}` },
          { label: 'Healing', value: 'Liveness + Readiness' },
        ],
        liveInsight: isAlt
          ? 'Horizontal Pod Autoscaler scales replicas from metrics while Readiness probes prevent traffic from hitting uninitialized containers.'
          : 'Without HPA and resource limits, traffic spikes saturate fixed pods and can trigger OOMKill cascading restarts.',
      };
    }

    case 'cloud-cicd-canary': {
      const canaryPct = sliderValue;
      const errorRate = isAlt ? (0.04 + canaryPct * 0.001).toFixed(2) : (0.12 + canaryPct * 0.045).toFixed(2);
      const rollback = !isAlt && canaryPct >= 25;
      return {
        status: rollback ? 'critical' : !isAlt && canaryPct >= 10 ? 'elevated' : 'nominal',
        statusLabel: rollback ? 'Auto-rollback triggered' : isAlt ? 'Healthy canary shift' : 'Elevated 5xx on v2',
        metrics: [
          { label: 'Canary traffic', value: `${canaryPct}%` },
          { label: 'Canary 5xx rate', value: `${errorRate}%` },
          { label: 'SLO gate', value: rollback ? 'Halted (<1%)' : 'Passing' },
        ],
        liveInsight: rollback
          ? 'Automated SLO monitoring detects error budget burn at low canary weight and shifts 100% traffic back to v1 in seconds.'
          : 'Progressive canary rollout limits blast radius compared to big-bang releases; pair with backward-compatible DB migrations.',
      };
    }

    case 'cloud-vpc-iam': {
      const azCount = sliderValue;
      const sla = azCount >= 3 ? '99.99%' : azCount === 2 ? '99.95%' : '99.50%';
      return {
        status: azCount === 1 ? 'elevated' : 'nominal',
        statusLabel: azCount === 1 ? 'Single-AZ risk' : `${azCount}-AZ High Availability`,
        metrics: [
          { label: 'Active AZs', value: `${azCount}` },
          { label: 'Availability SLA', value: sla },
          { label: 'DB subnet', value: isAlt ? 'Private + IAM Role' : 'Public SG' },
        ],
        liveInsight: isAlt
          ? 'Keep databases in private subnets with zero public IPs; compute uses short-lived IAM Instance Roles instead of static access keys.'
          : 'Multi-AZ load balancers route around data-center outages; never expose internal storage tiers directly to an Internet Gateway.',
      };
    }

    case 'sd-caching': {
      const hitRate = sliderValue;
      const dbQps = Math.round(10000 * (1 - hitRate / 100));
      const p95Ms = Math.round((hitRate / 100) * 3 + (1 - hitRate / 100) * (isAlt ? 42 : 68));
      return {
        status: hitRate < 60 ? 'critical' : hitRate < 80 ? 'elevated' : 'nominal',
        statusLabel: hitRate < 60 ? 'DB origin overload' : 'Cache shielding origin',
        metrics: [
          { label: 'Cache hit ratio', value: `${hitRate}%` },
          { label: 'Origin DB QPS', value: `${dbQps}` },
          { label: 'P95 latency', value: `${p95Ms} ms` },
        ],
        liveInsight: isAlt
          ? 'Write-Through keeps cache and DB strongly consistent at higher write latency; add jittered TTLs to prevent cache stampedes.'
          : 'Cache-Aside lazy-loads only requested keys, keeping RAM lean—guard hot keys with single-flight locking on misses.',
      };
    }

    case 'sd-cap-sharding': {
      const shards = sliderValue;
      const rebalancePct = isAlt ? Math.round(100 / Math.max(2, shards)) : Math.round(((shards - 1) / Math.max(2, shards)) * 100);
      return {
        status: !isAlt && rebalancePct > 70 ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'Consistent Hash Ring' : 'Modulo Hash Re-shuffle',
        metrics: [
          { label: 'Active shards', value: `${shards}` },
          { label: 'Keys moved (+1 node)', value: `${rebalancePct}%` },
          { label: 'Partition mode', value: isAlt ? 'CP (Quorum)' : 'AP (Eventual)' },
        ],
        liveInsight: isAlt
          ? 'Consistent hashing with virtual nodes moves only ~1/N keys when scaling shards, avoiding massive cluster-wide cache/data invalidation.'
          : 'During a network partition (P), systems must choose Consistency (reject stale reads) or Availability (serve possibly stale data).',
      };
    }

    case 'sd-rate-limiter': {
      const burstRps = sliderValue;
      const limit = isAlt ? 600 : 400;
      const dropped = Math.max(0, burstRps - limit);
      return {
        status: dropped > 250 ? 'critical' : dropped > 0 ? 'elevated' : 'nominal',
        statusLabel: dropped > 0 ? '429 Throttling active' : 'Within token budget',
        metrics: [
          { label: 'Incoming burst', value: `${burstRps} req/s` },
          { label: 'Allowed / 429', value: `${Math.min(burstRps, limit)} / ${dropped}` },
          { label: 'Algorithm', value: isAlt ? 'Token Bucket' : 'Sliding Window' },
        ],
        liveInsight: isAlt
          ? 'Token Bucket allows controlled short bursts up to bucket capacity while enforcing average steady-state throughput via Redis Lua scripts.'
          : 'Sliding Window Log/Counter prevents edge-of-minute 2x burst spikes that break naive Fixed Window rate limiters.',
      };
    }

    case 'py-object-model': {
      const items = sliderValue;
      const ramKb = isAlt ? 1 : Math.round(items * 0.08);
      return {
        status: !isAlt && items > 80000 ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'Lazy O(1) Generator' : 'Eager List in RAM',
        metrics: [
          { label: 'Records processed', value: `${items.toLocaleString()}` },
          { label: 'Peak heap memory', value: `${ramKb} KB` },
          { label: 'Evaluation', value: isAlt ? 'yield next()' : '[x for x in ...]' },
        ],
        liveInsight: isAlt
          ? 'Generators yield one item at a time with constant ~1 KB RAM—essential when streaming giant CSV/log files.'
          : 'List comprehensions materialize all elements into RAM at once; watch shallow vs. deep copy aliasing on nested lists.',
      };
    }

    case 'py-oop-solid': {
      const subclasses = sliderValue;
      const coupled = !isAlt && subclasses > 4;
      return {
        status: coupled ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'Composed & Decoupled' : coupled ? 'Fragile Base Class' : 'Basic Hierarchy',
        metrics: [
          { label: 'Payment types', value: `${subclasses}` },
          { label: 'Extensibility', value: isAlt ? 'Open/Closed' : 'Requires edits' },
          { label: 'Pattern', value: isAlt ? 'Composition + ABC' : 'Deep Inheritance' },
        ],
        liveInsight: isAlt
          ? 'Dependency Inversion (depend on abstract PaymentGateway interface) lets you swap Stripe or Razorpay without touching CheckoutService.'
          : 'Deep multi-level inheritance couples child classes tightly to parent internals; prefer small interfaces and composition.',
      };
    }

    case 'git-rebase-flow': {
      const commits = sliderValue;
      return {
        status: !isAlt && commits > 12 ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'Linear Rebase History' : 'Merge Commit Graph',
        metrics: [
          { label: 'Feature commits', value: `${commits}` },
          { label: 'History shape', value: isAlt ? 'Straight line' : 'Branching tree' },
          { label: 'Undo safety', value: 'git reflog 90d' },
        ],
        liveInsight: isAlt
          ? 'Rebasing your private feature branch replays commits cleanly onto main—never rebase shared branches others already pulled.'
          : 'Merge preserves exact chronological commit SHAs without rewriting history; git reflog rescues accidentally reset commits.',
      };
    }

    case 'dbms-norm-acid': {
      const concurrentTx = sliderValue;
      const conflictRisk = isAlt ? Math.min(8, Math.round(concurrentTx * 0.15)) : Math.min(48, Math.round(concurrentTx * 0.9));
      return {
        status: !isAlt && conflictRisk > 25 ? 'critical' : !isAlt ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'MVCC Snapshot Safe' : 'Write Skew Risk',
        metrics: [
          { label: 'Concurrent TXs', value: `${concurrentTx}/s` },
          { label: 'Anomaly rate', value: `${conflictRisk}%` },
          { label: 'Isolation', value: isAlt ? 'Repeatable Read+' : 'Read Uncommitted' },
        ],
        liveInsight: isAlt
          ? 'MVCC lets readers read consistent snapshots without blocking writers, while atomic transactions preserve ACID invariants.'
          : 'Weak isolation levels allow Dirty Reads and Lost Updates during concurrent balance transfers.',
      };
    }

    case 'os-process-deadlock': {
      const threads = sliderValue;
      const deadlocked = !isAlt && threads >= 4;
      return {
        status: deadlocked ? 'critical' : !isAlt ? 'elevated' : 'nominal',
        statusLabel: deadlocked ? 'Circular Wait Deadlock' : isAlt ? 'Deadlock-Free Order' : 'Contended Locks',
        metrics: [
          { label: 'Active workers', value: `${threads}` },
          { label: 'Wait state', value: deadlocked ? 'Blocked ∞' : 'Progressing' },
          { label: 'Lock rule', value: isAlt ? 'Global ID order' : 'Arbitrary A/B' },
        ],
        liveInsight: isAlt
          ? 'Acquiring locks in strict ascending resource-ID order breaks the Circular Wait Coffman condition mathematically.'
          : 'When Thread 1 holds Lock A waiting for B while Thread 2 holds Lock B waiting for A, both freeze permanently.',
      };
    }

    case 'py-collections-bench': {
      const n = sliderValue;
      const opsMs = isAlt ? (0.4 + n * 0.0001).toFixed(1) : (n * 0.018).toFixed(1);
      const slow = !isAlt && n > 20000;
      return {
        status: slow ? 'critical' : !isAlt && n > 8000 ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'O(1) Set / Deque' : slow ? 'O(N²) Bottleneck' : 'Linear Scan',
        metrics: [
          { label: 'Input size', value: `${n.toLocaleString()}` },
          { label: 'Est. runtime', value: `${opsMs} ms` },
          { label: 'Structure', value: isAlt ? 'set / deque' : 'list scan/pop(0)' },
        ],
        liveInsight: isAlt
          ? 'Hash-based sets/dicts resolve membership in O(1), and collections.deque pops from the left in O(1) without shifting array elements.'
          : 'Calling `x in list` or `list.pop(0)` inside a loop turns an O(N) job into O(N²), causing TLE in coding assessments.',
      };
    }

    case 'sql-join-window': {
      const rows = sliderValue;
      const scans = isAlt ? 1 : Math.max(2, Math.round(rows / 500));
      return {
        status: !isAlt && rows > 10000 ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'Single-Pass Window' : 'Correlated Subquery',
        metrics: [
          { label: 'Employee rows', value: `${rows.toLocaleString()}` },
          { label: 'Pass multiplier', value: `${scans}x` },
          { label: 'SQL strategy', value: isAlt ? 'CTE + DENSE_RANK()' : 'Nested Subquery' },
        ],
        liveInsight: isAlt
          ? 'Window functions compute per-department rankings in one sorted pass while keeping all columns visible—ideal for Top-N per group.'
          : 'Correlated subqueries re-execute once per outer row unless the query optimizer rewrites them into a hash join.',
      };
    }

    case 'cn-http-cors': {
      const assets = sliderValue;
      const tcpConns = isAlt ? 1 : Math.min(6, assets);
      const latencyMs = isAlt ? Math.round(45 + assets * 3) : Math.round(70 + assets * 18);
      return {
        status: !isAlt && assets > 18 ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'HTTP/2 Multiplexed' : 'HTTP/1.1 HoL Blocked',
        metrics: [
          { label: 'Parallel assets', value: `${assets}` },
          { label: 'TCP connections', value: `${tcpConns}` },
          { label: 'Page fetch time', value: `${latencyMs} ms` },
        ],
        liveInsight: isAlt
          ? 'HTTP/2 multiplexes dozens of binary streams over a single TLS connection with HPACK header compression.'
          : 'HTTP/1.1 opens up to 6 parallel TCP sockets per origin and still suffers head-of-line blocking when large assets stall a socket.',
      };
    }

    case 'py-fastapi-async': {
      const reqs = sliderValue;
      const p95Ms = isAlt ? Math.round(120 + reqs * 0.4) : Math.round(200 + reqs * 18);
      const blocked = !isAlt && reqs > 25;
      return {
        status: blocked ? 'critical' : !isAlt ? 'elevated' : 'nominal',
        statusLabel: blocked ? 'Event Loop Blocked' : isAlt ? 'Async Non-Blocking' : 'Serialized Waits',
        metrics: [
          { label: 'Concurrent users', value: `${reqs}` },
          { label: 'P95 API latency', value: `${p95Ms} ms` },
          { label: 'HTTP client', value: isAlt ? 'httpx.AsyncClient' : 'sync requests.get' },
        ],
        liveInsight: isAlt
          ? 'Awaiting httpx.AsyncClient yields control back to Uvicorn’s event loop during Gemini/DB waits, serving hundreds of users cleanly.'
          : 'Calling synchronous requests.get() inside an async def endpoint freezes the entire Uvicorn event loop for every connected user!',
      };
    }

    case 'py-flask-wsgi': {
      const workers = sliderValue;
      const maxRps = workers * (isAlt ? 140 : 45);
      return {
        status: workers === 1 && !isAlt ? 'critical' : workers < 2 ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'Gunicorn + App Factory' : workers === 1 ? 'Single Dev Server' : 'Multi-Worker WSGI',
        metrics: [
          { label: 'Gunicorn workers', value: `${workers}` },
          { label: 'Est. throughput', value: `${maxRps} req/s` },
          { label: 'Server', value: isAlt ? 'Nginx + Gunicorn' : 'Flask dev server' },
        ],
        liveInsight: isAlt
          ? 'Gunicorn forks (2×CPU + 1) isolated worker processes behind Nginx while create_app() keeps Blueprints and test configs clean.'
          : 'Flask’s built-in development server is single-process and unsafe for production; always deploy via Gunicorn WSGI workers.',
      };
    }

    case 'py-auth-jwt': {
      const ttlMin = sliderValue;
      const unsafe = !isAlt && ttlMin > 60;
      return {
        status: unsafe ? 'critical' : !isAlt ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'Rotated HttpOnly + RBAC' : unsafe ? 'Stolen Token Window' : 'Long-Lived JWT',
        metrics: [
          { label: 'Access JWT TTL', value: `${ttlMin} min` },
          { label: 'Storage', value: isAlt ? 'Memory + HttpOnly' : 'localStorage' },
          { label: 'Revocation', value: isAlt ? 'Instant DB revoke' : 'Wait for expiry' },
        ],
        liveInsight: isAlt
          ? '15-minute access tokens paired with DB-backed rotating HttpOnly refresh cookies protect against XSS theft and allow instant logout.'
          : 'Storing long-lived JWTs in localStorage exposes them to any XSS script and prevents immediate revocation after password reset.',
      };
    }

    case 'py-sqlalchemy-test': {
      const rows = sliderValue;
      const queries = isAlt ? 2 : rows + 1;
      return {
        status: !isAlt && rows > 20 ? 'critical' : !isAlt ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'selectinload (2 SQL)' : 'ORM N+1 Storm',
        metrics: [
          { label: 'Parent records', value: `${rows}` },
          { label: 'SQL queries', value: `${queries}` },
          { label: 'Loader strategy', value: isAlt ? 'selectinload()' : 'Default lazy' },
        ],
        liveInsight: isAlt
          ? 'SQLAlchemy selectinload() fetches parents in 1 query and all children in 1 IN (...) query—paired cleanly with Alembic migrations and pytest fixtures.'
          : 'Iterating over lazy relationships inside a serializer fires N hidden SELECT queries per request.',
      };
    }

    case 'java-hashmap-streams': {
      const collisions = sliderValue;
      const lookupCost = isAlt ? Math.ceil(Math.log2(Math.max(2, collisions))) : collisions;
      return {
        status: !isAlt && collisions > 8 ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'Java 8+ RB-Tree O(log N)' : 'Linked List O(N)',
        metrics: [
          { label: 'Bucket collisions', value: `${collisions}` },
          { label: 'Worst-case steps', value: `${lookupCost}` },
          { label: 'Bucket form', value: isAlt && collisions >= 8 ? 'Red-Black Tree' : 'Linked List' },
        ],
        liveInsight: isAlt
          ? 'Once a HashMap bucket reaches 8 entries (and table capacity ≥ 64), Java 8 converts the chain into a balanced Red-Black Tree.'
          : 'A poor hashCode() returning a constant collapses HashMap from O(1) to O(N) linked-list search—always override equals() and hashCode() properly.',
      };
    }

    case 'java-spring-cloud-gateway': {
      const instances = sliderValue;
      const failSafe = isAlt && instances >= 2;
      return {
        status: !isAlt ? 'elevated' : failSafe ? 'nominal' : 'elevated',
        statusLabel: failSafe ? 'Eureka HA + Gateway' : isAlt ? 'Single Instance' : 'Hardcoded URLs',
        metrics: [
          { label: 'Service replicas', value: `${instances}` },
          { label: 'Discovery', value: isAlt ? 'Eureka lb://svc' : 'Static localhost' },
          { label: 'Edge security', value: 'Stateless JWT Filter' },
        ],
        liveInsight: isAlt
          ? 'Spring Cloud API Gateway validates JWTs at the edge and load-balances across healthy Eureka-registered replicas dynamically.'
          : 'Hardcoding host:port URLs breaks immediately when containers restart or scale horizontally in Docker/Kubernetes.',
      };
    }

    case 'sd-mysql-explain': {
      const rowsK = sliderValue;
      const rowsExamined = isAlt ? Math.max(12, Math.round(Math.log2(rowsK * 1000) * 8)) : rowsK * 1000;
      const queryMs = isAlt ? (0.8 + Math.log2(rowsK) * 0.35).toFixed(1) : (rowsK * 0.42).toFixed(1);
      return {
        status: !isAlt && rowsK >= 250 ? 'critical' : !isAlt ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'Using index (Covering)' : 'type: ALL (Full Scan)',
        metrics: [
          { label: 'EXPLAIN type', value: isAlt ? 'range (idx)' : 'ALL (scan)' },
          { label: 'Rows examined', value: rowsExamined.toLocaleString() },
          { label: 'Query latency', value: `${queryMs} ms` },
        ],
        liveInsight: isAlt
          ? 'A composite index (customer_id, status, created_at) satisfies equality + range predicates and reads straight from the leaf B+Tree without touching the primary table.'
          : 'Without a composite index matching the leftmost prefix, InnoDB scans every clustered leaf page—killing throughput as orders grow past 250k rows.',
      };
    }

    case 'sd-capacity-blueprint': {
      const peakRps = sliderValue;
      const dbQps = isAlt ? Math.round(peakRps * 0.12) : peakRps;
      const overloaded = !isAlt && dbQps > 3500;
      return {
        status: overloaded ? 'critical' : !isAlt && dbQps > 2000 ? 'elevated' : 'nominal',
        statusLabel: overloaded ? 'Single DB Saturated' : isAlt ? 'Cached + Read-Replica HA' : 'Direct Origin Traffic',
        metrics: [
          { label: 'Peak Traffic', value: `${peakRps.toLocaleString()} req/s` },
          { label: 'Origin DB QPS', value: `${dbQps.toLocaleString()}/s` },
          { label: 'Architecture', value: isAlt ? 'CDN + Redis + Replicas' : 'App -> Single DB' },
        ],
        liveInsight: isAlt
          ? 'Adding CDN + 88% Redis Cache-Aside cuts Origin DB QPS by ~8x so one primary + 2 read replicas handle massive spikes cleanly.'
          : 'Sending 100% of peak traffic directly to a single relational DB saturates connections and disk IOPS well before app servers run out of CPU.',
      };
    }

    case 'cloud-docker-layers': {
      const rebuilds = sliderValue;
      const imageMb = isAlt ? 112 : 890;
      const buildSec = isAlt ? Math.round(6 + rebuilds * 0.9) : Math.round(52 + rebuilds * 4.5);
      const bloated = !isAlt && rebuilds >= 8;
      return {
        status: bloated ? 'critical' : !isAlt ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'Multi-Stage + Layer Hit' : bloated ? 'Cache Bust + 890MB Bloat' : 'Slow Uncached Build',
        metrics: [
          { label: 'Final image', value: `${imageMb} MB` },
          { label: 'CI build time', value: `${buildSec}s` },
          { label: 'Container user', value: isAlt ? 'Non-root UID' : 'root (UID 0)' },
        ],
        liveInsight: isAlt
          ? 'Copying requirements.txt/pom.xml before app source preserves dependency cache layers; multi-stage builds drop compilers and run as non-root.'
          : 'Running COPY . . before installing dependencies busts Docker layer cache on every single code edit and ships build tools + root privileges to prod.',
      };
    }

    case 'sec-soc-siem': {
      const alertsPerHr = sliderValue;
      const mttdMin = isAlt ? Math.max(4, Math.round(alertsPerHr * 0.08)) : Math.round(45 + alertsPerHr * 0.85);
      const fatigued = !isAlt && alertsPerHr >= 60;
      return {
        status: fatigued ? 'critical' : !isAlt ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'SIEM Correlated + NIST IR' : fatigued ? 'Alert Fatigue Breach' : 'Manual Log Triage',
        metrics: [
          { label: 'Raw alerts/hr', value: `${alertsPerHr}` },
          { label: 'MTTD (Triage)', value: `${mttdMin} min` },
          { label: 'Containment', value: isAlt ? 'Isolate + Revoke Keys' : 'Ad-hoc Reboot' },
        ],
        liveInsight: isAlt
          ? 'SIEM correlation rules collapse noisy failed logins into high-fidelity True Positives, then NIST IR isolates hosts and preserves volatile RAM before eradication.'
          : 'Manually sifting raw logs creates alert fatigue—and rebooting a compromised server wipes in-memory forensic evidence without closing the attacker entry point.',
      };
    }

    case 'ai-rag-pipeline': {
      const chunks = sliderValue;
      const hallucinationPct = isAlt ? Math.max(3, Math.round(9 - Math.min(6, chunks * 0.05))) : Math.min(44, Math.round(18 + chunks * 0.28));
      const grounded = isAlt;
      return {
        status: !grounded && hallucinationPct >= 28 ? 'critical' : !grounded ? 'elevated' : 'nominal',
        statusLabel: grounded ? 'Hybrid BM25+Vector + Rerank' : 'Naive Stuffing / Drift',
        metrics: [
          { label: 'Indexed chunks', value: `${chunks}k` },
          { label: 'Hallucination risk', value: `${hallucinationPct}%` },
          { label: 'Retrieval mode', value: isAlt ? 'HNSW + BM25 + RRF' : 'Single Dense Top-3' },
        ],
        liveInsight: isAlt
          ? 'Combining dense pgvector HNSW embeddings with BM25 keyword search (RRF) plus cross-encoder reranking catches exact acronyms/IDs and grounds myMentor answers.'
          : 'Naive fixed-size chunking + dense-only retrieval misses exact error codes or schema names and feeds noisy context into the prompt, spiking hallucinations.',
      };
    }

    case 'net-cidr-triage': {
      const hostsNeeded = sliderValue;
      const prefix = hostsNeeded <= 2 ? 30 : hostsNeeded <= 6 ? 29 : hostsNeeded <= 14 ? 28 : hostsNeeded <= 30 ? 27 : hostsNeeded <= 62 ? 26 : hostsNeeded <= 126 ? 25 : 24;
      const usable = Math.pow(2, 32 - prefix) - 2;
      const wasted = isAlt ? usable - hostsNeeded : Math.max(0, 254 - hostsNeeded);
      const bloated = !isAlt && wasted > 180;
      return {
        status: bloated ? 'critical' : !isAlt && wasted > 100 ? 'elevated' : 'nominal',
        statusLabel: isAlt ? `Right-Sized /${prefix} VLSM` : 'Wasteful Flat /24',
        metrics: [
          { label: 'Subnet CIDR', value: isAlt ? `/${prefix} (${usable} usable)` : '/24 (254 usable)' },
          { label: 'Unused IPs', value: `${wasted}` },
          { label: 'Triage order', value: isAlt ? 'L1→L7 (ip/ping/dig)' : 'Random guessing' },
        ],
        liveInsight: isAlt
          ? 'VLSM picks the smallest 2^h - 2 subnet fitting your host count (reserving network + broadcast IPs), and L1→L7 CLI checks isolate NIC vs. Gateway vs. DNS in 60 seconds.'
          : 'Allocating flat /24 subnets everywhere wastes IPv4 space and expands Layer-2 broadcast domains; pair proper CIDR sizing with 802.1Q VLAN segmentation.',
      };
    }

    case 'hr-star-pitch': {
      const followUps = sliderValue;
      const actionPct = isAlt ? 55 : 20;
      const vague = !isAlt && followUps >= 4;
      return {
        status: vague ? 'critical' : !isAlt ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'STAR-L (55% Action)' : vague ? 'Vague / Rambling Risk' : 'Story Too Generic',
        metrics: [
          { label: 'Action budget', value: `${actionPct}% ("I" focus)` },
          { label: 'Depth probes', value: `${followUps} handled` },
          { label: 'Proof metric', value: isAlt ? 'SEO 56→85 / 25+ APIs' : 'No metrics cited' },
        ],
        liveInsight: isAlt
          ? 'Spending 55% of a 90-second answer on your personal engineering Action + closing with a measurable Result (e.g., Banking Digest SEO 56 → 85) earns instant interviewer trust.'
          : 'Spending 70% on backstory and saying "we did it" without concrete trade-offs or metrics signals weak ownership under behavioral cross-questioning.',
      };
    }

    case 'hr-project-grilling': {
      const probes = sliderValue;
      const defenseScore = isAlt ? Math.min(98, 86 + probes * 2) : Math.max(32, 66 - probes * 7);
      return {
        status: !isAlt && defenseScore < 50 ? 'critical' : !isAlt ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'Full Stack Trade-off Mastery' : 'Surface-Level Recall',
        metrics: [
          { label: 'Senior probes', value: `${probes} rounds` },
          { label: 'Defense clarity', value: `${defenseScore}%` },
          { label: 'GitHub proof', value: isAlt ? 'TerraVault + myMentor' : 'Buzzwords only' },
        ],
        liveInsight: isAlt
          ? 'Explaining exact choices—TerraVault immutable revisions, myMentor Zustand vs. React Query split, and StoreBook Eureka/JWT—proves you wrote and understand your code.'
          : 'Reciting tech stacks without explaining WHY you picked Flask vs. FastAPI, how you fixed bugs, or how you would scale to 100K users fails senior technical grilling.',
      };
    }

    case 'hr-ctc-breakdown': {
      const ctcLpa = sliderValue;
      const fixedPct = isAlt ? 0.85 : 0.65;
      const monthlyInHand = Math.round(((ctcLpa * 100000 * fixedPct) / 12) * 0.91);
      const trap = !isAlt && ctcLpa >= 6;
      return {
        status: trap ? 'critical' : !isAlt ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'Clean Fixed-Heavy Offer' : 'Inflated Variable/ESOP CTC',
        metrics: [
          { label: 'Headline CTC', value: `₹${ctcLpa.toFixed(1)} LPA` },
          { label: 'Est. monthly in-hand', value: `₹${monthlyInHand.toLocaleString()}` },
          { label: 'Fixed ratio', value: `${Math.round(fixedPct * 100)}% fixed` },
        ],
        liveInsight: isAlt
          ? 'Always evaluate Fixed Base, notice period (30 vs. 90 days), service bonds, and learning stack—an ₹5.5 LPA 85%-fixed offer beats a ₹6.5 LPA offer padded with uncertain bonuses.'
          : 'Headline CTC often hides Employer PF, gratuity, joining clawbacks, and 20–30% variable pay—check the exact fixed component before signing.',
      };
    }

    case 'itsm-priority-sla': {
      const tickets = sliderValue;
      const slaBreachPct = isAlt ? Math.max(1, Math.round(tickets * 0.05)) : Math.min(48, Math.round(12 + tickets * 0.55));
      return {
        status: !isAlt && slaBreachPct >= 25 ? 'critical' : !isAlt ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'ITIL Matrix + KEDB Active' : 'SLA Breach Risk',
        metrics: [
          { label: 'Active queue', value: `${tickets} tickets` },
          { label: 'SLA breach risk', value: `${slaBreachPct}%` },
          { label: 'Routing', value: isAlt ? 'Impact × Urgency' : 'FIFO / Loudest caller' },
        ],
        liveInsight: isAlt
          ? 'Scoring Priority strictly via Impact × Urgency ensures P1 org-wide outages trigger immediate Major Incident escalation while known errors resolve fast via KEDB workarounds.'
          : 'Working tickets First-In-First-Out or letting individual VIPs override P1 outages causes SLA breaches and hides systemic Problems behind repeated Incidents.',
      };
    }

    case 'itsm-servicenow-cmdb': {
      const cis = sliderValue;
      const rcaMin = isAlt ? Math.max(6, Math.round(4 + cis * 0.12)) : Math.round(35 + cis * 1.4);
      return {
        status: !isAlt && rcaMin >= 60 ? 'critical' : !isAlt ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'CMDB Mapped + Flow Auto' : 'Blind Manual Routing',
        metrics: [
          { label: 'Linked CIs', value: `${cis}` },
          { label: 'Impact analysis', value: `${rcaMin} min` },
          { label: 'Ticket hygiene', value: isAlt ? 'Work Notes vs. Comments' : 'Mixed / No CI' },
        ],
        liveInsight: isAlt
          ? 'Linking every Incident and Change to its Configuration Item (CI) in the CMDB immediately reveals upstream/downstream blast radius and routes to the right Assignment Group.'
          : 'Logging tickets without a CMDB CI or mixing internal Work Notes with customer-facing Additional Comments creates ping-pong reassignments and awkward client leaks.',
      };
    }

    case 'itsm-l1-triage': {
      const calls = sliderValue;
      const fcrPct = isAlt ? Math.min(82, Math.round(72 + Math.min(10, calls * 0.1))) : Math.max(38, Math.round(58 - calls * 0.25));
      return {
        status: !isAlt && fcrPct < 50 ? 'critical' : !isAlt ? 'elevated' : 'nominal',
        statusLabel: isAlt ? 'High FCR + Clean Handoff' : 'Escalation Ping-Pong',
        metrics: [
          { label: 'Shift tickets', value: `${calls}` },
          { label: 'First Contact Res.', value: `${fcrPct}%` },
          { label: 'Escalation note', value: isAlt ? 'Steps + Logs + Scope' : '"User says broken"' },
        ],
        liveInsight: isAlt
          ? 'Verifying AD lockout status, DNS/VPN reachability, and KB workarounds at L1 drives 75%+ FCR—and complete Work Notes eliminate L2 bounce-backs.'
          : 'Escalating half-investigated tickets without error screenshots, affected user count, or ipconfig/ping output triggers ticket ping-pong and burns MTTR.',
      };
    }

    default:
      return {
        status: 'nominal',
        statusLabel: 'Active inspection',
        metrics: [
          { label: 'Step', value: `${stepIndex + 1}` },
          { label: 'Parameter', value: `${sliderValue}` },
        ],
        liveInsight: 'Step through each architectural stage and adjust the live parameter to observe trade-offs.',
      };
  }
}

export interface InlineTextSegment {
  text: string;
  isCode: boolean;
}

/**
 * Safely splits inline backtick-wrapped code phrases (e.g. `JOIN FETCH`) into typed tokens
 * so Angular renders crisp monospace spans without raw backticks or innerHTML injection.
 */
export function splitInlineCode(input: string): InlineTextSegment[] {
  if (!input.includes('`')) {
    return [{ text: input, isCode: false }];
  }
  const parts = input.split('`');
  if (parts.length < 3 || parts.length % 2 === 0) {
    return [{ text: input, isCode: false }];
  }
  const segments: InlineTextSegment[] = [];
  for (let i = 0; i < parts.length; i += 1) {
    const chunk = parts[i];
    if (!chunk) continue;
    segments.push({ text: chunk, isCode: i % 2 === 1 });
  }
  return segments;
}
