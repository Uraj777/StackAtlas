import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import {
  DSA_MUST_75,
  DsaProblem,
  DsaTier,
  PYTHON_DRILLS,
} from '../data/dsa-must75';
import { StudyState } from '../core/study-state';

@Component({
  selector: 'app-practice-hub',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="max-w-7xl mx-auto px-6 lg:px-8 py-10 lg:py-12 space-y-8">
      <!-- Editorial Header + Live Solved Counters -->
      <header class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div class="max-w-2xl space-y-2">
          <p class="text-xs font-medium text-blue-700 dark:text-blue-400">
            Daily Parallel Coding Engine · Must-75 DSA &amp; Python Drills
          </p>
          <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Tiered DSA &amp; Python Practice Hub
          </h1>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Knock out 2–3 problems daily alongside your core tracks—progressing from Tier 1
            Foundation (25) to Tier 2 Core Interview (25) and Tier 3 Stretch (25), plus 20
            high-trap Python coding drills.
          </p>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 font-tech tabular-nums shrink-0">
          <div>
            <p class="text-[11px] text-slate-500 dark:text-slate-400">Tier 1</p>
            <p class="text-xl font-semibold text-slate-900 dark:text-slate-100" data-testid="tier1-count">
              {{ tierSolvedCount('Tier 1') }} / 25
            </p>
          </div>
          <div>
            <p class="text-[11px] text-slate-500 dark:text-slate-400">Tier 2</p>
            <p class="text-xl font-semibold text-slate-900 dark:text-slate-100">
              {{ tierSolvedCount('Tier 2') }} / 25
            </p>
          </div>
          <div>
            <p class="text-[11px] text-slate-500 dark:text-slate-400">Tier 3</p>
            <p class="text-xl font-semibold text-slate-900 dark:text-slate-100">
              {{ tierSolvedCount('Tier 3') }} / 25
            </p>
          </div>
          <div>
            <p class="text-[11px] text-slate-500 dark:text-slate-400">Python Drills</p>
            <p class="text-xl font-semibold text-slate-900 dark:text-slate-100">
              {{ state.pythonDrillsSolvedCount() }} / {{ pythonDrills.length }}
            </p>
          </div>
        </div>
      </header>

      <!-- Workspace Mode Switcher + Filters -->
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          class="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/90 self-start"
          role="tablist"
          aria-label="Practice track mode"
        >
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="activeMode() === 'dsa'"
            (click)="activeMode.set('dsa')"
            class="px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
            [class.bg-white]="activeMode() === 'dsa'"
            [class.dark:bg-slate-900]="activeMode() === 'dsa'"
            [class.text-slate-900]="activeMode() === 'dsa'"
            [class.dark:text-slate-100]="activeMode() === 'dsa'"
            [class.shadow-sm]="activeMode() === 'dsa'"
            [class.text-slate-600]="activeMode() !== 'dsa'"
            [class.dark:text-slate-400]="activeMode() !== 'dsa'"
          >
            Must-75 DSA (75)
          </button>
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="activeMode() === 'python'"
            (click)="activeMode.set('python')"
            class="px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
            [class.bg-white]="activeMode() === 'python'"
            [class.dark:bg-slate-900]="activeMode() === 'python'"
            [class.text-slate-900]="activeMode() === 'python'"
            [class.dark:text-slate-100]="activeMode() === 'python'"
            [class.shadow-sm]="activeMode() === 'python'"
            [class.text-slate-600]="activeMode() !== 'python'"
            [class.dark:text-slate-400]="activeMode() !== 'python'"
          >
            Python Coding Drills (20)
          </button>
        </div>

        @if (activeMode() === 'dsa') {
          <div class="flex flex-wrap items-center gap-2.5">
            <div
              class="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-200/60 dark:bg-slate-800"
              role="tablist"
              aria-label="Filter DSA tier"
            >
              @for (tier of tierOptions; track tier) {
                <button
                  type="button"
                  role="tab"
                  [attr.aria-selected]="selectedTier() === tier"
                  (click)="onSelectTier(tier)"
                  class="px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0"
                  [class.bg-white]="selectedTier() === tier"
                  [class.dark:bg-slate-900]="selectedTier() === tier"
                  [class.text-slate-900]="selectedTier() === tier"
                  [class.dark:text-slate-100]="selectedTier() === tier"
                  [class.shadow-sm]="selectedTier() === tier"
                  [class.text-slate-600]="selectedTier() !== tier"
                  [class.dark:text-slate-400]="selectedTier() !== tier"
                >
                  {{ tier }}
                </button>
              }
            </div>

            <select
              aria-label="Filter by DSA pattern"
              [value]="selectedPattern()"
              (change)="onPatternChange($event)"
              class="px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
            >
              <option value="All">All Patterns</option>
              @for (pat of patterns; track pat) {
                <option [value]="pat">{{ pat }}</option>
              }
            </select>

            <input
              type="search"
              [value]="searchQuery()"
              (input)="onSearchInput($event)"
              placeholder="Search problem..."
              aria-label="Search DSA problem"
              class="px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 w-44"
            />
          </div>
        }
      </div>

      <!-- ===================== MUST-75 DSA SPLIT WORKBENCH ===================== -->
      @if (activeMode() === 'dsa') {
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <!-- Left Pane: Problem Selector List -->
          <aside
            class="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
            aria-label="DSA problem queue"
          >
            <div class="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-tech tabular-nums">
              <span>Showing {{ filteredProblems().length }} problems</span>
              <a routerLink="/paths" class="text-blue-700 dark:text-blue-400 hover:underline font-sans font-medium">
                7-Day Plan
              </a>
            </div>
            <div class="max-h-[680px] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80">
              @for (p of filteredProblems(); track p.id) {
                @let isSolved = state.isDsaSolved(p.id);
                @let isActive = activeProblem().id === p.id;
                <div
                  class="flex items-start gap-2.5 px-4 py-3 transition-colors"
                  [class.bg-blue-50/70]="isActive"
                  [class.dark:bg-blue-950/30]="isActive"
                  [class.hover:bg-slate-50]="!isActive"
                  [class.dark:hover:bg-slate-800/50]="!isActive"
                >
                  <button
                    type="button"
                    (click)="state.toggleDsaSolved(p.id)"
                    [attr.aria-label]="isSolved ? 'Mark ' + p.title + ' unsolved' : 'Mark ' + p.title + ' solved'"
                    class="mt-0.5 shrink-0 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    <mat-icon
                      class="!text-[18px] !w-[18px] !h-[18px]"
                      [class.text-emerald-600]="isSolved"
                      [class.dark:text-emerald-400]="isSolved"
                    >
                      {{ isSolved ? 'check_circle' : 'radio_button_unchecked' }}
                    </mat-icon>
                  </button>

                  <button
                    type="button"
                    (click)="selectProblem(p)"
                    class="flex-1 text-left min-w-0"
                  >
                    <p
                      class="text-sm font-medium leading-snug truncate"
                      [class.text-blue-800]="isActive"
                      [class.dark:text-blue-300]="isActive"
                      [class.text-slate-900]="!isActive"
                      [class.dark:text-slate-100]="!isActive"
                    >
                      <span class="font-tech text-xs text-slate-400 mr-1.5">{{ padNum(p.number) }}.</span>{{ p.title }}
                    </p>
                    <p class="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {{ p.tier }} · {{ p.pattern }} · {{ p.difficulty }}
                    </p>
                  </button>
                </div>
              } @empty {
                <div class="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
                  No problems match this filter.
                </div>
              }
            </div>
          </aside>

          <!-- Right Pane: Deep Problem Walkthrough & Sandbox -->
          @let cur = activeProblem();
          <section
            class="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 space-y-6"
            aria-label="Active DSA problem details"
          >
            <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
              <div class="space-y-1.5">
                <p class="text-xs font-tech tabular-nums text-slate-500 dark:text-slate-400">
                  Problem {{ padNum(cur.number) }} of 75 · {{ cur.tier }} · {{ cur.pattern }} · {{ cur.difficulty }}
                </p>
                <h2 class="text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  {{ cur.title }}
                </h2>
                <p class="text-xs font-tech text-blue-700 dark:text-blue-400">
                  Optimal Time: {{ cur.timeComplexity }} · Space: {{ cur.spaceComplexity }}
                </p>
              </div>

              <button
                type="button"
                (click)="state.toggleDsaSolved(cur.id)"
                class="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 self-start"
                [class.bg-emerald-600]="state.isDsaSolved(cur.id)"
                [class.border-emerald-600]="state.isDsaSolved(cur.id)"
                [class.text-white]="state.isDsaSolved(cur.id)"
                [class.border-slate-300]="!state.isDsaSolved(cur.id)"
                [class.dark:border-slate-700]="!state.isDsaSolved(cur.id)"
                [class.text-slate-800]="!state.isDsaSolved(cur.id)"
                [class.dark:text-slate-100]="!state.isDsaSolved(cur.id)"
              >
                <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">
                  {{ state.isDsaSolved(cur.id) ? 'check_circle' : 'check' }}
                </mat-icon>
                <span>{{ state.isDsaSolved(cur.id) ? 'Solved' : 'Mark Solved' }}</span>
              </button>
            </div>

            <!-- Problem Prompt -->
            <div class="space-y-2">
              <h3 class="text-xs font-semibold text-slate-500 dark:text-slate-400">Problem Statement</h3>
              <p class="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
                {{ cur.prompt }}
              </p>
            </div>

            <!-- Brute -> Optimal Insight & Dry Run -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                <h3 class="text-xs font-semibold text-blue-700 dark:text-blue-400">Brute to Optimal Insight</h3>
                <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {{ cur.keyInsight }}
                </p>
              </div>
              <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                <h3 class="text-xs font-semibold text-slate-700 dark:text-slate-300">Dry-Run Trace</h3>
                <p class="text-xs font-tech text-slate-700 dark:text-slate-300 leading-relaxed">
                  {{ cur.dryRun }}
                </p>
              </div>
            </div>

            <!-- Collapsible Optimal Python Solution -->
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <h3 class="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Interview-Ready Python Solution
                </h3>
                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    (click)="showSolution.set(!showSolution())"
                    class="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    <mat-icon class="!text-[15px] !w-[15px] !h-[15px]">
                      {{ showSolution() ? 'visibility_off' : 'visibility' }}
                    </mat-icon>
                    <span>{{ showSolution() ? 'Hide Code' : 'Reveal Solution' }}</span>
                  </button>
                  @if (showSolution()) {
                    <button
                      type="button"
                      (click)="copyText(cur.pythonSolution)"
                      class="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                    >
                      <mat-icon class="!text-[15px] !w-[15px] !h-[15px]">content_copy</mat-icon>
                      <span>{{ copiedFlag() ? 'Copied' : 'Copy' }}</span>
                    </button>
                  }
                </div>
              </div>

              @if (showSolution()) {
                <pre class="p-4 rounded-xl bg-slate-950 text-slate-100 text-xs font-tech overflow-x-auto leading-relaxed"><code>{{ cur.pythonSolution }}</code></pre>
              } @else {
                <div class="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400">
                  Try tracing the optimal algorithm on paper first, then click "Reveal Solution" to verify edge cases and syntax.
                </div>
              }
            </div>

            <!-- Interactive Live JS Scratchpad -->
            <div class="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 class="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Live Browser Scratchpad (JavaScript)
                  </h3>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400">
                    Test your dry-run logic right here—write a <code class="font-tech">return</code> statement and click Run.
                  </p>
                </div>
                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    (click)="resetScratchpad()"
                    class="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                  >
                    <mat-icon class="!text-[15px] !w-[15px] !h-[15px]">restart_alt</mat-icon>
                    <span>Reset</span>
                  </button>
                  <button
                    type="button"
                    (click)="runScratchpad()"
                    class="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 dark:hover:bg-blue-500 whitespace-nowrap shrink-0"
                  >
                    <mat-icon class="!text-[15px] !w-[15px] !h-[15px]">play_arrow</mat-icon>
                    <span>Run Code</span>
                  </button>
                </div>
              </div>

              <textarea
                [value]="scratchCode()"
                (input)="onScratchInput($event)"
                rows="6"
                spellcheck="false"
                aria-label="JavaScript scratchpad editor"
                class="w-full p-3.5 rounded-xl bg-slate-950 text-slate-100 font-tech text-xs leading-relaxed border border-slate-800 focus:outline-none focus:border-blue-500"
              ></textarea>

              @if (scratchOutput() !== null) {
                <div
                  class="px-4 py-3 rounded-lg border text-xs font-tech"
                  [class.bg-emerald-50]="!scratchError()"
                  [class.dark:bg-emerald-950/30]="!scratchError()"
                  [class.border-emerald-200]="!scratchError()"
                  [class.dark:border-emerald-900]="!scratchError()"
                  [class.text-emerald-900]="!scratchError()"
                  [class.dark:text-emerald-200]="!scratchError()"
                  [class.bg-red-50]="scratchError()"
                  [class.dark:bg-red-950/30]="scratchError()"
                  [class.border-red-200]="scratchError()"
                  [class.dark:border-red-900]="scratchError()"
                  [class.text-red-800]="scratchError()"
                  [class.dark:text-red-300]="scratchError()"
                  data-testid="scratch-output"
                >
                  <span class="font-semibold mr-2">{{ scratchError() ? 'Error:' : 'Output:' }}</span>{{ scratchOutput() }}
                </div>
              }
            </div>
          </section>
        </div>
      }

      <!-- ===================== PYTHON 20 CODING DRILLS ===================== -->
      @if (activeMode() === 'python') {
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5" data-testid="python-drills-grid">
          @for (drill of pythonDrills; track drill.id) {
            @let done = state.isPythonDrillSolved(drill.id);
            <article class="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between gap-4">
              <div class="space-y-3">
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <p class="text-xs font-tech tabular-nums text-slate-500 dark:text-slate-400">
                      Drill {{ padNum(drill.number) }} · {{ drill.category }} · {{ drill.difficulty }}
                    </p>
                    <h2 class="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100">
                      {{ drill.title }}
                    </h2>
                  </div>
                  <button
                    type="button"
                    (click)="state.togglePythonDrillSolved(drill.id)"
                    class="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0"
                    [class.bg-emerald-600]="done"
                    [class.border-emerald-600]="done"
                    [class.text-white]="done"
                    [class.border-slate-300]="!done"
                    [class.dark:border-slate-700]="!done"
                    [class.text-slate-700]="!done"
                    [class.dark:text-slate-200]="!done"
                  >
                    <mat-icon class="!text-[14px] !w-[14px] !h-[14px]">
                      {{ done ? 'check_circle' : 'radio_button_unchecked' }}
                    </mat-icon>
                    <span>{{ done ? 'Mastered' : 'Mark Done' }}</span>
                  </button>
                </div>

                <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {{ drill.prompt }}
                </p>

                <p class="text-xs text-amber-800 dark:text-amber-300 bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/60 px-3 py-2 rounded-lg">
                  <span class="font-semibold">Interview trap:</span> {{ drill.trapToAvoid }}
                </p>

                <pre class="p-3.5 rounded-lg bg-slate-950 text-slate-100 text-xs font-tech overflow-x-auto leading-relaxed"><code>{{ drill.solutionCode }}</code></pre>
              </div>

              <p class="text-xs font-tech text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                Expected: {{ drill.expectedOutput }}
              </p>
            </article>
          }
        </div>
      }
    </div>
  `,
})
export class PracticeHubPage {
  readonly state = inject(StudyState);
  readonly problems = DSA_MUST_75;
  readonly pythonDrills = PYTHON_DRILLS;

  readonly activeMode = signal<'dsa' | 'python'>('dsa');
  readonly tierOptions: ('All' | DsaTier)[] = ['All', 'Tier 1', 'Tier 2', 'Tier 3'];
  readonly selectedTier = signal<'All' | DsaTier>('All');
  readonly selectedPattern = signal<string>('All');
  readonly searchQuery = signal<string>('');

  readonly patterns = Array.from(new Set(DSA_MUST_75.map((p) => p.pattern))).sort();

  readonly activeProblem = signal<DsaProblem>(DSA_MUST_75[0]);
  readonly showSolution = signal<boolean>(true);
  readonly copiedFlag = signal<boolean>(false);

  readonly scratchCode = signal<string>(DSA_MUST_75[0].jsStarter ?? this.defaultStarter(DSA_MUST_75[0]));
  readonly scratchOutput = signal<string | null>(null);
  readonly scratchError = signal<boolean>(false);

  readonly filteredProblems = computed(() => {
    const tier = this.selectedTier();
    const pattern = this.selectedPattern();
    const q = this.searchQuery().trim().toLowerCase();

    return this.problems.filter((p) => {
      if (tier !== 'All' && p.tier !== tier) return false;
      if (pattern !== 'All' && p.pattern !== pattern) return false;
      if (q && !p.title.toLowerCase().includes(q) && !p.pattern.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  });

  tierSolvedCount(tier: DsaTier): number {
    const solved = this.state.dsaSolvedKeys();
    return this.problems.filter((p) => p.tier === tier && solved.has(p.id)).length;
  }

  onSelectTier(tier: 'All' | DsaTier): void {
    this.selectedTier.set(tier);
    const list = this.filteredProblems();
    if (list.length > 0 && !list.some((p) => p.id === this.activeProblem().id)) {
      this.selectProblem(list[0]);
    }
  }

  onPatternChange(event: Event): void {
    const el = event.target as HTMLSelectElement;
    this.selectedPattern.set(el.value);
    const list = this.filteredProblems();
    if (list.length > 0 && !list.some((p) => p.id === this.activeProblem().id)) {
      this.selectProblem(list[0]);
    }
  }

  onSearchInput(event: Event): void {
    const el = event.target as HTMLInputElement;
    this.searchQuery.set(el.value);
  }

  selectProblem(problem: DsaProblem): void {
    this.activeProblem.set(problem);
    this.scratchCode.set(problem.jsStarter ?? this.defaultStarter(problem));
    this.scratchOutput.set(null);
    this.scratchError.set(false);
    this.copiedFlag.set(false);
  }

  onScratchInput(event: Event): void {
    const el = event.target as HTMLTextAreaElement;
    this.scratchCode.set(el.value);
  }

  resetScratchpad(): void {
    const cur = this.activeProblem();
    this.scratchCode.set(cur.jsStarter ?? this.defaultStarter(cur));
    this.scratchOutput.set(null);
    this.scratchError.set(false);
  }

  runScratchpad(): void {
    try {
      const fn = new Function(this.scratchCode());
      const result = fn();
      this.scratchError.set(false);
      this.scratchOutput.set(
        result === undefined ? 'Executed (no return value)' : JSON.stringify(result),
      );
    } catch (err) {
      this.scratchError.set(true);
      this.scratchOutput.set(err instanceof Error ? err.message : String(err));
    }
  }

  copyText(text: string): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => undefined);
      this.copiedFlag.set(true);
      setTimeout(() => this.copiedFlag.set(false), 1600);
    }
  }

  padNum(n: number): string {
    return String(n).padStart(2, '0');
  }

  private defaultStarter(problem: DsaProblem): string {
    return `// Quick JS dry-run for #${problem.number}: ${problem.title}\n// Write your helper and return a sample test output:\nreturn "${problem.title} ready";`;
  }
}
