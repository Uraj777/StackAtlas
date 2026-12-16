import { bookStudyMinutes, formatStudyTime } from '../core/study-time';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { DOMAIN_BOOKS } from '../data/study-catalog';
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
      <header>
        <h1 class="text-3xl font-semibold">Subject library</h1>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">Search for a concept or explore a subject after the seven-day plan.</p>
      </header>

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
                      <span>{{ studyTime(domain) }}</span>
                      <span aria-hidden="true">·</span>
                      <span>{{ domain.chapters.length }} chapters</span>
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

    </div>
  `,
})
export class LibraryPage {
  readonly state = inject(StudyState);
  readonly totalVolumes = DOMAIN_BOOKS.length;
  readonly studyTime = (book: (typeof DOMAIN_BOOKS)[number]) => formatStudyTime(bookStudyMinutes(book));
  readonly trackFilters: TrackFilterOption[] = [
    { id: 'All', label: `All subjects (${DOMAIN_BOOKS.length})` },
    { id: 'core-foundation', label: 'Core foundations' },
    { id: 'backend-tracks', label: 'Backend' },
    { id: 'specialized', label: 'Specializations' },
  ];

  readonly selectedTrack = signal<TrackGroup | 'backend-tracks' | 'All'>('All');
  readonly searchQuery = signal('');
  readonly filteredResults = computed(() =>
    filterDomains(DOMAIN_BOOKS, 'All', this.searchQuery(), this.selectedTrack()),
  );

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
