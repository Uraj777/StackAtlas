import { SYSTEM_DESIGN_LESSONS, SYSTEM_DESIGN_MODULES } from '../data/system-design-lessons';
import { FULLSTACK_LESSONS } from '../data/fullstack-lessons';
import { ROLE_INTERVIEW_PATHS, ROLE_REHEARSALS } from '../data/role-rehearsals';
import { STUDY_CHAPTER_EXPANSIONS } from '../data/study-chapter-expansions';
import { LEARNING_SEQUENCES } from '../data/learning-sequences';
import { WORKED_LESSONS } from '../data/worked-lessons';
import { HANDBOOK_INTERVIEW_ENTRY, INTERVIEW_DEEP_DIVES } from '../data/interview-deep-dives';
import { PLACEMENT_WEEK } from '../data/placement-week';
import { test } from 'vitest';
import assert from 'node:assert/strict';
import initSqlJs from 'sql.js';
import { DOMAIN_BOOKS, FOUNDATION_7DAY_PLAN, STUDY_PATHS } from '../data/study-catalog';
import { SQL_LAB_CHALLENGES, SQL_LAB_TABLE_PREVIEWS } from '../data/sql-lab-challenges';
import { DSA_MUST_75, PYTHON_DRILLS } from '../data/dsa-must75';
import {
  RESUME_PROJECT_CARDS,
  ROLE_INTRO_SCRIPTS,
  TIMED_MOCK_EXAMS,
} from '../data/resume-mocks';
import {
  computeDomainProgress,
  computeOverallStats,
  evaluateDiagramSimulation,
  filterDomains,
  findChapter,
  flattenAllQuestions,
  getChapterKey,
  gradeQuizAnswer,
  splitInlineCode,
} from './study-engine';
import { executeSqlOnFreshDb, verifyChallengeSql } from './sql-lab-engine';

test('catalog contains all 13 handbooks with complete chapter data and checkpoints', () => {
  assert.equal(DOMAIN_BOOKS.length, 13);
  const allChapters = DOMAIN_BOOKS.flatMap((d) => d.chapters);
  assert.equal(allChapters.length, 112);
  const allQuestions = flattenAllQuestions(DOMAIN_BOOKS);
  assert.equal(allQuestions.length, 412);

  let resumeDefenseCount = 0;
  let sqlLabBannerCount = 0;

  for (const book of DOMAIN_BOOKS) {
    assert.ok(book.trackGroup, `Missing trackGroup for ${book.slug}`);
    assert.ok(book.trackLabel, `Missing trackLabel for ${book.slug}`);
    for (const ch of book.chapters) {
      if (ch.foundationPractice) {
        assert.ok(ch.foundationPractice.examples.length);
        assert.ok(ch.foundationPractice.solution);
        assert.ok(ch.quiz.length);
        continue;
      }
      assert.ok(ch.plainEnglishGuide, `Missing plainEnglishGuide for ${ch.id}`);
      assert.ok(ch.plainEnglishGuide.glossary.length >= 5, `Short glossary for ${ch.id}`);
      assert.ok(ch.conceptVisual, `Missing conceptVisual for ${ch.id}`);
      assert.ok(ch.workedExample, `Missing workedExample for ${ch.id}`);
      assert.ok(ch.concepts.length >= 5, `Expected >=5 concepts for ${ch.id}`);
      assert.ok(ch.quiz.length >= 7, `Expected >=7 MCQs for ${ch.id}`);
      assert.ok(ch.vivaPrompts.length >= 5, `Expected >=5 viva prompts for ${ch.id}`);
      assert.ok((ch.flashcards?.length ?? 0) >= 5, `Expected >=5 flashcards for ${ch.id}`);
      assert.ok(ch.miniProject, `Expected miniProject on chapter ${book.slug}/${ch.id}`);
      if (ch.resumeDefense) resumeDefenseCount += 1;
      if (ch.sqlLabRecommended) sqlLabBannerCount += 1;
    }
  }

  assert.ok(resumeDefenseCount >= 16, `Expected >=16 chapters with resumeDefense, got ${resumeDefenseCount}`);
  assert.ok(sqlLabBannerCount >= 7, `Expected >=7 chapters with sqlLabRecommended, got ${sqlLabBannerCount}`);

  const sysDesignBook = DOMAIN_BOOKS.find((b) => b.slug === 'system-design');
  assert.ok(sysDesignBook);
  assert.equal(sysDesignBook.chapters.length, 27);

  const cloudBook = DOMAIN_BOOKS.find((b) => b.slug === 'cloud-devops');
  assert.ok(cloudBook);
  assert.equal(cloudBook.chapters.length, 5);
  assert.equal(cloudBook.chapters[0].id, 'docker-first-container');
  assert.deepEqual(
    cloudBook.chapters.map((c) => c.number),
    ['01', '02', '03', '04', '05'],
  );

  const hrBook = DOMAIN_BOOKS.find((b) => b.slug === 'hr-behavioral');
  assert.ok(hrBook);
  assert.equal(hrBook.chapters.length, 4);

  const itsmBook = DOMAIN_BOOKS.find((b) => b.slug === 'service-desk-itsm');
  assert.ok(itsmBook);
  assert.equal(itsmBook.chapters.length, 4);

  assert.ok(STUDY_PATHS.length >= 10);
  for (const path of STUDY_PATHS) {
    assert.ok(path.steps.length >= 3, `Expected >=3 steps in ${path.id}`);
    for (const step of path.steps) {
      const found = findChapter(DOMAIN_BOOKS, step.domainSlug, step.chapterId);
      assert.ok(found && found.chapter.id === step.chapterId, `Broken study path link: ${step.domainSlug}/${step.chapterId}`);
    }
  }
});

