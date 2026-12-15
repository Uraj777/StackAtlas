import { DomainBook } from '../core/models';

export const DOMAIN_HR_BEHAVIORAL: DomainBook = {
  slug: 'hr-behavioral',
  editionNumber: 'Vol. 09',
  title: 'HR, Behavioral & Resume Defense',
  shortTitle: 'HR & Behavioral',
  category: 'Career & Ops',
  trackGroup: 'specialized',
  trackLabel: 'Specialized Stack 07 · HR & Placement',
  sprintHours: 3.0,
  tagline:
    'STAR-L behavioral storytelling, senior technical defense of TerraVault, myMentor, StoreBook & Banking Digest, Indian CTC math, and offer negotiation.',
  targetRoles: [
    'Fresher SDE (4–7 LPA)',
    'Full-Stack / Backend Engineer',
    'Capgemini / TCS / Infosys / Product Startups',
    'Technical & Managerial HR Rounds',
  ],
  coverPattern: 'dialogue',
  chapters: [
    {
      id: 'star-method-behavioral',
      number: '01',
      title: '60-Second Self-Intro, STAR-L Method & Classic HR Traps',
      estimatedMinutes: 55,
      mentalModel:
        'HR and Managerial rounds are NOT small talk—they evaluate four hiring signals: Ownership ("I" not vague "we"), Structured Communication (STAR-L), Coachability (turning mistakes into habits), and Low-Risk Reliability.',
      interviewerFocus:
        'Every campus and off-campus drive opens with "Tell me about yourself" and probes failures, team conflict, weaknesses, tight deadlines, and "Why should we hire you?" Candidates who ramble or recite clichés lose offers even after clearing coding rounds.',
      plainEnglishGuide: {
        whyItMatters:
          'Roughly 30–40% of fresher rejections happen AFTER clearing DSA/Technical rounds—because candidates sound unconvincing on ownership, give fake "perfectionist" weaknesses, or cannot explain their impact concisely in 60–90 seconds.',
        everydayAnalogyTitle: 'A Crisp Movie Trailer vs. Reading the Whole Script',
        everydayAnalogy:
          'When an interviewer asks "Tell me about yourself," they want a **60-second trailer** showing your strongest skills and two measurable builds—not a 5-minute biography starting from 10th-grade hobbies.',
        glossary: [
          {
            term: 'Present → Past → Future Pitch',
            plainMeaning:
              '3-part 60-second intro: who you are & core stack now, 2 concrete proven outcomes, and why this exact role/team excites you.',
          },
          {
            term: 'STAR-L Framework',
            plainMeaning:
              'Situation (15%) → Task (10%) → Action (55%, using "I") → Result (15%, measurable) → Learning (5%, preventive habit).',
          },
          {
            term: 'Story Bank (6 Reusable Stories)',
            plainMeaning:
              'Six pre-rehearsed authentic experiences (Bug Fix, SEO Impact, Tough Trade-off, Conflict, Deadline, Mistake) that answer 30+ behavioral prompts.',
          },
          {
            term: 'Authentic Weakness Formula',
            plainMeaning:
              'Real non-fatal skill gap + concrete system you built to fix it + proof of improvement (never "I work too hard" or "I am a perfectionist").',
          },
          {
            term: 'Bar-Raiser Follow-Up Probe',
            plainMeaning:
              'When an interviewer interrupts with "What did YOU specifically write?" or "What would you do differently?" to verify real ownership.',
          },
        ],
      },
      conceptVisual: {
        kind: 'hr-star-framework',
        title: 'STAR-L Time Budget for Crisp 90-Second Behavioral Answers',
        caption:
          'Allocate 55% of your speaking time to your personal Action ("I"), backed by a concrete metric in Result and a forward-looking engineering habit in Learning.',
        keyTakeawayCallout:
          'Situation + Task should take under 25 seconds combined—interviewers grade your Action and measurable Result.',
      },
      diagram: {
        id: 'hr-star-pitch',
        title: 'Behavioral Answer Clarity & Follow-Up Stress Simulator',
        subtitle:
          'Test how your story holds up under increasing senior interviewer follow-ups when told ad-hoc vs. structured via STAR-L (55% Action).',
        modes: [
          {
            label: 'Ad-Hoc Rambling ("We fixed it")',
            description: '70% backstory, vague "we" phrasing, and zero before/after metrics.',
          },
          {
            label: 'STAR-L Structured (55% "I" Action)',
            description: '20s context, 50s specific engineering actions, measurable proof & learning.',
          },
        ],
        slider: {
          label: 'Interviewer Follow-Up Depth Probes',
          unit: 'probes',
          min: 1,
          max: 8,
          step: 1,
          defaultValue: 5,
        },
        nodes: [
          { id: 'sit', label: 'Situation + Task', sublabel: '25% (~22 sec)', x: 24, y: 112, width: 132, height: 74, kind: 'client' },
          { id: 'act', label: 'Personal Action', sublabel: '55% ("I" decisions)', x: 188, y: 112, width: 142, height: 74, kind: 'compute' },
          { id: 'res', label: 'Quantified Result', sublabel: '15% (Before → After)', x: 362, y: 112, width: 138, height: 74, kind: 'service' },
          { id: 'lrn', label: 'Learning Habit', sublabel: '5% (Prevents repeat)', x: 532, y: 112, width: 128, height: 74, kind: 'security' },
        ],
        edges: [
          { id: 'hs1', from: 'sit', to: 'act', label: 'Clear goal', activeInSteps: [0, 1] },
          { id: 'hs2', from: 'act', to: 'res', label: 'Verified fix', activeInSteps: [1, 2] },
          { id: 'hs3', from: 'res', to: 'lrn', label: 'Systemic habit', activeInSteps: [2, 3] },
        ],
        steps: [
          {
            title: '1. Frame Context Tightly (Situation + Task)',
            summary: 'Give the project, constraint, and your responsibility in 2–3 sentences max so the panel immediately grasps the stakes.',
            activeNodeIds: ['sit'],
            highlightMetricNote: 'Example: "While freelancing on Banking Digest, organic traffic lagged due to a 56 Lighthouse SEO score."',
          },
          {
            title: '2. Deliver High-Signal Personal Actions (55%)',
            summary: 'Switch deliberately to "I" and name exact tools, trade-offs, and debugging steps (Lighthouse audit, JSON-LD, WebP sizing, Docker/SQL fixes).',
            activeNodeIds: ['sit', 'act'],
            highlightMetricNote: 'Concrete technical nouns prove authenticity—no one can fake debugging details.',
          },
          {
            title: '3. Close With Measurable Impact (Result)',
            summary: 'Cite before/after proof: SEO 56 → 85 (+29 pts), 99.9% uptime, 25+ Postman-validated APIs, or zero data loss.',
            activeNodeIds: ['act', 'res'],
            highlightMetricNote: 'Metrics anchor your story in the interviewer’s written scorecard.',
          },
          {
            title: '4. Add the Engineering Takeaway (Learning)',
            summary: 'End with one sentence explaining the habit or checklist you now use on every project (like pre-commit checks or automated tests).',
            activeNodeIds: ['res', 'lrn'],
            highlightMetricNote: 'Shows senior growth mindset and coachability.',
          },
        ],
      },
      concepts: [
        {
          heading: '1. Your Tailored 60-Second "Tell Me About Yourself" Script',
          body: 'Never recite your family background or high-school percentages unless explicitly asked. Follow **Present → Past Proof → Future Fit** in ~130 words (60 seconds spoken calmly):',
          steps: [
            'Present: "I’m Utkarsh Raj, a final-year B.Tech CSE student (8.19 CGPA) focused on Python and Java full-stack backend development, SQL, and Dockerized deployments."',
            'Past Proof: "I’ve built production-style backends including myMentor (FastAPI + React 19 + TypeScript), TerraVault (Flask 3 + Supabase PostgreSQL with immutable revision history), and StoreBook (Spring Boot microservices + Eureka + JWT from Capgemini Exceller training), and delivered contract work for Banking Digest lifting Lighthouse SEO from 56 to 85 at 99.9% uptime."',
            'Future Fit: "I’m excited about this role because I want to bring strong CS fundamentals and hands-on backend/cloud ownership to real customer-facing systems."',
          ],
          keyTakeaway: 'Rehearse your 60-second intro aloud with a timer until it sounds conversational—not memorized like a robot.',
        },
        {
          heading: '2. Mastering the STAR-L 55% Action Rule',
          body: 'Most candidates spend 60 seconds describing the college project backstory and 10 seconds saying "so we fixed the bug." Flip that ratio: keep Situation + Task under 25 seconds, spend 45–50 seconds detailing **your** exact diagnostic steps and decisions, and close with a number + learning.',
          keyTakeaway: 'When describing team projects, briefly credit the team ("My teammate owned UI styling while I designed the FastAPI services and PostgreSQL schema") so "I" sounds collaborative, not arrogant.',
        },
        {
          heading: '3. Answering "What Is Your Biggest Weakness?" & Failure Questions',
          body: 'Hiring managers instantly flag fake weaknesses ("I work too hard", "I’m a perfectionist") as evasive, and fatal weaknesses ("I miss deadlines" or "I hate teamwork") as red flags.',
          realWorldExample: 'Strong authentic answer: "Early on, I used to dive straight into coding features before hardening repo hygiene and automated tests—for example, I once caught a tracked `.env` file during a self-audit on an early Flask repo. Since then, I enforce a day-one checklist: `.gitignore` + `.env.example`, Docker healthchecks, and smoke tests before writing core endpoints."',
          keyTakeaway: 'Real non-fatal flaw + concrete corrective system + evidence it worked = instant credibility.',
        },
        {
          heading: '4. Handling Team Conflict & Disagreement Questions',
          body: 'Never bad-mouth a teammate or claim "I’ve never had a conflict." Show **disagree-with-data, commit-to-outcome**: listen to their concern first, evaluate both options objectively on user impact/deadline/maintainability, run a quick prototype or benchmark if needed, and align on the best trade-off.',
          keyTakeaway: 'Interviewers want to know: "Will this person create drama or solve disagreements calmly with engineering facts?"',
        },
        {
          heading: '5. The 6-Story Behavioral Bank (Reuse Across 30+ Prompts)',
          body: 'Instead of memorizing 50 separate HR answers, prepare 6 vivid STAR-L stories on one index card: (1) Production Impact (`Banking Digest` SEO 56 → 85), (2) Architecture Ownership (`TerraVault` immutable revisions), (3) Learning Fast (`StoreBook` Spring Cloud + Eureka), (4) Complex Bug/Debugging (`myMentor` async/state sync), (5) Mistake & Hygiene Fix (`.env` / testing discipline), and (6) Team Alignment / Tight Deadline.',
          keyTakeaway: 'Almost every behavioral question ("pressure", "leadership", "initiative", "mistake", "proud moment") maps cleanly to one of your 6 core stories.',
        },
      ],
      workedExample: {
        title: 'Turning a Generic Failure Answer Into a High-Scoring STAR-L Response',
        scenario:
          'HR asks: *"Tell me about a mistake you made on a technical project and how you handled it."*',
        steps: [
          {
            stepTitle: 'Situation & Task (20s)',
            detail: 'While rapidly prototyping TerraVault (my Flask 3 + Supabase CMS), I was focused on shipping the immutable revision workflow and Docker setup quickly.',
          },
          {
            stepTitle: 'Action — Own It + Fix Systemically (45s)',
            detail: 'During a pre-deployment security review of my repo, I caught that my local `.env` and `__pycache__` had been tracked in Git. I immediately treated the keys as compromised—rotated credentials, removed sensitive files from tracking, added strict `.gitignore` and `.dockerignore` rules, and committed a clean `.env.example` template alongside automated GitHub Actions checks.',
          },
          {
            stepTitle: 'Result & Learning (20s)',
            detail: 'Zero unauthorized access occurred, and now every new repo I initialize (including myMentor) starts with `.gitignore`, `.env.example`, and pre-commit secret scanning on commit #1.',
          },
        ],
        finalAnswer:
          'Demonstrates honesty, real AppSec competence (rotate keys first!), and a permanent preventive engineering habit—scoring top marks in both HR and Technical rounds.',
      },
      miniProject: {
        title: 'Build Your Personal 1-Page 6-Story STAR-L Cue Sheet & 60s Recorded Pitch',
        estimatedMinutes: 35,
        goal: 'Write bullet-only STAR-L cues (not word-for-word essays) for 6 authentic experiences and record a 60-second audio check of your self-introduction.',
        architectureSteps: [
          'Draft your 60-second Present → Past Proof → Future intro (~130 words) and time yourself speaking naturally.',
          'Map 6 stories (Banking Digest SEO, TerraVault revisions, myMentor monolith, StoreBook microservices, Git hygiene mistake, team deadline) into 4 bullet points each: S/T, 3 "I" Actions, Metric Result, Learning.',
          'Practice answering 5 random prompts out loud without reading full sentences—keeping every story between 75 and 100 seconds.',
        ],
        deliverables: [
          '1-page pre-interview cue card usable 10 minutes before any HR or Hiring Manager call.',
        ],
      },
      resumeDefense: {
        projectName: 'Banking Digest (Contract Web Developer) — Measurable Impact Story',
        interviewPrompt:
          'Tell me about a time you delivered measurable business value under real-world constraints.',
        spokenScript:
          'During my contract work for Banking Digest, their publication pages had a Lighthouse SEO score of 56, hurting organic discoverability. My goal was to boost technical SEO without breaking live publishing or causing downtime. I ran a full Lighthouse audit, refactored nested divs into semantic HTML5 landmarks, added Article JSON-LD structured data, converted heavy assets to WebP with explicit width/height attributes to eliminate Cumulative Layout Shift, and validated across mobile viewports. That raised Lighthouse SEO from 56 to 85 (+29 points) while maintaining 99.9% uptime—and taught me to always benchmark before and after optimizing.',
        metricsToCite: [
          'Lighthouse SEO: 56 → 85 (+29 points)',
          '99.9% live production uptime',
          'Semantic HTML5 + JSON-LD + WebP + CLS elimination',
        ],
      },
      comparisonTitle: 'Weak vs. High-Signal Behavioral Answers',
      comparisonHeaders: ['Dimension', 'Option A', 'Option B'],
      comparisonRows: [
        {
          dimension: 'Self-Intro Focus',
          optionA: 'Reciting school marks, hobbies, and family bio (3 min)',
          optionB: 'Present stack → 2 proven build metrics → Role fit (60 sec)',
          interviewRule: 'Hook the interviewer in the first 30 seconds with relevant engineering signal.',
        },
        {
          dimension: 'Pronoun Usage',
          optionA: '"We built the backend and we fixed the bug"',
          optionB: '"My teammate built X; I designed the schema, API, and tests"',
          interviewRule: 'Clear personal ownership ("I") while respecting teammates.',
        },
        {
          dimension: 'Weakness Prompt',
          optionA: '"I am a perfectionist / I work too hard"',
          optionB: 'Real non-fatal habit + concrete fix + verified improvement',
          interviewRule: 'Self-awareness beats rehearsed humble-brags every single time.',
        },
        {
          dimension: 'Conflict Prompt',
          optionA: '"My teammate was lazy so I did everything myself"',
          optionB: 'Listened first → compared options with data → aligned on goal',
          interviewRule: 'Never blame teammates—show calm technical alignment.',
        },
      ],
      codeBlueprint: {
        title: 'Reusable 90-Second STAR-L Spoken Template',
        language: 'text',
        snippet: `[S - 12s] "While building <Project>, we hit <specific technical/user constraint>."
[T - 10s] "I was responsible for <exact module/metric goal> under <deadline/limit>."
[A - 48s] "First, I measured/diagnosed <root cause using Tool X>. Next, I evaluated
          <Option A vs Option B> and chose <Option B> because <trade-off>. Then I
          implemented <exact technical steps> and verified with <test/audit>."
[R - 15s] "As a result, <Metric> improved from <Before> to <After> with <Zero regressions>."
[L -  5s] "Since then, I always <preventive engineering habit> from day one."`,
        explanation:
          'Follow this exact timing skeleton so your behavioral stories stay tight, concrete, and impossible to derail with follow-up probes.',
      },
      pitfalls: [
        'Starting "Tell me about yourself" with "First of all thank you for this golden opportunity, my name is…, my father is…". Jump straight into your engineering identity and strongest proof.',
        'Speaking for 4+ minutes nonstop on one behavioral question—keep initial answers ~90 seconds and let the interviewer ask follow-ups.',
        'Bad-mouthing a previous professor, teammate, or college curriculum during HR rounds.',
        'Claiming you have "no weaknesses" or recycling the overused "perfectionist" cliché.',
      ],
      quiz: [
        {
          id: 'hr-c1-q1',
          domainSlug: 'hr-behavioral',
          chapterId: 'star-method-behavioral',
          difficulty: 'Foundational',
          prompt: 'In a crisp 90-second STAR-L behavioral answer, roughly what percentage of your speaking time should go to the **Action** phase?',
          options: ['10%', '20%', '50–60%', '95%'],
          correctIndex: 2,
          rationale: 'Interviewers hire based on what YOU actually did and decided—Action deserves ~55% of your speaking time.',
        },
        {
          id: 'hr-c1-q2',
          domainSlug: 'hr-behavioral',
          chapterId: 'star-method-behavioral',
          difficulty: 'Applied',
          prompt: 'Which answer to "What is your biggest weakness?" builds the strongest trust with an HR or Hiring Manager?',
          options: [
            '"I am a perfectionist and I care too much about code quality."',
            '"I struggle to wake up on time and sometimes miss sprint deadlines."',
            'Naming a genuine non-fatal growth area, the concrete engineering habit you adopted to address it, and evidence of recent improvement',
            '"Honestly, I don’t really have any weaknesses."',
          ],
          correctIndex: 2,
          rationale: 'Authentic self-awareness paired with a concrete corrective system signals high coachability without raising red flags.',
        },
        {
          id: 'hr-c1-q3',
          domainSlug: 'hr-behavioral',
          chapterId: 'star-method-behavioral',
          difficulty: 'Foundational',
          prompt: 'What is the ideal length and structure for "Tell me about yourself" in a fresher tech interview?',
          options: [
            '4–5 minutes chronologically from 10th grade to final year',
            '60–75 seconds following Present (role/stack) → Past Proof (2 concrete projects/metrics) → Future Fit (why this role)',
            '10 seconds stating only your name and college',
            'Reading every single line of your resume verbatim',
          ],
          correctIndex: 1,
          rationale: 'A tight 60-second Present → Past Proof → Future pitch immediately steers the conversation toward your strongest projects.',
        },
        {
          id: 'hr-c1-q4',
          domainSlug: 'hr-behavioral',
          chapterId: 'star-method-behavioral',
          difficulty: 'Applied',
          prompt: 'During a team-project question, why do interviewers often interrupt candidates who repeatedly say "we built" and "we debugged"?',
          options: [
            'They dislike teamwork',
            'They cannot isolate what the candidate personally designed, coded, and owned versus what teammates did',
            'Using "we" is grammatically incorrect',
            'They want candidates to take credit for their teammates’ work',
          ],
          correctIndex: 1,
          rationale: 'Briefly frame the team split, then use "I" accurately to describe your own concrete technical contributions.',
        },
        {
          id: 'hr-c1-q5',
          domainSlug: 'hr-behavioral',
          chapterId: 'star-method-behavioral',
          difficulty: 'Applied',
          prompt: 'How should you respond when asked about a disagreement with a teammate over a technical design choice?',
          options: [
            'Say you never disagree with anyone to avoid conflict',
            'Explain how you listened to their reasoning, compared both approaches using objective criteria/data, and aligned around the best outcome',
            'Complain that your teammate didn’t know enough and you overrode them silently',
            'Say you always escalate immediately to the manager on every minor disagreement',
          ],
          correctIndex: 1,
          rationale: 'Calm, data-driven collaboration and willingness to listen are prime managerial-round signals.',
        },
        {
          id: 'hr-c1-q6',
          domainSlug: 'hr-behavioral',
          chapterId: 'star-method-behavioral',
          difficulty: 'Applied',
          prompt: 'Why does adding the "L" (Learning) at the end of STAR elevate a failure/mistake story?',
          options: [
            'It makes the answer longer',
            'It proves you turned a one-time mistake into a permanent preventive engineering habit so it won’t recur on the job',
            'It shifts blame away from you',
            'It replaces the need for a measurable Result',
          ],
          correctIndex: 1,
          rationale: 'Every engineer makes mistakes; great hires convert mistakes into checklists, tests, or guardrails.',
        },
        {
          id: 'hr-c1-q7',
          domainSlug: 'hr-behavioral',
          chapterId: 'star-method-behavioral',
          difficulty: 'Applied',
          prompt: 'Which closing result statement carries the highest impact in a fresher resume story?',
          options: [
            '"Everyone liked the website a lot."',
            '"It became much faster and better optimized."',
            '"Lighthouse SEO jumped from 56 to 85 (+29 points) while holding 99.9% uptime."',
            '"We submitted the project on time and got good marks."',
          ],
          correctIndex: 2,
          rationale: 'Concrete before → after metrics make your contribution memorable and verifiable.',
        },
      ],
      vivaPrompts: [
        {
          id: 'hr-c1-v1',
          question: 'Tell me about yourself.',
          modelAnswer:
            'I’m Utkarsh Raj, a B.Tech CSE graduate (8.19 CGPA) specializing in Python and Java backend and full-stack engineering with SQL and Docker. I’ve built projects like myMentor (FastAPI + React 19 + TypeScript), TerraVault (Flask 3 + Supabase PostgreSQL with immutable revision history), and StoreBook (Spring Boot microservices + Eureka + JWT), and also delivered contract work for Banking Digest lifting Lighthouse SEO from 56 to 85 at 99.9% uptime. I’m excited about this role to apply strong CS fundamentals and ownership to production engineering teams.',
          likelyFollowUp: 'Which of those projects challenged you the most technically, and why?',
        },
        {
          id: 'hr-c1-v2',
          question: 'Why should we hire you over other CSE freshers with similar grades?',
          modelAnswer:
            'Three concrete reasons: first, I don’t just write classroom code—I’ve shipped real multi-tier apps across Python, Java, React, SQL, and Docker plus live contract SEO work with measurable results (56 → 85). Second, I invest deeply in CS fundamentals like SQL tuning, security hygiene, and system design. Third, I take end-to-end ownership—debugging systematically and documenting cleanly so teams can rely on me quickly.',
          likelyFollowUp: 'Give me one example where you picked up an unfamiliar technology rapidly.',
        },
        {
          id: 'hr-c1-v3',
          question: 'Tell me about a time you failed or made a mistake.',
          modelAnswer:
            'Use the STAR-L Git hygiene / testing story: own the oversight directly without excuses, explain the exact corrective steps (credential rotation, `.gitignore`/`.dockerignore`, `.env.example`, automated checks), and state the permanent day-one checklist you now follow on every project.',
          likelyFollowUp: 'How do you make sure your code doesn’t break production when you’re working under a tight deadline?',
        },
        {
          id: 'hr-c1-v4',
          question: 'Describe a time you had to learn a completely new stack under a deadline.',
          modelAnswer:
            'During Capgemini Exceller training while building StoreBook, I had to wire Spring Cloud API Gateway, Netflix Eureka discovery, stateless JWT filters, and Docker Compose within a tight sprint. I broke it into vertical slices—first proving single-service CRUD + MySQL, then adding Eureka registration, then centralizing JWT auth at the Gateway—and validated 25+ endpoints systematically in Postman.',
          likelyFollowUp: 'How do you usually debug when documentation and StackOverflow don’t match your exact version?',
        },
        {
          id: 'hr-c1-v5',
          question: 'Where do you see yourself in 3 years?',
          modelAnswer:
            'In year 1, I want to become a dependable engineer who ships clean, well-tested features independently and understands our production systems deeply. By years 2–3, I want to grow into a strong Backend/Full-Stack engineer owning critical services, mentoring newer freshers, and contributing to reliability and architecture decisions within the company.',
          likelyFollowUp: 'Would you be comfortable starting on bug fixes, support tooling, or testing before owning brand-new greenfield features?',
        },
      ],
      flashcards: [
        {
          id: 'hr-c1-f1',
          front: '60-Second Self-Intro Structure',
          back: 'Present (Role + Core Stack) → Past Proof (2 Projects/Metrics) → Future Fit (Why This Company/Role).',
          interviewTip: 'Never start with family bio or 10th-grade scores unless asked.',
        },
        {
          id: 'hr-c1-f2',
          front: 'STAR-L Speaking Time Split',
          back: 'Situation 15% · Task 10% · Action 55% ("I") · Result 15% (Metric) · Learning 5% (Habit).',
          interviewTip: 'Total target: ~90 seconds so the interviewer stays engaged.',
        },
        {
          id: 'hr-c1-f3',
          front: 'Formula for "Biggest Weakness"',
          back: 'Genuine non-fatal habit + Concrete system/checklist you built + Proof it improved your work.',
          interviewTip: 'Never say "perfectionist", "workaholic", or "I have no weaknesses".',
        },
        {
          id: 'hr-c1-f4',
          front: 'How to handle "We" vs. "I" in team stories',
          back: '1 sentence outlining team split, then switch strictly to "I" for the design, code, and debugging you owned.',
          interviewTip: 'Shows both teamwork and unmistakable personal ownership.',
        },
        {
          id: 'hr-c1-f5',
          front: 'Your Top 4 Quantified Resume Metrics',
          back: 'Banking Digest SEO 56→85 (+29 pts) · 99.9% uptime · StoreBook 25+ Postman APIs · 8.19 CGPA.',
          interviewTip: 'Always be ready to explain HOW you measured every number on your resume.',
        },
      ],
    },
    {
      id: 'resume-project-deep-dive',
      number: '02',
      title: 'Defending Your GitHub & Resume Projects Under Senior Grilling',
      estimatedMinutes: 65,
      mentalModel:
        'Senior engineers don’t grill your projects to trap you—they ask "Why Flask vs. FastAPI?", "Walk through one request end-to-end", and "How does this break at 100K users?" to verify you actually engineered the system rather than copy-pasting a tutorial.',
      interviewerFocus:
        'Every word on your resume and public GitHub (`Uraj777/TerraVault`, `Uraj777/myMentor`, `StoreBook`, `Banking Digest`) is fair game. Expect deep dives on schema design, auth, state management, deployment, toughest bugs, and honest V2 scaling upgrades.',
      plainEnglishGuide: {
        whyItMatters:
          'In 4–7 LPA fresher interviews, a strong 10-minute project defense often outweighs getting stuck on one edge case in a LeetCode medium. Knowing the exact architecture of your real repos turns the interview into a home-court advantage.',
        everydayAnalogyTitle: 'Defending Your Blueprint Like the Lead Architect',
        everydayAnalogy:
          'Anyone can read the list of building materials off a resume ("Flask, Postgres, Docker"). A real architect explains *why* they poured a deeper foundation (immutable revisions), *where* cracks would appear under 10× weight (local PDF storage / single DB), and *exactly how* they would reinforce it next.',
        glossary: [
          {
            term: 'End-to-End Request Trace',
            plainMeaning:
              'Walking a single user click cleanly through UI → API Route → Validation → Service → DB Query/Transaction → Response.',
          },
          {
            term: 'Trade-Off Justification ("Why X over Y?")',
            plainMeaning:
              'Explaining why you picked Modular Monolith over Microservices (or Flask vs. FastAPI, Zustand vs. Redux) based on project constraints.',
          },
          {
            term: 'Immutable Append-Only Revision History',
            plainMeaning:
              'TerraVault’s core CMS pattern: edits insert a new Revision row instead of mutating old rows, enabling instant audit trails and safe rollbacks.',
          },
          {
            term: 'Client UI State vs. Server Cache State',
            plainMeaning:
              'myMentor’s React 19 architecture splitting ephemeral UI controls in Zustand from cached/refetched API responses in TanStack React Query.',
          },
          {
            term: 'Honest V2 Scale-Up Roadmap',
            plainMeaning:
              'Volunteering current limitations proactively (e.g., moving `uploads/` to S3, adding Redis + async workers) before the interviewer spots them.',
          },
        ],
      },
      conceptVisual: {
        kind: 'hr-project-defense-map',
        title: 'Your 4-Project Portfolio Defense Matrix (Uraj777 GitHub & Resume)',
        caption:
          'Side-by-side cheat sheet covering your 4 core builds—exact tech stacks, signature architecture choices, and proactive V2/security upgrades.',
        keyTakeawayCallout:
          'For every project, be ready to answer 4 questions fluently: (1) Request Flow, (2) Why This Stack, (3) Toughest Bug, and (4) Scale-to-100K Plan.',
      },
      diagram: {
        id: 'hr-project-grilling',
        title: 'Senior Technical Project Grilling Simulator',
        subtitle:
          'See how your defense score holds up across 1 to 6 escalating senior probes when reciting buzzwords vs. defending real Uraj777 architectural trade-offs.',
        modes: [
          {
            label: 'Surface Buzzword Recital',
            description: 'Lists frameworks ("FastAPI, React, Docker") without explaining trade-offs or failure modes.',
          },
          {
            label: 'Deep Architecture & Trade-Off Defense',
            description: 'Traces real request paths, explains Why X vs. Y, and volunteers V2 scaling upgrades.',
          },
        ],
        slider: {
          label: 'Escalating Senior Grilling Rounds',
          unit: 'probes',
          min: 1,
          max: 6,
          step: 1,
          defaultValue: 4,
        },
        nodes: [
          { id: 'flow', label: 'Request Flow', sublabel: 'UI → API → Svc → DB', x: 24, y: 112, width: 132, height: 74, kind: 'client' },
          { id: 'why', label: 'Stack Trade-Offs', sublabel: 'Why X over Y?', x: 188, y: 112, width: 136, height: 74, kind: 'compute' },
          { id: 'bug', label: 'Toughest Bug', sublabel: 'Root cause + fix', x: 358, y: 112, width: 136, height: 74, kind: 'security' },
          { id: 'scale', label: '100K Scale Plan', sublabel: 'Redis · S3 · Async', x: 526, y: 112, width: 134, height: 74, kind: 'service' },
        ],
        edges: [
          { id: 'hp1', from: 'flow', to: 'why', label: 'Design choices', activeInSteps: [0, 1] },
          { id: 'hp2', from: 'why', to: 'bug', label: 'Edge cases', activeInSteps: [1, 2] },
          { id: 'hp3', from: 'bug', to: 'scale', label: 'V2 bottlenecks', activeInSteps: [2, 3] },
        ],
        steps: [
          {
            title: '1. 45-Second Clean Request Trace',
            summary: 'Draw or narrate one real user action end-to-end (e.g., TerraVault: Reader edits article → Blueprint → Validation + Permissions → Insert immutable Revision row → PostgreSQL).',
            activeNodeIds: ['flow'],
            highlightMetricNote: 'Proves you built the wiring yourself.',
          },
          {
            title: '2. Defend Every Stack Choice ("Why X over Y?")',
            summary: 'Explain why myMentor is a Modular Monolith (clear `GoalService`/`RoadmapService` boundaries without premature distributed-transaction overhead) and why Zustand + React Query beat dumping API data into Redux.',
            activeNodeIds: ['flow', 'why'],
            highlightMetricNote: 'Trade-off awareness is the #1 signal of engineering maturity.',
          },
          {
            title: '3. Share One Real Bug & Repo Hygiene Win',
            summary: 'Discuss a concrete bug (N+1 query, CORS/JWT mismatch, Alembic migration conflict, or catching tracked `.env` in Git) and how you fixed it permanently.',
            activeNodeIds: ['why', 'bug'],
            highlightMetricNote: 'Real bugs prove real coding hours.',
          },
          {
            title: '4. Volunteer Your 100K-User Scale-Up Roadmap',
            summary: 'Proactively note what breaks first: local `uploads/` disk fails across multiple containers (move to S3), single DB reads saturate (add Redis + Read Replicas), sync AI calls block (move to async worker queue + SSE).',
            activeNodeIds: ['bug', 'scale'],
            highlightMetricNote: 'Turns a fresher project into a system-design showcase.',
          },
        ],
      },
      concepts: [
        {
          heading: '1. Defending `Uraj777/TerraVault` (Flask 3 + Supabase + Immutable Revisions)',
          body: 'TerraVault is an encyclopedic CMS built with **Flask 3, Jinja2, Flask-Login, Flask-WTF (`CSRFProtect`), SQLAlchemy, Alembic/Flask-Migrate, Supabase PostgreSQL, Chart.js, Gunicorn (`gunicorn.conf.py`), Docker Compose, and GitHub Actions CI**. Its standout architecture is **immutable append-only Revision History**: edits never overwrite articles in place—they validate permissions and insert a new Revision row so audit history and rollbacks are airtight.',
          realWorldExample: 'Pre-interview GitHub Action Item: Clean up the accidentally tracked `.env` and `__pycache__` in TerraVault (rotate Supabase credentials, remove from tracking/history, verify `.gitignore`) so any recruiter clicking your GitHub link sees spotless engineering hygiene!',
          keyTakeaway: 'Lead with: layered `app/blueprints/` + `app/services/` + `app/models/`, append-only Revision History, Flask-WTF CSRF, Alembic migrations, and Gunicorn + Docker deployment.',
        },
        {
          heading: '2. Defending `Uraj777/myMentor` (FastAPI + React 19 + Modular Monolith)',
          body: 'myMentor is an AI-powered career roadmap & learning tracker ("Duolingo meets Notion meets GitHub Contributions") built as a **Modular Monolith** (`routers -> services [GoalService, RoadmapService] -> SQLAlchemy models [Goal, Track, Task, Stats, Badge]`) with Pydantic validation, Loguru structured logging, PostgreSQL (with SQLite fallback), and Docker Compose.',
          steps: [
            'Frontend highlight: React 19 + TypeScript + Vite + Tailwind v4 + Framer Motion—deliberately splitting UI state (**Zustand**) from server cache/revalidation (**TanStack React Query**).',
            'Why Modular Monolith? Keeps clean domain seams (`ai/`, `notifications/`, `scheduler/` ready for V2) while preserving ACID transactions and zero network-hop latency.',
            'Honest V2 Scaling Answer: Migrate local `uploads/` PDF storage to S3/Supabase Storage, add `pgvector` Hybrid RAG + async worker queue for heavy PDF parsing, and cache hot roadmaps in Redis.',
          ],
          keyTakeaway: 'Explaining Zustand vs. TanStack React Query and Modular Monolith vs. Microservices impresses senior interviewers immediately.',
        },
        {
          heading: '3. Defending `StoreBook` (Java Spring Boot Microservices + Capgemini Exceller)',
          body: 'StoreBook demonstrates enterprise Java backend skills: layered Controller-Service-Repository with DTOs, **Spring Cloud API Gateway** for single-entry routing and **Stateless JWT** verification, **Netflix Eureka** for dynamic service discovery, **MySQL**, **Docker Compose**, and **25+ Postman-validated REST endpoints**.',
          keyTakeaway: 'Be ready to explain: `@Transactional` ACID checkout rollback, eliminating Hibernate N+1 via `JOIN FETCH`, optimistic `@Version` locking on book stock, and adding Redis Cache-Aside for catalog reads.',
        },
        {
          heading: '4. Defending `Banking Digest` (Contract Production Web Engineering)',
          body: 'Real paid/contract work carries huge weight because it had live users and real uptime pressure. Anchor on the 4 technical levers that drove Lighthouse SEO from **56 → 85 (+29 points)** at **99.9% uptime**: semantic HTML5 landmarks, Article JSON-LD schema, WebP images with explicit dimensions + lazy loading (killing CLS), and clean meta/viewport configuration.',
          keyTakeaway: 'Never minimize contract/freelance work—it is genuine production engineering experience.',
        },
        {
          heading: '5. Handling "What If I Don’t Know the Answer?" Without Panicking',
          body: 'Interviewers respect honesty and structured reasoning far more than bluffing. If grilled on an edge case you haven’t implemented yet, say: *"I haven’t implemented distributed Saga orchestration in StoreBook yet, but here is how I would reason about it: I’d start with a transactional Outbox table in MySQL so order commits and Kafka events stay atomic, with idempotent consumers downstream."*',
          keyTakeaway: 'Never bluff or invent fake metrics—admit the boundary cleanly and reason from first principles.',
        },
      ],
      workedExample: {
        title: 'Surviving a 3-Layer Rapid Fire Grill on `myMentor`',
        scenario:
          'Senior Engineer asks: (1) *"Why FastAPI here when TerraVault used Flask?"* (2) *"Why both Zustand AND React Query?"* (3) *"What breaks if 10,000 students upload PDFs tomorrow?"*',
        steps: [
          {
            stepTitle: 'Probe 1: FastAPI vs. Flask',
            detail: 'TerraVault is a server-rendered Jinja2 CMS where Flask 3 + Flask-Login + Flask-WTF shines cleanly. myMentor is a JSON API powering a React 19 SPA with async AI workflows—where FastAPI gives native Pydantic v2 validation, OpenAPI docs, `Depends()` DI, and non-blocking ASGI concurrency.',
          },
          {
            stepTitle: 'Probe 2: Zustand vs. TanStack React Query',
            detail: 'Server state (goals, roadmaps, stats) needs caching, background refetching, loading/error states, and optimistic updates—TanStack Query owns that. Client-only UI state (modals, theme, active filters) is lightweight synchronous state—Zustand owns that with zero boilerplate.',
          },
          {
            stepTitle: 'Probe 3: 10,000 PDF Uploads Scaling Bottleneck',
            detail: 'Local `uploads/` breaks across horizontally scaled containers and exhausts container disk. I would switch to direct pre-signed S3/Supabase Storage uploads, enqueue PDF chunking/embedding jobs to Celery/Redis workers, and serve roadmaps behind Redis caching + PostgreSQL read replicas.',
          },
        ],
        finalAnswer:
          'Answers all three probes with genuine architectural clarity—proving you chose tools deliberately and understand production failure modes.',
      },
      miniProject: {
        title: 'GitHub Portfolio Hygiene Audit & 4-Card Project Defense Deck',
        estimatedMinutes: 45,
        goal: 'Clean up your live GitHub repos before sending resumes and prepare a 4-card technical defense summary (Flow, Why Stack, Bug, 100K Scale) for TerraVault, myMentor, StoreBook, and Banking Digest.',
        architectureSteps: [
          'Inspect `Uraj777/TerraVault`: rotate any credentials that touched `.env`, untrack `.env` and `__pycache__`, verify `.gitignore` + `.env.example`, and pin your top 4 repos on your GitHub profile.',
          'Ensure every pinned repo README has a 3-line summary, architecture diagram/flow, exact local Docker run command, and screenshots.',
          'Write one concise index card per project covering: 45s Request Trace, 2 Stack Trade-offs, 1 Real Bug Fixed, and 3 Scale-to-100K Upgrades.',
        ],
        deliverables: [
          'Recruiter-ready GitHub profile (`Uraj777`) with zero secret/cache clutter and bulletproof spoken defenses.',
        ],
      },
      resumeDefense: {
        projectName: 'Full Portfolio Synthesis (TerraVault · myMentor · StoreBook · Banking Digest)',
        interviewPrompt:
          'Out of all the projects on your resume, which one are you proudest of and what would you improve if you had 2 more weeks?',
        spokenScript:
          'I’m proudest of myMentor because it combines clean backend and frontend engineering decisions—a FastAPI Modular Monolith separating routers, services (`GoalService`, `RoadmapService`), and SQLAlchemy models with Pydantic validation and Loguru logging, paired with a React 19 TypeScript SPA splitting Zustand UI state from TanStack Query server state inside Docker Compose. With two more weeks, I’d move local `uploads/` PDFs to pre-signed S3/Supabase object storage, wire an async worker + `pgvector` Hybrid RAG pipeline inside the `ai/` module, and add end-to-end pytest + Playwright CI gates.',
        metricsToCite: [
          'FastAPI Modular Monolith + React 19 + Zustand + TanStack Query',
          'TerraVault Flask 3 Immutable Revisions + Alembic + Gunicorn + CI',
          'StoreBook Spring Cloud Gateway + Eureka + JWT + 25+ Postman APIs',
        ],
      },
      comparisonTitle: 'Your Real Project Stack Decisions Compared',
      comparisonHeaders: ['Dimension', 'Option A', 'Option B'],
      comparisonRows: [
        {
          dimension: 'Python Framework',
          optionA: 'Flask 3 (TerraVault — Jinja2 SSR CMS + Gunicorn WSGI)',
          optionB: 'FastAPI (myMentor — Async JSON API + Pydantic + ASGI)',
          interviewRule: 'Flask excels for traditional SSR/templated apps; FastAPI excels for typed async APIs.',
        },
        {
          dimension: 'React State Split',
          optionA: 'Zustand (Lightweight synchronous UI state)',
          optionB: 'TanStack React Query (Server cache, refetch, mutations)',
          interviewRule: 'Never manually mirror API cache inside Redux/Zustand when React Query manages staleness.',
        },
        {
          dimension: 'System Topology',
          optionA: 'Modular Monolith (myMentor — ACID + fast dev)',
          optionB: 'Microservices (StoreBook — Gateway + Eureka + JWT)',
          interviewRule: 'Start Modular Monolith by default; split into microservices only for independent team/scale needs.',
        },
        {
          dimension: 'CMS History Design',
          optionA: 'In-place `UPDATE article` (destroys prior versions)',
          optionB: 'Immutable append-only Revision rows (TerraVault)',
          interviewRule: 'Append-only revisions guarantee auditability, concurrency safety, and 1-click rollback.',
        },
      ],
      codeBlueprint: {
        title: 'Pre-Interview GitHub Secret & Cache Cleanup Commands (TerraVault Hygiene)',
        language: 'bash',
        snippet: `# 1. FIRST: Rotate any Supabase / secret keys exposed in .env!
# 2. Untrack .env and __pycache__ from Git index (keeps local .env safe)
git rm --cached .env
git rm -r --cached app/__pycache__ __pycache__

# 3. Ensure .gitignore blocks them permanently
printf "\n.env\n__pycache__/\n*.pyc\n.venv/\n" >> .gitignore
git add .gitignore && git commit -m "chore: stop tracking .env and pycache"

# 4. Optional full history purge (after rotating credentials):
# git filter-repo --invert-paths --path .env`,
        explanation:
          'Exact 4-step workflow to clean accidentally committed `.env` and `__pycache__` files—always rotating credentials BEFORE scrubbing Git history.',
      },
      pitfalls: [
        'Leaving `.env` or `__pycache__` visible in a public GitHub repo linked at the top of your resume—tech leads DO click your GitHub links.',
        'Being unable to explain WHY you picked two libraries on your own resume (e.g., Zustand + React Query or Flask vs. FastAPI).',
        'Claiming your student project "scales infinitely" instead of honestly pinpointing what breaks first (local uploads, single DB, uncached reads).',
        'Bluffing when asked about a technology you didn’t use instead of reasoning transparently from first principles.',
      ],
      quiz: [
        {
          id: 'hr-c2-q1',
          domainSlug: 'hr-behavioral',
          chapterId: 'resume-project-deep-dive',
          difficulty: 'Applied',
          prompt: 'In `myMentor`, what is the best architectural justification for using BOTH Zustand and TanStack React Query in the React 19 frontend?',
          options: [
            'React 19 requires both libraries to compile',
            'TanStack React Query manages asynchronous server cache/refetching/staleness while Zustand manages lightweight synchronous client UI state',
            'Zustand replaces PostgreSQL in the browser',
            'TanStack Query is only used for CSS animations',
          ],
          correctIndex: 1,
          rationale: 'Separating server cache state from local UI state avoids stale-data bugs and eliminates manual loading/error reducer boilerplate.',
        },
        {
          id: 'hr-c2-q2',
          domainSlug: 'hr-behavioral',
          chapterId: 'resume-project-deep-dive',
          difficulty: 'Applied',
          prompt: 'Why is TerraVault’s immutable append-only Revision History superior to overwriting the `articles` row in place on every edit?',
          options: [
            'It uses zero disk storage',
            'It preserves full audit trails, enables instant rollbacks to any prior version, and prevents accidental history loss',
            'PostgreSQL does not support SQL `UPDATE` statements',
            'It eliminates the need for authentication',
          ],
          correctIndex: 1,
          rationale: 'Append-only version rows turn edits into auditable immutable events—a classic CMS and ledger best practice.',
        },
        {
          id: 'hr-c2-q3',
          domainSlug: 'hr-behavioral',
          chapterId: 'resume-project-deep-dive',
          difficulty: 'System Design',
          prompt: 'If `myMentor` scales horizontally to 4 Docker containers behind a Load Balancer, what breaks first with its current local `uploads/` folder?',
          options: [
            'Tailwind CSS stops loading',
            'A PDF uploaded to Container 1 is invisible on Container 2 and lost on container recreation—so uploads must move to shared object storage (S3/Supabase Storage)',
            'FastAPI stops validating Pydantic models',
            'TypeScript stops compiling',
          ],
          correctIndex: 1,
          rationale: 'Stateless app containers must never store user uploads on local ephemeral container disks.',
        },
        {
          id: 'hr-c2-q4',
          domainSlug: 'hr-behavioral',
          chapterId: 'resume-project-deep-dive',
          difficulty: 'Applied',
          prompt: 'Why is a Modular Monolith (like `myMentor`) often a SMARTER initial choice than Microservices for a small team?',
          options: [
            'Monoliths cannot use Docker',
            'It keeps clear domain boundaries (`routers -> services -> models`) with local ACID transactions and zero network latency/distributed-ops overhead',
            'Microservices cannot use PostgreSQL',
            'Monoliths never need automated tests',
          ],
          correctIndex: 1,
          rationale: 'A well-structured Modular Monolith avoids premature distributed complexity while keeping clean seams to extract services later if needed.',
        },
        {
          id: 'hr-c2-q5',
          domainSlug: 'hr-behavioral',
          chapterId: 'resume-project-deep-dive',
          difficulty: 'Foundational',
          prompt: 'When a senior engineer asks a deep follow-up question about a distributed pattern you have NOT implemented yet, what is the strongest response?',
          options: [
            'Confidently pretend you implemented it and hope they change topics',
            'Say "I don’t know" and stay completely silent',
            'Honestly state you haven’t built it yet, then calmly walk through how you would design it from first principles',
            'Blame the college syllabus for not teaching it',
          ],
          correctIndex: 2,
          rationale: 'Transparency plus first-principles engineering reasoning earns huge respect in technical rounds.',
        },
        {
          id: 'hr-c2-q6',
          domainSlug: 'hr-behavioral',
          chapterId: 'resume-project-deep-dive',
          difficulty: 'Applied',
          prompt: 'What is the cleanest reason for using Flask 3 on TerraVault versus FastAPI on myMentor?',
          options: [
            'Flask only runs on Windows while FastAPI only runs on Linux',
            'TerraVault is a server-rendered Jinja2 CMS suited to Flask’s mature WSGI ecosystem (Flask-Login/WTF), while myMentor is a typed async JSON API powering a React SPA suited to FastAPI + Pydantic',
            'Flask does not support PostgreSQL',
            'FastAPI cannot be containerized in Docker',
          ],
          correctIndex: 1,
          rationale: 'Matching each framework to its rendering and I/O workload proves deliberate tool selection.',
        },
        {
          id: 'hr-c2-q7',
          domainSlug: 'hr-behavioral',
          chapterId: 'resume-project-deep-dive',
          difficulty: 'Applied',
          prompt: 'Before sharing your GitHub profile with recruiters, which hygiene check matters MOST on repositories like TerraVault?',
          options: [
            'Deleting all README files',
            'Ensuring zero `.env` secrets or `__pycache__` folders are tracked, rotating any previously exposed keys, and pinning clear documented repos',
            'Squashing every repo into a single file',
            'Removing Dockerfiles so repos look simpler',
          ],
          correctIndex: 1,
          rationale: 'Clean repo hygiene and secret discipline are the first things an engineering manager notices when inspecting your GitHub.',
        },
      ],
      vivaPrompts: [
        {
          id: 'hr-c2-v1',
          question: 'Walk me through TerraVault’s architecture and its most interesting design decision.',
          modelAnswer:
            'TerraVault is a Flask 3 + Supabase PostgreSQL encyclopedic CMS organized into blueprints, services, models, and utils with Alembic migrations, Flask-Login, Flask-WTF `CSRFProtect`, Gunicorn, Docker Compose, and GitHub Actions CI. Its key design choice is an immutable append-only Revision History—every edit validates permissions and inserts a new Revision row rather than overwriting the article, giving full auditability and instant rollback.',
          likelyFollowUp: 'How would you handle two editors saving changes to the same article at the exact same second?',
        },
        {
          id: 'hr-c2-v2',
          question: 'Explain why you designed myMentor as a Modular Monolith and how the frontend talks to FastAPI.',
          modelAnswer:
            'I organized FastAPI cleanly into `routers -> services (GoalService, RoadmapService) -> SQLAlchemy models` with Pydantic validation and Loguru logging so domain modules stay decoupled without distributed microservice overhead, leaving ready V2 hooks (`ai/`, `notifications/`, `scheduler/`). The React 19 TypeScript frontend uses TanStack React Query for server cache/revalidation and Zustand strictly for lightweight UI state.',
          likelyFollowUp: 'What breaks first if 10,000 students upload study PDFs concurrently?',
        },
        {
          id: 'hr-c2-v3',
          question: 'Compare StoreBook (Spring Boot Microservices) with myMentor (FastAPI Modular Monolith).',
          modelAnswer:
            'StoreBook taught me distributed microservices patterns—Spring Cloud API Gateway for edge routing & stateless JWT validation, Netflix Eureka service discovery, separate MySQL schemas, and 25+ Postman-tested endpoints in Docker Compose. On myMentor, I consciously chose a Modular Monolith because a single product team benefits from ACID joins and fast iteration until traffic genuinely justifies splitting services.',
          likelyFollowUp: 'In StoreBook, how do you prevent a book from being oversold when two buyers click Checkout simultaneously?',
        },
        {
          id: 'hr-c2-v4',
          question: 'Tell me about the toughest bug you fixed in one of your projects.',
          modelAnswer:
            'Pick one concrete debugging story (e.g., CORS/JWT preflight or SQLAlchemy lazy N+1 / Alembic migration drift / Docker `localhost` vs. `db:5432` startup race): state the exact error symptom, how you isolated it via logs/DevTools/EXPLAIN, the exact root-cause patch, and the check you added so it never recurs.',
          likelyFollowUp: 'How did you verify the fix didn’t break any other endpoints?',
        },
        {
          id: 'hr-c2-v5',
          question: 'If I gave you 2 weeks to harden TerraVault or myMentor for real paying customers, what are your top 3 priorities?',
          modelAnswer:
            '1. Security & Secrets: enforce non-root multi-stage Docker images, Gitleaks/Trivy CI scanning, strict rate limiting, and RBAC/IDOR integration tests. 2. Stateless Scaling: move local file uploads to S3/Supabase Storage and add Redis caching + DB composite indexes. 3. Observability: structured JSON logs with `request_id`, `/health/ready` probes, and error alerting.',
          likelyFollowUp: 'Which of those three would you ship on Day 1?',
        },
      ],
      flashcards: [
        {
          id: 'hr-c2-f1',
          front: 'TerraVault 1-Line Signature Pitch',
          back: 'Flask 3 + Supabase PostgreSQL CMS with immutable append-only Revision History, Flask-Login/CSRFProtect, Alembic, Gunicorn, Docker & GitHub Actions CI.',
          interviewTip: 'Remember to clean tracked `.env` & `__pycache__` and rotate keys first!',
        },
        {
          id: 'hr-c2-f2',
          front: 'myMentor 1-Line Signature Pitch',
          back: 'FastAPI Modular Monolith (Pydantic, SQLAlchemy, Loguru) + React 19 TS SPA splitting Zustand (UI) from TanStack Query (server cache) in Docker.',
          interviewTip: 'Be ready to explain why Modular Monolith beats premature microservices.',
        },
        {
          id: 'hr-c2-f3',
          front: 'StoreBook 1-Line Signature Pitch',
          back: 'Spring Boot Microservices + Spring Cloud API Gateway + Netflix Eureka + Stateless JWT + MySQL + Docker Compose + 25+ Postman APIs.',
          interviewTip: 'Connect directly to Capgemini Exceller training and JPA N+1 / `@Version` locking.',
        },
        {
          id: 'hr-c2-f4',
          front: '4 Questions to Prep for EVERY Project',
          back: '1. 45s Request Flow · 2. Why This Stack (Trade-offs) · 3. Toughest Bug · 4. What Breaks at 100K Users.',
          interviewTip: 'Never memorize a script—memorize these 4 anchors.',
        },
        {
          id: 'hr-c2-f5',
          front: 'What breaks first with local `uploads/` at scale?',
          back: 'Multiple containers don’t share local disk and container restarts wipe files → move to pre-signed S3 / Supabase Storage.',
          interviewTip: 'Volunteering this proactively shows strong cloud-native thinking.',
        },
      ],
    },
    {
      id: 'salary-offer-company-fit',
      number: '03',
      title: 'Indian CTC Math, Offer Negotiation & Smart Questions to Ask',
      estimatedMinutes: 50,
      mentalModel:
        'Headline CTC is a marketing number, NOT your bank deposit. Evaluate every fresher offer on Fixed Base, monthly in-hand take-home, notice period, service-bond legality/terms, and 12-month technical learning velocity.',
      interviewerFocus:
        'Final HR rounds probe salary expectations ("What is your expected CTC?"), relocation/shift flexibility, competing offers, service bonds, notice period, and whether you ask thoughtful closing questions ("Do you have any questions for us?").',
      plainEnglishGuide: {
        whyItMatters:
          'Many freshers accidentally accept an inflated "7 LPA" offer that actually pays less monthly cash than a clean "5.5 LPA fixed" offer—or lock themselves into a 2-year non-tech bond without reading the fine print.',
        everydayAnalogyTitle: 'MRP Sticker Price vs. Actual Cash in Your Wallet',
        everydayAnalogy:
          'CTC ("Cost to Company") includes what the employer spends on PF, gratuity, insurance, joining bonuses with clawbacks, and performance variables that might pay 0%. **Monthly In-Hand** is what actually lands in your bank account every 30 days.',
        glossary: [
          {
            term: 'CTC (Cost to Company)',
            plainMeaning:
              'Total annual employer spend: Fixed Gross + Variable/Performance Bonus + Employer PF + Gratuity + Insurance/Joining Bonus.',
          },
          {
            term: 'Fixed Gross vs. Variable Pay',
            plainMeaning:
              'Fixed Gross is guaranteed monthly pay (Basic + HRA + Special Allowance); Variable depends on company/individual ratings and is not guaranteed.',
          },
          {
            term: 'Monthly In-Hand Estimate',
            plainMeaning:
              'Roughly `(Fixed Gross / 12)` minus Employee PF (~₹1,800 or 12% of Basic), Professional Tax (~₹200), and Income Tax (TDS—zero under New Regime up to ₹12L FY25–26!).',
          },
          {
            term: 'Notice Period & Buyout',
            plainMeaning:
              'Days you must serve after resigning (30 days is agile; 90 days makes future job switches harder unless buyout is allowed).',
          },
          {
            term: 'Service Agreement / Training Bond',
            plainMeaning:
              'Clause requiring repayment of training cost if you resign within 12–24 months—always read exact repayment triggers before signing.',
          },
        ],
      },
      conceptVisual: {
        kind: 'hr-ctc-negotiation',
        title: 'Indian Fresher Offer Breakdown: Headline CTC vs. Monthly In-Hand',
        caption:
          'How a 6.0 LPA offer splits into Fixed Gross, Variable Pay, Statutory Retirals, and Monthly Deductions—paired with the 5-point Offer Verification Checklist.',
        keyTakeawayCallout:
          'Always ask politely for the written breakup (Fixed vs. Variable, Probation, Notice Period, Location) before making a final decision.',
      },
      diagram: {
        id: 'hr-ctc-breakdown',
        title: 'CTC vs. Monthly In-Hand Offer Comparison Simulator',
        subtitle:
          'Slide the Headline CTC (4 to 10 LPA) and compare an inflated 65%-fixed offer (heavy variable/ESOP padding) against a clean 85%-fixed offer.',
        modes: [
          {
            label: 'Inflated CTC (65% Fixed + Variable)',
            description: 'Heavy variable bonus, retention lock-in, and employer PF baked into headline CTC.',
          },
          {
            label: 'Clean Offer (85% Fixed Base)',
            description: 'High guaranteed monthly base, transparent deductions, and strong tech learning.',
          },
        ],
        slider: {
          label: 'Headline Offer CTC',
          unit: 'LPA',
          min: 4,
          max: 10,
          step: 0.5,
          defaultValue: 6,
        },
        nodes: [
          { id: 'ctc', label: 'Headline CTC', sublabel: 'Employer Total Cost', x: 24, y: 112, width: 132, height: 74, kind: 'client' },
          { id: 'fix', label: 'Fixed Gross', sublabel: 'Basic + HRA + Allow', x: 188, y: 112, width: 136, height: 74, kind: 'compute' },
          { id: 'ded', label: 'Statutory / Var', sublabel: 'PF · Prof Tax · Bonus', x: 358, y: 112, width: 136, height: 74, kind: 'security' },
          { id: 'net', label: 'Bank In-Hand', sublabel: 'Monthly Cash Flow', x: 526, y: 112, width: 134, height: 74, kind: 'service' },
        ],
        edges: [
          { id: 'hc1', from: 'ctc', to: 'fix', label: 'Remove Var/Retiral', activeInSteps: [0, 1] },
          { id: 'hc2', from: 'fix', to: 'ded', label: 'Minus EPF/PT/TDS', activeInSteps: [1, 2] },
          { id: 'hc3', from: 'ded', to: 'net', label: '÷ 12 months', activeInSteps: [2, 3] },
        ],
        steps: [
          {
            title: '1. Strip Out Non-Cash & Conditional Items',
            summary: 'Subtract Employer PF, Gratuity, Insurance, Joining Bonus (one-time), and uncertain Variable Pay from the headline LPA figure.',
            activeNodeIds: ['ctc'],
            highlightMetricNote: 'Two "6 LPA" offers can differ by ₹10,000+ per month in guaranteed cash!',
          },
          {
            title: '2. Isolate Guaranteed Annual Fixed Gross',
            summary: 'Check Basic (typically 40–50% of Fixed), HRA, and Special Allowance—this is your real baseline for future hikes and switches.',
            activeNodeIds: ['ctc', 'fix'],
            highlightMetricNote: 'Aim for ≥ 80% Fixed on fresher offers whenever possible.',
          },
          {
            title: '3. Subtract Monthly Statutory Deductions',
            summary: 'Deduct Employee PF (~₹1,800/mo statutory cap or 12% of Basic), Professional Tax (~₹200/mo), and TDS (₹0 up to ₹12L under New Tax Regime).',
            activeNodeIds: ['fix', 'ded'],
            highlightMetricNote: 'Quick mental rule for 4–8 LPA clean offers: Monthly In-Hand ≈ Fixed LPA × ₹7,500–₹7,900.',
          },
          {
            title: '4. Audit Non-Salary Clauses Before Signing',
            summary: 'Verify exact role/tech stack, probation duration, notice period (30 vs. 90 days), relocation support, and any training bond/clawback clauses.',
            activeNodeIds: ['ded', 'net'],
            highlightMetricNote: 'A 5 LPA real backend engineering role beats a 6 LPA dead-end manual role over 3 years.',
          },
        ],
      },
      concepts: [
        {
          heading: '1. Answering "What Is Your Expected CTC?" Professionally',
          body: 'Never blurt out an unresearched number too low (anchoring yourself down) or arrogantly high without leverage. Anchor cleanly on **role value + market band**:',
          realWorldExample: 'Fresher script: *"My priority right now is joining a strong engineering team where I can contribute with Python/Java, SQL, and Cloud from day one. Based on my projects, contract production experience, and current market standards for this role, I’m targeting a band around 5 to 7 LPA—and I’m happy to understand your structured compensation band for freshers."* (If it’s a fixed campus package, simply align positively!)',
          keyTakeaway: 'Give a researched range anchored on your skills, stay polite and collaborative, and ask for the full breakup once an offer is extended.',
        },
        {
          heading: '2. Decoding Indian Fresher Offer Letters (5 Must-Check Clauses)',
          body: 'Before clicking "Accept Offer," inspect five items calmly:',
          steps: [
            '1. Fixed vs. Variable Split: Confirm exact guaranteed annual fixed salary vs. performance-linked variable.',
            '2. Joining / Retention Clawback: If there’s a ₹50K joining bonus, check if leaving within 12 months requires paying back the *gross* (pre-tax) amount.',
            '3. Notice Period: 30–60 days is standard in product/startups; 90 days is common in large IT services.',
            '4. Service Bond: Check duration, exact liquidated-damage amount, and NEVER surrender original college certificates (which is illegal/red-flag).',
            '5. Role & Tech Stack Alignment: Clarify whether you’re joining a defined engineering team or an unallocated training bench.',
          ],
          keyTakeaway: 'Asking polite, factual questions about an offer breakup shows professionalism—never fear clarifying written terms.',
        },
        {
          heading: '3. Handling Relocation, Shifts & "Why Our Company?"',
          body: 'Do 10 minutes of real homework before every interview: read the company’s product page, recent news/engineering blog, and job description stack. Connect **their** real product/domain to **your** real projects (e.g., Banking Digest/StoreBook for FinTech/E-commerce, Capgemini Exceller/ServiceNow for Enterprise IT, myMentor for EdTech/AI).',
          keyTakeaway: 'Saying "Because your company is a reputed MNC with great work culture" sounds generic—naming one product, engineering challenge, or tech stack from their JD stands out immediately.',
        },
        {
          heading: '4. Polite Counter-Offer & Competing-Offer Etiquette',
          body: 'If you genuinely hold a competing written offer (e.g., 5 LPA) while interviewing with a preferred company offering 4.5 LPA, negotiate respectfully without ultimatums: *"I’m really excited about your backend team and product roadmap. I do have another offer at 5.5 LPA fixed—if we could get closer to that range, I’d be thrilled to sign immediately."* Never invent fake competing offers—HR routinely asks for written proof.',
          keyTakeaway: 'Negotiate with gratitude, real market/offer data, and zero arrogance—never bluff a fake offer.',
        },
        {
          heading: '5. Five High-IQ Questions to Ask at the End of Every Interview',
          body: 'Saying *"No, I don’t have any questions"* wastes your final impression. Pick 2 tailored to who is interviewing you:',
          steps: [
            'To Engineering Manager: "What does a strong fresher accomplish in their first 90 days on this team?"',
            'To Tech Lead: "What is the biggest technical bottleneck or migration your team is tackling this quarter?"',
            'To Tech Lead: "How do code reviews, automated testing, and production deployments work day-to-day?"',
            'To HR: "What does the onboarding/training structure look like for new grads, and what are the next steps in the timeline?"',
          ],
          keyTakeaway: 'Great closing questions make the interviewer picture you already thriving on the team.',
        },
      ],
      workedExample: {
        title: 'Comparing Offer A (₹6.5 LPA Inflated) vs. Offer B (₹5.6 LPA Clean)',
        scenario:
          'You receive two fresher offers: **Offer A** is ₹6.5 LPA (₹4.4L Fixed + ₹1.1L Variable + ₹50K Joining Bonus with 2-year clawback + ₹50K Employer PF/Gratuity, 90-day notice, L1 support bench). **Offer B** is ₹5.6 LPA (₹5.0L Fixed + ₹30K Variable + ₹30K Employer PF, 30-day notice, Python/Java Backend Engineer).',
        steps: [
          {
            stepTitle: 'Step 1: Compute Guaranteed Monthly In-Hand',
            detail: 'Offer A Fixed = ₹4.4L/yr → ~₹34,500/mo in-hand (variable & bonus uncertain). Offer B Fixed = ₹5.0L/yr → ~₹39,500/mo in-hand (+₹5,000/mo MORE guaranteed cash!).',
          },
          {
            stepTitle: 'Step 2: Compare Career Trajectory & Flexibility',
            detail: 'Offer B gives real Backend SDE experience (Python/Java/SQL/Docker) + 30-day notice + zero 2-year clawback lock-in, setting up a strong 10–14 LPA jump in 18–24 months.',
          },
          {
            stepTitle: 'Step 3: Decision',
            detail: 'Choose Offer B decisively—higher monthly cash, stronger engineering resume compound interest, and far lower lock-in risk.',
          },
        ],
        finalAnswer:
          'Offer B wins on BOTH immediate monthly cash (~₹39.5K vs. ~₹34.5K) and 2-year career growth despite having a lower headline CTC.',
      },
      miniProject: {
        title: 'Personal Offer Evaluator Sheet & 5-Company Research Template',
        estimatedMinutes: 30,
        goal: 'Build a reusable 1-page pre-interview Company Brief + Offer Comparison checklist covering Fixed Base, Monthly In-Hand, Notice Period, Bond Risk, and 3 tailored closing questions.',
        architectureSteps: [
          'Create a 5-row spreadsheet comparing Fixed Gross, Variable %, Employer PF, Notice Period, Bond Duration, and Tech Stack Score (1–10).',
          'Draft a 5-minute pre-interview company research template: Core Product, JD Tech Stack, 1 Recent Launch/News Item, and 2 Role-Specific Closing Questions.',
          'Practice your calm 20-second "Expected CTC" and "Competing Offer" scripts out loud.',
        ],
        deliverables: [
          'Ready-to-use offer calculator and company-fit prep checklist for placement season.',
        ],
      },
      resumeDefense: {
        projectName: 'Utkarsh Raj — Career Trajectory & Role Alignment',
        interviewPrompt:
          'You have Python, Java, React, SQL, and Docker on your resume—are you open to specializing in one backend stack or supporting cloud/enterprise ops?',
        spokenScript:
          'Yes—having built projects across both Python (FastAPI/Flask) and Java (Spring Boot) plus SQL and Docker gave me strong underlying CS fundamentals rather than tying me to a single framework. I enjoy backend, full-stack, and cloud engineering most, and I’m eager to go deep into whichever primary stack your team uses in production while bringing strong debugging and cross-stack context.',
        metricsToCite: [
          'Cross-stack fundamentals: Python + Java + TS/React + SQL + Docker',
          'Proven fast ramp-up (Capgemini Exceller + Banking Digest contract)',
          'Focus on 90-day team impact and long-term engineering ownership',
        ],
      },
      comparisonTitle: 'Offer & Negotiation Decision Matrix',
      comparisonHeaders: ['Dimension', 'Option A', 'Option B'],
      comparisonRows: [
        {
          dimension: 'Compensation Focus',
          optionA: 'Chasing highest headline CTC ignoring variable/clawback',
          optionB: 'Evaluating Fixed Base + Monthly In-Hand + Role Stack',
          interviewRule: 'Guaranteed Fixed Base + real engineering experience compound fastest.',
        },
        {
          dimension: 'Expected CTC Reply',
          optionA: '"Anything is fine" OR unrealistic unresearched number',
          optionB: 'Researched range tied to skills + openness to company band',
          interviewRule: 'Professional, informed, and collaborative.',
        },
        {
          dimension: 'Closing Questions',
          optionA: '"No questions, everything is clear."',
          optionB: '2 thoughtful questions on 90-day success & team engineering',
          interviewRule: 'Always ask 2 genuine questions—never leave the floor blank.',
        },
        {
          dimension: 'Bond Red Flag',
          optionA: 'Surrendering original degree certificates / opaque penalty',
          optionB: 'Transparent written agreement with clear terms (keep originals)',
          interviewRule: 'Never hand over original academic certificates to any employer.',
        },
      ],
      codeBlueprint: {
        title: 'Quick Indian Fresher Monthly In-Hand Estimator Formula',
        language: 'text',
        snippet: `1. Annual Fixed Gross = Headline CTC − Variable − Employer PF − Gratuity − Joining Bonus
2. Monthly Gross      = Annual Fixed Gross / 12
3. Monthly Deductions = Employee PF (₹1,800 statutory cap or 12% Basic)
                      + Professional Tax (~₹200)
                      + Monthly TDS (₹0 up to ₹12 LPA under New Tax Regime FY25–26!)
4. Est. Monthly In-Hand ≈ Monthly Gross − Monthly Deductions

Rule of Thumb (Clean 85% Fixed Fresher Offer):
  5.0 LPA → ~₹33,500–₹36,000 / mo  |  6.0 LPA → ~₹40,500–₹43,500 / mo  |  7.0 LPA → ~₹47,500–₹50,500 / mo`,
        explanation:
          'Lets you verify any Indian fresher offer letter in 30 seconds before accepting or comparing two packages.',
      },
      pitfalls: [
        'Dividing Headline CTC by 12 and assuming that exact number will arrive in your bank account each month.',
        'Saying "No, I have no questions" at the end of an HR or Hiring Manager round.',
        'Inventing a fake competing offer during salary negotiation—HR often requests the written offer letter for verification.',
        'Ignoring a 90-day notice period or 2-year non-engineering bond without weighing its impact on your career growth.',
      ],
      quiz: [
        {
          id: 'hr-c3-q1',
          domainSlug: 'hr-behavioral',
          chapterId: 'salary-offer-company-fit',
          difficulty: 'Foundational',
          prompt: 'Why is your monthly bank deposit almost always lower than `Headline CTC / 12` in Indian tech offers?',
          options: [
            'Companies pay salaries only 10 months a year',
            'CTC includes non-monthly/conditional items (Variable pay, Employer PF, Gratuity, Joining Bonus) and monthly pay also deducts Employee PF and Professional Tax',
            'Banks charge a 20% fee on salary credits',
            'CTC is always quoted in US dollars',
          ],
          correctIndex: 1,
          rationale: 'CTC represents total employer cost, not guaranteed monthly take-home cash.',
        },
        {
          id: 'hr-c3-q2',
          domainSlug: 'hr-behavioral',
          chapterId: 'salary-offer-company-fit',
          difficulty: 'Applied',
          prompt: 'Offer A is ₹6.5 LPA with ₹4.4L Fixed + heavy variable/2-year clawback. Offer B is ₹5.6 LPA with ₹5.0L Fixed + real backend stack. Which pays MORE guaranteed monthly cash?',
          options: [
            'Offer A, because 6.5 is larger than 5.6',
            'Offer B, because its guaranteed Fixed Base (₹5.0L) is ₹60,000/year higher than Offer A’s Fixed Base (₹4.4L)',
            'Both pay the exact same monthly amount',
            'Neither has any fixed salary',
          ],
          correctIndex: 1,
          rationale: 'Always compare guaranteed Fixed Base first—Offer B delivers ~₹5,000 more per month plus better career upside.',
        },
        {
          id: 'hr-c3-q3',
          domainSlug: 'hr-behavioral',
          chapterId: 'salary-offer-company-fit',
          difficulty: 'Applied',
          prompt: 'Which question is STRONGEST to ask an Engineering Manager at the end of an interview?',
          options: [
            '"How many paid leaves do I get in the first month?"',
            '"What does your company actually do?"',
            '"What does a strong fresher accomplish in their first 90 days on your team, and what technical challenges are you tackling this quarter?"',
            '"No questions from my side."',
          ],
          correctIndex: 2,
          rationale: 'Asking about 90-day impact and team engineering priorities signals ownership, preparation, and genuine interest.',
        },
        {
          id: 'hr-c3-q4',
          domainSlug: 'hr-behavioral',
          chapterId: 'salary-offer-company-fit',
          difficulty: 'Applied',
          prompt: 'An employer asks you to submit your original 10th/12th/B.Tech degree certificates to be held for 2 years as part of a bond. How should you view this?',
          options: [
            'Standard requirement at every top MNC',
            'A major red flag—legitimate employers verify copies/digilocker/BGV and never confiscate original academic certificates',
            'Required by Indian income tax law',
            'A good sign of job security',
          ],
          correctIndex: 1,
          rationale: 'Confiscating original personal certificates is an unethical/illegal coercive practice—never surrender originals.',
        },
        {
          id: 'hr-c3-q5',
          domainSlug: 'hr-behavioral',
          chapterId: 'salary-offer-company-fit',
          difficulty: 'Foundational',
          prompt: 'What is the safest, most professional way to answer "What is your expected CTC?" as a fresher in an off-campus interview?',
          options: [
            'Refuse to discuss compensation completely',
            'State a researched range aligned with your skills/market (e.g., 5–7 LPA) while expressing openness to their fresher band and focus on role growth',
            'Bluff that you have a 15 LPA competing offer',
            'Say "Pay me anything, I just want a job"',
          ],
          correctIndex: 1,
          rationale: 'A calm, researched range paired with role enthusiasm avoids under-anchoring without sounding inflexible.',
        },
        {
          id: 'hr-c3-q6',
          domainSlug: 'hr-behavioral',
          chapterId: 'salary-offer-company-fit',
          difficulty: 'Applied',
          prompt: 'Why does a 90-day notice period matter when evaluating your first job offer?',
          options: [
            'It doubles your monthly salary',
            'When switching jobs 1–2 years later, many product companies prefer 30-day joiners and hesitate to wait 90 days unless buyout is available',
            'It means you work 90 days without pay',
            'It has zero effect on future mobility',
          ],
          correctIndex: 1,
          rationale: 'Notice period isn’t a dealbreaker on a great role, but it is a real factor to weigh alongside Fixed Base and tech stack.',
        },
        {
          id: 'hr-c3-q7',
          domainSlug: 'hr-behavioral',
          chapterId: 'salary-offer-company-fit',
          difficulty: 'Applied',
          prompt: 'What makes a "Why do you want to join our company?" answer stand out from 90% of other freshers?',
          options: [
            'Calling it "a reputed MNC with great work-life balance"',
            'Connecting a specific product, engineering blog/stack, or domain challenge of theirs directly to your own hands-on projects',
            'Reading their Wikipedia founding year',
            'Saying it is close to your hometown',
          ],
          correctIndex: 1,
          rationale: 'Specific product + tech alignment proves genuine preparation and role fit.',
        },
      ],
      vivaPrompts: [
        {
          id: 'hr-c3-v1',
          question: 'What is your expected CTC?',
          modelAnswer:
            'My top priority is joining a strong engineering team where I can contribute with Python/Java, SQL, and Docker right away. Based on my projects, contract experience, and current fresher market bands for this role, I’m targeting around 5 to 7 LPA—and I’d be happy to hear the structured compensation band you have budgeted for this position.',
          likelyFollowUp: 'What if our fresher band is fixed at 4.75 LPA—would you still be interested?',
        },
        {
          id: 'hr-c3-v2',
          question: 'Are you comfortable relocating or working in rotational shifts if the project requires it?',
          modelAnswer:
            'Yes, I’m completely open to relocating to any engineering hub where the team collaborates, and I’m flexible with working hours or on-call/shift rotations when business operations require it. My main focus is contributing effectively to the team and growing technically.',
          likelyFollowUp: 'Do you have any constraints around your joining date after final exams?',
        },
        {
          id: 'hr-c3-v3',
          question: 'You have an offer from another company—why are you still interviewing with us?',
          modelAnswer:
            'I respect the earlier offer, and I’m transparent about my process. I’m interviewing here specifically because your engineering stack and product ownership match the exact backend/full-stack trajectory I want to build over the next 3 years.',
          likelyFollowUp: 'If we extend an offer this week, how quickly could you confirm your decision?',
        },
        {
          id: 'hr-c3-v4',
          question: 'Why do you want to join our company specifically?',
          modelAnswer:
            'Two reasons: first, I researched your [specific product/domain] and noticed you rely heavily on [JD stack—e.g., Java Spring / Python FastAPI / Cloud], which matches the exact systems I’ve built in StoreBook and myMentor. Second, I want an environment with structured mentorship and real production scale where I can grow quickly.',
          likelyFollowUp: 'What kind of team culture helps you do your best work?',
        },
        {
          id: 'hr-c3-v5',
          question: 'Do you have any questions for me before we wrap up?',
          modelAnswer:
            'Yes! First, what does a great fresher accomplish in their first 90 days on this team? Second, what is the biggest technical priority or system improvement the engineering team is focusing on over the next two quarters?',
          likelyFollowUp: 'Always listen actively to their answer and follow up briefly—don’t just read a list mechanically.',
        },
      ],
      flashcards: [
        {
          id: 'hr-c3-f1',
          front: 'CTC vs. Fixed Gross vs. In-Hand',
          back: 'CTC = total employer spend (incl. Variable/PF/Gratuity). Fixed Gross = guaranteed annual pay. In-Hand = Fixed/12 minus EPF, PT, TDS.',
          interviewTip: 'Always ask politely for the written salary breakup before signing.',
        },
        {
          id: 'hr-c3-f2',
          front: '5 Offer Letter Clauses to Audit',
          back: '1. Fixed vs. Variable % · 2. Notice Period (30 vs 90d) · 3. Joining Bonus Clawback · 4. Service Bond · 5. Actual Role/Tech Stack.',
          interviewTip: 'Never surrender original academic certificates to any company.',
        },
        {
          id: 'hr-c3-f3',
          front: 'Best Closing Question for Hiring Managers',
          back: '"What does a strong fresher achieve in their first 90 days, and what core technical challenge is the team tackling next?"',
          interviewTip: 'Never end an interview with "No questions."',
        },
        {
          id: 'hr-c3-f4',
          front: 'Golden Rule of Salary Negotiation',
          back: 'Be polite, use real market/offer data, focus on Fixed Base + growth—and NEVER invent a fake competing offer.',
          interviewTip: 'HR routinely requests written proof of competing offers.',
        },
        {
          id: 'hr-c3-f5',
          front: 'Formula for "Why Our Company?"',
          back: 'Specific Product/Domain + Exact JD Tech Stack + Your Proven Project Alignment (skip generic "reputed MNC" lines).',
          interviewTip: 'Spend 10 minutes researching every company before the call.',
        },
      ],
    },
  ],
};
