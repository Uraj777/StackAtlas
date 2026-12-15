import { DomainBook } from '../core/models';

export const DOMAIN_SERVICE_DESK: DomainBook = {
  slug: 'service-desk-itsm',
  editionNumber: 'Vol. 10',
  title: 'Service Desk, ITSM & ServiceNow',
  shortTitle: 'Service Desk & ITSM',
  category: 'Career & Ops',
  trackGroup: 'specialized',
  trackLabel: 'Specialized Stack 08 · Service Desk & ITSM',
  sprintHours: 3.5,
  tagline:
    'ITIL v4 Incident/Problem/Change lifecycles, Priority Matrix & SLA math, ServiceNow CMDB & Catalog workflows, Active Directory, and L1–L3 enterprise troubleshooting.',
  targetRoles: [
    'IT Service Desk Analyst (L1/L2)',
    'Application Support / Production Support Engineer',
    'ServiceNow Junior Admin / ITSM Analyst',
    'Capgemini / TCS / Wipro / HCL / Accenture IT Ops',
  ],
  coverPattern: 'ticket-flow',
  chapters: [
    {
      id: 'itil-incident-problem-change',
      number: '01',
      title: 'ITIL v4 Core: Incident, Request, Problem, Change & SLA Math',
      estimatedMinutes: 65,
      mentalModel:
        'ITSM is built on one clear separation of duties: Incidents restore broken service FAST (even via a workaround), Problems hunt down the permanent root cause behind repeated Incidents, Changes deploy fixes safely without causing new outages, and Service Requests fulfill planned asks.',
      interviewerFocus:
        'Service Desk, Technical Support, and Application Support interviews almost always open with: Incident vs. Service Request vs. Problem, how Priority is calculated (Impact × Urgency), SLA vs. OLA vs. UC, Standard vs. Normal vs. Emergency Changes (CAB/ECAB), and Major Incident (P1) handling.',
      plainEnglishGuide: {
        whyItMatters:
          'Thousands of CSE freshers start strong careers in Enterprise IT Operations, Cloud/App Support, or ServiceNow practices (4–6.5 LPA) before pivoting into SRE, DevOps, or Cloud Architecture. Knowing ITIL v4 fluently makes you instantly stand out in technical support interviews.',
        everydayAnalogyTitle: 'Hospital ER vs. Lab Diagnosis vs. Scheduled Surgery',
        everydayAnalogy:
          'An **Incident** is the Emergency Room stabilizing a patient right now (restore service fast!). A **Problem** is the specialist running lab tests to discover *why* 15 patients arrived with the same illness (root cause + KEDB workaround). A **Change** is a scheduled, peer-reviewed surgery (CAB approval) to cure it permanently without side effects.',
        glossary: [
          {
            term: 'Incident vs. Service Request',
            plainMeaning:
              'Incident = unplanned interruption or degradation (VPN down, Outlook crashing). Service Request = planned standard ask (new monitor, Adobe license, software access).',
          },
          {
            term: 'Problem & Known Error (KEDB)',
            plainMeaning:
              'Problem = underlying root cause of one or more Incidents. Once diagnosed with a documented temporary workaround, it becomes a Known Error in the KEDB.',
          },
          {
            term: 'Priority = Impact × Urgency',
            plainMeaning:
              'Impact = how many users/business processes are affected; Urgency = how quickly the business needs restoration. Combined they compute P1–P4.',
          },
          {
            term: 'SLA vs. OLA vs. UC',
            plainMeaning:
              'SLA = promise to the customer; OLA = internal agreement between IT teams (e.g., L1→DBA); UC = Underpinning Contract with an external vendor/ISP.',
          },
          {
            term: 'CAB & Change Types',
            plainMeaning:
              'Standard (pre-approved, low risk), Normal (assessed & approved by Change Advisory Board — CAB), Emergency (fast-tracked by ECAB to stop P1 outage/security breach).',
          },
        ],
      },
      conceptVisual: {
        kind: 'itil-priority-lifecycle',
        title: 'ITIL v4 Priority Matrix (Impact × Urgency) & Ticket Lifecycle',
        caption:
          'Left: Standardized 3×3 Impact × Urgency grid preventing arbitrary VIP priority inflation. Right: How Incidents escalate to Problems (KEDB) and permanent CAB-approved Changes.',
        keyTakeawayCallout:
          'Incident Management restores service as fast as possible (workaround OK); Problem Management eliminates the underlying root cause permanently.',
      },
      diagram: {
        id: 'itsm-priority-sla',
        title: 'ITIL Priority Matrix & SLA Breach Simulator',
        subtitle:
          'Compare chaotic FIFO / loudest-caller ticket handling against strict Impact × Urgency prioritization with KEDB workarounds as ticket queues surge.',
        modes: [
          {
            label: 'Ad-Hoc FIFO / Loudest Caller',
            description: 'Treats password requests and org-wide outages equally; repeated bugs never link to Problems.',
          },
          {
            label: 'ITIL Matrix + KEDB + Major Inc',
            description: 'Scores Priority objectively (Impact × Urgency), resolves repeats via KEDB, and hits SLAs.',
          },
        ],
        slider: {
          label: 'Concurrent Active Queue Volume',
          unit: 'tickets',
          min: 5,
          max: 80,
          step: 5,
          defaultValue: 40,
        },
        nodes: [
          { id: 'inc', label: 'Incident (INC)', sublabel: 'Impact × Urgency', x: 24, y: 112, width: 130, height: 74, kind: 'client' },
          { id: 'kedb', label: 'KEDB / Workaround', sublabel: 'Fast SLA Restore', x: 186, y: 112, width: 140, height: 74, kind: 'compute' },
          { id: 'prb', label: 'Problem (PRB)', sublabel: 'Root Cause (RCA)', x: 358, y: 112, width: 134, height: 74, kind: 'security' },
          { id: 'chg', label: 'Change (CHG)', sublabel: 'CAB + Backout Plan', x: 526, y: 112, width: 134, height: 74, kind: 'service' },
        ],
        edges: [
          { id: 'it1', from: 'inc', to: 'kedb', label: 'Match Known Error', activeInSteps: [0, 1] },
          { id: 'it2', from: 'kedb', to: 'prb', label: 'Link Child INCs', activeInSteps: [1, 2] },
          { id: 'it3', from: 'prb', to: 'chg', label: 'RFC Permanent Fix', activeInSteps: [2, 3] },
        ],
        steps: [
          {
            title: '1. Classify & Prioritize Objectively',
            summary: 'Confirm whether it is a broken service (Incident) or planned ask (Service Request), then compute Priority strictly from Impact × Urgency.',
            activeNodeIds: ['inc'],
            highlightMetricNote: 'Stops one impatient user from hijacking P1 attention during a real outage.',
          },
          {
            title: '2. Restore Fast Using KEDB Workaround',
            summary: 'Check the Known Error Database (KEDB) and apply a validated temporary workaround so users return to work well before SLA expiration.',
            activeNodeIds: ['inc', 'kedb'],
            highlightMetricNote: 'Protects Response SLA (e.g., 15m for P1) and Resolution SLA (e.g., 4h for P1).',
          },
          {
            title: '3. Group Repeats Into a Problem Record',
            summary: 'When 10 users report the same VPN drop, link all 10 Child Incidents to one Problem record so L2/L3 investigates the root cause once.',
            activeNodeIds: ['kedb', 'prb'],
            highlightMetricNote: 'Closing Incidents stops the bleeding; Problem Management cures the disease.',
          },
          {
            title: '4. Deploy Permanent Fix via Change Enablement',
            summary: 'Submit an RFC with testing proof, deployment window, and mandatory Backout/Rollback plan for CAB review so the fix itself causes zero new outages.',
            activeNodeIds: ['prb', 'chg'],
            highlightMetricNote: 'Every production Change MUST have a tested Backout Plan.',
          },
        ],
      },
      concepts: [
        {
          heading: '1. The 4 Core Ticket Types (Never Mix These Up!)',
          body: 'Interviewers test this within the first 2 minutes of any Service Desk round:',
          steps: [
            'Incident (INC): Something that USED to work is now broken or degraded (e.g., "Email won’t sync", "Payroll portal returns HTTP 500"). Goal: Restore normal service ASAP.',
            'Service Request (REQ / RITM): A planned, pre-approved user ask—nothing is broken (e.g., "Install VS Code", "Add me to Finance shared mailbox", "New laptop").',
            'Problem (PRB): The unknown underlying root cause behind recurring or major Incidents. Goal: Find RCA, publish KEDB workaround, and raise a Change.',
            'Change (CHG): Adding, modifying, or removing anything in production IT infrastructure/code safely.',
          ],
          keyTakeaway: 'A single password reset is a Service Request (or low-priority Incident depending on org policy); a broken SSO server locking out 500 users is a P1 Major Incident.',
        },
        {
          heading: '2. Impact × Urgency Priority Matrix & Response vs. Resolution SLA',
          body: '**Impact** measures scope (Enterprise-wide vs. Department vs. Single user). **Urgency** measures time sensitivity (Payroll deadline today vs. next week). Together they produce **P1 Critical** (e.g., 15m response / 4h resolve), **P2 High** (30m / 8h), **P3 Medium** (2h / 24h), and **P4 Low** (4h / 72h).',
          realWorldExample: 'VIP Handling Rule: If a VP’s single laptop has a broken mouse while a P1 outage hits 1,000 employees, you show high empathy and route the VP to VIP white-glove L1 support—without falsely downgrading the org-wide P1 outage.',
          keyTakeaway: 'Response SLA = time until IT acknowledges/starts work; Resolution SLA = time until service is restored (pauses ONLY when legally "On Hold — Awaiting Caller"!).',
        },
        {
          heading: '3. SLA vs. OLA vs. Underpinning Contract (UC)',
          body: 'All three agreements must align mathematically like nested Russian dolls:',
          steps: [
            'SLA (Service Level Agreement): External promise between IT and the Business/Customer (e.g., "Resolve P1 internet outage in 4 hours").',
            'OLA (Operational Level Agreement): Internal target between IT teams (e.g., "L1 escalates to Network L2 within 15 minutes").',
            'UC (Underpinning Contract): Legal contract with an external vendor/ISP (e.g., "ISP restores fiber circuit within 2 hours").',
          ],
          keyTakeaway: 'If your vendor UC allows 6 hours to repair fiber, you can NEVER promise customers a 4-hour SLA without a backup circuit!',
        },
        {
          heading: '4. Change Enablement: Standard, Normal & Emergency Changes',
          body: 'Over 60% of enterprise outages are caused by poorly tested changes. ITIL v4 classifies changes by risk:',
          steps: [
            'Standard Change: Low-risk, repeatable, pre-approved procedure (e.g., deploying a standard workstation OS patch or adding RAM to a non-prod VM).',
            'Normal Change: Requires an RFC (Request for Change), risk assessment, Backout Plan, and scheduled **CAB (Change Advisory Board)** approval.',
            'Emergency Change: Urgent fix needed RIGHT NOW to stop a P1 outage or active zero-day exploit; approved rapidly by **ECAB** (Emergency CAB) with post-implementation review.',
          ],
          keyTakeaway: 'Never deploy a Normal or Emergency change without a documented Backout/Rollback plan.',
        },
        {
          heading: '5. Major Incident Management (MIM) Playbook',
          body: 'When a P1 hits (e.g., company-wide VPN or payment gateway down), normal ticket queues aren’t enough. A **Major Incident Manager** opens a dedicated Technical Bridge (War Room), assigns a Communications Lead to send 30-minute stakeholder updates (no jargon!), links all duplicate user tickets as Child Incidents under one Parent Major Incident, and leads a Post-Incident Review (PIR) afterward.',
          keyTakeaway: 'During a P1, engineers fix the outage while the Major Incident Manager coordinates communications and timeline updates.',
        },
      ],
      workedExample: {
        title: 'Triaging 4 Simultaneous Monday Morning Service Desk Tickets',
        scenario:
          'At 9:05 AM Monday, four tickets arrive simultaneously: (A) 350 Finance staff cannot log into the Payroll portal on payday; (B) One intern requests Figma license installation; (C) 8 sales reps report the same VPN timeout error seen last week; (D) One manager’s Outlook signature image looks blurry.',
        steps: [
          {
            stepTitle: 'Ticket A → P1 Major Incident (Immediate War Room)',
            detail: 'High Impact (350 users, payroll) × High Urgency (payday) = **P1 Critical**. Trigger Major Incident Bridge, alert L2/L3 App Ops immediately, send 30-minute stakeholder comms.',
          },
          {
            stepTitle: 'Ticket C → P2 Incident Linked to Problem Record (KEDB)',
            detail: 'Medium Impact (8 users) × High Urgency = **P2 High**. Apply documented KEDB workaround (clear VPN profile/switch gateway) to restore reps fast, and link all 8 Child INCs to a Problem record for permanent fix.',
          },
          {
            stepTitle: 'Ticket B → Service Request (REQ/RITM) · Ticket D → P4 Low Incident',
            detail: 'Figma install is NOT broken → log as Service Request through Catalog approval workflow. Blurry signature is Low Impact × Low Urgency → **P4 Low** Incident.',
          },
        ],
        finalAnswer:
          'Exact ITIL v4 classification: A = P1 Major INC, C = P2 INC → PRB/KEDB, B = Service Request (REQ), D = P4 INC—protecting every SLA cleanly.',
      },
      miniProject: {
        title: 'Build an ITIL v4 Incident-to-Problem-to-Change Runbook & SLA Calculator',
        estimatedMinutes: 35,
        goal: 'Design a crisp 1-page Service Desk Triage Matrix mapping 10 realistic enterprise tickets to Ticket Type, Priority (P1–P4), SLA targets, and Escalation Path.',
        architectureSteps: [
          'Build the 3×3 Impact × Urgency matrix with explicit Response and Resolution SLA targets for P1–P4.',
          'Write a sample Major Incident stakeholder update template (Status, Business Impact, Current Action, Next Update Time) avoiding raw technical jargon.',
          'Write a sample Normal Change RFC template including Implementation Steps, Test Evidence, and Backout Plan.',
        ],
        deliverables: [
          'Ready-to-reference ITIL v4 operations cheat sheet for L1/L2 Support and ServiceNow interviews.',
        ],
      },
      resumeDefense: {
        projectName: 'Banking Digest (99.9% Production Uptime) & StoreBook Operations',
        interviewPrompt:
          'As a CSE fresher, how does your development background help you excel in an ITIL Service Desk or Application Support role?',
        spokenScript:
          'Because I’ve built full-stack systems (Python FastAPI/Flask, Java Spring Boot, MySQL/PostgreSQL, Docker) and maintained 99.9% uptime on Banking Digest, I don’t just copy-paste scripts—I understand logs, HTTP status codes, SQL queries, DNS, and container healthchecks. That helps me resolve technical tickets on first contact (high FCR) and write crystal-clear, actionable escalation notes when handing complex issues to L2/L3 engineering.',
        metricsToCite: [
          '99.9% uptime discipline from Banking Digest',
          'Full-stack log/SQL/network debugging fluency (higher FCR)',
          'Clean ITIL v4 Incident → Problem → Change methodology',
        ],
      },
      comparisonTitle: 'ITIL v4 Core Concepts Side by Side',
      comparisonHeaders: ['Dimension', 'Option A', 'Option B'],
      comparisonRows: [
        {
          dimension: 'Incident vs. Problem',
          optionA: 'Incident (Restore service FAST, workaround OK)',
          optionB: 'Problem (Find permanent Root Cause + KEDB)',
          interviewRule: 'An Incident is the symptom; a Problem is the underlying disease.',
        },
        {
          dimension: 'Incident vs. Request',
          optionA: 'Incident (Unplanned break or slowdown)',
          optionB: 'Service Request (Planned access, hardware, license)',
          interviewRule: 'Never pollute Incident SLA metrics with planned Service Requests.',
        },
        {
          dimension: 'SLA vs. OLA vs. UC',
          optionA: 'SLA (Customer promise)',
          optionB: 'OLA (Internal IT team) / UC (External vendor)',
          interviewRule: 'Internal OLAs and vendor UCs must always be stricter than the customer SLA.',
        },
        {
          dimension: 'CAB vs. ECAB',
          optionA: 'CAB (Scheduled Normal Changes)',
          optionB: 'ECAB (Urgent Emergency Changes for P1/Zero-Day)',
          interviewRule: 'Standard Changes are pre-approved and skip CAB altogether.',
        },
      ],
      codeBlueprint: {
        title: 'Major Incident (P1) Executive Communication Template',
        language: 'text',
        snippet: `SUBJECT: [P1 MAJOR INCIDENT - UPDATE #2] Payroll Portal Login Failures (INC0048192)

• Business Impact : ~350 Finance & HR users unable to authenticate to Payroll Portal.
• Current Status  : Root cause isolated to expired SSO SAML certificate on IdP Node 2.
• Action Underway : Identity L2 applying Emergency Change (CHG0019204) to rotate cert.
• Workaround      : None currently available; engineering bridge active.
• Next Update     : In 30 minutes (10:00 AM IST) or immediately upon restoration.`,
        explanation:
          'Business stakeholders want clear impact, progress, and next-update commitments—not raw Java stack traces. Memorizing this 5-bullet format crushes Service Desk scenario interviews.',
      },
      pitfalls: [
        'Confusing an Incident (broken service) with a Service Request (planned software/access order).',
        'Saying Problem Management’s goal is to "close tickets quickly"—its goal is eliminating root causes, while Incident Management restores service quickly.',
        'Allowing an angry single user to force a P1 ticket when Impact is Low (1 person) and an org-wide outage is active.',
        'Forgetting to include a Backout/Rollback Plan when describing Change Enablement.',
      ],
      quiz: [
        {
          id: 'itsm-c1-q1',
          domainSlug: 'service-desk-itsm',
          chapterId: 'itil-incident-problem-change',
          difficulty: 'Foundational',
          prompt: 'What is the PRIMARY objective of ITIL Incident Management?',
          options: [
            'Rewrite legacy application source code',
            'Restore normal service operation as quickly as possible with minimal business impact (even using a temporary workaround)',
            'Wait until permanent root-cause analysis is 100% finished before helping users',
            'Approve employee laptop purchases',
          ],
          correctIndex: 1,
          rationale: 'Incident Management focuses on rapid restoration within SLA; Problem Management investigates permanent root cause.',
        },
        {
          id: 'itsm-c1-q2',
          domainSlug: 'service-desk-itsm',
          chapterId: 'itil-incident-problem-change',
          difficulty: 'Foundational',
          prompt: 'How is an Incident’s Priority (P1–P4) objectively calculated in ITIL v4?',
          options: [
            'By how loudly the caller complains on the phone',
            'By combining Impact (business scope affected) × Urgency (how quickly restoration is needed)',
            'Strictly First-In, First-Out (FIFO)',
            'By the alphabetical order of the department name',
          ],
          correctIndex: 1,
          rationale: 'Impact × Urgency drives consistent, fair prioritization across the entire Service Desk.',
        },
        {
          id: 'itsm-c1-q3',
          domainSlug: 'service-desk-itsm',
          chapterId: 'itil-incident-problem-change',
          difficulty: 'Applied',
          prompt: 'A new hire submits a ticket asking for a Microsoft Visio license and access to the Sales SharePoint folder. How should this be classified?',
          options: [
            'P1 Major Incident',
            'Problem Record',
            'Service Request (REQ/RITM)',
            'Emergency Change',
          ],
          correctIndex: 2,
          rationale: 'Nothing is broken—planned access and software provisioning are standard Service Requests.',
        },
        {
          id: 'itsm-c1-q4',
          domainSlug: 'service-desk-itsm',
          chapterId: 'itil-incident-problem-change',
          difficulty: 'Applied',
          prompt: 'What is the exact difference between an SLA, an OLA, and a UC?',
          options: [
            'They are all external vendor contracts',
            'SLA is with the customer, OLA is between internal IT teams, and UC (Underpinning Contract) is with an external supplier/vendor',
            'OLA is with customers while SLA is internal',
            'UC applies only to software licenses',
          ],
          correctIndex: 1,
          rationale: 'OLAs and UCs underpin and protect the customer-facing SLA.',
        },
        {
          id: 'itsm-c1-q5',
          domainSlug: 'service-desk-itsm',
          chapterId: 'itil-incident-problem-change',
          difficulty: 'Applied',
          prompt: 'Once Problem Management identifies the root cause of recurring VPN crashes and documents a temporary workaround, where is it recorded so L1 analysts can resolve future calls in 2 minutes?',
          options: [
            'A sticky note on the analyst’s desk',
            'The Known Error Database (KEDB)',
            'The employee payroll ledger',
            'The firewall deny list',
          ],
          correctIndex: 1,
          rationale: 'The KEDB stores diagnosed Known Errors and tested workarounds to dramatically accelerate L1 resolution.',
        },
        {
          id: 'itsm-c1-q6',
          domainSlug: 'service-desk-itsm',
          chapterId: 'itil-incident-problem-change',
          difficulty: 'Applied',
          prompt: 'A critical zero-day vulnerability requires patching the production VPN gateway tonight outside the normal weekly CAB schedule. Which Change type applies?',
          options: [
            'Standard Change',
            'Emergency Change (approved by ECAB)',
            'Service Request',
            'Unlogged shadow change',
          ],
          correctIndex: 1,
          rationale: 'Emergency Changes use expedited ECAB authorization while still recording risk, backout plans, and post-implementation review.',
        },
        {
          id: 'itsm-c1-q7',
          domainSlug: 'service-desk-itsm',
          chapterId: 'itil-incident-problem-change',
          difficulty: 'System Design',
          prompt: 'Twelve users call in 10 minutes reporting the exact same ERP login outage. What is the cleanest ITIL workflow?',
          options: [
            'Assign each of the 12 tickets to 12 different engineers independently',
            'Create or declare one Parent Major Incident, link all duplicate calls as Child Incidents, open a technical bridge, and send periodic stakeholder updates',
            'Close 11 tickets as "Duplicate" without notifying callers',
            'Convert them into Service Requests',
          ],
          correctIndex: 1,
          rationale: 'Parent-Child Incident linking avoids duplicated troubleshooting and auto-notifies all affected callers once resolved.',
        },
      ],
      vivaPrompts: [
        {
          id: 'itsm-c1-v1',
          question: 'Explain the difference between an Incident, a Problem, a Known Error, and a Service Request.',
          modelAnswer:
            'An Incident is an unplanned service interruption where the goal is restoring service fast. A Service Request is a planned standard ask like software access where nothing is broken. A Problem is the underlying root cause of one or more Incidents. Once the root cause is identified and a workaround is documented, it becomes a Known Error in the KEDB.',
          likelyFollowUp: 'Can you resolve an Incident before the Problem’s root cause is fixed?',
        },
        {
          id: 'itsm-c1-v2',
          question: 'What is the difference between SLA, OLA, and UC? Give a real example.',
          modelAnswer:
            'An SLA is our promise to the customer (e.g., resolve P1 database outage in 4 hours). An OLA is an internal target between IT groups (e.g., L1 Service Desk routes to DBA team within 15 minutes). A UC is a contract with an external vendor (e.g., Cloud/ISP guarantees hardware swap in 2 hours).',
          likelyFollowUp: 'When is it legitimate to pause an Incident’s SLA clock?',
        },
        {
          id: 'itsm-c1-v3',
          question: 'Differentiate Standard, Normal, and Emergency Changes.',
          modelAnswer:
            'Standard Changes are low-risk, repeatable, and pre-approved (skip CAB). Normal Changes require an RFC, testing evidence, Backout Plan, and scheduled CAB approval. Emergency Changes address active P1 outages or critical security threats via expedited ECAB approval followed by Post-Implementation Review.',
          likelyFollowUp: 'Why is a Backout Plan mandatory even for a small production config change?',
        },
        {
          id: 'itsm-c1-v4',
          question: 'A VP calls demanding P1 priority because their second monitor cable is loose while you are handling a P1 email outage affecting 400 staff. How do you handle it?',
          modelAnswer:
            'Stay calm, empathetic, and respectful—acknowledge the VP’s urgency and assure them their monitor issue is being handled immediately by a dedicated L1 desk technician (following VIP protocol), while keeping the ticket’s objective Impact/Priority accurate so the 400-user P1 outage stays top engineering focus.',
          likelyFollowUp: 'How do you calm down an angry caller who is already frustrated by a repeat issue?',
        },
        {
          id: 'itsm-c1-v5',
          question: 'What happens during a P1 Major Incident from minute 0 to resolution?',
          modelAnswer:
            'Confirm wide impact, declare P1 Major Incident, engage the Major Incident Manager, spin up a technical War Room bridge with L2/L3 leads, link duplicate caller tickets as Child Incidents, broadcast jargon-free stakeholder updates every 30 minutes, verify service restoration, and follow up with a Problem record + Post-Incident Review.',
          likelyFollowUp: 'Why shouldn’t the lead engineer fixing the database also be the one writing executive update emails?',
        },
      ],
      flashcards: [
        {
          id: 'itsm-c1-f1',
          front: 'Incident vs. Problem vs. Request',
          back: 'Incident = broken now (restore fast). Problem = root cause behind repeats. Request = planned ask (nothing broken).',
          interviewTip: 'This is the #1 guaranteed question in Service Desk interviews.',
        },
        {
          id: 'itsm-c1-f2',
          front: 'How is ITIL Priority computed?',
          back: 'Priority = Impact (scope affected) × Urgency (time sensitivity) → P1 Critical, P2 High, P3 Medium, P4 Low.',
          interviewTip: 'Never let a single caller override the matrix subjectively.',
        },
        {
          id: 'itsm-c1-f3',
          front: 'SLA vs. OLA vs. UC',
          back: 'SLA = Customer agreement · OLA = Internal IT teams · UC = External vendor contract.',
          interviewTip: 'OLAs and UCs must always be shorter than the customer SLA.',
        },
        {
          id: 'itsm-c1-f4',
          front: '3 ITIL Change Types',
          back: 'Standard (pre-approved, low risk) · Normal (CAB approval) · Emergency (ECAB fast-track for P1/security).',
          interviewTip: 'Always mention a tested Backout/Rollback plan.',
        },
        {
          id: 'itsm-c1-f5',
          front: 'What is a KEDB?',
          back: 'Known Error Database — catalog of diagnosed Problems + tested workarounds allowing L1 analysts to restore service fast.',
          interviewTip: 'Directly boosts First Contact Resolution (FCR) and cuts MTTR.',
        },
      ],
    },
    {
      id: 'servicenow-platform-basics',
      number: '02',
      title: 'ServiceNow Platform Basics: Tables, CMDB, Catalog & Automation',
      estimatedMinutes: 60,
      mentalModel:
        'ServiceNow is a cloud relational database with a built-in ITIL workflow engine: almost every ticket (`incident`, `problem`, `change_request`, `sc_req_item`) inherits from one parent `task` table and links to infrastructure assets stored in the CMDB (`cmdb_ci`).',
      interviewerFocus:
        'Even for fresher Service Desk or junior ServiceNow roles, interviewers love testing practical ServiceNow literacy: the `task` table hierarchy, Work Notes vs. Additional Comments, `REQ → RITM → SCTASK`, CMDB Configuration Items (CIs), Incident States (Resolved vs. Closed), and basic UI Policy vs. Business Rule vs. ACL vs. Flow Designer concepts.',
      plainEnglishGuide: {
        whyItMatters:
          'ServiceNow powers IT Service Desks at ~85% of Fortune 500 enterprises and major Indian IT consultancies (Capgemini, TCS, Infosys, Accenture, Deloitte). Walking into an interview already speaking ServiceNow’s exact vocabulary (`INC`, `RITM`, `CMDB CI`, `Work Notes`, `Assignment Group`) gives you an immediate unfair advantage.',
        everydayAnalogyTitle: 'Amazon Order Tracking Built for Enterprise IT',
        everydayAnalogy:
          'Ordering new software in ServiceNow works just like an Amazon cart: your overall shopping cart is the **REQ (Request)**, each item in the cart (a laptop + a Zoom license) is an **RITM (Requested Item)**, and each warehouse pick/pack step assigned to a team is an **SCTASK (Catalog Task)**.',
        glossary: [
          {
            term: 'Base `task` Table Inheritance',
            plainMeaning:
              'Parent table in ServiceNow holding shared fields (`number`, `short_description`, `state`, `assigned_to`, `assignment_group`, `work_notes`) inherited by `incident`, `problem`, and `change_request`.',
          },
          {
            term: 'Work Notes vs. Additional Comments',
            plainMeaning:
              'Work Notes (yellow-bordered) are INTERNAL to IT teams only; Additional Comments are CUSTOMER-FACING and emailed directly to the caller!',
          },
          {
            term: 'REQ → RITM → SCTASK Hierarchy',
            plainMeaning:
              'Service Catalog fulfillment chain: Request (cart) → Requested Item (each ordered item) → Catalog Task (fulfillment work assigned to IT groups).',
          },
          {
            term: 'CMDB & CI (Configuration Item)',
            plainMeaning:
              'Configuration Management Database storing every server, database, app, laptop, and their dependency links (`Depends on` / `Hosted on`).',
          },
          {
            term: 'Update Set & ACL',
            plainMeaning:
              'Update Set packages config changes from Dev → Test → Prod; ACL (Access Control List) enforces row/field security permissions.',
          },
        ],
      },
      conceptVisual: {
        kind: 'servicenow-cmdb-tables',
        title: 'ServiceNow Table Inheritance (`task`) & CMDB Impact Mapping',
        caption:
          'Left: `incident`, `problem`, and `sc_req_item` inherit shared columns from `task`. Right: CMDB CI dependency maps trace outages from VM Host → DB Cluster → Payroll App.',
        keyTakeawayCallout:
          'NEVER write internal frustrations or raw troubleshooting jargon into Additional Comments—Additional Comments email the customer; Work Notes stay internal to IT!',
      },
      diagram: {
        id: 'itsm-servicenow-cmdb',
        title: 'ServiceNow CMDB Dependency & Ticket Routing Simulator',
        subtitle:
          'See how linking Configuration Items (CIs) in the CMDB and enforcing clean Work Notes vs. Additional Comments slashes impact analysis time.',
        modes: [
          {
            label: 'Unlinked Tickets (No CMDB CI)',
            description: 'Blank Configuration Item field forces manual guesswork and causes L1/L2 ticket ping-pong.',
          },
          {
            label: 'CMDB Mapped + Flow Routing',
            description: 'CI dependency map exposes blast radius instantly and auto-routes to the right Assignment Group.',
          },
        ],
        slider: {
          label: 'Connected Enterprise CIs in Service Map',
          unit: 'CIs',
          min: 5,
          max: 60,
          step: 5,
          defaultValue: 25,
        },
        nodes: [
          { id: 'portal', label: 'Service Portal', sublabel: 'INC or Catalog REQ', x: 24, y: 112, width: 132, height: 74, kind: 'client' },
          { id: 'task', label: 'Task Engine', sublabel: 'SLA · Assignment Grp', x: 188, y: 112, width: 138, height: 74, kind: 'compute' },
          { id: 'cmdb', label: 'CMDB CI Graph', sublabel: 'App → DB → Host', x: 358, y: 112, width: 134, height: 74, kind: 'data' },
          { id: 'flow', label: 'Flow / Rules / ACL', sublabel: 'Auto-Notify & Audit', x: 526, y: 112, width: 134, height: 74, kind: 'security' },
        ],
        edges: [
          { id: 'sn1', from: 'portal', to: 'task', label: 'Record created', activeInSteps: [0, 1] },
          { id: 'sn2', from: 'task', to: 'cmdb', label: 'Link CI', activeInSteps: [1, 2] },
          { id: 'sn3', from: 'cmdb', to: 'flow', label: 'Auto-route + SLA', activeInSteps: [2, 3] },
        ],
        steps: [
          {
            title: '1. Capture Clean Intake via Portal or Agent Workspace',
            summary: 'Log Caller, Category/Subcategory, Configuration Item (CI), Impact, Urgency, and a crisp `Short Description` (e.g., `[VPN] Error 809 on Windows 11 — Bangalore Office`).',
            activeNodeIds: ['portal'],
            highlightMetricNote: 'Clean Short Descriptions enable instant KB suggestions and duplicate detection.',
          },
          {
            title: '2. Route via Assignment Group & Track SLA',
            summary: 'Assignment Rules route the ticket to the right Assignment Group (never assign blindly to an individual who may be on leave!) and attach the matching Response/Resolution SLA.',
            activeNodeIds: ['portal', 'task'],
            highlightMetricNote: 'Every record carries a unique 32-character primary key called `sys_id`.',
          },
          {
            title: '3. Inspect CMDB Dependency View',
            summary: 'Click the CI Dependency View to see upstream/downstream impact—e.g., `VM-PROD-04` hosts `MySQL-Cluster` which powers `Payroll App`.',
            activeNodeIds: ['task', 'cmdb'],
            highlightMetricNote: 'Immediately reveals whether a server alert threatens a P1 business service.',
          },
          {
            title: '4. Respect Work Notes vs. Comments & Lifecycle States',
            summary: 'Log diagnostic commands in **Work Notes** (internal IT only), update caller politely in **Additional Comments**, set **Resolved** with Resolution Code/Notes, and let Auto-Close transition to **Closed** after 5–7 days.',
            activeNodeIds: ['cmdb', 'flow'],
            highlightMetricNote: 'Closed tickets are read-only for audit compliance; Resolved tickets let callers reopen if the fix failed.',
          },
        ],
      },
      concepts: [
        {
          heading: '1. ServiceNow Core Tables & `sys_id` Architecture',
          body: 'Because you know SQL/DBMS, ServiceNow makes instant sense: every record is a row in a database table identified by a globally unique 32-character primary key (`sys_id`). The **`task`** base table defines core columns (`number`, `priority`, `state`, `assignment_group`, `assigned_to`, `short_description`) inherited by **`incident` (`INC`)**, **`problem` (`PRB`)**, **`change_request` (`CHG`)**, and **`sc_req_item` (`RITM`)**.',
          keyTakeaway: 'Knowing table inheritance (`incident` extends `task`) and `sys_id` instantly shows deeper platform literacy than surface-level button clickers.',
        },
        {
          heading: '2. Incident Lifecycle States & Work Notes vs. Additional Comments',
          body: 'A standard ServiceNow Incident flows through: **New → In Progress → On Hold** (with exact On Hold Reason: `Awaiting Caller`, `Awaiting Vendor`, `Awaiting Change`, `Awaiting Problem`) **→ Resolved → Closed** (or Canceled).',
          steps: [
            'Work Notes (Internal — Yellow Bar): Visible ONLY to ITIL fulfillers. Put IP addresses, diagnostic command output, escalation checklists, and root-cause notes here.',
            'Additional Comments (Customer-Visible): Emailed directly to the caller and shown on the Service Portal. Keep polite, clear, and jargon-free.',
            'Resolved vs. Closed: Analysts move tickets to **Resolved** (mandatory Resolution Code + Notes). The system automatically moves them to **Closed** (read-only) after ~5 business days so the caller has time to confirm the fix worked.',
          ],
          keyTakeaway: 'Never jump straight to Closed (only the system closes after cooldown), and never abuse "On Hold — Awaiting Caller" to artificially pause SLA clocks without actually emailing the caller!',
        },
        {
          heading: '3. Service Catalog Workflow: `REQ → RITM → SCTASK`',
          body: 'When a new employee requests a laptop, VPN access, and IntelliJ license in one checkout:',
          steps: [
            '1 × **REQ** (`sc_request`): The parent shopping-cart order wrapper.',
            '3 × **RITM** (`sc_req_item`): One per distinct catalog item (each can have its own manager approval flow).',
            'N × **SCTASK** (`sc_task`): Concrete fulfillment tasks dispatched to specific teams (Hardware Desk ships laptop; Identity Team grants VPN; Software Asset team assigns license).',
          ],
          keyTakeaway: 'Once all child SCTASKs close, the RITM closes; once all RITMs close, the parent REQ closes automatically via Flow Designer.',
        },
        {
          heading: '4. CMDB (Configuration Management Database) & Dependency Views',
          body: 'The **CMDB** (`cmdb_ci`) is the live map of every IT asset (servers, databases, switches, cloud services, business apps) and their relationships (`Runs on`, `Depends on`, `Connects to`). Linking the exact CI on every Incident and Change lets teams immediately spot blast radius, detect conflicting Changes on the same server, and auto-assign tickets to the CI’s Support Group.',
          keyTakeaway: 'Asset Management tracks financial lifecycle (cost, warranty, vendor); CMDB tracks operational/technical relationships between CIs.',
        },
        {
          heading: '5. Platform Customization Basics (UI Policy, Business Rule, ACL, Flow Designer)',
          body: 'If an interviewer probes ServiceNow Admin/Developer awareness, know these 4 cleanly:',
          steps: [
            'UI Policy / Client Script (Browser-Side): Dynamically makes fields mandatory, read-only, or hidden on a form (e.g., make "On Hold Reason" mandatory when State = On Hold).',
            'Business Rule (Server-Side): Runs automatically on the server before/after/async a DB insert/update/delete.',
            'ACL (Access Control List): Enforces role-based table and field-level Read/Write/Delete security.',
            'Flow Designer & Update Sets: Low-code workflow automation (approvals, auto-creating SCTASKs) promoted safely from Dev → Test → Prod via Update Sets.',
          ],
          keyTakeaway: 'UI Policies run in the user’s browser (UX); Business Rules and ACLs run on the server (data integrity & security).',
        },
      ],
      workedExample: {
        title: 'Onboarding a New Developer End-to-End in ServiceNow',
        scenario:
          'HR submits a New-Hire Onboarding order for a fresher joining Monday needing a Windows laptop, Active Directory VPN access, and a GitHub Enterprise seat.',
        steps: [
          {
            stepTitle: 'Step 1: Catalog Request Created (`REQ` → 3 `RITM`s)',
            detail: 'Service Portal generates `REQ0012041` containing three items: `RITM001501` (Laptop), `RITM001502` (VPN Access), and `RITM001503` (GitHub Seat).',
          },
          {
            stepTitle: 'Step 2: Automated Approval & Parallel `SCTASK` Dispatch',
            detail: 'Flow Designer automatically emails the Hiring Manager to approve `RITM001503` (paid license). Upon approval, three `SCTASK`s route in parallel to Hardware Desk, Identity Ops, and DevTools Team.',
          },
          {
            stepTitle: 'Step 3: CMDB Asset Link & Auto-Closure',
            detail: 'Hardware Desk links the assigned laptop’s CMDB CI (`LPT-BLR-8821`) to the employee, closes its SCTASK, and once all 3 SCTASKs complete, Flow Designer closes all RITMs and the parent REQ.',
          },
        ],
        finalAnswer:
          'Full traceable `REQ → RITM → SCTASK` fulfillment with zero manual email chasing and an accurate CMDB CI assigned to the employee from Day 1.',
      },
      miniProject: {
        title: 'ServiceNow Ticket Quality Audit & `REQ → RITM → SCTASK` Blueprint',
        estimatedMinutes: 35,
        goal: 'Write 3 gold-standard ServiceNow ticket logs (1 Incident with proper Work Notes vs. Additional Comments, 1 Parent/Child Major Incident, and 1 Onboarding REQ→RITM→SCTASK flow).',
        architectureSteps: [
          'Draft a crisp Incident form record: Short Description, Category, CI, Impact/Urgency, Assignment Group, structured Work Notes, polite Additional Comments, and Resolution Code/Notes.',
          'Map a 3-item onboarding order into exact `REQ`, `RITM`, Approval Gate, and `SCTASK` assignment groups.',
          'Create a 4-row quick reference contrasting UI Policy, Client Script, Business Rule, and ACL (client vs. server execution).',
        ],
        deliverables: [
          'Interview-ready ServiceNow operations & administration reference card.',
        ],
      },
      resumeDefense: {
        projectName: 'SQL / Relational Schema Strength Applied to ServiceNow & CMDB',
        interviewPrompt:
          'You haven’t worked in production ServiceNow yet—how quickly can you ramp up on our ServiceNow Service Desk?',
        spokenScript:
          'ServiceNow’s core architecture maps directly to concepts I already know deeply from CSE and my SQL/backend projects: records live in inherited relational tables (`incident`, `problem`, `sc_req_item` extending `task`) keyed by `sys_id`, relationships live in the CMDB graph, and client vs. server logic splits cleanly into UI Policies/Client Scripts vs. Business Rules/ACLs. Combined with ITIL v4 discipline—strict Work Notes vs. Additional Comments hygiene, CMDB CI linking, and clean `REQ → RITM → SCTASK` tracking—I can become productive inside a ServiceNow queue within days.',
        metricsToCite: [
          'Strong SQL/relational modeling aligns with ServiceNow `task`/CMDB tables',
          'Exact ITIL + ServiceNow terminology (`INC`, `PRB`, `CHG`, `REQ/RITM/SCTASK`)',
          'Zero-leak discipline on Work Notes vs. Additional Comments',
        ],
      },
      comparisonTitle: 'ServiceNow Platform Primitives Compared',
      comparisonHeaders: ['Dimension', 'Option A', 'Option B'],
      comparisonRows: [
        {
          dimension: 'Journal Fields',
          optionA: 'Work Notes (Internal IT teams only — yellow)',
          optionB: 'Additional Comments (Customer-facing & emailed)',
          interviewRule: 'Put raw logs/diagnostics in Work Notes; polite status updates in Additional Comments.',
        },
        {
          dimension: 'Closure States',
          optionA: 'Resolved (Fix applied; caller can reopen during cooldown)',
          optionB: 'Closed (Auto-closed after ~5 days; read-only audit state)',
          interviewRule: 'Analysts resolve tickets; the system closes them automatically.',
        },
        {
          dimension: 'Client vs. Server',
          optionA: 'UI Policy / Client Script (Browser form UX)',
          optionB: 'Business Rule / ACL (Server DB integrity & security)',
          interviewRule: 'Never rely on browser UI Policies alone for security—enforce via server ACLs.',
        },
        {
          dimension: 'Asset vs. CMDB CI',
          optionA: 'Asset (Financial: cost, purchase order, warranty)',
          optionB: 'CI (Operational: dependencies, host, support group)',
          interviewRule: 'CMDB answers "What breaks if this server reboots?"',
        },
      ],
      codeBlueprint: {
        title: 'Gold-Standard ServiceNow Incident Work Note vs. Additional Comment',
        language: 'text',
        snippet: `Short Description: [Outlook] O365 desktop client stuck on "Disconnected" — User: a.sharma
Configuration Item: MS-EXCHANGE-O365-PROD | Assignment Group: EUC-L2-Messaging

[WORK NOTES — INTERNAL IT ONLY]
- Verified OWA (outlook.office.com) works -> mailbox healthy, issue isolated to local client.
- Checked AD/Entra ID: account unlocked, MFA healthy, license E3 active.
- Ran ipconfig /flushdns, cleared Credential Manager cached tokens, rebuilt OST profile.
- Event Viewer Application Log shows Event ID 1000 faulting module mso20win32client.dll.
- Escalating to L2 Messaging for Office M365 click-to-run repair / GPO token check.

[ADDITIONAL COMMENTS — VISIBLE TO CALLER]
Hi Ananya, we verified your email is working cleanly on the web portal (outlook.office.com)
while we fix your desktop app. I have completed initial profile resets and escalated your
ticket to our Messaging specialist team with full diagnostic logs; they will reach out within 1 hour.`,
        explanation:
          'Demonstrates textbook ServiceNow communication hygiene: deep technical diagnostics in internal Work Notes, empathetic jargon-free updates + temporary webmail workaround in customer-facing Additional Comments.',
      },
      pitfalls: [
        'Typing internal IT notes or frustrated remarks into **Additional Comments** instead of **Work Notes**—immediately emailing the customer!',
        'Placing tickets on **On Hold — Awaiting Caller** to pause the SLA clock without actually contacting the user (known as SLA gaming and strictly audited).',
        'Assigning escalated tickets to an individual engineer who might be off-shift instead of the proper **Assignment Group**.',
        'Leaving the **Configuration Item (CI)** field blank, breaking CMDB analytics and Problem trend detection.',
      ],
      quiz: [
        {
          id: 'itsm-c2-q1',
          domainSlug: 'service-desk-itsm',
          chapterId: 'servicenow-platform-basics',
          difficulty: 'Foundational',
          prompt: 'Which ServiceNow base table do `incident`, `problem`, and `change_request` all extend (inherit core fields from)?',
          options: ['`sys_user`', '`task`', '`cmdb_ci`', '`kb_knowledge`'],
          correctIndex: 1,
          rationale: 'The `task` table holds shared work-tracking columns inherited across ITSM modules.',
        },
        {
          id: 'itsm-c2-q2',
          domainSlug: 'service-desk-itsm',
          chapterId: 'servicenow-platform-basics',
          difficulty: 'Foundational',
          prompt: 'Where MUST you log raw diagnostic outputs, IP traces, and internal L1→L2 handoff details inside a ServiceNow Incident?',
          options: [
            'Additional Comments',
            'Work Notes (internal ITIL-only field)',
            'Short Description',
            'Caller Email field',
          ],
          correctIndex: 1,
          rationale: 'Work Notes stay internal to IT fulfillers, whereas Additional Comments are emailed directly to the customer.',
        },
        {
          id: 'itsm-c2-q3',
          domainSlug: 'service-desk-itsm',
          chapterId: 'servicenow-platform-basics',
          difficulty: 'Applied',
          prompt: 'What is the correct top-to-bottom ServiceNow Service Catalog fulfillment hierarchy?',
          options: [
            'SCTASK → RITM → REQ',
            'REQ (Request) → RITM (Requested Item) → SCTASK (Catalog Task)',
            'INC → PRB → REQ',
            'CMDB → REQ → CHG',
          ],
          correctIndex: 1,
          rationale: 'REQ is the parent cart, RITM represents each ordered item, and SCTASK represents concrete fulfillment work assigned to IT groups.',
        },
        {
          id: 'itsm-c2-q4',
          domainSlug: 'service-desk-itsm',
          chapterId: 'servicenow-platform-basics',
          difficulty: 'Applied',
          prompt: 'Why do Service Desk analysts set a fixed ticket to **Resolved** rather than **Closed** in ServiceNow?',
          options: [
            'ServiceNow has no Closed state',
            'Resolved lets the caller verify the fix and reopen during a grace window (e.g., 5 days) before the system auto-closes it as read-only',
            'Closed tickets delete all Work Notes',
            'Resolved tickets keep running the SLA clock forever',
          ],
          correctIndex: 1,
          rationale: 'Auto-closing after a confirmation window prevents premature closures while keeping final Closed records immutable for audit.',
        },
        {
          id: 'itsm-c2-q5',
          domainSlug: 'service-desk-itsm',
          chapterId: 'servicenow-platform-basics',
          difficulty: 'Applied',
          prompt: 'How does linking the right Configuration Item (CI) in the ServiceNow CMDB help during an Incident or Change?',
          options: [
            'It automatically reboots the server',
            'It maps upstream/downstream service dependencies, reveals business blast radius, and identifies the owning Support Group',
            'It encrypts the user’s password',
            'It replaces the need for backups',
          ],
          correctIndex: 1,
          rationale: 'CMDB dependency views turn raw server/DB tickets into clear business-service impact maps.',
        },
        {
          id: 'itsm-c2-q6',
          domainSlug: 'service-desk-itsm',
          chapterId: 'servicenow-platform-basics',
          difficulty: 'System Design',
          prompt: 'Which ServiceNow mechanism runs on the SERVER to enforce table/field-level security permissions?',
          options: ['UI Policy', 'Client Script', 'ACL (Access Control List)', 'Service Portal Theme'],
          correctIndex: 2,
          rationale: 'UI Policies and Client Scripts run in the browser for UX; ACLs enforce authoritative security on the server.',
        },
        {
          id: 'itsm-c2-q7',
          domainSlug: 'service-desk-itsm',
          chapterId: 'servicenow-platform-basics',
          difficulty: 'Applied',
          prompt: 'What is the unique 32-character primary key assigned to every single record across all ServiceNow tables?',
          options: ['`inc_num`', '`sys_id`', '`ci_mac`', '`row_uuid`'],
          correctIndex: 1,
          rationale: 'Every row in ServiceNow—users, incidents, CIs, groups—is uniquely referenced by its 32-char `sys_id`.',
        },
      ],
      vivaPrompts: [
        {
          id: 'itsm-c2-v1',
          question: 'What is the difference between Work Notes and Additional Comments in ServiceNow?',
          modelAnswer:
            'Work Notes (highlighted yellow) are strictly internal to IT support teams—ideal for diagnostic steps, error codes, and escalation handoffs. Additional Comments are customer-facing and trigger email notifications to the caller, so they must stay polite, clear, and free of internal jargon.',
          likelyFollowUp: 'What should you do if you accidentally post an internal note in Additional Comments?',
        },
        {
          id: 'itsm-c2-v2',
          question: 'Explain the `REQ → RITM → SCTASK` hierarchy in ServiceNow Service Catalog.',
          modelAnswer:
            'REQ (`sc_request`) is the overarching order/shopping cart. Each distinct item ordered creates a child RITM (`sc_req_item`) that tracks item-level approvals. Each RITM spawns one or more SCTASKs (`sc_task`) assigned to specific fulfillment teams like Hardware or Identity.',
          likelyFollowUp: 'When does the parent REQ move to Closed Complete?',
        },
        {
          id: 'itsm-c2-v3',
          question: 'What is the CMDB, and why is filling in the Configuration Item (CI) field so important?',
          modelAnswer:
            'The CMDB is ServiceNow’s relational map of IT assets (servers, DBs, applications, network gear) and how they depend on each other. Selecting the accurate CI enables dependency impact views, detects repeated failures for Problem Management, and routes tickets to the right Assignment Group.',
          likelyFollowUp: 'How is an Asset different from a Configuration Item (CI)?',
        },
        {
          id: 'itsm-c2-v4',
          question: 'Explain the difference between a UI Policy, a Business Rule, and an ACL in ServiceNow.',
          modelAnswer:
            'A UI Policy runs client-side in the browser to make fields mandatory, visible, or read-only based on form conditions. A Business Rule runs server-side during database operations (insert/update/delete). An ACL (Access Control List) runs server-side to enforce role-based Read/Write/Create/Delete permissions.',
          likelyFollowUp: 'How do ServiceNow teams move tested configurations from Dev to Production safely?',
        },
        {
          id: 'itsm-c2-v5',
          question: 'Why shouldn’t an analyst manually set a ticket straight to Closed instead of Resolved?',
          modelAnswer:
            'Setting the state to Resolved with clear Resolution Notes stops the Resolution SLA while giving the caller a confirmation window (typically 5–7 business days) to verify the fix or reopen if the issue persists. After that window, ServiceNow auto-closes it as an immutable audit record.',
          likelyFollowUp: 'What are valid reasons to place a ServiceNow Incident into the "On Hold" state?',
        },
      ],
      flashcards: [
        {
          id: 'itsm-c2-f1',
          front: 'Work Notes vs. Additional Comments',
          back: 'Work Notes = Internal IT teams ONLY (yellow). Additional Comments = Customer-facing (emailed to caller!).',
          interviewTip: 'Golden rule of ServiceNow hygiene.',
        },
        {
          id: 'itsm-c2-f2',
          front: 'ServiceNow Catalog Hierarchy',
          back: 'REQ (Order Cart) → RITM (Requested Item + Approvals) → SCTASK (Fulfillment Task to IT Group).',
          interviewTip: 'Compare to an Amazon order with multiple items and warehouse tasks.',
        },
        {
          id: 'itsm-c2-f3',
          front: 'Parent table of `incident`, `problem`, `change_request`?',
          back: '`task` table (and every record has a 32-character primary key `sys_id`).',
          interviewTip: 'Great way to connect your SQL/OOP background to ServiceNow.',
        },
        {
          id: 'itsm-c2-f4',
          front: 'Resolved vs. Closed in ServiceNow',
          back: 'Resolved = fix applied, caller can reopen during grace window. Closed = system auto-closed, read-only for audit.',
          interviewTip: 'Always fill mandatory Resolution Code and Resolution Notes.',
        },
        {
          id: 'itsm-c2-f5',
          front: 'UI Policy vs. Business Rule vs. ACL',
          back: 'UI Policy = browser form behavior · Business Rule = server DB trigger · ACL = server row/field security.',
          interviewTip: 'Mention Update Sets for Dev → Test → Prod promotion.',
        },
      ],
    },
    {
      id: 'enterprise-troubleshooting-active-directory',
      number: '03',
      title: 'Enterprise L1/L2 Troubleshooting: Active Directory, Windows/VPN & KPIs',
      estimatedMinutes: 60,
      mentalModel:
        'A top L1 Service Desk engineer resolves 75%+ of calls on First Contact by following a calm 5-step diagnostic flow (Scope → Recent Changes → Reproduce → Isolate Layer → Fix/Document) and escalates the remaining 25% with zero-bounce Work Notes.',
      interviewerFocus:
        'Practical support rounds test real daily enterprise scenarios: Active Directory account lockouts & password resets, Outlook/M365 & VPN failures, Windows CLI diagnostics (`ipconfig /flushdns`, `gpupdate /force`, Event Viewer, Task Manager), L0–L3 support tiers, Functional vs. Hierarchical escalation, and KPIs (FCR, MTTR, AHT, CSAT).',
      plainEnglishGuide: {
        whyItMatters:
          'Technical Support, Network Support, and L1/L2 Operations interviews always include live role-play scenarios ("I’m an employee, I can’t log in / my VPN is dead / my laptop is freezing—troubleshoot me right now!"). Having a calm, structured playbook turns role-plays into easy wins.',
        everydayAnalogyTitle: 'A Flight Mechanic’s Pre-Takeoff Checklist',
        everydayAnalogy:
          'A rookie mechanic guesses randomly ("try reinstalling Windows!"). A seasoned L1 engineer runs a fast checklist: **Is it just you or your whole floor?** (Scope), **Did anything change today?** (Password change / Windows update), **Test web vs. desktop** (Isolate client vs. server), and fix cleanly in 5 minutes.',
        glossary: [
          {
            term: 'Active Directory (AD) & Entra ID',
            plainMeaning:
              'Enterprise identity directory managing user accounts, passwords, Organizational Units (OUs), security groups, and Group Policy Objects (GPOs).',
          },
          {
            term: 'FCR (First Contact Resolution)',
            plainMeaning:
              'Percentage of tickets completely resolved by L1 on the first call/chat without escalating or callbacks (world-class target: 70–80%+).',
          },
          {
            term: 'MTTR & AHT',
            plainMeaning:
              'MTTR = Mean Time To Resolve (average clock time to restore service); AHT = Average Handle Time (average call + wrap-up duration).',
          },
          {
            term: 'Functional vs. Hierarchical Escalation',
            plainMeaning:
              'Functional = moving ticket to higher technical expertise (L1 → L2/L3); Hierarchical = notifying management/Major Incident Lead for SLA breach risk or VIP/P1 authority.',
          },
          {
            term: 'Shift-Left Support',
            plainMeaning:
              'Moving repeatable L2 fixes into L1 runbooks and L1 fixes into L0 self-service portals (SSPR password resets, KB guides) to lower cost and wait times.',
          },
        ],
      },
      conceptVisual: {
        kind: 'itsm-triage-escalation',
        title: 'Service Desk L0 → L3 Support Tiering & Clean Escalation Handoff',
        caption:
          'How Shift-Left deflects routine asks at L0, empowers L1 to hit 70–80% FCR, and passes crisp diagnostic packages to L2/L3 with zero ticket ping-pong.',
        keyTakeawayCallout:
          'Always verify Identity BEFORE resetting any Active Directory password, and always ask "Is it just you or colleagues nearby?" first to catch P1 outages early.',
      },
      diagram: {
        id: 'itsm-l1-triage',
        title: 'L1 Service Desk FCR & Escalation Hygiene Simulator',
        subtitle:
          'Compare rushed escalations ("user says broken") against structured L1 troubleshooting (AD/DNS/VPN checks + complete Work Notes) across shift ticket volume.',
        modes: [
          {
            label: 'Blind Ticket Forwarding (Ping-Pong)',
            description: 'Skips basic checks and escalates empty tickets; L2 bounces them back burning SLA.',
          },
          {
            label: 'Structured L1 Triage + Clean Handoff',
            description: 'Resolves 75%+ on first contact; escalations carry scope, logs, and steps tried.',
          },
        ],
        slider: {
          label: 'Tickets Handled Per Shift',
          unit: 'tickets',
          min: 10,
          max: 60,
          step: 5,
          defaultValue: 30,
        },
        nodes: [
          { id: 'verify', label: 'Verify & Scope', sublabel: 'ID check · 1 vs Many', x: 24, y: 112, width: 130, height: 74, kind: 'security' },
          { id: 'ad', label: 'AD / M365 / VPN', sublabel: 'Unlock · DNS · Cache', x: 186, y: 112, width: 138, height: 74, kind: 'compute' },
          { id: 'fcr', label: 'L1 FCR Fix', sublabel: '70–80% Resolved', x: 358, y: 112, width: 132, height: 74, kind: 'service' },
          { id: 'esc', label: 'L2/L3 Handoff', sublabel: 'Logs + Steps + Error', x: 524, y: 112, width: 136, height: 74, kind: 'data' },
        ],
        edges: [
          { id: 'tr1', from: 'verify', to: 'ad', label: 'Confirm scope', activeInSteps: [0, 1] },
          { id: 'tr2', from: 'ad', to: 'fcr', label: 'KB / Reset fix', activeInSteps: [1, 2] },
          { id: 'tr3', from: 'ad', to: 'esc', label: 'Clean Work Notes', activeInSteps: [2, 3] },
        ],
        steps: [
          {
            title: '1. Empathize, Authenticate Caller & Determine Scope',
            summary: 'Verify caller identity (Employee ID + Manager/MFA callback—critical anti-social-engineering check!) and ask: "Are teammates seeing this too, and did anything change recently?"',
            activeNodeIds: ['verify'],
            highlightMetricNote: 'Prevents social-engineering account takeovers and catches multi-user P1s in 30 seconds.',
          },
          {
            title: '2. Run Rapid L1 Isolation Checks',
            summary: 'Check Active Directory lockouts, test Web vs. Desktop (e.g., OWA vs. Outlook), run `ipconfig /all`, `ipconfig /flushdns`, `ping`, and check VPN/MFA token sync.',
            activeNodeIds: ['verify', 'ad'],
            highlightMetricNote: 'Splits account/server outages from local workstation issues immediately.',
          },
          {
            title: '3. Resolve & Confirm on First Contact (FCR)',
            summary: 'Apply KB fix, have the user test end-to-end while still on the call/chat (never assume it worked!), and document the exact fix in Resolution Notes.',
            activeNodeIds: ['ad', 'fcr'],
            highlightMetricNote: 'Confirming with the user prevents painful ticket reopens.',
          },
          {
            title: '4. Clean Functional Escalation (Zero Bounce-Back)',
            summary: 'If admin/server privileges are needed, escalate to L2 Assignment Group with 5 mandatory items: exact error text/screenshot, scope (1 vs. N users), CI/hostname, exact steps already tried, and user callback availability.',
            activeNodeIds: ['ad', 'esc'],
            highlightMetricNote: 'L2 engineers love L1 analysts who send complete diagnostic handoffs.',
          },
        ],
      },
      concepts: [
        {
          heading: '1. Active Directory (AD) Essentials & Chronic Lockout Debugging',
          body: 'In enterprise Windows environments, **Active Directory** (synced with cloud **Microsoft Entra ID**) is the central phonebook & identity gatekeeper. Learn the 4 core objects: **Users**, **Computers**, **Security Groups** (RBAC access to folders/VPN), **OUs (Organizational Units)**, and **GPOs (Group Policy Objects)**.',
          realWorldExample: 'Classic Interview Trap: *"You unlock a user’s AD account, and 5 minutes later it locks out again—why?"* Almost always a **cached old password** retrying silently on their mobile phone email app, Windows Credential Manager, a mapped network drive, or a disconnected RDP session! Ask them to update their phone/Credential Manager after resetting.',
          keyTakeaway: 'ALWAYS verify caller identity strictly before unlocking or resetting an AD password—social engineers target Service Desks first!',
        },
        {
          heading: '2. Top 6 Windows & Endpoint Troubleshooting Commands',
          body: 'Memorize these exact CLI tools—naming them fluently in an interview proves real hands-on readiness:',
          steps: [
            '`ipconfig /all`, `ipconfig /release && ipconfig /renew`, `ipconfig /flushdns` — inspect IP/APIPA, renew DHCP lease, clear stale DNS cache.',
            '`ping`, `tracert`, `nslookup` — isolate local gateway vs. WAN vs. DNS failure.',
            '`gpupdate /force` — force laptop to pull freshly updated Active Directory Group Policies.',
            '`sfc /scannow` & `Task Manager` / `Resource Monitor` — repair corrupted Windows system files and spot runaway CPU/RAM/Disk processes.',
            '`Event Viewer` (`eventvwr.msc` → Application & System logs) — read exact crash Event IDs before escalating.',
            '`Credential Manager` & `services.msc` — clear stale saved passwords and restart stuck Print Spooler or VPN services.',
          ],
          keyTakeaway: 'Never jump straight to "reinstall Windows / re-image laptop" before checking Event Viewer, network isolation, and cached credentials.',
        },
        {
          heading: '3. Support Tiers (L0–L3) & Functional vs. Hierarchical Escalation',
          body: 'Enterprise support divides cleanly across four tiers: **L0** (Self-Service Portal, SSPR, KB articles), **L1** (Service Desk triage, AD unlocks, M365, VPN, KB fixes — 70–80% FCR), **L2** (Dedicated Windows/Linux/Network/App admins), and **L3** (Software developers, architects, OEM vendors).',
          steps: [
            'Functional Escalation: Moving a ticket laterally/upward to deeper TECHNICAL skill (L1 → L2 Network/DBA).',
            'Hierarchical Escalation: Alerting MANAGEMENT (Team Lead / Major Incident Manager) when an SLA is about to breach, a P1 hits, or executive authority is needed.',
          ],
          keyTakeaway: 'Shift-Left means documenting repeated L2 fixes as L1 KB runbooks so future tickets resolve faster and cheaper.',
        },
        {
          heading: '4. Service Desk KPIs That Managers Actually Grade You On',
          body: 'Know the four headline metrics and the tension between them:',
          steps: [
            'FCR (First Contact Resolution): % resolved completely on the first interaction without callback/escalation (Target: 70–80%+).',
            'MTTR (Mean Time To Resolve): Average elapsed time from ticket open to resolution.',
            'AHT (Average Handle Time): Average active call + wrap-up time (don’t rush AHT at the expense of FCR, or users call back twice!).',
            'CSAT (Customer Satisfaction) & Reopen Rate: Post-ticket user rating and % of tickets reopened because the fix didn’t stick.',
          ],
          keyTakeaway: 'High FCR + Low Reopen Rate beats artificially low AHT every single time.',
        },
        {
          heading: '5. De-Escalating Frustrated Callers (L.A.S.T. Empathy Method)',
          body: 'Service Desk rounds ALWAYS include a soft-skills scenario: *"An angry senior manager shouts at you because their VPN failed right before a client pitch."* Use **L.A.S.T.**:',
          steps: [
            'Listen calmly without interrupting or getting defensive.',
            'Acknowledge & Apologize empathetically ("I completely understand how stressful this is right before your client pitch—let’s get you connected immediately").',
            'Solve with action-focused clarity (offer fastest workaround first, e.g., mobile hotspot/web portal while fixing VPN).',
            'Thank & Follow up (confirm working end-to-end and share ticket number + ETA).',
          ],
          keyTakeaway: 'Stay calm, separate frustration with IT from personal attack, and pivot quickly from apology to concrete action.',
        },
      ],
      workedExample: {
        title: 'Live Role-Play: "My Account Keeps Locking Out Every 10 Minutes!"',
        scenario:
          'A remote employee calls frustrated: they changed their corporate password this morning, IT already unlocked them once, and now they’re locked out again and cannot connect to VPN.',
        steps: [
          {
            stepTitle: 'Step 1: Verify Identity & Empathize',
            detail: 'Verify Employee ID + manager/secondary MFA check (anti-social-engineering), acknowledge frustration calmly.',
          },
          {
            stepTitle: 'Step 2: Diagnose Chronic Lockout Root Cause',
            detail: 'Check AD Lockout status & caller’s devices: ask "Do you have corporate email/Teams signed in on your phone, tablet, or another laptop?" Clear old cached entries in Windows Credential Manager and update corporate password on mobile mail/Teams apps.',
          },
          {
            stepTitle: 'Step 3: Unlock, Verify End-to-End & Document',
            detail: 'Unlock AD account, watch the user log into VPN + Outlook cleanly while on the call, wait 2 minutes to verify zero immediate re-lock, and document root cause (`stale mobile cached token`) in ServiceNow Resolution Notes.',
          },
        ],
        finalAnswer:
          'True root-cause L1 First Contact Resolution—stops the 3rd repeat call, protects CSAT, and demonstrates rock-solid AD & security discipline.',
      },
      miniProject: {
        title: 'L1 Service Desk Troubleshooting Playbook & Zero-Bounce Escalation Template',
        estimatedMinutes: 35,
        goal: 'Build a 4-scenario L1 rapid diagnostic handbook (AD Chronic Lockout, VPN Error, Outlook Disconnected, Slow Windows Laptop) plus a 5-point L1→L2 Work Notes template.',
        architectureSteps: [
          'Write step-by-step 4-minute triage flows for AD lockout, VPN down, Outlook disconnected, and slow laptop using exact Windows/Network commands.',
          'Draft a reusable 5-line L1→L2 Escalation Work Notes checklist (Issue/Error, Scope, Hostname/CI, Steps Already Tried, User Availability).',
          'Practice one 90-second L.A.S.T. de-escalation response out loud for an angry VIP caller scenario.',
        ],
        deliverables: [
          'Complete field-ready L1 Service Desk operations guide ready for TCS/Capgemini/Wipro/HCL/Accenture interviews.',
        ],
      },
      resumeDefense: {
        projectName: 'Engineering-Grade L1/L2 Support Readiness (Utkarsh Raj)',
        interviewPrompt:
          'Why should we hire a B.Tech CSE developer for a Service Desk / Application Support role—won’t you get bored?',
        spokenScript:
          'I genuinely enjoy diagnosing live production problems and helping users get unstuck—whether that’s debugging a SQL/API issue in StoreBook or restoring uptime on Banking Digest. Starting on an enterprise Service Desk or Application Support team gives me direct exposure to production infrastructure, ITIL discipline, Active Directory, networking, and ServiceNow at scale—and I can bring strong technical troubleshooting and scripting skills to boost FCR and build cleaner runbooks for the team.',
        metricsToCite: [
          'Strong CLI/SQL/HTTP/Docker debugging boosts FCR (75%+)',
          'Calm L.A.S.T. communication + strict security/identity verification',
          'Zero-bounce ServiceNow Work Notes & Shift-Left KB mindset',
        ],
      },
      comparisonTitle: 'Service Desk Operations & Escalation Trade-Offs',
      comparisonHeaders: ['Dimension', 'Option A', 'Option B'],
      comparisonRows: [
        {
          dimension: 'Escalation Type',
          optionA: 'Functional (Higher technical skill: L1 → L2/L3)',
          optionB: 'Hierarchical (Management / SLA breach / P1 authority)',
          interviewRule: 'Know both terms cold—almost every ITIL support interview asks this.',
        },
        {
          dimension: 'Metric Balance',
          optionA: 'Chasing lowest AHT by rushing/bouncing tickets',
          optionB: 'Prioritizing FCR + Low Reopen Rate + High CSAT',
          interviewRule: 'A 7-minute call fixed permanently beats three 3-minute repeat calls.',
        },
        {
          dimension: 'Password Reset',
          optionA: 'Resetting immediately on caller’s word alone',
          optionB: 'Strict Identity Verification first (anti-social engineering)',
          interviewRule: 'Security NEVER gets bypassed for urgency or VIP status.',
        },
        {
          dimension: 'Support Strategy',
          optionA: 'Reactive L2 firefighting on routine errors',
          optionB: 'Shift-Left (L2 → L1 KBs → L0 Self-Service SSPR)',
          interviewRule: 'Shift-Left reduces ticket volume, wait times, and cost per ticket.',
        },
      ],
      codeBlueprint: {
        title: '5-Point Zero-Bounce L1 → L2 Escalation Work Notes Checklist',
        language: 'text',
        snippet: `1. Exact Symptom & Error : "VPN AnyConnect error: 'Connection attempt timed out' (screenshot attached)"
2. Scope & Impact        : Single user (1) on home fiber Wi-Fi; 3 teammates on same VPN gateway OK.
3. Asset / CI / Env      : Hostname LPT-DEL-4412 (Win 11 23H2) · CI: CISCO-VPN-GATEWAY-IN.
4. L1 Steps Completed    :
   - Verified AD account active + MFA push approved.
   - ipconfig /flushdns + ping 8.8.8.8 OK (18ms); nslookup vpn.company.com resolves cleanly.
   - Reinstalled AnyConnect profile; Event Viewer shows IKEv2 UDP 4500 blocked/timeout.
5. Callback Details      : User reachable on Teams/Mobile +91-XXXXX between 11:00–14:00 IST.`,
        explanation:
          'Sending these exact 5 lines eliminates ticket ping-pong between L1 and L2 and directly improves MTTR and team trust.',
      },
      pitfalls: [
        'Resetting an Active Directory password over the phone without verifying caller identity first (major security fail!).',
        'Unlocking a repeatedly locked AD account without checking for stale cached passwords on phones or Windows Credential Manager.',
        'Confusing Functional Escalation (L1→L2 skill) with Hierarchical Escalation (management/SLA authority).',
        'Closing or resolving a ticket without confirming with the user that the fix actually works end-to-end.',
      ],
      quiz: [
        {
          id: 'itsm-c3-q1',
          domainSlug: 'service-desk-itsm',
          chapterId: 'enterprise-troubleshooting-active-directory',
          difficulty: 'Applied',
          prompt: 'An employee changed their corporate password this morning and their Active Directory account keeps locking out every 10 minutes even after you unlock it. What is the MOST likely root cause?',
          options: [
            'The monitor cable is unplugged',
            'A stale cached old password retrying silently from a mobile phone mail app, Windows Credential Manager, or mapped drive',
            'Their laptop ran out of SSD space',
            'DNS TTL expired',
          ],
          correctIndex: 1,
          rationale: 'Cached credentials on mobile apps, Credential Manager, or disconnected RDP sessions repeatedly fail auth and trigger AD lockout thresholds.',
        },
        {
          id: 'itsm-c3-q2',
          domainSlug: 'service-desk-itsm',
          chapterId: 'enterprise-troubleshooting-active-directory',
          difficulty: 'Foundational',
          prompt: 'What MUST a Service Desk analyst ALWAYS complete before unlocking or resetting a caller’s Active Directory password?',
          options: [
            'Reinstall Microsoft Office',
            'Strict Caller Identity Verification per company security policy (preventing social-engineering account takeover)',
            'Reboot the domain controller',
            'Escalate to L3 developers',
          ],
          correctIndex: 1,
          rationale: 'Social engineers routinely impersonate employees or VIPs to trick Service Desks into resetting passwords.',
        },
        {
          id: 'itsm-c3-q3',
          domainSlug: 'service-desk-itsm',
          chapterId: 'enterprise-troubleshooting-active-directory',
          difficulty: 'Foundational',
          prompt: 'What is the exact difference between Functional Escalation and Hierarchical Escalation?',
          options: [
            'Functional moves to higher technical expertise (L1→L2/L3); Hierarchical alerts management for SLA risk, P1 authority, or policy decisions',
            'Hierarchical moves to L2 network engineers while Functional notifies the CEO',
            'They are identical terms',
            'Functional Escalation only happens for hardware orders',
          ],
          correctIndex: 0,
          rationale: 'Functional = technical skill transfer; Hierarchical = management/authority escalation.',
        },
        {
          id: 'itsm-c3-q4',
          domainSlug: 'service-desk-itsm',
          chapterId: 'enterprise-troubleshooting-active-directory',
          difficulty: 'Applied',
          prompt: 'Which Service Desk KPI measures the percentage of issues fully resolved on the very first call or chat without escalation or callbacks?',
          options: ['AHT (Average Handle Time)', 'FCR (First Contact Resolution)', 'MTBF', 'GPO'],
          correctIndex: 1,
          rationale: 'FCR is the premier indicator of Service Desk effectiveness and customer convenience.',
        },
        {
          id: 'itsm-c3-q5',
          domainSlug: 'service-desk-itsm',
          chapterId: 'enterprise-troubleshooting-active-directory',
          difficulty: 'Applied',
          prompt: 'Which Windows command forces a domain-joined workstation to immediately pull newly updated Active Directory Group Policies?',
          options: ['`ipconfig /flushdns`', '`gpupdate /force`', '`netstat -ano`', '`diskpart`'],
          correctIndex: 1,
          rationale: '`gpupdate /force` refreshes computer and user Group Policy Objects immediately without waiting for the 90-minute background interval.',
        },
        {
          id: 'itsm-c3-q6',
          domainSlug: 'service-desk-itsm',
          chapterId: 'enterprise-troubleshooting-active-directory',
          difficulty: 'Applied',
          prompt: 'What does "Shift-Left" mean in modern IT Service Management?',
          options: [
            'Moving support shifts to earlier time zones',
            'Empowering L1 with L2 runbooks and empowering users with L0 Self-Service (SSPR/KB) so routine tickets resolve faster and cheaper',
            'Deleting the L1 Service Desk completely',
            'Assigning all tickets directly to L3 software engineers',
          ],
          correctIndex: 1,
          rationale: 'Shift-Left pushes knowledge closer to the end user, cutting MTTR and freeing L2/L3 for complex engineering work.',
        },
        {
          id: 'itsm-c3-q7',
          domainSlug: 'service-desk-itsm',
          chapterId: 'enterprise-troubleshooting-active-directory',
          difficulty: 'Applied',
          prompt: 'When a user reports Outlook desktop is disconnected, why is checking Outlook on the Web (`outlook.office.com`) one of the smartest first steps?',
          options: [
            'It deletes all their old emails',
            'It immediately isolates whether the fault is server/account-wide (OWA also fails) vs. strictly the local Windows Outlook client (OWA works, plus gives them an instant workaround!)',
            'It upgrades Windows automatically',
            'It resets their Active Directory password',
          ],
          correctIndex: 1,
          rationale: 'Testing OWA both isolates client vs. server in 15 seconds AND gives the employee an immediate workaround to keep working.',
        },
      ],
      vivaPrompts: [
        {
          id: 'itsm-c3-v1',
          question: 'A user’s Active Directory account keeps locking out every few minutes after you unlock it. How do you find and fix the root cause?',
          modelAnswer:
            'After verifying identity, I check for stale cached passwords from a recent password change—specifically mobile email/Teams apps, Windows Credential Manager, mapped network drives, or stale RDP sessions. Once the user updates or clears those cached credentials, I unlock AD and monitor for a few minutes to confirm stability.',
          likelyFollowUp: 'What if you suspect an external brute-force attack instead of a stale phone password?',
        },
        {
          id: 'itsm-c3-v2',
          question: 'Explain L0, L1, L2, and L3 support tiers and the difference between Functional and Hierarchical escalation.',
          modelAnswer:
            'L0 is self-service (portal, KB, SSPR password reset). L1 is the Service Desk handling triage, AD/M365/VPN, and KB fixes targeting 70–80% FCR. L2 are domain specialists (Network, Messaging, Windows/Linux admins). L3 are app developers/architects/vendors. Functional escalation moves a ticket to deeper technical expertise (L1→L2); Hierarchical escalation alerts management for SLA risk or P1 authority.',
          likelyFollowUp: 'What must you include in Work Notes before escalating a ticket from L1 to L2?',
        },
        {
          id: 'itsm-c3-v3',
          question: 'What are FCR, MTTR, AHT, and CSAT—and why can chasing low AHT actually hurt the Service Desk?',
          modelAnswer:
            'FCR is First Contact Resolution (%), MTTR is Mean Time To Resolve, AHT is Average Handle Time, and CSAT is Customer Satisfaction. If analysts rush calls just to lower AHT, they miss root causes or skip verification—causing low FCR, high reopen rates, repeat calls, and angry CSAT scores.',
          likelyFollowUp: 'How can an individual L1 analyst actively improve team-wide FCR?',
        },
        {
          id: 'itsm-c3-v4',
          question: 'An angry user is shouting at you because their VPN broke 10 minutes before a client presentation. Role-play your response.',
          modelAnswer:
            'Use L.A.S.T.: Stay calm and let them vent briefly without interrupting; empathize genuinely ("I understand how urgent this client presentation is—let’s get you back online right now"); immediately check quickest workaround (e.g., web access/hotspot) while isolating IP/DNS/MFA; confirm working and provide the ticket number.',
          likelyFollowUp: 'What if the user starts using abusive language toward you?',
        },
        {
          id: 'itsm-c3-v5',
          question: 'A user says "my Windows laptop has become super slow today." Walk me through your 4-minute troubleshooting flow.',
          modelAnswer:
            'First ask what changed (new update, heavy Excel/browser tabs, when it was last rebooted). Check Task Manager (CPU, RAM, Disk 100%, uptime—Windows Fast Startup often leaves uptime at 30+ days!), check free C: drive space, inspect Event Viewer for disk/app errors, verify pending Windows updates/AV scans, and run a clean Restart (`shutdown /r`) rather than Shutdown.',
          likelyFollowUp: 'Why does clicking "Restart" in Windows clear issues that "Shut down" sometimes does not?',
        },
      ],
      flashcards: [
        {
          id: 'itsm-c3-f1',
          front: 'Top cause of repeated AD account lockouts?',
          back: 'Stale cached old password on mobile mail/Teams apps, Windows Credential Manager, mapped drives, or disconnected RDP sessions.',
          interviewTip: 'ALWAYS verify caller identity before any AD unlock/reset!',
        },
        {
          id: 'itsm-c3-f2',
          front: 'Functional vs. Hierarchical Escalation',
          back: 'Functional = technical expertise (L1→L2/L3). Hierarchical = management/authority (SLA breach risk, P1 Major Incident).',
          interviewTip: 'Zero-bounce L1→L2 handoffs include: error, scope, CI, steps tried, callback window.',
        },
        {
          id: 'itsm-c3-f3',
          front: 'FCR, MTTR, AHT, CSAT',
          back: 'FCR = First Contact Resolution · MTTR = Mean Time To Resolve · AHT = Average Handle Time · CSAT = Customer Satisfaction.',
          interviewTip: 'Never sacrifice FCR/CSAT just to shrink AHT.',
        },
        {
          id: 'itsm-c3-f4',
          front: 'L.A.S.T. Framework for Angry Callers',
          back: 'Listen calmly → Acknowledge & Apologize → Solve (workaround fast!) → Thank & Follow up.',
          interviewTip: 'Never interrupt or take frustration personally.',
        },
        {
          id: 'itsm-c3-f5',
          front: '6 Essential Windows L1 CLI Tools',
          back: '`ipconfig /all & /flushdns`, `ping`, `tracert`, `nslookup`, `gpupdate /force`, `Event Viewer` (`eventvwr.msc`), `sfc /scannow`.',
          interviewTip: 'Checking OWA (`outlook.office.com`) instantly isolates Outlook desktop vs. server issues.',
        },
      ],
    },
  ],
};