test('filterDomains narrows accurately by category, trackGroup, and deep chapter keywords', () => {
  const securityOnly = filterDomains(DOMAIN_BOOKS, 'Security', '');
  assert.deepEqual(
    securityOnly.map((r) => r.domain.slug),
    ['cybersecurity', 'network-security'],
  );

  const careerOpsOnly = filterDomains(DOMAIN_BOOKS, 'Career & Ops', '');
  assert.deepEqual(
    careerOpsOnly.map((r) => r.domain.slug),
    ['hr-behavioral', 'service-desk-itsm'],
  );

  const foundationTracks = filterDomains(DOMAIN_BOOKS, 'All', '', 'core-foundation');
  assert.deepEqual(
    foundationTracks.map((r) => r.domain.slug),
    ['foundation-python-oop', 'foundation-dbms-os', 'fullstack-js'],
  );

  const backendTracks = filterDomains(DOMAIN_BOOKS, 'All', '', 'backend-tracks');
  assert.deepEqual(
    backendTracks.map((r) => r.domain.slug),
    ['branch-python-backend', 'fullstack-java'],
  );

  const specializedTracks = filterDomains(DOMAIN_BOOKS, 'All', '', 'specialized');
  assert.equal(specializedTracks.length, 8);

  const innodbMatches = filterDomains(DOMAIN_BOOKS, 'All', 'InnoDB');
  assert.ok(innodbMatches.some((r) => r.domain.slug === 'system-design'));

  const fastapiMatches = filterDomains(DOMAIN_BOOKS, 'All', 'FastAPI');
  assert.ok(fastapiMatches.some((r) => r.domain.slug === 'branch-python-backend'));

  const servicenowMatches = filterDomains(DOMAIN_BOOKS, 'All', 'ServiceNow');
  assert.ok(servicenowMatches.some((r) => r.domain.slug === 'service-desk-itsm'));
});

