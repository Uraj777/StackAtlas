import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { DOMAIN_BOOKS, FOUNDATION_7DAY_PLAN } from '../data/study-catalog';
import { TrackGroup } from '../core/models';
import { filterDomains } from '../core/study-engine';
import { StudyState } from '../core/study-state';
import { DomainCover } from '../components/domain-cover';

interface TrackFilterOption {
  id: TrackGroup | 'backend-tracks' | 'All';
  label: string;
}

@Component({
  selector: 'app-library',
  imports: [RouterLink, MatIconModule, DomainCover],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="max-w-7xl mx-auto px-6 lg:px-8 py-10 lg:py-14 space-y-12">
      <!-- Editorial Split Hero -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div class="lg:col-span-6 flex flex-col justify-between py-2">
          <div>
            <p class="text-xs font-medium text-blue-700 dark:text-blue-400">
              Parallel Multi-Track Placement Compendium · 7-Day Foundation + Specialized Stacks
            </p>
            <h1
              class="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.12]"
            >
              Learn any CS tech stack deeply before your interview.
            </h1>
            <p class="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl">
              Master the 7-day CSE Foundation (Python, SQL, DBMS, OS, Networks, JS/React/Node) side
              by side with Python &amp; Java Backend Branches, Specialized Stacks, and daily Tier-1
              DSA—each with live architecture labs, worked problems, mini-projects, and checkpoints.
            </p>
          </div>

          <div class="mt-8 flex flex-wrap items-center gap-4">
            <a [routerLink]="['/book', 'foundation-python-oop', 'python-first-program']" class="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl bg-blue-700 text-white hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2">Start from the basics</a>
            <a
              [routerLink]="resumeRoute()"
              class="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-xl bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">menu_book</mat-icon>
              <span>{{ state.lastVisited() ? 'Resume Handbook' : 'Start Day 1 Foundation' }}</span>
            </a>

            <a
              routerLink="/paths"
              class="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">calendar_view_week</mat-icon>
              <span>Open 7-Day Parallel Planner</span>
            </a>
          </div>
        </div>

        <!-- Hero Visual Plate -->
        <div class="lg:col-span-6">
          <div
            class="h-full min-h-[260px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900"
          >
            @if (!heroImageFailed()) {
              <img
                src="/src/assets/images/hero_knowledge_atlas_1797277884727.jpg"
                alt="Open technical engineering handbook with layered schematic blueprints on a drafting desk"
                referrerpolicy="no-referrer"
                (error)="heroImageFailed.set(true)"
                class="w-full h-full object-cover"
              />
            } @else {
              <div class="w-full h-full flex items-center justify-center p-10 text-slate-500 text-sm">
                StackAtlas Visual Compendium
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Full-Width 4-Column Summary Strip -->
      <section
        class="grid grid-cols-2 lg:grid-cols-4 gap-6 py-6 border-y border-slate-200 dark:border-slate-800"
        aria-label="Library overview metrics"
      >
        <div>
          <p class="text-xs text-slate-500 dark:text-slate-400">Domain Handbooks</p>
          <p class="text-2xl font-semibold font-tech tabular-nums text-slate-900 dark:text-slate-100 mt-1">
            {{ stats().totalDomains }} Volumes
          </p>
        </div>
        <div>
          <p class="text-xs text-slate-500 dark:text-slate-400">Chapters Completed</p>
          <p class="text-2xl font-semibold font-tech tabular-nums text-slate-900 dark:text-slate-100 mt-1">
            {{ stats().completedChapters }} / {{ stats().totalChapters }}
          </p>
        </div>
        <div>
          <p class="text-xs text-slate-500 dark:text-slate-400">Interview Checkpoints</p>
          <p class="text-2xl font-semibold font-tech tabular-nums text-slate-900 dark:text-slate-100 mt-1">
            {{ stats().totalQuestions }} Questions
          </p>
        </div>
        <div>
          <p class="text-xs text-slate-500 dark:text-slate-400">Must-75 DSA Solved</p>
          <p class="text-2xl font-semibold font-tech tabular-nums text-slate-900 dark:text-slate-100 mt-1">
            {{ state.dsaSolvedCount() }} / 75 Solved
          </p>
        </div>
      </section>

      <!-- Compact Parallel Placement Workbench Strip -->
      <section
        class="p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
        aria-label="Placement workbench quick access"
      >
        <div class="space-y-1.5">
          <div class="flex flex-wrap items-center gap-2 text-xs font-tech tabular-nums text-blue-700 dark:text-blue-400">
            <span>{{ foundationCheckedCount() }}/{{ totalFoundationSessions }} Foundation sessions</span>
            <span aria-hidden="true">·</span>
            <span>{{ state.sqlSolvedCount() }}/25 SQL queries</span>
            <span aria-hidden="true">·</span>
            <span>{{ state.mockCompletedCount() }}/4 Timed mocks</span>
          </div>
          <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Pair Core Foundation + any Specialized Stack with Must-75 DSA, Live SQL &amp; Timed Mocks
          </h2>
          <p class="text-sm text-slate-600 dark:text-slate-300">
            Drill Tier 1–3 DSA patterns with a Python test bench, practise 25 SQL challenges in the browser, and
            rehearse timed placement exams alongside your TerraVault &amp; myMentor resume defense.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2.5 shrink-0 self-start lg:self-center">
          <a
            routerLink="/practice"
            class="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
          >
            <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">code</mat-icon>
            <span>Must-75 DSA</span>
          </a>
          <a
            routerLink="/sql-lab"
            class="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:bg-slate-900 hover:text-white dark:hover:bg-blue-600 dark:hover:border-blue-600 transition-colors whitespace-nowrap shrink-0"
          >
            <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">terminal</mat-icon>
            <span>SQL Lab</span>
          </a>
          <a
            routerLink="/mocks"
            class="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:bg-slate-900 hover:text-white dark:hover:bg-blue-600 dark:hover:border-blue-600 transition-colors whitespace-nowrap shrink-0"
          >
            <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">timer</mat-icon>
            <span>Mocks &amp; Resume</span>
          </a>
        </div>
      </section>

      <!-- Multi-Track Shelf Filter & Search Toolbar -->
      <section class="space-y-6" aria-label="Domain catalog">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <!-- Segmented Track Tabs -->
          <div
            class="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/90 self-start"
            role="tablist"
            aria-label="Filter handbooks by curriculum track"
          >
            @for (tab of trackFilters; track tab.id) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="selectedTrack() === tab.id"
                (click)="selectedTrack.set(tab.id)"
                class="px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600"
                [class.bg-white]="selectedTrack() === tab.id"
                [class.dark:bg-slate-900]="selectedTrack() === tab.id"
                [class.text-slate-900]="selectedTrack() === tab.id"
                [class.dark:text-slate-100]="selectedTrack() === tab.id"
                [class.shadow-sm]="selectedTrack() === tab.id"
                [class.text-slate-600]="selectedTrack() !== tab.id"
                [class.dark:text-slate-400]="selectedTrack() !== tab.id"
              >
                {{ tab.label }}
              </button>
            }
          </div>

          <!-- Search + Reading Theme Switch -->
          <div class="flex items-center gap-3 w-full lg:w-auto">
            <div class="relative flex-1 lg:w-80">
              <label for="library-search" class="sr-only">
                Search domains, topics, or interview keywords
              </label>
              <mat-icon
                class="!text-[18px] !w-[18px] !h-[18px] text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              >
                search
              </mat-icon>
              <input
                id="library-search"
                type="search"
                [value]="searchQuery()"
                (input)="onSearchInput($event)"
                placeholder="Search Docker, FastAPI, InnoDB, ServiceNow..."
                class="w-full pl-10 pr-9 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 dark:focus:border-blue-400"
              />
              @if (searchQuery()) {
                <button
                  type="button"
                  (click)="clearSearch()"
                  aria-label="Clear search query"
                  class="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">close</mat-icon>
                </button>
              }
            </div>

            <button
              type="button"
              (click)="state.toggleDarkMode()"
              [attr.aria-label]="state.darkMode() ? 'Switch to light reading mode' : 'Switch to dark reading mode'"
              class="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <mat-icon class="!text-[17px] !w-[17px] !h-[17px]">
                {{ state.darkMode() ? 'light_mode' : 'dark_mode' }}
              </mat-icon>
              <span>{{ state.darkMode() ? 'Light' : 'Dark' }}</span>
            </button>
          </div>
        </div>

        <!-- Book Grid -->
        @if (filteredResults().length > 0) {
          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6" data-testid="domain-grid">
            @for (entry of filteredResults(); track entry.domain.slug) {
              @let domain = entry.domain;
              @let progress = state.getDomainProgress(domain.slug);
              <article
                class="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between transition-colors hover:border-slate-400 dark:hover:border-slate-600"
              >
                <div>
                  <a [routerLink]="['/book', domain.slug, domain.chapters[0].id]" class="block">
                    <app-domain-cover [domain]="domain" />
                  </a>

                  <div class="p-5">
                    <!-- Unboxed Track & Edition Metadata (Zero Pills) -->
                    @if (domain.trackLabel) {
                      <p class="text-[11px] font-medium text-blue-700 dark:text-blue-400 truncate">
                        {{ domain.trackLabel }}
                      </p>
                    }
                    <div class="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-tech tabular-nums">
                      <span>{{ domain.editionNumber }}</span>
                      <span aria-hidden="true">·</span>
                      <span>{{ domain.sprintHours }} hr sprint</span>
                      <span aria-hidden="true">·</span>
                      <span>{{ domain.chapters.length }} ch</span>
                    </div>

                    <h2 class="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                      <a
                        [routerLink]="['/book', domain.slug, domain.chapters[0].id]"
                        class="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                      >
                        {{ domain.title }}
                      </a>
                    </h2>

                    <p class="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {{ domain.tagline }}
                    </p>

                    <!-- Direct Matching Chapters when Searching -->
                    @if (entry.matchedChapters.length > 0) {
                      <div class="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                        <p class="text-[11px] font-medium text-blue-700 dark:text-blue-400">
                          Matching chapters
                        </p>
                        @for (ch of entry.matchedChapters; track ch.id) {
                          <a
                            [routerLink]="['/book', domain.slug, ch.id]"
                            class="block text-xs text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 truncate"
                          >
                            {{ ch.number }}. {{ ch.title }}
                          </a>
                        }
                      </div>
                    }
                  </div>
                </div>

                <!-- Card Footer with Live Progress -->
                <div class="px-5 pb-5 pt-2">
                  <div class="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-tech tabular-nums mb-2">
                    <span>{{ progress.completedCount }}/{{ progress.totalChapters }} chapters</span>
                    <span>{{ progress.quizCorrect }}/{{ progress.quizTotal }} Qs</span>
                  </div>
                  <div class="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-4">
                    <div
                      class="h-full bg-blue-700 dark:bg-blue-500 transition-all duration-300"
                      [style.width.%]="progress.percentComplete"
                    ></div>
                  </div>

                  <a
                    [routerLink]="['/book', domain.slug, domain.chapters[0].id]"
                    class="inline-flex items-center justify-between w-full px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-900 hover:text-white dark:hover:bg-blue-600 dark:hover:border-blue-600 transition-colors"
                  >
                    <span>{{ progress.completedCount > 0 ? 'Continue Reading' : 'Open Handbook' }}</span>
                    <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">arrow_forward</mat-icon>
                  </a>
                </div>
              </article>
            }
          </div>
        } @else {
          <div
            class="p-12 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center"
          >
            <mat-icon class="!text-[32px] !w-[32px] !h-[32px] text-slate-400">search_off</mat-icon>
            <h3 class="mt-3 text-base font-semibold text-slate-900 dark:text-slate-100">
              No matching handbooks found
            </h3>
            <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Try searching "Python", "DBMS", "Deadlock", "Spring", "Kafka", "OWASP", or "Docker".
            </p>
            <button
              type="button"
              (click)="resetFilters()"
              class="mt-5 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 transition-colors"
            >
              <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">restart_alt</mat-icon>
              <span>Show All {{ totalVolumes }} Handbooks</span>
            </button>
          </div>
        }
      </section>

      <!-- How Every Handbook Is Structured -->
      <section class="pt-10 border-t border-slate-200 dark:border-slate-800">
        <div class="max-w-2xl">
          <p class="text-xs font-medium text-blue-700 dark:text-blue-400">
            Built for CSE Freshers Targeting 4–7 LPA Roles
          </p>
          <h2 class="mt-2 text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100">
            Four structured stages inside every chapter
          </h2>
        </div>

        <div class="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="space-y-2">
            <p class="text-xs font-tech font-semibold text-blue-700 dark:text-blue-400">01.</p>
            <h3 class="text-base font-semibold text-slate-900 dark:text-slate-100">
              Plain-English Intuition &amp; Diagrams
            </h3>
            <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Start with real-world analogies, a 5-term glossary, an interactive system simulator,
              and a textbook SVG graphic before diving into deep internals.
            </p>
          </div>

          <div class="space-y-2">
            <p class="text-xs font-tech font-semibold text-blue-700 dark:text-blue-400">02.</p>
            <h3 class="text-base font-semibold text-slate-900 dark:text-slate-100">
              Worked Problems &amp; Code Blueprints
            </h3>
            <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Trace exact whiteboard interview problems step by step alongside trade-off comparison
              tables and clean production snippets.
            </p>
          </div>

          <div class="space-y-2">
            <p class="text-xs font-tech font-semibold text-blue-700 dark:text-blue-400">03.</p>
            <h3 class="text-base font-semibold text-slate-900 dark:text-slate-100">
              Hands-On Mini-Projects
            </h3>
            <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Convert theory into real deliverables—from a Python CLI tracker and 3NF checkout SQL
              schema to a deadlock-free transfer simulator.
            </p>
          </div>

          <div class="space-y-2">
            <p class="text-xs font-tech font-semibold text-blue-700 dark:text-blue-400">04.</p>
            <h3 class="text-base font-semibold text-slate-900 dark:text-slate-100">
              Quizzes, Viva Prompts &amp; Flashcards
            </h3>
            <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Lock in retention with 7 scenario MCQs, 5 spoken viva answers with likely follow-ups,
              and rapid-recall flashcards after every topic.
            </p>
          </div>
        </div>
      </section>
    </div>
  `,
})
export class LibraryPage {
  readonly state = inject(StudyState);
  readonly totalVolumes = DOMAIN_BOOKS.length;

  readonly trackFilters: TrackFilterOption[] = [
    { id: 'All', label: `All Tracks (${DOMAIN_BOOKS.length})` },
    { id: 'core-foundation', label: 'Core Foundation (7d)' },
    { id: 'backend-tracks', label: 'Backend Branches' },
    { id: 'specialized', label: 'Specialized Stacks' },
  ];

  readonly selectedTrack = signal<TrackGroup | 'backend-tracks' | 'All'>('All');
  readonly searchQuery = signal('');
  readonly heroImageFailed = signal(false);

  readonly stats = this.state.overallStats;

  readonly totalFoundationSessions = FOUNDATION_7DAY_PLAN.reduce(
    (sum, day) => sum + day.foundationSessions.length,
    0,
  );

  readonly totalTier1Dsa = FOUNDATION_7DAY_PLAN.reduce(
    (sum, day) => sum + day.dailyDsaTasks.length,
    0,
  );

  readonly foundationCheckedCount = computed(() => {
    let count = 0;
    for (const day of FOUNDATION_7DAY_PLAN) {
      for (const s of day.foundationSessions) {
        if (this.state.isPlannerSessionChecked(s.id) || this.state.isCompleted(s.domainSlug, s.chapterId)) {
          count += 1;
        }
      }
    }
    return count;
  });

  readonly filteredResults = computed(() =>
    filterDomains(DOMAIN_BOOKS, 'All', this.searchQuery(), this.selectedTrack()),
  );

  readonly resumeRoute = computed(() => {
    const last = this.state.lastVisited();
    if (last) {
      return ['/book', last.domainSlug, last.chapterId];
    }
    return ['/book', DOMAIN_BOOKS[0].slug, DOMAIN_BOOKS[0].chapters[0].id];
  });

  onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }

  clearSearch(): void {
    this.searchQuery.set('');
  }

  resetFilters(): void {
    this.selectedTrack.set('All');
    this.searchQuery.set('');
  }
}
