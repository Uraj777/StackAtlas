export type DomainCategory = 'AI & Data' | 'Security' | 'Full Stack' | 'Infrastructure' | 'Career & Ops';

export type TrackGroup =
  | 'core-foundation'
  | 'python-backend'
  | 'java-backend'
  | 'specialized';

export type DiagramNodeKind = 'client' | 'service' | 'data' | 'security' | 'compute' | 'layer';

export interface DiagramNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  width: number;
  height: number;
  kind: DiagramNodeKind;
}

export interface DiagramEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
  activeInSteps: number[];
  blockedInAlternateMode?: boolean;
}

export interface DiagramStep {
  title: string;
  summary: string;
  activeNodeIds: string[];
  highlightMetricNote: string;
}

export interface DiagramModeOption {
  label: string;
  description: string;
}

export interface DiagramSliderSpec {
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
}

export interface InteractiveDiagramSpec {
  id: string;
  title: string;
  subtitle: string;
  modes: [DiagramModeOption, DiagramModeOption];
  slider: DiagramSliderSpec;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  steps: DiagramStep[];
}

export interface GlossaryTerm {
  term: string;
  plainMeaning: string;
}

export interface PlainEnglishGuide {
  whyItMatters: string;
  everydayAnalogyTitle: string;
  everydayAnalogy: string;
  glossary: GlossaryTerm[];
}

export type ConceptVisualKind =
  | 'bias-variance'
  | 'attention-matrix'
  | 'confusion-matrix'
  | 'jwt-anatomy'
  | 'sqli-split'
  | 'crypto-vault'
  | 'jvm-memory'
  | 'spring-lifecycle'
  | 'n-plus-one'
  | 'event-loop'
  | 'render-pipeline'
  | 'btree-index'
  | 'row-vs-column'
  | 'spark-shuffle'
  | 'kafka-partitions'
  | 'tls-handshake'
  | 'network-zones'
  | 'syn-cookies'
  | 'k8s-anatomy'
  | 'canary-rollout'
  | 'observability-trace'
  | 'cache-hierarchy'
  | 'hash-ring'
  | 'token-bucket'
  | 'python-oop-memory'
  | 'dbms-acid-locks'
  | 'os-process-deadlock'
  | 'node-rest-pipeline'
  | 'py-collections-complexity'
  | 'sql-joins-windows'
  | 'http-dns-cors'
  | 'fastapi-di-async'
  | 'flask-factory-wsgi'
  | 'auth-jwt-rbac'
  | 'java-hashmap-streams'
  | 'spring-microservices-storebook'
  | 'mysql-innodb-btree'
  | 'sysdesign-case-blueprint'
  | 'docker-layers-compose'
  | 'soc-siem-ir-loop'
  | 'genai-rag-pipeline'
  | 'cidr-subnet-troubleshoot'
  | 'hr-star-framework'
  | 'hr-project-defense-map'
  | 'hr-ctc-negotiation'
  | 'itil-priority-lifecycle'
  | 'servicenow-cmdb-tables'
  | 'itsm-triage-escalation';

export interface ConceptVisualSpec {
  kind: ConceptVisualKind;
  title: string;
  caption: string;
  keyTakeawayCallout: string;
}

export interface MiniProjectSpec {
  title: string;
  estimatedMinutes: number;
  goal: string;
  architectureSteps: string[];
  deliverables: string[];
}

export interface ResumeDefenseNote {
  projectName: string;
  interviewPrompt: string;
  spokenScript: string;
  metricsToCite: string[];
}

export interface ConceptBlock {
  heading: string;
  body: string;
  steps?: string[];
  realWorldExample?: string;
  keyTakeaway: string;
}

export interface WorkedExample {
  title: string;
  scenario: string;
  steps: {
    stepTitle: string;
    detail: string;
  }[];
  finalAnswer: string;
}

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
  interviewTip: string;
}

export interface ComparisonRow {
  dimension: string;
  optionA: string;
  optionB: string;
  interviewRule: string;
}

export interface CodeBlueprint {
  title: string;
  language: string;
  snippet: string;
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  domainSlug: string;
  chapterId: string;
  difficulty: 'Foundational' | 'Applied' | 'System Design';
  prompt: string;
  options: string[];
  correctIndex: number;
  rationale: string;
}

export interface VivaPrompt {
  id: string;
  question: string;
  modelAnswer: string;
  likelyFollowUp: string;
}