test('FOUNDATION_7DAY_PLAN spans 7 days with 11 foundation sessions, 21 unique Tier-1 DSA tasks, and valid chapter links', () => {
  assert.equal(FOUNDATION_7DAY_PLAN.length, 7);
  const dsaIds = new Set<string>();
  let totalSessions = 0;
  for (const day of FOUNDATION_7DAY_PLAN) {
    assert.ok(day.foundationSessions.length >= 1);
    totalSessions += day.foundationSessions.length;
    for (const s of day.foundationSessions) {
      const found = findChapter(DOMAIN_BOOKS, s.domainSlug, s.chapterId);
      assert.ok(found && found.chapter.id === s.chapterId, `Broken session link: ${s.domainSlug}/${s.chapterId}`);
    }
    const pairFound = findChapter(
      DOMAIN_BOOKS,
      day.parallelPairSuggestion.domainSlug,
      day.parallelPairSuggestion.chapterId,
    );
    assert.ok(
      pairFound && pairFound.chapter.id === day.parallelPairSuggestion.chapterId,
      `Broken parallel link on Day ${day.day}`,
    );
    assert.equal(day.dailyDsaTasks.length, 3);
    for (const dsa of day.dailyDsaTasks) {
      dsaIds.add(dsa.id);
    }
  }
  assert.equal(totalSessions, 11);
  assert.equal(dsaIds.size, 21);
});

test('computeDomainProgress and computeOverallStats calculate completion and accuracy accurately', () => {
  const javaBook = DOMAIN_BOOKS.find((d) => d.slug === 'fullstack-java')!;
  const completed = new Set<string>([
    getChapterKey('fullstack-java', 'jvm-concurrency'),
  ]);
  const firstQ = javaBook.chapters.find((chapter) => !chapter.foundationPractice)!.quiz[0];
  const secondQ = javaBook.chapters.find((chapter) => !chapter.foundationPractice)!.quiz[1];

  const answers: Record<string, number> = {
    [firstQ.id]: firstQ.correctIndex,
    [secondQ.id]: (secondQ.correctIndex + 1) % 4,
  };

  const progress = computeDomainProgress(javaBook, completed, answers);
  assert.equal(progress.completedCount, 1);
  assert.equal(progress.totalChapters, 10);
  assert.equal(progress.percentComplete, 10);
  assert.equal(progress.quizAnswered, 2);
  assert.equal(progress.quizCorrect, 1);
  assert.equal(progress.quizAccuracy, 50);

  const overall = computeOverallStats(DOMAIN_BOOKS, completed, answers);
  assert.equal(overall.completedChapters, 1);
  assert.equal(overall.totalDomains, 13);
  assert.equal(overall.totalChapters, 112);
  assert.equal(overall.totalQuestions, 412);
  assert.equal(overall.accuracyPercent, 50);
});

test('gradeQuizAnswer, findChapter, and splitInlineCode behave deterministically', () => {
  const q = DOMAIN_BOOKS[0].chapters[0].quiz[0];
  assert.equal(gradeQuizAnswer(q, q.correctIndex).isCorrect, true);
  assert.equal(gradeQuizAnswer(q, (q.correctIndex + 1) % 4).isCorrect, false);

  const exact = findChapter(DOMAIN_BOOKS, 'system-design', 'mysql-internals-indexing-tuning');
  assert.ok(exact);
  assert.equal(exact.domain.chapters[exact.chapterIndex].id, 'mysql-internals-indexing-tuning');

  const segments = splitInlineCode('Use `JOIN FETCH` instead of `LAZY` loops.');
  assert.deepEqual(segments, [
    { text: 'Use ', isCode: false },
    { text: 'JOIN FETCH', isCode: true },
    { text: ' instead of ', isCode: false },
    { text: 'LAZY', isCode: true },
    { text: ' loops.', isCode: false },
  ]);

  // Unmatched backtick falls back cleanly without breaking text
  const unmatched = splitInlineCode('Single ` backtick stays safe');
  assert.equal(unmatched.map((s) => s.text).join(''), 'Single ` backtick stays safe');
});

