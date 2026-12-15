import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { DOMAIN_BOOKS } from '../data/study-catalog';
import { flattenAllQuestions, gradeQuizAnswer } from '../core/study-engine';
import { StudyState } from '../core/study-state';

@Component({
  selector: 'app-interview-drill',
  imports: [RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="max-w-5xl mx-auto px-6 lg:px-8 py-10 lg:py-14 space-y-8">
      <header class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p class="text-xs font-medium text-blue-700 dark:text-blue-400">
            Cross-Domain Interview Readiness
          </p>
          <h1 class="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Rapid Interview Question Drill
          </h1>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-xl">
            Filter all {{ allQuestions.length }} scenario questions by domain or drill unanswered
            and missed concepts right before a technical screening.
          </p>
        </div>

        <div class="flex items-center gap-6 font-tech tabular-nums">
          <div>
            <div class="text-[11px] text-slate-500 dark:text-slate-400">Answered</div>
            <div class="text-xl font-semibold text-slate-900 dark:text-slate-100" data-testid="drill-answered">
              {{ summary().answered }} / {{ filteredQuestions().length }}
            </div>
          </div>
          <div>
            <div class="text-[11px] text-slate-500 dark:text-slate-400">Accuracy</div>
            <div class="text-xl font-semibold text-slate-900 dark:text-slate-100" data-testid="drill-accuracy">
              {{ summary().accuracy }}%
            </div>
          </div>
        </div>
      </header>

      <!-- Domain Filter & Mode Controls -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex flex-wrap items-center gap-2">
          <label for="drill-domain-select" class="text-xs font-medium text-slate-600 dark:text-slate-400">
            Domain:
          </label>
          <select
            id="drill-domain-select"
            [value]="selectedDomain()"
            (change)="onDomainChange($event)"
            class="px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
          >
            <option value="all">All {{ books.length }} Volumes ({{ allQuestions.length }} Qs)</option>
            @for (book of books; track book.slug) {
              <option [value]="book.slug">{{ book.title }}</option>
            }
          </select>

          <div
            class="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800"
            role="tablist"
            aria-label="Filter drill question state"
          >
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="statusFilter() === 'all'"
              (click)="statusFilter.set('all')"
              class="px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0"
              [class.bg-white]="statusFilter() === 'all'"
              [class.dark:bg-slate-900]="statusFilter() === 'all'"
              [class.text-slate-900]="statusFilter() === 'all'"
              [class.dark:text-slate-100]="statusFilter() === 'all'"
              [class.shadow-sm]="statusFilter() === 'all'"
              [class.text-slate-600]="statusFilter() !== 'all'"
              [class.dark:text-slate-400]="statusFilter() !== 'all'"
            >
              All
            </button>
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="statusFilter() === 'unanswered'"
              (click)="statusFilter.set('unanswered')"
              class="px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0"
              [class.bg-white]="statusFilter() === 'unanswered'"
              [class.dark:bg-slate-900]="statusFilter() === 'unanswered'"
              [class.text-slate-900]="statusFilter() === 'unanswered'"
              [class.dark:text-slate-100]="statusFilter() === 'unanswered'"
              [class.shadow-sm]="statusFilter() === 'unanswered'"
              [class.text-slate-600]="statusFilter() !== 'unanswered'"
              [class.dark:text-slate-400]="statusFilter() !== 'unanswered'"
            >
              Unanswered
            </button>
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="statusFilter() === 'missed'"
              (click)="statusFilter.set('missed')"
              class="px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0"
              [class.bg-white]="statusFilter() === 'missed'"
              [class.dark:bg-slate-900]="statusFilter() === 'missed'"
              [class.text-slate-900]="statusFilter() === 'missed'"
              [class.dark:text-slate-100]="statusFilter() === 'missed'"
              [class.shadow-sm]="statusFilter() === 'missed'"
              [class.text-slate-600]="statusFilter() !== 'missed'"
              [class.dark:text-slate-400]="statusFilter() !== 'missed'"
            >
              Needs Review
            </button>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2 self-start">
          <a
            routerLink="/mocks"
            class="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
          >
            <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">timer</mat-icon>
            <span>Switch to Timed Mocks</span>
          </a>

          @if (summary().answered > 0) {
            <button
              type="button"
              (click)="resetCurrentFilter()"
              class="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">refresh</mat-icon>
              <span>Reset Filtered Answers</span>
            </button>
          }
        </div>
      </div>

      <!-- Questions List -->
      @if (filteredQuestions().length > 0) {
        <div class="space-y-5">
          @for (q of visibleQuestions(); track q.id; let idx = $index) {
            @let chosen = state.quizAnswers()[q.id];
            @let result = chosen !== undefined ? grade(q, chosen) : null;
            <article class="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <div class="flex items-center gap-1.5">
                  <span class="font-tech tabular-nums">#{{ idx + 1 }}</span>
                  <span aria-hidden="true">·</span>
                  <span>{{ domainTitle(q.domainSlug) }}</span>
                  <span aria-hidden="true">·</span>
                  <span>{{ q.difficulty }}</span>
                </div>
                <a
                  [routerLink]="['/book', q.domainSlug, q.chapterId]"
                  class="text-blue-700 dark:text-blue-400 hover:underline font-medium"
                >
                  Open chapter
                </a>
              </div>

              <h2 class="mt-2.5 text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                {{ q.prompt }}
              </h2>

              <div class="grid grid-cols-1 gap-2 mt-4">
                @for (opt of q.options; track opt; let oIdx = $index) {
                  @let isPicked = chosen === oIdx;
                  @let isCorrect = oIdx === q.correctIndex;
                  <button
                    type="button"
                    (click)="state.recordQuizAnswer(q.id, oIdx)"
                    class="w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-colors flex items-start gap-3"
                    [class.border-slate-200]="chosen === undefined"
                    [class.dark:border-slate-700]="chosen === undefined"
                    [class.hover:border-slate-400]="chosen === undefined"
                    [class.bg-emerald-50]="chosen !== undefined && isCorrect"
                    [class.dark:bg-emerald-950/30]="chosen !== undefined && isCorrect"
                    [class.border-emerald-500]="chosen !== undefined && isCorrect"
                    [class.bg-red-50]="chosen !== undefined && isPicked && !isCorrect"
                    [class.dark:bg-red-950/30]="chosen !== undefined && isPicked && !isCorrect"
                    [class.border-red-500]="chosen !== undefined && isPicked && !isCorrect"
                  >
                    <span class="font-tech text-xs font-semibold mt-0.5 text-slate-500 shrink-0">
                      {{ optionLetter(oIdx) }}.
                    </span>
                    <span class="text-slate-800 dark:text-slate-200">{{ opt }}</span>
                  </button>
                }
              </div>

              @if (result) {
                <div
                  class="mt-4 p-4 rounded-lg border text-sm"
                  [class.bg-emerald-50/70]="result.isCorrect"
                  [class.dark:bg-emerald-950/20]="result.isCorrect"
                  [class.border-emerald-200]="result.isCorrect"
                  [class.dark:border-emerald-900]="result.isCorrect"
                  [class.bg-amber-50/70]="!result.isCorrect"
                  [class.dark:bg-amber-950/20]="!result.isCorrect"
                  [class.border-amber-200]="!result.isCorrect"
                  [class.dark:border-amber-900]="!result.isCorrect"
                >
                  <div
                    class="flex items-center gap-1.5 text-xs font-semibold mb-1"
                    [class.text-emerald-800]="result.isCorrect"
                    [class.dark:text-emerald-300]="result.isCorrect"
                    [class.text-amber-800]="!result.isCorrect"
                    [class.dark:text-amber-300]="!result.isCorrect"
                  >
                    <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">
                      {{ result.isCorrect ? 'check_circle' : 'info' }}
                    </mat-icon>
                    <span>{{ result.label }}</span>
                  </div>
                  <p class="text-slate-700 dark:text-slate-300 leading-relaxed">{{ q.rationale }}</p>
                </div>
              }
            </article>
          }

          @if (filteredQuestions().length > visibleLimit()) {
            <div class="pt-4 text-center">
              <button
                type="button"
                (click)="showMore()"
                class="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">expand_more</mat-icon>
                <span>Load More Questions ({{ filteredQuestions().length - visibleLimit() }} remaining)</span>
              </button>
            </div>
          }
        </div>
      } @else {
        <div class="p-12 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center">
          <mat-icon class="!text-[32px] !w-[32px] !h-[32px] text-emerald-600 dark:text-emerald-400">
            verified
          </mat-icon>
          <h2 class="mt-3 text-base font-semibold text-slate-900 dark:text-slate-100">
            No questions match this filter
          </h2>
          <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Switch back to "All" or pick another domain to keep practicing.
          </p>
          <button
            type="button"
            (click)="statusFilter.set('all')"
            class="mt-5 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-slate-900 dark:bg-blue-600 text-white"
          >
            <span>Show All Questions</span>
          </button>
        </div>
      }
    </div>
  `,
})
export class InterviewDrillPage {
  readonly state = inject(StudyState);
  readonly books = DOMAIN_BOOKS;
  readonly allQuestions = flattenAllQuestions(DOMAIN_BOOKS);

  readonly selectedDomain = signal<string>('all');
  readonly statusFilter = signal<'all' | 'unanswered' | 'missed'>('all');
  readonly visibleLimit = signal(12);

  readonly filteredQuestions = computed(() => {
    const domain = this.selectedDomain();
    const filter = this.statusFilter();
    const answers = this.state.quizAnswers();

    return this.allQuestions.filter((q) => {
      if (domain !== 'all' && q.domainSlug !== domain) return false;
      const chosen = answers[q.id];
      if (filter === 'unanswered') return chosen === undefined;
      if (filter === 'missed') return chosen !== undefined && chosen !== q.correctIndex;
      return true;
    });
  });

  readonly visibleQuestions = computed(() =>
    this.filteredQuestions().slice(0, this.visibleLimit()),
  );

  readonly summary = computed(() => {
    const list = this.filteredQuestions();
    const answers = this.state.quizAnswers();
    let answered = 0;
    let correct = 0;
    for (const q of list) {
      const pick = answers[q.id];
      if (pick !== undefined) {
        answered += 1;
        if (pick === q.correctIndex) correct += 1;
      }
    }
    return {
      answered,
      correct,
      accuracy: answered === 0 ? 0 : Math.round((correct / answered) * 100),
    };
  });

  onDomainChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.selectedDomain.set(select.value);
    this.visibleLimit.set(12);
  }

  showMore(): void {
    this.visibleLimit.update((v) => v + 12);
  }

  resetCurrentFilter(): void {
    this.state.resetChapterQuiz(this.filteredQuestions().map((q) => q.id));
  }

  domainTitle(slug: string): string {
    return this.books.find((b) => b.slug === slug)?.shortTitle ?? slug;
  }

  grade = gradeQuizAnswer;

  optionLetter(index: number): string {
    return String.fromCharCode(65 + index);
  }
}
