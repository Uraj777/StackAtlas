import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { FlashcardItem, QuizQuestion, VivaPrompt } from '../core/models';
import { StudyState } from '../core/study-state';
import { gradeQuizAnswer } from '../core/study-engine';
import { RichText } from './rich-text';

@Component({
  selector: 'app-chapter-quiz',
  imports: [MatIconModule, RichText],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="interview-checkpoint"
      class="pt-10 mt-10 border-t border-slate-200 dark:border-slate-800"
      aria-label="End-of-topic interview checkpoint"
    >
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p class="text-xs font-medium text-blue-700 dark:text-blue-400">
            End-of-Topic Interview Checkpoint
          </p>
          <h2 class="text-2xl font-semibold text-slate-900 dark:text-slate-100 mt-1">
            Verify 100% Interview Readiness
          </h2>
          <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Test deep recall with real interview MCQs, practice spoken viva answers, and flip rapid-fire revision cards.
          </p>
        </div>

        <!-- Score Readout & 3-Tab Segmented Switch -->
        <div class="flex flex-wrap items-center gap-3">
          <span
            class="text-xs font-tech tabular-nums text-slate-600 dark:text-slate-300"
            data-testid="chapter-quiz-score"
          >
            {{ score().correct }} / {{ questions().length }} correct
          </span>

          <div
            class="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800"
            role="tablist"
            aria-label="Checkpoint practice format"
          >
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="activeTab() === 'mcq'"
              (click)="activeTab.set('mcq')"
              class="px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0"
              [class.bg-white]="activeTab() === 'mcq'"
              [class.dark:bg-slate-900]="activeTab() === 'mcq'"
              [class.text-slate-900]="activeTab() === 'mcq'"
              [class.dark:text-slate-100]="activeTab() === 'mcq'"
              [class.shadow-sm]="activeTab() === 'mcq'"
              [class.text-slate-600]="activeTab() !== 'mcq'"
              [class.dark:text-slate-400]="activeTab() !== 'mcq'"
            >
              Scenario Quiz ({{ questions().length }})
            </button>
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="activeTab() === 'viva'"
              (click)="activeTab.set('viva')"
              class="px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0"
              [class.bg-white]="activeTab() === 'viva'"
              [class.dark:bg-slate-900]="activeTab() === 'viva'"
              [class.text-slate-900]="activeTab() === 'viva'"
              [class.dark:text-slate-100]="activeTab() === 'viva'"
              [class.shadow-sm]="activeTab() === 'viva'"
              [class.text-slate-600]="activeTab() !== 'viva'"
              [class.dark:text-slate-400]="activeTab() !== 'viva'"
            >
              Oral Viva ({{ vivaPrompts().length }})
            </button>
            @if (flashcards().length > 0) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="activeTab() === 'flashcards'"
                (click)="activeTab.set('flashcards')"
                class="px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0"
                [class.bg-white]="activeTab() === 'flashcards'"
                [class.dark:bg-slate-900]="activeTab() === 'flashcards'"
                [class.text-slate-900]="activeTab() === 'flashcards'"
                [class.dark:text-slate-100]="activeTab() === 'flashcards'"
                [class.shadow-sm]="activeTab() === 'flashcards'"
                [class.text-slate-600]="activeTab() !== 'flashcards'"
                [class.dark:text-slate-400]="activeTab() !== 'flashcards'"
              >
                Flashcards ({{ flashcards().length }})
              </button>
            }
          </div>
        </div>
      </div>

      @if (activeTab() === 'mcq') {
        <div class="space-y-6">
          @for (q of questions(); track q.id; let qIdx = $index) {
            @let chosen = selectedAnswer(q.id);
            @let result = chosen !== undefined ? grade(q, chosen) : null;
            <article
              class="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
            >
              <div class="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span>Question {{ qIdx + 1 }} of {{ questions().length }}</span>
                <span>{{ q.difficulty }}</span>
              </div>

              <h3 class="text-base font-semibold text-slate-900 dark:text-slate-100 mt-2 leading-snug">
                <app-rich-text [text]="q.prompt" />
              </h3>

              <div class="grid grid-cols-1 gap-2.5 mt-4">
                @for (opt of q.options; track opt; let oIdx = $index) {
                  @let isPicked = chosen === oIdx;
                  @let isCorrectOpt = oIdx === q.correctIndex;
                  <button
                    type="button"
                    (click)="pickOption(q.id, oIdx)"
                    class="w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-start gap-3 focus-visible:outline-2 focus-visible:outline-blue-600"
                    [class.border-slate-200]="chosen === undefined"
                    [class.dark:border-slate-700]="chosen === undefined"
                    [class.hover:border-slate-400]="chosen === undefined"
                    [class.dark:hover:border-slate-500]="chosen === undefined"
                    [class.bg-emerald-50]="chosen !== undefined && isCorrectOpt"
                    [class.dark:bg-emerald-950/30]="chosen !== undefined && isCorrectOpt"
                    [class.border-emerald-500]="chosen !== undefined && isCorrectOpt"
                    [class.bg-red-50]="chosen !== undefined && isPicked && !isCorrectOpt"
                    [class.dark:bg-red-950/30]="chosen !== undefined && isPicked && !isCorrectOpt"
                    [class.border-red-500]="chosen !== undefined && isPicked && !isCorrectOpt"
                    [class.opacity-70]="chosen !== undefined && !isPicked && !isCorrectOpt"
                  >
                    <span class="font-tech text-xs font-semibold mt-0.5 text-slate-500 dark:text-slate-400 shrink-0">
                      {{ optionLetter(oIdx) }}.
                    </span>
                    <span class="text-slate-800 dark:text-slate-200 leading-relaxed">
                      <app-rich-text [text]="opt" />
                    </span>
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
                    class="flex items-center gap-1.5 font-semibold text-xs mb-1"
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
                  <p class="text-slate-700 dark:text-slate-300 leading-relaxed">
                    <app-rich-text [text]="q.rationale" />
                  </p>
                </div>
              }
            </article>
          }

          @if (score().answered > 0) {
            <div class="flex items-center justify-between pt-2">
              <p class="text-xs text-slate-500 dark:text-slate-400 font-tech tabular-nums">
                Answered {{ score().answered }} of {{ questions().length }} · Accuracy {{ score().accuracy }}%
              </p>
              <button
                type="button"
                (click)="resetQuiz()"
                class="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">refresh</mat-icon>
                <span>Reset Chapter Quiz</span>
              </button>
            </div>
          }
        </div>
      } @else if (activeTab() === 'viva') {
        <div class="space-y-4">
          @for (v of vivaPrompts(); track v.id; let vIdx = $index) {
            @let open = isVivaExpanded(v.id);
            <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
              <button
                type="button"
                (click)="toggleViva(v.id)"
                [attr.aria-expanded]="open"
                class="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div>
                  <span class="text-xs text-slate-500 dark:text-slate-400">
                    Oral Interview Prompt {{ vIdx + 1 }} of {{ vivaPrompts().length }}
                  </span>
                    <h3 class="text-base font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                      <app-rich-text [text]="v.question" />
                    </h3>
                  </div>
                  <mat-icon class="text-slate-500 shrink-0">
                    {{ open ? 'expand_less' : 'expand_more' }}
                  </mat-icon>
                </button>

                @if (open) {
                  <div class="px-6 pb-5 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3">
                    <div>
                      <p class="text-xs font-semibold text-blue-700 dark:text-blue-400">
                        45-Second Model Spoken Answer
                      </p>
                      <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300 mt-1">
                        <app-rich-text [text]="v.modelAnswer" />
                      </p>
                    </div>
                    <div class="pt-3 border-t border-slate-100 dark:border-slate-800">
                      <p class="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Likely interviewer follow-up:
                        <span class="text-slate-800 dark:text-slate-200 font-normal">
                          <app-rich-text [text]="v.likelyFollowUp" />
                        </span>
                      </p>
                    </div>
                  </div>
                }
              </article>
            }
          </div>
        } @else {
          <!-- Rapid-Fire Interview Revision Flashcards -->
          <div class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span>Click any card to flip and test last-minute recall before your interview.</span>
              <span class="font-tech tabular-nums font-medium text-slate-700 dark:text-slate-300">
                {{ masteredCount() }} / {{ flashcards().length }} mastered
              </span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              @for (card of flashcards(); track card.id; let cIdx = $index) {
                @let flipped = isCardFlipped(card.id);
                @let mastered = isCardMastered(card.id);
                <article
                  class="rounded-xl border transition-colors bg-white dark:bg-slate-900 flex flex-col justify-between overflow-hidden"
                  [class.border-emerald-400]="mastered"
                  [class.dark:border-emerald-700]="mastered"
                  [class.border-slate-200]="!mastered"
                  [class.dark:border-slate-800]="!mastered"
                >
                  <button
                    type="button"
                    (click)="toggleFlip(card.id)"
                    [attr.aria-expanded]="flipped"
                    class="w-full text-left p-5 space-y-3 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
                  >
                    <div class="flex items-center justify-between gap-2 text-[11px] font-tech text-slate-500 dark:text-slate-400">
                      <span>Card 0{{ cIdx + 1 }}</span>
                      <span class="text-blue-700 dark:text-blue-400 font-sans font-medium">
                        {{ flipped ? 'Hide Answer' : 'Reveal Answer' }}
                      </span>
                    </div>

                    <h3 class="text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                      <app-rich-text [text]="card.front" />
                    </h3>

                    @if (flipped) {
                      <div class="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                        <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                          <app-rich-text [text]="card.back" />
                        </p>
                        <p class="text-xs text-blue-700 dark:text-blue-400">
                          Interview tip: <app-rich-text [text]="card.interviewTip" />
                        </p>
                      </div>
                    }
                  </button>

                <div class="px-5 py-2.5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/30 flex items-center justify-between">
                  <span class="text-[11px] text-slate-500 dark:text-slate-400">
                    {{ mastered ? 'Ready for interview' : 'Practice recall out loud' }}
                  </span>
                  <button
                    type="button"
                    (click)="toggleMastered(card.id)"
                    class="inline-flex items-center gap-1 text-xs font-medium transition-colors"
                    [class.text-emerald-700]="mastered"
                    [class.dark:text-emerald-400]="mastered"
                    [class.text-slate-600]="!mastered"
                    [class.dark:text-slate-300]="!mastered"
                  >
                    <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">
                      {{ mastered ? 'check_circle' : 'radio_button_unchecked' }}
                    </mat-icon>
                    <span>{{ mastered ? 'Got It' : 'Mark Got It' }}</span>
                  </button>
                </div>
              </article>
            }
          </div>
        </div>
      }
    </section>
  `,
})
export class ChapterQuiz {
  readonly questions = input.required<QuizQuestion[]>();
  readonly vivaPrompts = input.required<VivaPrompt[]>();
  readonly flashcards = input<FlashcardItem[]>([]);

  private readonly state = inject(StudyState);

  readonly activeTab = signal<'mcq' | 'viva' | 'flashcards'>('mcq');
  private readonly expandedVivaIds = signal<Set<string>>(new Set());
  private readonly flippedCardIds = signal<Set<string>>(new Set());
  private readonly masteredCardIds = signal<Set<string>>(new Set());

  readonly masteredCount = computed(() => {
    const mastered = this.masteredCardIds();
    return this.flashcards().filter((c) => mastered.has(c.id)).length;
  });

  readonly score = computed(() => {
    const map = this.state.quizAnswers();
    let answered = 0;
    let correct = 0;
    for (const q of this.questions()) {
      const pick = map[q.id];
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

  selectedAnswer(questionId: string): number | undefined {
    return this.state.quizAnswers()[questionId];
  }

  pickOption(questionId: string, optionIndex: number): void {
    this.state.recordQuizAnswer(questionId, optionIndex);
  }

  grade(q: QuizQuestion, idx: number) {
    return gradeQuizAnswer(q, idx);
  }

  resetQuiz(): void {
    this.state.resetChapterQuiz(this.questions().map((q) => q.id));
  }

  optionLetter(index: number): string {
    return String.fromCharCode(65 + index);
  }

  isVivaExpanded(id: string): boolean {
    return this.expandedVivaIds().has(id);
  }

  toggleViva(id: string): void {
    this.expandedVivaIds.update((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  isCardFlipped(id: string): boolean {
    return this.flippedCardIds().has(id);
  }

  toggleFlip(id: string): void {
    this.flippedCardIds.update((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  isCardMastered(id: string): boolean {
    return this.masteredCardIds().has(id);
  }

  toggleMastered(id: string): void {
    this.masteredCardIds.update((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }
}