test('evaluateDiagramSimulation responds dynamically across Foundation, Backend, System Design, Phase 5 & Phase 6 labs', () => {
  const nPlusOne = evaluateDiagramSimulation('java-jpa-n1', 1, 0, 50);
  const joinFetch = evaluateDiagramSimulation('java-jpa-n1', 1, 1, 50);
  assert.equal(nPlusOne.status, 'critical');
  assert.equal(joinFetch.status, 'nominal');

  const mysqlFullScan = evaluateDiagramSimulation('sd-mysql-explain', 2, 0, 5000);
  const mysqlIndexed = evaluateDiagramSimulation('sd-mysql-explain', 2, 1, 5000);
  assert.equal(mysqlFullScan.status, 'critical');
  assert.equal(mysqlIndexed.status, 'nominal');

  const capSingle = evaluateDiagramSimulation('sd-capacity-blueprint', 2, 0, 12000);
  const capScaled = evaluateDiagramSimulation('sd-capacity-blueprint', 2, 1, 12000);
  assert.equal(capSingle.status, 'critical');
  assert.equal(capScaled.status, 'nominal');

  // Phase 5 & 6 interactive labs
  const dockerCold = evaluateDiagramSimulation('cloud-docker-layers', 1, 0, 12);
  const dockerCached = evaluateDiagramSimulation('cloud-docker-layers', 1, 1, 12);
  assert.equal(dockerCold.status, 'critical');
  assert.equal(dockerCached.status, 'nominal');

  const ragNaive = evaluateDiagramSimulation('ai-rag-pipeline', 2, 0, 86);
  const ragHybrid = evaluateDiagramSimulation('ai-rag-pipeline', 2, 1, 86);
  assert.equal(ragNaive.status, 'critical');
  assert.equal(ragHybrid.status, 'nominal');

  const hrRamble = evaluateDiagramSimulation('hr-star-pitch', 1, 0, 6);
  const hrStar = evaluateDiagramSimulation('hr-star-pitch', 1, 1, 6);
  assert.equal(hrRamble.status, 'critical');
  assert.equal(hrStar.status, 'nominal');

  const itsmFifo = evaluateDiagramSimulation('itsm-priority-sla', 1, 0, 45);
  const itsmMatrix = evaluateDiagramSimulation('itsm-priority-sla', 1, 1, 45);
  assert.equal(itsmFifo.status, 'critical');
  assert.equal(itsmMatrix.status, 'nominal');
});

test('all 25 MySQL Lab interview challenges execute and auto-grade 25/25 passing against the real sql.js WASM engine', async () => {
  assert.equal(SQL_LAB_CHALLENGES.length, 25);
  assert.equal(SQL_LAB_TABLE_PREVIEWS.length, 4);

  const SQL = await initSqlJs();

  // Verify every table preview exists and has rows
  for (const tbl of SQL_LAB_TABLE_PREVIEWS) {
    const res = executeSqlOnFreshDb(SQL, `SELECT * FROM ${tbl.name};`);
    assert.equal(res.error, undefined, `Table preview query failed for ${tbl.name}: ${res.error}`);
    assert.ok(res.rowCount > 0, `Table ${tbl.name} should have seeded rows`);
  }

  // Execute & verify every single one of the 25 challenges!
  const seenIds = new Set<string>();
  for (const challenge of SQL_LAB_CHALLENGES) {
    assert.ok(!seenIds.has(challenge.id), `Duplicate SQL challenge id: ${challenge.id}`);
    seenIds.add(challenge.id);

    const { execution, verification } = verifyChallengeSql(SQL, challenge, challenge.solutionSql);
    assert.equal(
      execution.error,
      undefined,
      `Challenge ${challenge.id} (${challenge.title}) errored: ${execution.error}`,
    );
    assert.ok(
      execution.rowCount > 0,
      `Challenge ${challenge.id} (${challenge.title}) returned 0 rows!`,
    );
    assert.deepEqual(
      execution.columns,
      challenge.expectedColumns,
      `Challenge ${challenge.id} columns mismatch`,
    );
    assert.equal(
      verification.passed,
      true,
      `Challenge ${challenge.id} failed self-verification: ${verification.message}`,
    );
  }

  // Negative check: wrong query must fail gracefully with helpful expectedPreview
  const wrongAttempt = verifyChallengeSql(SQL, SQL_LAB_CHALLENGES[0], 'SELECT emp_name FROM employees LIMIT 1;');
  assert.equal(wrongAttempt.verification.passed, false);
  assert.ok(wrongAttempt.verification.expectedPreview);

  // Negative check: destructive SQL does not corrupt subsequent runs (fresh isolated DB)
  executeSqlOnFreshDb(SQL, 'DROP TABLE employees;');
  const afterDrop = executeSqlOnFreshDb(SQL, 'SELECT COUNT(*) AS cnt FROM employees;');
  assert.equal(afterDrop.error, undefined);
  assert.equal(afterDrop.rows[0][0], 14);
});