export interface ChapterDepthPack {
  plainEnglishGuide: PlainEnglishGuide;
  conceptVisual: ConceptVisualSpec;
  deepConcepts: ConceptBlock[];
  workedExample: WorkedExample;
  miniProject?: MiniProjectSpec;
  extraPitfalls: string[];
  extraQuiz: QuizQuestion[];
  extraViva: VivaPrompt[];
  flashcards: FlashcardItem[];
}

export interface BookChapter {
  id: string;
  number: string;
  title: string;
  estimatedMinutes: number;
  mentalModel: string;
  interviewerFocus: string;
  plainEnglishGuide?: PlainEnglishGuide;
  conceptVisual?: ConceptVisualSpec;
  diagram: InteractiveDiagramSpec;
  concepts: ConceptBlock[];
  workedExample?: WorkedExample;
  miniProject?: MiniProjectSpec;
  resumeDefense?: ResumeDefenseNote;
  sqlLabRecommended?: boolean;
  foundationPractice?: { examples: { code: string; output: string; why: string }[]; task: string; solution: string };
  comparisonTitle: string;
  comparisonHeaders: [string, string, string];
  comparisonRows: ComparisonRow[];
  codeBlueprint: CodeBlueprint;
  pitfalls: string[];
  quiz: QuizQuestion[];
  vivaPrompts: VivaPrompt[];
  flashcards?: FlashcardItem[];
}

export interface DomainBook {
  slug: string;
  editionNumber: string;
  title: string;
  shortTitle: string;
  category: DomainCategory;
  trackGroup?: TrackGroup;
  trackLabel?: string;
  sprintHours: number;
  tagline: string;
  targetRoles: string[];
  coverImage?: string;
  coverPattern:
    | 'neural'
    | 'shield'
    | 'java-layers'
    | 'event-loop'
    | 'pipeline'
    | 'packet-grid'
    | 'cluster'
    | 'ring'
    | 'dialogue'
    | 'ticket-flow';
  chapters: BookChapter[];
}

export interface DailyDsaTask {
  id: string;
  title: string;
  pattern: string;
  tier: 'Tier 1' | 'Tier 2' | 'Tier 3';
  complexity: string;
  approachNote: string;
}

export interface FoundationDaySession {
  id: string;
  label: string;
  domainSlug: string;
  chapterId: string;
  estimatedMinutes: number;
}

export interface FoundationPlannerDay {
  day: number;
  title: string;
  hoursLabel: string;
  outcome: string;
  foundationSessions: FoundationDaySession[];
  parallelPairSuggestion: {
    domainSlug: string;
    chapterId: string;
    stackLabel: string;
    whyPairIt: string;
  };
  dailyDsaTasks: DailyDsaTask[];
}

export interface StudyPath {
  id: string;
  roleTitle: string;
  summary: string;
  totalHours: number;
  steps: {
    domainSlug: string;
    chapterId: string;
    whyItMatters: string;
  }[];
}

export interface SimulationReadout {
  status: 'nominal' | 'elevated' | 'critical';
  statusLabel: string;
  metrics: { label: string; value: string }[];
  liveInsight: string;
}

export interface DomainProgressSummary {
  completedCount: number;
  totalChapters: number;
  percentComplete: number;
  remainingMinutes: number;
  quizCorrect: number;
  quizAnswered: number;
  quizTotal: number;
  quizAccuracy: number;
}

export interface SearchMatchResult {
  domain: DomainBook;
  matchedChapters: BookChapter[];
}

export type SqlChallengeTier =
  | 'Tier 1 · Filtering & NULLs'
  | 'Tier 2 · JOINs & Anti-Joins'
  | 'Tier 3 · Subqueries & Sets'
  | 'Tier 4 · Window Functions'
  | 'Tier 5 · Analytics & StoreBook';

export interface SqlChallenge {
  id: string;
  number: string;
  title: string;
  tier: SqlChallengeTier;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  companySignal: string;
  prompt: string;
  whyInterviewersAsk: string;
  expectedColumns: string[];
  orderMatters: boolean;
  starterSql: string;
  hint: string;
  solutionSql: string;
  explanation: string;
}

export interface SqlExecutionResult {
  columns: string[];
  rows: (string | number | null)[][];
  rowCount: number;
  durationMs: number;
  error?: string;
}

export interface SqlVerificationResult {
  passed: boolean;
  message: string;
  expectedPreview?: {
    columns: string[];
    rows: (string | number | null)[][];
  };
}

export interface SqlTablePreview {
  name: string;
  description: string;
  columns: { name: string; type: string; keyNote?: string }[];
  sampleRows: (string | number | null)[][];
}
