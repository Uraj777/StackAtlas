import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import {
  RESUME_PROJECT_CARDS,
  ROLE_INTRO_SCRIPTS,
  TIMED_MOCK_EXAMS,
  TimedMockExamSpec,
} from '../data/resume-mocks';
import { StudyState } from '../core/study-state';

@Component({
  selector: 'app-mocks-studio',
  imports: [RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="max-w-7xl mx-auto px-6 lg:px-8 py-10 lg:py-12 space-y-8">
      <!-- Header -->
      <header class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div class="max-w-2xl space-y-2">
          <p class="text-xs font-medium text-blue-700 dark:text-blue-400">
            Final-Round Placement Readiness · Timed Exams &amp; Resume Studio
          </p>
          <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Timed Placement Mocks &amp; Resume Defense Studio
          </h1>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Rehearse under real countdown pressure across Aptitude, Backend/Full-Stack, Cloud/Security,
            and ITSM/HR—then drill your 60-second pitches and project trade-offs for TerraVault,
            myMentor, StoreBook, and Banking Digest.
          </p>
        </div>

        <div class="flex items-center gap-6 font-tech tabular-nums shrink-0">
          <div>
            <p class="text-[11px] text-slate-500 dark:text-slate-400">Mocks Completed</p>
            <p class="text-xl font-semibold text-slate-900 dark:text-slate-100">
              {{ state.mockCompletedCount() }} / {{ mockExams.length }}
            </p>
          </div>
          <div>
            <p class="text-[11px] text-slate-500 dark:text-slate-400">Projects Armed</p>
            <p class="text-xl font-semibold text-slate-900 dark:text-slate-100">
              {{ projectCards.length }} Repos
            </p>
          </div>
        </div>
      </header>

      <!-- Workspace Mode Tabs -->
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div
          class="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/90"
          role="tablist"
          aria-label="Mocks and Resume studio mode"
        >
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="activeTab() === 'mocks'"
            (click)="activeTab.set('mocks')"
            class="px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
            [class.bg-white]="activeTab() === 'mocks'"
            [class.dark:bg-slate-900]="activeTab() === 'mocks'"
            [class.text-slate-900]="activeTab() === 'mocks'"
            [class.dark:text-slate-100]="activeTab() === 'mocks'"
            [class.shadow-sm]="activeTab() === 'mocks'"
            [class.text-slate-600]="activeTab() !== 'mocks'"
            [class.dark:text-slate-400]="activeTab() !== 'mocks'"
          >
            Timed Mock Exams ({{ mockExams.length }})
          </button>
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="activeTab() === 'resume'"
            (click)="activeTab.set('resume')"
            class="px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
            [class.bg-white]="activeTab() === 'resume'"
            [class.dark:bg-slate-900]="activeTab() === 'resume'"
            [class.text-slate-900]="activeTab() === 'resume'"
            [class.dark:text-slate-100]="activeTab() === 'resume'"
            [class.shadow-sm]="activeTab() === 'resume'"
            [class.text-slate-600]="activeTab() !== 'resume'"
            [class.dark:text-slate-400]="activeTab() !== 'resume'"
          >
            Resume Defense Studio
          </button>
        </div>

        <a
          routerLink="/drill"
          class="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
        >
          <span>Open 350-Question Untimed Drill</span>
          <mat-icon class="!text-[15px] !w-[15px] !h-[15px]">arrow_forward</mat-icon>
        </a>
      </div>

      <!-- ===================== TAB 1: TIMED MOCK EXAMS ===================== -->
      @if (activeTab() === 'mocks') {
        @if (!activeExam()) {
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6" data-testid="mock-catalog">
            @for (exam of mockExams; track exam.id) {
              @let best = state.getMockBestScore(exam.id);
              <article class="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between gap-5">
                <div class="space-y-2.5">
                  <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-tech tabular-nums text-slate-500 dark:text-slate-400">
                    <span>{{ exam.durationMinutes }} min · {{ exam.questions.length }} Qs · Pass {{ exam.passingPercent }}%</span>
                    @if (best) {
                      <span
                        class="font-semibold"
                        [class.text-emerald-700]="best.passed"
                        [class.dark:text-emerald-400]="best.passed"
                        [class.text-amber-700]="!best.passed"
                        [class.dark:text-amber-400]="!best.passed"
                      >
                        Best: {{ best.percent }}% ({{ best.score }}/{{ best.total }})
                      </span>
                    }
                  </div>
                  <h2 class="text-xl font-semibold text-slate-900 dark:text-slate-100">
                    {{ exam.title }}
                  </h2>
                  <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {{ exam.subtitle }}
                  </p>
                  <p class="text-xs text-slate-500 dark:text-slate-400">
                    Target roles: {{ exam.targetRoles }}
                  </p>
                </div>

                <div class="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                  <span class="text-xs text-slate-500 dark:text-slate-400">
                    {{ best ? 'Retake to beat your score' : 'Live timer + rubric report' }}
                  </span>
                  <button
                    type="button"
                    (click)="startExam(exam)"
                    class="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
                  >
                    <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">timer</mat-icon>
                    <span>Start Mock</span>
                  </button>
                </div>
              </article>
            }
          </div>
        } @else {
          @let exam = activeExam()!;
          @if (!submitted()) {
            <div class="space-y-6" data-testid="active-mock-runner">
              <!-- Live Countdown Bar -->
              <div class="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p class="text-xs text-slate-500 dark:text-slate-400">Active Timed Mock</p>
                  <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {{ exam.title }}
                  </h2>
                </div>

                <div class="flex flex-wrap items-center gap-4">
                  <div
                    class="flex items-center gap-2 font-tech tabular-nums text-base font-semibold"
                    [class.text-red-600]="remainingSeconds() < 120"
                    [class.dark:text-red-400]="remainingSeconds() < 120"
                    [class.text-slate-900]="remainingSeconds() >= 120"
                    [class.dark:text-slate-100]="remainingSeconds() >= 120"
                    data-testid="mock-timer"
                  >
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">schedule</mat-icon>
                    <span>{{ formattedTime() }}</span>
                  </div>

                  <button
                    type="button"
                    (click)="submitExam()"
                    class="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 dark:hover:bg-blue-500 whitespace-nowrap shrink-0"
                  >
                    <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">done_all</mat-icon>
                    <span>Submit Exam ({{ answeredCount() }}/{{ exam.questions.length }})</span>
                  </button>

                  <button
                    type="button"
                    (click)="exitExam()"
                    class="px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                  >
                    Exit
                  </button>
                </div>
              </div>

              <!-- Split Question Stage + Palette -->
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                @let q = exam.questions[currentIdx()];
                @let picked = examAnswers()[q.id];
                @let isFlagged = flaggedIds().has(q.id);

                <article class="lg:col-span-8 p-6 sm:p-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
                  <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span class="font-tech tabular-nums">
                      Question {{ currentIdx() + 1 }} of {{ exam.questions.length }} · {{ q.topicLabel }} · {{ q.difficulty }}
                    </span>
                    <button
                      type="button"
                      (click)="toggleFlag(q.id)"
                      class="inline-flex items-center gap-1 text-xs font-medium transition-colors"
                      [class.text-amber-700]="isFlagged"
                      [class.dark:text-amber-400]="isFlagged"
                      [class.text-slate-500]="!isFlagged"
                      [class.dark:text-slate-400]="!isFlagged"
                    >
                      <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">
                        {{ isFlagged ? 'flag' : 'outlined_flag' }}
                      </mat-icon>
                      <span>{{ isFlagged ? 'Flagged' : 'Flag for Review' }}</span>
                    </button>
                  </div>

                  <h3 class="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {{ q.prompt }}
                  </h3>

                  <div class="space-y-2.5">
                    @for (opt of q.options; track opt; let oIdx = $index) {
                      <button
                        type="button"
                        (click)="selectExamAnswer(q.id, oIdx)"
                        class="w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-start gap-3"
                        [class.border-blue-600]="picked === oIdx"
                        [class.dark:border-blue-400]="picked === oIdx"
                        [class.bg-blue-50/70]="picked === oIdx"
                        [class.dark:bg-blue-950/30]="picked === oIdx"
                        [class.border-slate-200]="picked !== oIdx"
                        [class.dark:border-slate-700]="picked !== oIdx"
                        [class.hover:border-slate-400]="picked !== oIdx"
                      >
                        <span class="font-tech text-xs font-semibold mt-0.5 text-slate-500 shrink-0">
                          {{ optionLetter(oIdx) }}.
                        </span>
                        <span class="text-slate-800 dark:text-slate-200">{{ opt }}</span>
                      </button>
                    }
                  </div>

                  <div class="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      [disabled]="currentIdx() === 0"
                      (click)="currentIdx.set(currentIdx() - 1)"
                      class="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40 whitespace-nowrap shrink-0"
                    >
                      <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">arrow_back</mat-icon>
                      <span>Previous</span>
                    </button>

                    @if (currentIdx() < exam.questions.length - 1) {
                      <button
                        type="button"
                        (click)="currentIdx.set(currentIdx() + 1)"
                        class="inline-flex items-center gap-1 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 text-white whitespace-nowrap shrink-0"
                      >
                        <span>Next Question</span>
                        <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">arrow_forward</mat-icon>
                      </button>
                    } @else {
                      <button
                        type="button"
                        (click)="submitExam()"
                        class="inline-flex items-center gap-1 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-600 whitespace-nowrap shrink-0"
                      >
                        <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">done_all</mat-icon>
                        <span>Finish &amp; Grade</span>
                      </button>
                    }
                  </div>
                </article>

                <aside class="lg:col-span-4 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
                  <h3 class="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Question Palette
                  </h3>
                  <div class="grid grid-cols-5 gap-2 font-tech tabular-nums">
                    @for (item of exam.questions; track item.id; let idx = $index) {
                      @let isAns = examAnswers()[item.id] !== undefined;
                      @let isFlg = flaggedIds().has(item.id);
                      @let isCur = currentIdx() === idx;
                      <button
                        type="button"
                        (click)="currentIdx.set(idx)"
                        class="h-9 rounded-lg border text-xs font-semibold transition-colors"
                        [class.ring-2]="isCur"
                        [class.ring-blue-600]="isCur"
                        [class.bg-amber-100]="isFlg"
                        [class.dark:bg-amber-950/50]="isFlg"
                        [class.border-amber-400]="isFlg"
                        [class.text-amber-900]="isFlg"
                        [class.dark:text-amber-200]="isFlg"
                        [class.bg-emerald-100]="!isFlg && isAns"
                        [class.dark:bg-emerald-950/50]="!isFlg && isAns"
                        [class.border-emerald-400]="!isFlg && isAns"
                        [class.text-emerald-900]="!isFlg && isAns"
                        [class.dark:text-emerald-200]="!isFlg && isAns"
                        [class.border-slate-200]="!isFlg && !isAns"
                        [class.dark:border-slate-700]="!isFlg && !isAns"
                        [class.text-slate-600]="!isFlg && !isAns"
                        [class.dark:text-slate-300]="!isFlg && !isAns"
                      >
                        {{ idx + 1 }}
                      </button>
                    }
                  </div>
                  <div class="pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
                    <p>Answered: <span class="font-tech font-semibold text-emerald-700 dark:text-emerald-400">{{ answeredCount() }}</span></p>
                    <p>Flagged: <span class="font-tech font-semibold text-amber-700 dark:text-amber-400">{{ flaggedIds().size }}</span></p>
                    <p>Unanswered: <span class="font-tech font-semibold">{{ exam.questions.length - answeredCount() }}</span></p>
                  </div>
                </aside>
              </div>
            </div>
          } @else {
            @let report = examReport();
            <div class="space-y-6" data-testid="mock-results">
              <div class="p-6 sm:p-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div class="space-y-1.5">
                  <p
                    class="text-xs font-semibold flex items-center gap-1.5"
                    [class.text-emerald-700]="report.passed"
                    [class.dark:text-emerald-400]="report.passed"
                    [class.text-amber-700]="!report.passed"
                    [class.dark:text-amber-400]="!report.passed"
                  >
                    <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">
                      {{ report.passed ? 'verified' : 'info' }}
                    </mat-icon>
                    <span>{{ report.passed ? 'Passed Target Cutoff' : 'Review Missed Topics & Retake' }}</span>
                  </p>
                  <h2 class="text-2xl font-semibold text-slate-900 dark:text-slate-100">
                    {{ exam.title }} — {{ report.percent }}% ({{ report.correct }}/{{ report.total }})
                  </h2>
                  <p class="text-sm text-slate-600 dark:text-slate-300">
                    Passing benchmark: {{ exam.passingPercent }}% · Best score saved locally.
                  </p>
                </div>

                <div class="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    (click)="startExam(exam)"
                    class="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 text-white whitespace-nowrap shrink-0"
                  >
                    <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">replay</mat-icon>
                    <span>Retake Mock</span>
                  </button>
                  <button
                    type="button"
                    (click)="exitExam()"
                    class="px-4 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 whitespace-nowrap shrink-0"
                  >
                    All Mocks
                  </button>
                </div>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                @for (tb of report.byTopic; track tb.topic) {
                  <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <p class="text-xs text-slate-500 dark:text-slate-400 truncate">{{ tb.topic }}</p>
                    <p class="mt-1 text-lg font-semibold font-tech tabular-nums text-slate-900 dark:text-slate-100">
                      {{ tb.correct }}/{{ tb.total }}
                    </p>
                  </div>
                }
              </div>

              <div class="space-y-4">
                @for (item of exam.questions; track item.id; let idx = $index) {
                  @let pick = examAnswers()[item.id];
                  @let ok = pick === item.correctIndex;
                  <article class="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2.5">
                    <div class="flex items-center justify-between gap-2 text-xs">
                      <span class="font-tech text-slate-500 dark:text-slate-400">
                        Q{{ idx + 1 }} · {{ item.topicLabel }}
                      </span>
                      <span
                        class="font-semibold"
                        [class.text-emerald-700]="ok"
                        [class.dark:text-emerald-400]="ok"
                        [class.text-red-700]="!ok"
                        [class.dark:text-red-400]="!ok"
                      >
                        {{ ok ? 'Correct' : pick === undefined ? 'Unanswered' : 'Missed' }}
                      </span>
                    </div>
                    <p class="text-sm font-semibold text-slate-900 dark:text-slate-100">{{ item.prompt }}</p>
                    <p class="text-xs text-emerald-800 dark:text-emerald-300">
                      Correct answer: {{ optionLetter(item.correctIndex) }}. {{ item.options[item.correctIndex] }}
                    </p>
                    <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {{ item.rationale }}
                    </p>
                  </article>
                }
              </div>
            </div>
          }
        }
      }

      <!-- ===================== TAB 2: RESUME DEFENSE STUDIO ===================== -->
      @if (activeTab() === 'resume') {
        <div class="space-y-10" data-testid="resume-defense-studio">
          <section class="rounded-xl border border-slate-300 dark:border-slate-700 p-5 sm:p-7" aria-labelledby="verified-project-evidence">
            <h2 id="verified-project-evidence" class="text-xl font-semibold">Project answers backed by source code</h2>
            <div class="mt-4 grid gap-5 md:grid-cols-2">
              <article class="space-y-2">
                <h3 class="font-semibold">TerraVault · Flask app factory</h3>
                <p class="text-sm leading-6">The entry point calls <code>create_app</code>. The factory sets up SQLAlchemy, migrations, Flask-Login and CSRF protection, then registers main, wiki, admin and community blueprints.</p>
                <p class="text-sm"><strong>Practise:</strong> Explain why you would initialize extensions inside a factory and how a blueprint gets its URL prefix.</p>
                <p class="text-sm"><a class="underline" href="https://github.com/Uraj777/TerraVault/blob/deployment-ready/run.py" target="_blank" rel="noopener">Entry point</a> · <a class="underline" href="https://github.com/Uraj777/TerraVault/blob/deployment-ready/app/__init__.py" target="_blank" rel="noopener">Factory and registration</a></p>
              </article>
              <article class="space-y-2">
                <h3 class="font-semibold">myMentor · FastAPI routing and health checks</h3>
                <p class="text-sm leading-6">The app mounts goals, tasks and other routers under the configured API prefix. The health handler receives a database session through <code>Depends(get_db)</code> and tries a database query.</p>
                <p class="text-sm"><strong>Practise:</strong> Explain what the database dependency supplies. Then propose how the readiness endpoint should respond when the database check fails.</p>
                <p class="text-sm"><a class="underline" href="https://github.com/Uraj777/myMentor/blob/main/backend/app/main.py" target="_blank" rel="noopener">Routes and health handler</a></p>
              </article>
            </div>
          </section>
          <section class="p-6 sm:p-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
            <p class="rounded-lg bg-amber-50 dark:bg-slate-800 p-4 text-sm leading-relaxed">These scripts are practice drafts. Check every technology, contribution and metric against your current resume and repository before saying it. Remove anything you cannot demonstrate.</p>
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p class="text-xs font-medium text-blue-700 dark:text-blue-400">
                  Utkarsh Raj · B.Tech CSE 2026
                </p>
                <h2 class="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100">
                  Swappable 60-Second "Tell Me About Yourself" Scripts
                </h2>
              </div>
              <button
                type="button"
                (click)="copyScript(activeIntro().spokenScript)"
                class="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 self-start"
              >
                <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">content_copy</mat-icon>
                <span>{{ copiedIntro() ? 'Copied Script' : 'Copy Spoken Pitch' }}</span>
              </button>
            </div>

            <div class="flex flex-wrap gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80">
              @for (script of roleIntros; track script.id) {
                <button
                  type="button"
                  (click)="selectedIntroId.set(script.id)"
                  class="px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0"
                  [class.bg-white]="selectedIntroId() === script.id"
                  [class.dark:bg-slate-900]="selectedIntroId() === script.id"
                  [class.text-slate-900]="selectedIntroId() === script.id"
                  [class.dark:text-slate-100]="selectedIntroId() === script.id"
                  [class.shadow-sm]="selectedIntroId() === script.id"
                  [class.text-slate-600]="selectedIntroId() !== script.id"
                  [class.dark:text-slate-400]="selectedIntroId() !== script.id"
                >
                  {{ script.roleLabel }}
                </button>
              }
            </div>

            <div class="space-y-3">
              <p class="text-xs font-tech text-slate-500 dark:text-slate-400">
                ~{{ activeIntro().durationSec }} seconds spoken · Spotlight: {{ activeIntro().highlightProjects.join(' · ') }}
              </p>
              <p class="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
                "{{ activeIntro().spokenScript }}"
              </p>
            </div>
          </section>

          <section class="space-y-5">
            <div>
              <h2 class="text-2xl font-semibold text-slate-900 dark:text-slate-100">
                Line-by-Line Project Defense Cards
              </h2>
              <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Use these prompts to rehearse your own verified contributions. Check each claim against the current source and your actual work before using it.
              </p>
            </div>

            <div class="space-y-5">
              @for (proj of projectCards; track proj.id) {
                <article class="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
                  <div class="pb-4 border-b border-slate-100 dark:border-slate-800">
                    <p class="text-xs font-tech text-blue-700 dark:text-blue-400">{{ proj.repoOrRole }}</p>
                    <h3 class="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100">
                      {{ proj.name }}
                    </h3>
                    <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {{ proj.stackSummary }}
                    </p>
                  </div>

                  <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {{ proj.architectureSummary }}
                  </p>

                  <div class="flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
                    @for (metric of proj.verifiedMetrics; track metric) {
                      <span>· {{ metric }}</span>
                    }
                  </div>

                  <div class="space-y-3">
                    <h4 class="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Likely Interviewer Probes
                    </h4>
                    @for (probe of proj.probes; track probe.question) {
                      <details class="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 px-4 py-3">
                        <summary class="cursor-pointer text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {{ probe.question }}
                        </summary>
                        <p class="mt-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          {{ probe.modelAnswer }}
                        </p>
                      </details>
                    }
                  </div>

                  <div class="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-1">
                    <p class="font-semibold text-slate-800 dark:text-slate-200">Pre-Interview Repo Hygiene Checklist:</p>
                    @for (item of proj.hygieneChecklist; track item) {
                      <p>- {{ item }}</p>
                    }
                  </div>
                </article>
              }
            </div>
          </section>
        </div>
      }
    </div>
  `,
})
export class MocksStudioPage implements OnDestroy {
  readonly state = inject(StudyState);
  readonly mockExams = TIMED_MOCK_EXAMS;
  readonly roleIntros = ROLE_INTRO_SCRIPTS;
  readonly projectCards = RESUME_PROJECT_CARDS;

  readonly activeTab = signal<'mocks' | 'resume'>('mocks');
  readonly selectedIntroId = signal<string>(ROLE_INTRO_SCRIPTS[0].id);
  readonly copiedIntro = signal<boolean>(false);

  readonly activeExam = signal<TimedMockExamSpec | null>(null);
  readonly currentIdx = signal<number>(0);
  readonly examAnswers = signal<Record<string, number>>({});
  readonly flaggedIds = signal<Set<string>>(new Set());
  readonly remainingSeconds = signal<number>(0);
  readonly submitted = signal<boolean>(false);

  private timerHandle: ReturnType<typeof setInterval> | null = null;

  readonly activeIntro = computed(
    () => this.roleIntros.find((r) => r.id === this.selectedIntroId()) ?? this.roleIntros[0],
  );

  readonly answeredCount = computed(() => Object.keys(this.examAnswers()).length);

  readonly formattedTime = computed(() => {
    const secs = Math.max(0, this.remainingSeconds());
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  });

  readonly examReport = computed(() => {
    const exam = this.activeExam();
    if (!exam) {
      return { correct: 0, total: 0, percent: 0, passed: false, byTopic: [] as { topic: string; correct: number; total: number }[] };
    }
    const answers = this.examAnswers();
    let correct = 0;
    const topicMap = new Map<string, { correct: number; total: number }>();

    for (const q of exam.questions) {
      const entry = topicMap.get(q.topicLabel) ?? { correct: 0, total: 0 };
      entry.total += 1;
      if (answers[q.id] === q.correctIndex) {
        correct += 1;
        entry.correct += 1;
      }
      topicMap.set(q.topicLabel, entry);
    }

    const total = exam.questions.length;
    const percent = total === 0 ? 0 : Math.round((correct / total) * 100);
    return {
      correct,
      total,
      percent,
      passed: percent >= exam.passingPercent,
      byTopic: Array.from(topicMap.entries()).map(([topic, val]) => ({ topic, ...val })),
    };
  });

  startExam(exam: TimedMockExamSpec): void {
    this.clearTimer();
    this.activeExam.set(exam);
    this.currentIdx.set(0);
    this.examAnswers.set({});
    this.flaggedIds.set(new Set());
    this.submitted.set(false);
    this.remainingSeconds.set(exam.durationMinutes * 60);

    this.timerHandle = setInterval(() => {
      const next = this.remainingSeconds() - 1;
      if (next <= 0) {
        this.remainingSeconds.set(0);
        this.submitExam();
      } else {
        this.remainingSeconds.set(next);
      }
    }, 1000);
  }

  selectExamAnswer(questionId: string, optionIndex: number): void {
    this.examAnswers.update((prev) => ({ ...prev, [questionId]: optionIndex }));
  }

  toggleFlag(questionId: string): void {
    this.flaggedIds.update((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) {
        next.delete(questionId);
      } else {
        next.add(questionId);
      }
      return next;
    });
  }

  submitExam(): void {
    this.clearTimer();
    const exam = this.activeExam();
    if (!exam) return;
    this.submitted.set(true);
    const report = this.examReport();
    this.state.recordMockScore(exam.id, report.correct, report.total, exam.passingPercent);
  }

  exitExam(): void {
    this.clearTimer();
    this.activeExam.set(null);
    this.submitted.set(false);
  }

  copyScript(text: string): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => undefined);
      this.copiedIntro.set(true);
      setTimeout(() => this.copiedIntro.set(false), 1600);
    }
  }

  optionLetter(index: number): string {
    return String.fromCharCode(65 + index);
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  private clearTimer(): void {
    if (this.timerHandle !== null) {
      clearInterval(this.timerHandle);
      this.timerHandle = null;
    }
  }
}