test('Phase 7–9 data: Must-75 DSA (25/25/25 tiers), 20 Python drills, 5 role scripts, 5 resume project cards, and 4 timed mocks (65 Qs)', () => {
  assert.equal(DSA_MUST_75.length, 75);
  const dsaIds = new Set(DSA_MUST_75.map((p) => p.id));
  assert.equal(dsaIds.size, 75, 'All Must-75 DSA problem IDs must be unique');

  const tier1 = DSA_MUST_75.filter((p) => p.tier === 'Tier 1');
  const tier2 = DSA_MUST_75.filter((p) => p.tier === 'Tier 2');
  const tier3 = DSA_MUST_75.filter((p) => p.tier === 'Tier 3');
  assert.equal(tier1.length, 25);
  assert.equal(tier2.length, 25);
  assert.equal(tier3.length, 25);

  for (const p of DSA_MUST_75) {
    assert.ok(p.title.length > 0 && p.pythonSolution.length > 10, `Incomplete DSA entry ${p.id}`);
    assert.ok(p.dryRun.length > 10, `Expected dry-run trace for ${p.id}`);
  }

  assert.equal(PYTHON_DRILLS.length, 20);
  assert.equal(new Set(PYTHON_DRILLS.map((d) => d.id)).size, 20);
  for (const d of PYTHON_DRILLS) {
    assert.ok(d.expectedOutput.length > 0 && d.solutionCode.length > 10, `Incomplete Python drill ${d.id}`);
  }

  assert.equal(ROLE_INTRO_SCRIPTS.length, 5);
  assert.equal(RESUME_PROJECT_CARDS.length, 5);
  for (const card of RESUME_PROJECT_CARDS) {
    assert.ok(card.probes.length >= 2, `Expected >=2 grill probes on ${card.id}`);
    assert.ok(card.hygieneChecklist.length >= 2, `Expected >=2 hygiene checks on ${card.id}`);
  }

  assert.equal(TIMED_MOCK_EXAMS.length, 4);
  let totalMockQs = 0;
  for (const exam of TIMED_MOCK_EXAMS) {
    assert.ok(exam.durationMinutes >= 10);
    assert.ok(exam.questions.length >= 15);
    totalMockQs += exam.questions.length;
    for (const q of exam.questions) {
      assert.equal(q.options.length, 4, `Mock question ${q.id} must have 4 options`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < 4, `Invalid correctIndex on ${q.id}`);
      assert.ok(q.rationale.length > 10, `Missing rationale on ${q.id}`);
    }
  }
  assert.equal(totalMockQs, 65);
});

test('placement week links to distinct lessons and fits four to six hours per day', () => {
  assert.equal(PLACEMENT_WEEK.length, 7);
  const seen = new Set<string>();
  for (const day of PLACEMENT_WEEK) {
    let total = day.practice.reduce((sum, block) => sum + block[1], 0);
    for (const [slug, id] of day.lessons) {
      const key = slug + '/' + id;
      assert.ok(!seen.has(key), key + ' is scheduled twice');
      seen.add(key);
      const chapter = DOMAIN_BOOKS.find(book => book.slug === slug)?.chapters.find(item => item.id === id);
      assert.ok(chapter, key + ' does not exist');
      total += chapter.estimatedMinutes;
    }
    assert.ok(total >= 240 && total <= 360, day.title + ' takes ' + total + ' minutes');
  }
});

