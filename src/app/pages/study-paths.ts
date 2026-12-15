import { formatStudyTime, plannerStudyMinutes, roleStudyMinutes } from '../core/study-time';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { DOMAIN_BOOKS, FOUNDATION_7DAY_PLAN, STUDY_PATHS } from '../data/study-catalog';
import { findChapter } from '../core/study-engine';
import { StudyState } from '../core/study-state';

@Component({
  selector: 'app-study-paths',
  imports: [RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="max-w-7xl mx-auto px-6 lg:px-8 py-10 lg:py-14 space-y-14">
      <!-- Section 1: 7-Day Parallel Foundation Sprint Planner -->
      <section class="space-y-8" aria-label="7-day parallel foundation sprint planner">
        <header class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div class="max-w-2xl space-y-3">
            <p class="text-xs font-medium text-blue-700 dark:text-blue-400">
              Study planner
            </p>
            <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              7-Day Core Foundation + Side-by-Side Parallel Track
            </h1>
            <p class="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Study unrelated tracks together so you never burn out: complete each day’s CSE Core
              Foundation chapter, pair it with any Specialized or Backend Stack, and finish 3
              Must-75 Tier-1 DSA problems daily.
            </p>
          </div>

          <!-- Compact Persistent Scoreboard -->
          <div class="grid grid-cols-2 gap-4 shrink-0">
            <div class="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <p class="text-[11px] text-slate-500 dark:text-slate-400">Foundation Sessions</p>
              <p class="text-xl font-semibold font-tech tabular-nums text-slate-900 dark:text-slate-100 mt-0.5">
                {{ foundationDoneCount() }} / {{ totalFoundationSessions }}
              </p>
            </div>
            <div class="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <p class="text-[11px] text-slate-500 dark:text-slate-400">Tier-1 DSA Solved</p>
              <p class="text-xl font-semibold font-tech tabular-nums text-slate-900 dark:text-slate-100 mt-0.5">
                {{ state.dsaSolvedCount() }} / {{ totalTier1Dsa }}
              </p>
            </div>
          </div>
        </header>

        <!-- Day 1 – Day 7 Selector Tabs -->
        <div
          class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2"
          role="tablist"
          aria-label="Select sprint day"
        >
          @for (plan of foundationDays; track plan.day) {
            @let dayComplete = isDayDone(plan.day);
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="selectedDay() === plan.day"
              (click)="selectedDay.set(plan.day)"
              class="p-3 rounded-xl border text-left transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
              [class.border-blue-600]="selectedDay() === plan.day"
              [class.dark:border-blue-400]="selectedDay() === plan.day"
              [class.bg-slate-900]="selectedDay() === plan.day"
              [class.dark:bg-blue-600]="selectedDay() === plan.day"
              [class.text-white]="selectedDay() === plan.day"
              [class.border-slate-200]="selectedDay() !== plan.day"
              [class.dark:border-slate-800]="selectedDay() !== plan.day"
              [class.bg-white]="selectedDay() !== plan.day"
              [class.dark:bg-slate-900]="selectedDay() !== plan.day"
              [class.text-slate-900]="selectedDay() !== plan.day"
              [class.dark:text-slate-100]="selectedDay() !== plan.day"
            >
              <div class="flex items-center justify-between text-[11px] font-tech tabular-nums opacity-80">
                <span>Day 0{{ plan.day }}</span>
                @if (dayComplete) {
                  <mat-icon class="!text-[14px] !w-[14px] !h-[14px] text-emerald-400">check_circle</mat-icon>
                }
              </div>
              <p class="mt-1 text-xs font-semibold line-clamp-2 leading-snug">
                {{ plan.title }}
              </p>
            </button>
          }
        </div>

        <!-- Active Day 3-Column Parallel Workbench -->
        @if (activeDayPlan(); as dayPlan) {
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div class="px-6 py-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p class="text-xs font-tech tabular-nums text-blue-700 dark:text-blue-400">
                  Day {{ dayPlan.day }} · {{ dayStudyTime(dayPlan) }} core study
                </p>
                <h2 class="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                  {{ dayPlan.title }}
                </h2>
                <p class="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-3xl">
                  {{ dayPlan.outcome }}
                </p>
              </div>
            </div>

            <div class="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <!-- Column A: Track 1 Core Foundation -->
              <div class="lg:col-span-5 space-y-4">
                <div class="flex items-center justify-between">
                  <h3 class="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Track 1 · Core Foundation
                  </h3>
                  <span class="text-xs font-tech text-slate-500 dark:text-slate-400">Must-Do</span>
                </div>

                <div class="space-y-3">
                  @for (session of dayPlan.foundationSessions; track session.id) {
                    @let checked = state.isPlannerSessionChecked(session.id) || state.isCompleted(session.domainSlug, session.chapterId);
                    <div
                      class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3"
                      [class.bg-emerald-50/40]="checked"
                      [class.dark:bg-emerald-950/20]="checked"
                    >
                      <div class="flex items-start justify-between gap-3">
                        <button
                          type="button"
                          (click)="state.togglePlannerSession(session.id)"
                          [attr.aria-pressed]="checked"
                          class="flex items-start gap-2.5 text-left group"
                        >
                          <mat-icon
                            class="!text-[20px] !w-[20px] !h-[20px] shrink-0 mt-0.5"
                            [class.text-emerald-600]="checked"
                            [class.dark:text-emerald-400]="checked"
                            [class.text-slate-400]="!checked"
                          >
                            {{ checked ? 'check_box' : 'check_box_outline_blank' }}
                          </mat-icon>
                          <div>
                            <p class="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                              {{ session.label }}
                            </p>
                            <p class="text-xs font-tech tabular-nums text-slate-500 dark:text-slate-400 mt-1">
                              {{ formatTime(session.estimatedMinutes) }} estimated
                            </p>
                          </div>
                        </button>
                      </div>

                      <div class="flex items-center justify-end">
                        <a
                          [routerLink]="['/book', session.domainSlug, session.chapterId]"
                          class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 dark:hover:bg-blue-500 transition-colors"
                        >
                          <span>Open Chapter</span>
                          <mat-icon class="!text-[15px] !w-[15px] !h-[15px]">arrow_forward</mat-icon>
                        </a>
                      </div>
                    </div>
                  }
                </div>
              </div>

              <!-- Column B: Track 2 Side-by-Side Parallel Stack -->
              <div class="lg:col-span-3 space-y-4">
                <div class="flex items-center justify-between">
                  <h3 class="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Track 2 · Parallel Pair
                  </h3>
                  <span class="text-xs font-tech text-blue-700 dark:text-blue-400">Side-by-Side</span>
                </div>

                <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-3">
                  <div>
                    <label
                      for="parallel-stack-select"
                      class="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1.5"
                    >
                      Pair with any Specialized or Backend Stack:
                    </label>
                    <select
                      id="parallel-stack-select"
                      [value]="effectiveParallelSlug()"
                      (change)="onParallelStackChange($event)"
                      class="w-full px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
                    >
                      <option value="recommended">Recommended for Day 0{{ dayPlan.day }}</option>
                      @for (book of parallelBookChoices; track book.slug) {
                        <option [value]="book.slug">{{ book.shortTitle }}</option>
                      }
                    </select>
                  </div>

                  @if (resolvedParallelTarget(); as target) {
                    <div class="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                      <p class="text-xs font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                        {{ target.label }}
                      </p>
                      <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {{ target.reason }}
                      </p>
                      <a
                        [routerLink]="['/book', target.domainSlug, target.chapterId]"
                        class="inline-flex items-center justify-between w-full mt-2 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 hover:bg-slate-900 hover:text-white dark:hover:bg-blue-600 dark:hover:border-blue-600 transition-colors"
                      >
                        <span>Study Parallel Chapter</span>
                        <mat-icon class="!text-[15px] !w-[15px] !h-[15px]">open_in_new</mat-icon>
                      </a>
                    </div>
                  }
                </div>
              </div>

              <!-- Column C: Track 3 Daily Parallel DSA -->
              <div class="lg:col-span-4 space-y-4">
                <div class="flex items-center justify-between">
                  <h3 class="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Track 3 · Daily Tier-1 DSA
                  </h3>
                  <a
                    routerLink="/practice"
                    class="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap"
                  >
                    Open Must-75 Hub →
                  </a>
                </div>

                <div class="space-y-2.5">
                  @for (task of dayPlan.dailyDsaTasks; track task.id) {
                    @let solved = state.isDsaSolved(task.id);
                    <div
                      class="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5 transition-colors"
                      [class.bg-emerald-50/40]="solved"
                      [class.dark:bg-emerald-950/20]="solved"
                    >
                      <button
                        type="button"
                        (click)="state.toggleDsaSolved(task.id)"
                        [attr.aria-pressed]="solved"
                        class="w-full flex items-start justify-between gap-2 text-left"
                      >
                        <div class="flex items-start gap-2">
                          <mat-icon
                            class="!text-[18px] !w-[18px] !h-[18px] shrink-0 mt-0.5"
                            [class.text-emerald-600]="solved"
                            [class.dark:text-emerald-400]="solved"
                            [class.text-slate-400]="!solved"
                          >
                            {{ solved ? 'check_circle' : 'radio_button_unchecked' }}
                          </mat-icon>
                          <div>
                            <p
                              class="text-sm font-semibold leading-snug"
                              [class.line-through]="solved"
                              [class.text-slate-500]="solved"
                              [class.text-slate-900]="!solved"
                              [class.dark:text-slate-100]="!solved"
                            >
                              {{ task.title }}
                            </p>
                            <p class="text-[11px] font-tech text-slate-500 dark:text-slate-400">
                              {{ task.pattern }} · {{ task.complexity }}
                            </p>
                          </div>
                        </div>
                      </button>

                      <p class="pl-6 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {{ task.approachNote }}
                      </p>
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>
        }
      </section>

      <!-- Section 2: Curated 2–4 Hour Last-Minute Role Sprints -->
      <section class="pt-10 border-t border-slate-200 dark:border-slate-800 space-y-8" aria-label="Last-minute role sprints">
        <header class="max-w-2xl space-y-2">
          <p class="text-xs font-medium text-blue-700 dark:text-blue-400">
            Interview tracks by role
          </p>
          <h2 class="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Got a domain interview tomorrow? Run a focused cram sprint.
          </h2>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Each sprint sequences the highest-signal chapters across handbooks so you cover core
            architecture, trade-offs, and interview questions within one afternoon.
          </p>
        </header>

        <div class="space-y-6">
          @for (path of paths; track path.id; let pIdx = $index) {
            @let completedInPath = countCompleted(path.steps);
            <article
              class="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-6"
            >
              <div class="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div class="max-w-2xl">
                  <div class="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-tech tabular-nums">
                    <span>{{ roleStudyTime(path) }} estimated</span>
                    <span aria-hidden="true">·</span>
                    <span>{{ completedInPath }}/{{ path.steps.length }} completed</span>
                  </div>
                  <h3 class="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                    {{ path.roleTitle }}
                  </h3>
                  <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {{ path.summary }}
                  </p>
                </div>

                <a
                  [routerLink]="nextStepRoute(path.steps)"
                  class="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 self-start"
                >
                  <mat-icon class="!text-[17px] !w-[17px] !h-[17px]">play_arrow</mat-icon>
                  <span>{{ completedInPath > 0 ? 'Continue Sprint' : 'Start Role Sprint' }}</span>
                </a>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                @for (step of path.steps; track step.domainSlug + step.chapterId; let sIdx = $index) {
                  @let found = resolveStep(step.domainSlug, step.chapterId);
                  @let done = state.isCompleted(step.domainSlug, step.chapterId);
                  @if (found) {
                    <a
                      [routerLink]="['/book', step.domainSlug, step.chapterId]"
                      class="group p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-400 transition-colors flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div class="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 font-tech tabular-nums">
                          <span>Step {{ sIdx + 1 }} · {{ formatTime(found.chapter.estimatedMinutes) }}</span>
                          <mat-icon
                            class="!text-[16px] !w-[16px] !h-[16px]"
                            [class.text-emerald-600]="done"
                            [class.dark:text-emerald-400]="done"
                            [class.text-slate-300]="!done"
                            [class.dark:text-slate-700]="!done"
                          >
                            {{ done ? 'check_circle' : 'radio_button_unchecked' }}
                          </mat-icon>
                        </div>
                        <h4 class="mt-2 text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 leading-snug">
                          {{ found.chapter.title }}
                        </h4>
                        <p class="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {{ step.whyItMatters }}
                        </p>
                      </div>

                      <div class="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {{ found.domain.shortTitle }}
                      </div>
                    </a>
                  }
                }
              </div>
            </article>
          }
        </div>
      </section>
    </div>
  `,
})
export class StudyPathsPage {
  readonly state = inject(StudyState);
  readonly foundationDays = FOUNDATION_7DAY_PLAN;
  readonly formatTime = formatStudyTime;
  readonly roleStudyTime = (path: (typeof STUDY_PATHS)[number]) => formatStudyTime(roleStudyMinutes(path, DOMAIN_BOOKS));
  readonly dayStudyTime = (day: (typeof FOUNDATION_7DAY_PLAN)[number]) => formatStudyTime(plannerStudyMinutes(day));

  readonly paths = STUDY_PATHS;

  readonly selectedDay = signal<number>(1);
  readonly parallelOverride = signal<string>('recommended');

  readonly parallelBookChoices = DOMAIN_BOOKS.filter(
    (b) => b.trackGroup !== 'core-foundation',
  );

  readonly totalFoundationSessions = FOUNDATION_7DAY_PLAN.reduce(
    (sum, d) => sum + d.foundationSessions.length,
    0,
  );

  readonly totalTier1Dsa = FOUNDATION_7DAY_PLAN.reduce(
    (sum, d) => sum + d.dailyDsaTasks.length,
    0,
  );

  readonly activeDayPlan = computed(
    () => this.foundationDays.find((d) => d.day === this.selectedDay()) ?? this.foundationDays[0],
  );

  readonly foundationDoneCount = computed(() => {
    let done = 0;
    for (const day of this.foundationDays) {
      for (const s of day.foundationSessions) {
        if (this.state.isPlannerSessionChecked(s.id) || this.state.isCompleted(s.domainSlug, s.chapterId)) {
          done += 1;
        }
      }
    }
    return done;
  });

  readonly effectiveParallelSlug = computed(() => this.parallelOverride());

  readonly resolvedParallelTarget = computed(() => {
    const day = this.activeDayPlan();
    const override = this.parallelOverride();
    if (override === 'recommended') {
      return {
        domainSlug: day.parallelPairSuggestion.domainSlug,
        chapterId: day.parallelPairSuggestion.chapterId,
        label: day.parallelPairSuggestion.stackLabel,
        reason: day.parallelPairSuggestion.whyPairIt,
      };
    }
    const book = this.parallelBookChoices.find((b) => b.slug === override);
    if (!book || book.chapters.length === 0) {
      return null;
    }
    const ch = book.chapters[(day.day - 1) % book.chapters.length];
    return {
      domainSlug: book.slug,
      chapterId: ch.id,
      label: `${book.shortTitle} · Ch ${ch.number} (${ch.title})`,
      reason: `Custom parallel pairing alongside Day ${day.day} Foundation (${ch.estimatedMinutes} min study).`,
    };
  });

  isDayDone(dayNum: number): boolean {
    const plan = this.foundationDays.find((d) => d.day === dayNum);
    if (!plan) return false;
    return plan.foundationSessions.every(
      (s) => this.state.isPlannerSessionChecked(s.id) || this.state.isCompleted(s.domainSlug, s.chapterId),
    );
  }

  onParallelStackChange(event: Event): void {
    const val = (event.target as HTMLSelectElement).value;
    this.parallelOverride.set(val);
    if (val !== 'recommended') {
      this.state.setPreferredSpecializedSlug(val);
    }
  }

  resolveStep(domainSlug: string, chapterId: string) {
    return findChapter(DOMAIN_BOOKS, domainSlug, chapterId);
  }

  countCompleted(steps: { domainSlug: string; chapterId: string }[]): number {
    return steps.filter((s) => this.state.isCompleted(s.domainSlug, s.chapterId)).length;
  }

  nextStepRoute(steps: { domainSlug: string; chapterId: string }[]): string[] {
    const firstIncomplete =
      steps.find((s) => !this.state.isCompleted(s.domainSlug, s.chapterId)) ?? steps[0];
    return ['/book', firstIncomplete.domainSlug, firstIncomplete.chapterId];
  }
}
