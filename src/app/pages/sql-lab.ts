import {
  ChangeDetectionStrategy,
  Component,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import type { SqlJsStatic } from 'sql.js';
import {
  SqlChallenge,
  SqlChallengeTier,
  SqlExecutionResult,
  SqlVerificationResult,
} from '../core/models';
import { StudyState } from '../core/study-state';
import {
  SQL_LAB_CHALLENGES,
  SQL_LAB_TABLE_PREVIEWS,
} from '../data/sql-lab-challenges';
import {
  executeSqlOnFreshDb,
  verifyChallengeSql,
} from '../core/sql-lab-engine';

const TIER_FILTERS: ('All' | SqlChallengeTier)[] = [
  'All',
  'Tier 1 · Filtering & NULLs',
  'Tier 2 · JOINs & Anti-Joins',
  'Tier 3 · Subqueries & Sets',
  'Tier 4 · Window Functions',
  'Tier 5 · Analytics & StoreBook',
];

@Component({
  selector: 'app-sql-lab',
  imports: [RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <!-- Editorial Header Band -->
      <section class="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div class="space-y-2 max-w-3xl">
          <div class="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span class="uppercase tracking-[0.14em] font-semibold text-blue-700 dark:text-blue-400">
              Interactive MySQL Interview Sandbox
            </span>
            <span>·</span>
            <span>In-Browser SQL Engine</span>
            <span>·</span>
            <span>4 Live Tables</span>
          </div>
          <h1 class="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">
            25 Most-Asked MySQL Interview Queries
          </h1>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Write real SQL, run queries instantly in your browser, and get automated grading against interview reference outputs. Every run executes on a fresh seeded dataset—experiment freely without breaking anything.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <!-- Solved Counter -->
          <div class="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div class="text-[11px] uppercase tracking-wider font-medium text-slate-500 dark:text-slate-400">
              Verified Solved
            </div>
            <div class="mt-0.5 flex items-baseline gap-2">
              <span class="text-xl font-semibold tabular-nums text-slate-950 dark:text-white">
                {{ state.sqlSolvedCount() }} / {{ totalChallenges }}
              </span>
              <span class="text-xs font-medium tabular-nums text-emerald-700 dark:text-emerald-400">
                {{ solvedPercent() }}%
              </span>
            </div>
          </div>

          <a
            routerLink="/book/system-design/mysql-internals-indexing-tuning"
            class="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">menu_book</mat-icon>
            <span>MySQL Internals Chapter</span>
          </a>

          <button
            type="button"
            (click)="state.toggleDarkMode()"
            [attr.aria-label]="state.darkMode() ? 'Switch to light mode' : 'Switch to dark mode'"
            class="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">
              {{ state.darkMode() ? 'light_mode' : 'dark_mode' }}
            </mat-icon>
            <span>{{ state.darkMode() ? 'Light' : 'Dark' }}</span>
          </button>
        </div>
      </section>

      <!-- Progress Hairline + Tier Filter Strip -->
      <section class="space-y-4">
        <div class="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            class="h-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
            [style.width.%]="solvedPercent()"
          ></div>
        </div>

        <div class="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter SQL challenges by tier">
          @for (tier of tierFilters; track tier) {
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="selectedTier() === tier"
              (click)="selectTier(tier)"
              class="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border"
              [class]="
                selectedTier() === tier
                  ? 'bg-slate-900 dark:bg-blue-600 text-white border-slate-900 dark:border-blue-600'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600'
              "
            >
              {{ shortTierLabel(tier) }}
            </button>
          }
        </div>
      </section>

      <!-- Two-Zone Interactive Sandbox -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <!-- LEFT ZONE (4 Cols): Challenge Navigator & Live Schema Inspector -->
        <aside class="lg:col-span-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
          <!-- Left Panel Switcher -->
          <div class="grid grid-cols-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
            <button
              type="button"
              (click)="leftTab.set('challenges')"
              class="flex items-center justify-center gap-1.5 py-3 text-xs font-semibold border-b-2 transition-colors"
              [class]="
                leftTab() === 'challenges'
                  ? 'border-blue-700 dark:border-blue-400 text-slate-950 dark:text-white bg-white dark:bg-slate-900'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              "
            >
              <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">format_list_numbered</mat-icon>
              <span>Challenges ({{ filteredChallenges().length }})</span>
            </button>
            <button
              type="button"
              (click)="leftTab.set('schema')"
              class="flex items-center justify-center gap-1.5 py-3 text-xs font-semibold border-b-2 transition-colors"
              [class]="
                leftTab() === 'schema'
                  ? 'border-blue-700 dark:border-blue-400 text-slate-950 dark:text-white bg-white dark:bg-slate-900'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              "
            >
              <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">table_chart</mat-icon>
              <span>Schema (4 Tables)</span>
            </button>
          </div>

          @if (leftTab() === 'challenges') {
            <div class="divide-y divide-slate-100 dark:divide-slate-800/80 max-h-[680px] overflow-y-auto">
              @for (item of filteredChallenges(); track item.id) {
                <button
                  type="button"
                  (click)="selectChallenge(item)"
                  class="w-full text-left px-4 py-3.5 transition-colors flex items-start gap-3"
                  [class]="
                    activeChallenge().id === item.id
                      ? 'bg-blue-50/80 dark:bg-blue-950/40'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  "
                >
                  <span
                    class="mt-0.5 text-xs font-mono font-semibold tabular-nums shrink-0"
                    [class]="
                      activeChallenge().id === item.id
                        ? 'text-blue-700 dark:text-blue-400'
                        : 'text-slate-400 dark:text-slate-500'
                    "
                  >
                    #{{ item.number }}
                  </span>
                  <div class="min-w-0 flex-1">
                    <div class="text-sm font-medium text-slate-900 dark:text-slate-100 leading-snug">
                      {{ item.title }}
                    </div>
                    <div class="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      <span
                        class="font-semibold"
                        [class]="difficultyTextClass(item.difficulty)"
                      >
                        {{ item.difficulty }}
                      </span>
                      <span>·</span>
                      <span class="truncate">{{ item.companySignal }}</span>
                    </div>
                  </div>
                  @if (state.isSqlSolved(item.id)) {
                    <mat-icon
                      class="!text-[18px] !w-[18px] !h-[18px] text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                      aria-label="Solved"
                    >
                      check_circle
                    </mat-icon>
                  } @else {
                    <mat-icon
                      class="!text-[18px] !w-[18px] !h-[18px] text-slate-300 dark:text-slate-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      radio_button_unchecked
                    </mat-icon>
                  }
                </button>
              }
            </div>
          } @else {
            <div class="p-4 space-y-4 max-h-[680px] overflow-y-auto">
              <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Click <strong>Preview Table</strong> on any schema below to run <code class="font-mono text-[11px] text-slate-800 dark:text-slate-200">SELECT *</code> and inspect every row live.
              </p>
              @for (tbl of tablePreviews; track tbl.name) {
                <div class="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-2.5 bg-slate-50/50 dark:bg-slate-950/40">
                  <div class="flex items-center justify-between gap-2">
                    <div class="font-mono text-sm font-semibold text-slate-900 dark:text-white">
                      {{ tbl.name }}
                    </div>
                    <button
                      type="button"
                      (click)="previewTable(tbl.name)"
                      [disabled]="engineStatus() !== 'ready'"
                      class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-600 dark:hover:border-blue-400 transition-colors disabled:opacity-50"
                    >
                      <mat-icon class="!text-[14px] !w-[14px] !h-[14px]">play_arrow</mat-icon>
                      <span>Preview Table</span>
                    </button>
                  </div>
                  <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {{ tbl.description }}
                  </p>
                  <div class="space-y-1 pt-1 border-t border-slate-200/80 dark:border-slate-800">
                    @for (col of tbl.columns; track col.name) {
                      <div class="flex items-center justify-between gap-2 text-[11px] font-mono">
                        <span class="text-slate-800 dark:text-slate-200 font-medium">{{ col.name }}</span>
                        <span class="text-slate-500 dark:text-slate-400">
                          {{ col.type }}@if (col.keyNote) { · {{ col.keyNote }} }
                        </span>
                      </div>
                    }
                  </div>
                </div>
              }
            </div>
          }
        </aside>

        <!-- RIGHT ZONE (8 Cols): Active Problem, Live SQL Editor & Output Grid -->
        <div class="lg:col-span-8 space-y-5">
          <!-- Problem Brief Card -->
          <article class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span class="font-mono font-semibold text-blue-700 dark:text-blue-400">
                    Query #{{ activeChallenge().number }}
                  </span>
                  <span>·</span>
                  <span>{{ activeChallenge().tier }}</span>
                  <span>·</span>
                  <span class="font-semibold" [class]="difficultyTextClass(activeChallenge().difficulty)">
                    {{ activeChallenge().difficulty }}
                  </span>
                </div>
                <h2 class="font-editorial text-2xl font-semibold text-slate-950 dark:text-white">
                  {{ activeChallenge().title }}
                </h2>
              </div>

              <div class="flex items-center gap-2">
                <button
                  type="button"
                  (click)="stepChallenge(-1)"
                  [disabled]="activeChallengeIndex() <= 0"
                  aria-label="Previous challenge"
                  class="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
                >
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">chevron_left</mat-icon>
                </button>
                <button
                  type="button"
                  (click)="stepChallenge(1)"
                  [disabled]="activeChallengeIndex() >= allChallenges.length - 1"
                  aria-label="Next challenge"
                  class="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
                >
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">chevron_right</mat-icon>
                </button>
              </div>
            </div>

            <p class="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
              {{ activeChallenge().prompt }}
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div class="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 p-3.5">
                <div class="text-[11px] uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
                  Why Interviewers Ask This
                </div>
                <p class="mt-1 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {{ activeChallenge().whyInterviewersAsk }}
                </p>
              </div>

              <div class="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 p-3.5">
                <div class="text-[11px] uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
                  Expected Output Columns {{ activeChallenge().orderMatters ? '(Order Checked)' : '(Any Row Order)' }}
                </div>
                <div class="mt-1.5 flex flex-wrap gap-1.5 font-mono text-xs text-slate-800 dark:text-slate-200">
                  @for (col of activeChallenge().expectedColumns; track col) {
                    <code class="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                      {{ col }}
                    </code>
                  }
                </div>
              </div>
            </div>
          </article>

          <!-- SQL Editor Workspace -->
          <section class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div class="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
              <div class="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <mat-icon class="!text-[16px] !w-[16px] !h-[16px] text-blue-700 dark:text-blue-400">code</mat-icon>
                <span>SQL Editor</span>
                <span class="hidden sm:inline font-normal text-slate-400 dark:text-slate-500">
                  · Press Ctrl+Enter to Run
                </span>
              </div>

              <div class="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  (click)="leftTab.set(leftTab() === 'schema' ? 'challenges' : 'schema')"
                  class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
                >
                  <mat-icon class="!text-[15px] !w-[15px] !h-[15px]">schema</mat-icon>
                  <span>{{ leftTab() === 'schema' ? 'Show List' : 'Inspect Schema' }}</span>
                </button>
                <button
                  type="button"
                  (click)="showHint.set(!showHint())"
                  class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
                >
                  <mat-icon class="!text-[15px] !w-[15px] !h-[15px]">lightbulb</mat-icon>
                  <span>{{ showHint() ? 'Hide Hint' : 'Hint' }}</span>
                </button>
                <button
                  type="button"
                  (click)="showSolution.set(!showSolution())"
                  class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
                >
                  <mat-icon class="!text-[15px] !w-[15px] !h-[15px]">visibility</mat-icon>
                  <span>{{ showSolution() ? 'Hide Solution' : 'Solution' }}</span>
                </button>
                <button
                  type="button"
                  (click)="resetEditor()"
                  class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
                >
                  <mat-icon class="!text-[15px] !w-[15px] !h-[15px]">restart_alt</mat-icon>
                  <span>Reset</span>
                </button>
              </div>
            </div>

            <div class="p-4 bg-[#0F172A] text-slate-100">
              <label class="sr-only" for="sql-editor-textarea">Write your SQL query</label>
              <textarea
                id="sql-editor-textarea"
                rows="8"
                spellcheck="false"
                [value]="editorSql()"
                (input)="onSqlInput($event)"
                (keydown)="onEditorKeydown($event)"
                placeholder="SELECT ... FROM employees ..."
                class="w-full bg-transparent text-slate-100 placeholder-slate-500 font-mono text-sm leading-6 focus:outline-none resize-y"
              ></textarea>
            </div>

            <!-- Action Bar -->
            <div class="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
              <div class="text-xs text-slate-500 dark:text-slate-400">
                @if (engineStatus() === 'loading') {
                  <span>Loading in-browser SQL engine…</span>
                } @else if (engineStatus() === 'error') {
                  <span class="text-rose-600 dark:text-rose-400">{{ engineError() }}</span>
                } @else {
                  <span>Supports CTEs, Window Functions, INTERSECT, COALESCE, DATEDIFF, YEAR, MONTH</span>
                }
              </div>

              <div class="flex items-center gap-2.5">
                <button
                  type="button"
                  (click)="runQueryOnly()"
                  [disabled]="engineStatus() !== 'ready'"
                  class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors disabled:opacity-50"
                >
                  <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">play_arrow</mat-icon>
                  <span>Run Query</span>
                </button>
                <button
                  type="button"
                  (click)="gradeCurrentQuery()"
                  [disabled]="engineStatus() !== 'ready'"
                  class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 dark:bg-blue-600 text-white text-xs font-semibold hover:bg-slate-800 dark:hover:bg-blue-500 transition-colors disabled:opacity-50"
                >
                  <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">verified</mat-icon>
                  <span>Check &amp; Grade</span>
                </button>
              </div>
            </div>
          </section>

          <!-- Optional Hint Panel -->
          @if (showHint()) {
            <div class="rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/70 dark:bg-amber-950/30 p-4 flex items-start gap-3">
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-amber-700 dark:text-amber-400 shrink-0 mt-0.5">
                tips_and_updates
              </mat-icon>
              <div class="space-y-1 text-xs sm:text-sm">
                <div class="font-semibold text-amber-900 dark:text-amber-200">Interview Hint</div>
                <p class="text-amber-900/90 dark:text-amber-100/90 leading-relaxed">
                  {{ activeChallenge().hint }}
                </p>
              </div>
            </div>
          }

          <!-- Optional Reference Solution & Walkthrough -->
          @if (showSolution()) {
            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
              <div class="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
                <span class="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  Reference Interview Solution &amp; Explanation
                </span>
                <button
                  type="button"
                  (click)="loadSolutionIntoEditor()"
                  class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 dark:hover:bg-blue-500 transition-colors"
                >
                  <mat-icon class="!text-[14px] !w-[14px] !h-[14px]">download_done</mat-icon>
                  <span>Load &amp; Run</span>
                </button>
              </div>
              <pre class="p-4 bg-[#0F172A] text-slate-100 font-mono text-xs sm:text-sm leading-6 overflow-x-auto"><code>{{ activeChallenge().solutionSql }}</code></pre>
              <div class="p-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed border-t border-slate-200 dark:border-slate-800">
                <strong class="text-slate-900 dark:text-white">Why this works: </strong>
                {{ activeChallenge().explanation }}
              </div>
            </div>
          }

          <!-- Dual-Coded Verification Status Banner -->
          @if (verification(); as v) {
            <div
              role="status"
              class="rounded-xl border p-4 flex items-start gap-3"
              [class]="
                v.passed
                  ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100'
                  : 'border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100'
              "
            >
              <mat-icon
                class="!text-[20px] !w-[20px] !h-[20px] shrink-0 mt-0.5"
                [class]="v.passed ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'"
              >
                {{ v.passed ? 'check_circle' : 'error_outline' }}
              </mat-icon>
              <div class="flex-1 space-y-1">
                <div class="text-xs uppercase tracking-wider font-bold">
                  {{ v.passed ? 'PASSED · VERIFIED' : 'NOT QUITE · CHECK OUTPUT' }}
                </div>
                <p class="text-sm leading-relaxed">{{ v.message }}</p>
              </div>
              @if (v.passed && activeChallengeIndex() < allChallenges.length - 1) {
                <button
                  type="button"
                  (click)="stepChallenge(1)"
                  class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors shrink-0"
                >
                  <span>Next Query</span>
                  <mat-icon class="!text-[15px] !w-[15px] !h-[15px]">arrow_forward</mat-icon>
                </button>
              }
            </div>
          }

          <!-- Live Query Output Grid -->
          @if (execution(); as res) {
            <section class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div class="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
                <span class="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  {{ lastRunLabel() }}
                </span>
                <div class="flex items-center gap-3 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  <span>{{ res.rowCount }} row{{ res.rowCount === 1 ? '' : 's' }}</span>
                  <span>·</span>
                  <span>{{ res.durationMs }} ms</span>
                </div>
              </div>

              @if (res.error) {
                <div class="p-4 text-xs sm:text-sm font-mono text-rose-700 dark:text-rose-300 bg-rose-50/60 dark:bg-rose-950/20">
                  {{ res.error }}
                </div>
              } @else if (res.columns.length === 0) {
                <div class="p-6 text-sm text-slate-500 dark:text-slate-400 text-center">
                  Query executed cleanly with 0 rows returned.
                </div>
              } @else {
                <div class="overflow-x-auto max-h-[360px]">
                  <table class="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead class="sticky top-0 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-mono text-xs">
                      <tr>
                        @for (col of res.columns; track $index) {
                          <th class="px-3.5 py-2.5 font-semibold border-b border-slate-200 dark:border-slate-700 whitespace-nowrap">
                            {{ col }}
                          </th>
                        }
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
                      @for (row of res.rows; track $index) {
                        <tr class="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                          @for (cell of row; track $index) {
                            <td class="px-3.5 py-2 whitespace-nowrap font-mono text-xs">
                              @if (cell === null) {
                                <span class="italic text-slate-400 dark:text-slate-500">NULL</span>
                              } @else {
                                <span class="text-slate-800 dark:text-slate-200">{{ cell }}</span>
                              }
                            </td>
                          }
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              }
            </section>
          }

          <!-- Expected Output Preview on Mismatch -->
          @if (verification()?.expectedPreview; as preview) {
            @if (!verification()?.passed && preview.columns.length > 0) {
              <section class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
                <div class="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Expected Output Preview (first {{ preview.rows.length }} rows)
                </div>
                <div class="overflow-x-auto">
                  <table class="w-full text-left border-collapse text-xs">
                    <thead class="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono">
                      <tr>
                        @for (col of preview.columns; track $index) {
                          <th class="px-3.5 py-2 font-semibold border-b border-slate-200 dark:border-slate-700 whitespace-nowrap">
                            {{ col }}
                          </th>
                        }
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums font-mono">
                      @for (row of preview.rows; track $index) {
                        <tr>
                          @for (cell of row; track $index) {
                            <td class="px-3.5 py-2 whitespace-nowrap">
                              @if (cell === null) {
                                <span class="italic text-slate-400">NULL</span>
                              } @else {
                                <span class="text-slate-700 dark:text-slate-300">{{ cell }}</span>
                              }
                            </td>
                          }
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              </section>
            }
          }
        </div>
      </section>
    </main>
  `,
})
export class SqlLabPage {
  protected readonly state = inject(StudyState);
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly allChallenges = SQL_LAB_CHALLENGES;
  protected readonly totalChallenges = SQL_LAB_CHALLENGES.length;
  protected readonly tablePreviews = SQL_LAB_TABLE_PREVIEWS;
  protected readonly tierFilters = TIER_FILTERS;

  protected readonly selectedTier = signal<'All' | SqlChallengeTier>('All');
  protected readonly leftTab = signal<'challenges' | 'schema'>('challenges');
  protected readonly activeChallenge = signal<SqlChallenge>(SQL_LAB_CHALLENGES[0]);
  protected readonly editorSql = signal<string>(SQL_LAB_CHALLENGES[0].starterSql);

  protected readonly showHint = signal(false);
  protected readonly showSolution = signal(false);

  protected readonly engineStatus = signal<'loading' | 'ready' | 'error'>('loading');
  protected readonly engineError = signal<string | null>(null);
  private readonly sqlEngine = signal<SqlJsStatic | null>(null);

  protected readonly execution = signal<SqlExecutionResult | null>(null);
  protected readonly verification = signal<SqlVerificationResult | null>(null);
  protected readonly lastRunLabel = signal<string>('Query Results');

  protected readonly filteredChallenges = computed(() => {
    const tier = this.selectedTier();
    if (tier === 'All') return this.allChallenges;
    return this.allChallenges.filter((c) => c.tier === tier);
  });

  protected readonly activeChallengeIndex = computed(() =>
    this.allChallenges.findIndex((c) => c.id === this.activeChallenge().id)
  );

  protected readonly solvedPercent = computed(() =>
    Math.round((this.state.sqlSolvedCount() / this.totalChallenges) * 100)
  );

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      void this.initSqlEngine();
    }

    // Keep editor synced when active challenge changes via code
    effect(() => {
      const active = this.activeChallenge();
      this.editorSql.set(active.starterSql);
      this.showHint.set(false);
      this.showSolution.set(false);
      this.execution.set(null);
      this.verification.set(null);
    });
  }

  private async initSqlEngine(): Promise<void> {
    try {
      const mod = await import('sql.js');
      const initSqlJs = mod.default ?? (mod as unknown as (cfg: unknown) => Promise<SqlJsStatic>);
      const SQL = await initSqlJs({
        locateFile: () => new URL('sql-wasm.wasm', document.baseURI).href,
      });
      this.sqlEngine.set(SQL);
      this.engineStatus.set('ready');
    } catch (err) {
      this.engineStatus.set('error');
      this.engineError.set(
        err instanceof Error ? `Failed to load SQL WASM engine: ${err.message}` : 'Failed to load SQL WASM engine.'
      );
    }
  }

  protected shortTierLabel(tier: 'All' | SqlChallengeTier): string {
    if (tier === 'All') return `All (${this.totalChallenges})`;
    return tier;
  }

  protected difficultyTextClass(difficulty: 'Easy' | 'Medium' | 'Hard'): string {
    if (difficulty === 'Easy') return 'text-emerald-700 dark:text-emerald-400';
    if (difficulty === 'Medium') return 'text-amber-700 dark:text-amber-400';
    return 'text-rose-700 dark:text-rose-400';
  }

  protected selectTier(tier: 'All' | SqlChallengeTier): void {
    this.selectedTier.set(tier);
    const list = this.filteredChallenges();
    if (list.length > 0 && !list.some((c) => c.id === this.activeChallenge().id)) {
      this.activeChallenge.set(list[0]);
    }
  }

  protected selectChallenge(challenge: SqlChallenge): void {
    this.activeChallenge.set(challenge);
  }

  protected stepChallenge(delta: number): void {
    const nextIdx = this.activeChallengeIndex() + delta;
    if (nextIdx >= 0 && nextIdx < this.allChallenges.length) {
      this.activeChallenge.set(this.allChallenges[nextIdx]);
    }
  }

  protected onSqlInput(event: Event): void {
    const target = event.target as HTMLTextAreaElement;
    this.editorSql.set(target.value);
  }

  protected onEditorKeydown(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      this.runQueryOnly();
    }
  }

  protected resetEditor(): void {
    this.editorSql.set(this.activeChallenge().starterSql);
    this.execution.set(null);
    this.verification.set(null);
  }

  protected runQueryOnly(): void {
    const SQL = this.sqlEngine();
    if (!SQL) return;
    this.verification.set(null);
    this.lastRunLabel.set(`Query Results · #${this.activeChallenge().number}`);
    this.execution.set(executeSqlOnFreshDb(SQL, this.editorSql()));
  }

  protected gradeCurrentQuery(): void {
    const SQL = this.sqlEngine();
    if (!SQL) return;
    const challenge = this.activeChallenge();
    const { execution, verification } = verifyChallengeSql(SQL, challenge, this.editorSql());
    this.lastRunLabel.set(`Graded Output · #${challenge.number}`);
    this.execution.set(execution);
    this.verification.set(verification);
    if (verification.passed) {
      this.state.markSqlSolved(challenge.id);
    }
  }

  protected loadSolutionIntoEditor(): void {
    const challenge = this.activeChallenge();
    this.editorSql.set(challenge.solutionSql);
    if (this.sqlEngine()) {
      this.gradeCurrentQuery();
    }
  }

  protected previewTable(tableName: string): void {
    const SQL = this.sqlEngine();
    if (!SQL) return;
    this.verification.set(null);
    this.lastRunLabel.set(`Table Preview · ${tableName}`);
    this.execution.set(executeSqlOnFreshDb(SQL, `SELECT * FROM ${tableName} LIMIT 25;`));
  }
}