test('each handbook opens a valid interview drill with a worked scenario and two follow-ups', () => {
  const validChapterIds = new Set(DOMAIN_BOOKS.flatMap(book => book.chapters.map(chapter => chapter.id)));
  for (const book of DOMAIN_BOOKS) {
    const entry = HANDBOOK_INTERVIEW_ENTRY[book.slug];
    assert.ok(book.chapters.some(chapter => chapter.id === entry), book.slug);
    assert.ok(INTERVIEW_DEEP_DIVES[entry], entry);
  }
  for (const [chapterId, dive] of Object.entries(INTERVIEW_DEEP_DIVES)) {
    assert.ok(validChapterIds.has(chapterId), chapterId);
    assert.ok(dive.followUps.length >= 2, chapterId);
    assert.ok(dive.walkthrough && dive.rubric, chapterId);
  }
});

test('every Study chapter appears once in the handbook learning sequence', () => {
  const ids = new Set<string>();
  for (const book of DOMAIN_BOOKS) {
    const arranged = LEARNING_SEQUENCES[book.slug].flatMap(module => module.ids);
    assert.equal(arranged.length, new Set(arranged).size, book.slug);
    assert.deepEqual(book.chapters.map(chapter => chapter.id), arranged, book.slug);
    assert.ok(book.chapters.some(chapter => WORKED_LESSONS[chapter.id]), book.slug);
    arranged.forEach(id => ids.add(id));
  }
  for (const [id, worked] of Object.entries(WORKED_LESSONS)) {
    assert.ok(ids.has(id), id);
    assert.ok(worked.steps.length >= 3 && worked.prompt && worked.answer && worked.interview, id);
  }
});

test('each Study chapter has expanded or guided teaching', () => {
  const newLessons = new Set([...SYSTEM_DESIGN_LESSONS, ...FULLSTACK_LESSONS].map(lesson => lesson.id));
  const chapters = new Set(DOMAIN_BOOKS.flatMap(book => book.chapters.map(chapter => chapter.id)));
  for (const [chapterId, lesson] of Object.entries(STUDY_CHAPTER_EXPANSIONS)) {
    assert.ok(chapters.has(chapterId), chapterId);
    assert.ok(lesson.sections.length >= 4 && lesson.question && lesson.answer, chapterId);
    assert.ok(lesson.sections.every(section => section.body.split(/\s+/).length >= 30), chapterId);
    if (lesson.example) assert.ok(lesson.example.code && lesson.example.output, chapterId);
  }
  for (const book of DOMAIN_BOOKS) {
    for (const chapter of book.chapters) {
      assert.ok(STUDY_CHAPTER_EXPANSIONS[chapter.id] || WORKED_LESSONS[chapter.id] || newLessons.has(chapter.id), chapter.id);
    }
  }
});

test('role interview prep sequences link to complete chapter rehearsals', () => {
  const covered = new Set<string>();
  for (const path of Object.values(ROLE_INTERVIEW_PATHS)) {
    for (const [slug, chapterId, label] of path) {
      const chapter = DOMAIN_BOOKS.find(book => book.slug === slug)?.chapters.find(item => item.id === chapterId);
      assert.ok(chapter && label, chapterId);
      const rehearsal = ROLE_REHEARSALS[chapterId];
      assert.ok(rehearsal?.scenario && rehearsal.reasoning.length >= 3 && rehearsal.followUp && rehearsal.answer, chapterId);
      covered.add(chapterId);
    }
  }
  assert.deepEqual(covered, new Set(Object.keys(ROLE_REHEARSALS)));
});

test('System Design has all 21 benchmark topics and keeps the existing applied chapters', () => {
  const book = DOMAIN_BOOKS.find(book => book.slug === 'system-design')!;
  const benchmarkIds = SYSTEM_DESIGN_MODULES.flatMap(module => [...module.ids]);
  assert.equal(benchmarkIds.length, 21);
  assert.equal(new Set(benchmarkIds).size, 21);
  assert.deepEqual(SYSTEM_DESIGN_LESSONS.map(lesson => lesson.id), benchmarkIds);
  assert.deepEqual(book.chapters.slice(0, 21).map(chapter => chapter.id), benchmarkIds);
  assert.ok(book.chapters.some(chapter => chapter.id === 'project-system-design-case-studies'));
});
