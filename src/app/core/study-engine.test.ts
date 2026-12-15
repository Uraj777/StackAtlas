import test from 'node:test';
import assert from 'node:assert/strict';
import initSqlJs from 'sql.js';
import { DOMAIN_BOOKS, FOUNDATION_7DAY_PLAN } from '../data/study-catalog';
import { SQL_LAB_CHALLENGES, SQL_LAB_TABLE_PREVIEWS } from '../data/sql-lab-challenges';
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

test('catalog contains all 11 CS volumes with 40 deep chapters, visuals, worked examples, flashcards, resume defenses, and 280 interview MCQs', () => {
  assert.equal(DOMAIN_BOOKS.length, 11);
  const allChapters = DOMAIN_BOOKS.flatMap((d) => d.chapters);
  assert.equal(allChapters.length, 40);
  const allQuestions = flattenAllQuestions(DOMAIN_BOOKS);
  assert.equal(allQuestions.length, 280);

  let resumeDefenseCount = 0;
  let sqlLabBannerCount = 0;

  for (const book of DOMAIN_BOOKS) {
    assert.ok(book.trackGroup, `Missing trackGroup for ${book.slug}`);
    assert.ok(book.trackLabel, `Missing trackLabel for ${book.slug}`);
    for (const ch of book.chapters) {
      assert.ok(ch.plainEnglishGuide, `Missing plainEnglishGuide for ${ch.id}`);
      assert.ok(ch.plainEnglishGuide.glossary.length >= 5, `Short glossary for ${ch.id}`);
      assert.ok(ch.conceptVisual, `Missing conceptVisual for ${ch.id}`);
      assert.ok(ch.workedExample, `Missing workedExample for ${ch.id}`);
      assert.ok(ch.concepts.length >= 5, `Expected >=5 concepts for ${ch.id}`);
      assert.ok(ch.quiz.length >= 7, `Expected >=7 MCQs for ${ch.id}`);
      assert.ok(ch.vivaPrompts.length >= 5, `Expected >=5 viva prompts for ${ch.id}`);
      assert.ok((ch.flashcards?.length ?? 0) >= 5, `Expected >=5 flashcards for ${ch.id}`);
      if (
        book.trackGroup === 'core-foundation' ||
        book.trackGroup === 'python-backend' ||
        book.trackGroup === 'java-backend' ||
        book.slug === 'system-design'
      ) {
        assert.ok(ch.miniProject, `Expected miniProject on chapter ${book.slug}/${ch.id}`);
      }
      if (ch.resumeDefense) resumeDefenseCount += 1;
      if (ch.sqlLabRecommended) sqlLabBannerCount += 1;
    }
  }

  assert.ok(resumeDefenseCount >= 11, `Expected >=11 chapters with resumeDefense, got ${resumeDefenseCount}`);
  assert.ok(sqlLabBannerCount >= 7, `Expected >=7 chapters with sqlLabRecommended, got ${sqlLabBannerCount}`);

  const sysDesignBook = DOMAIN_BOOKS.find((b) => b.slug === 'system-design');
  assert.ok(sysDesignBook);
  assert.equal(sysDesignBook.chapters.length, 5);
});

test('filterDomains narrows accurately by category, trackGroup, and deep chapter keywords', () => {
  const securityOnly = filterDomains(DOMAIN_BOOKS, 'Security', '');
  assert.deepEqual(
    securityOnly.map((r) => r.domain.slug),
    ['cybersecurity', 'network-security'],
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
  assert.equal(specializedTracks.length, 6);

  const innodbMatches = filterDomains(DOMAIN_BOOKS, 'All', 'InnoDB');
  assert.ok(innodbMatches.some((r) => r.domain.slug === 'system-design'));

  const fastapiMatches = filterDomains(DOMAIN_BOOKS, 'All', 'FastAPI');
  assert.ok(fastapiMatches.some((r) => r.domain.slug === 'branch-python-backend'));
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
  const firstQ = javaBook.chapters[0].quiz[0];
  const secondQ = javaBook.chapters[0].quiz[1];

  const answers: Record<string, number> = {
    [firstQ.id]: firstQ.correctIndex,
    [secondQ.id]: (secondQ.correctIndex + 1) % 4,
  };

  const progress = computeDomainProgress(javaBook, completed, answers);
  assert.equal(progress.completedCount, 1);
  assert.equal(progress.totalChapters, 5);
  assert.equal(progress.percentComplete, 20);
  assert.equal(progress.quizAnswered, 2);
  assert.equal(progress.quizCorrect, 1);
  assert.equal(progress.quizAccuracy, 50);

  const overall = computeOverallStats(DOMAIN_BOOKS, completed, answers);
  assert.equal(overall.completedChapters, 1);
  assert.equal(overall.totalDomains, 11);
  assert.equal(overall.totalChapters, 40);
  assert.equal(overall.totalQuestions, 280);
  assert.equal(overall.accuracyPercent, 50);
});

test('gradeQuizAnswer, findChapter, and splitInlineCode behave deterministically', () => {
  const q = DOMAIN_BOOKS[0].chapters[0].quiz[0];
  assert.equal(gradeQuizAnswer(q, q.correctIndex).isCorrect, true);
  assert.equal(gradeQuizAnswer(q, (q.correctIndex + 1) % 4).isCorrect, false);

  const exact = findChapter(DOMAIN_BOOKS, 'system-design', 'mysql-internals-indexing-tuning');
  assert.ok(exact);
  assert.equal(exact.chapterIndex, 3);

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

test('evaluateDiagramSimulation responds dynamically across Foundation, Backend, and System Design/MySQL labs', () => {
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
