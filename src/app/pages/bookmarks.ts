import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { DOMAIN_BOOKS } from '../data/study-catalog';
import { findChapter } from '../core/study-engine';
import { StudyState } from '../core/study-state';

@Component({
  selector: 'app-bookmarks',
  imports: [RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="max-w-5xl mx-auto px-6 lg:px-8 py-10 lg:py-14 space-y-8">
      <header class="pb-6 border-b border-slate-200 dark:border-slate-800">
        <p class="text-xs font-medium text-blue-700 dark:text-blue-400">
          Personal Last-Minute Review Shelf
        </p>
        <h1 class="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          Saved Chapters
        </h1>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Pin tricky topics like JVM Garbage Collection, TLS 1.3, or Spark Shuffles here for a
          15-minute refresher right before your interview starts.
        </p>
      </header>

      @if (savedItems().length > 0) {
        <div class="space-y-4">
          @for (item of savedItems(); track item.key) {
            <article
              class="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div class="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-tech tabular-nums">
                  <span>{{ item.domain.title }}</span>
                  <span aria-hidden="true">·</span>
                  <span>Chapter {{ item.chapter.number }}</span>
                  <span aria-hidden="true">·</span>
                  <span>{{ item.chapter.estimatedMinutes }} min</span>
                </div>
                <h2 class="mt-1.5 text-lg font-semibold text-slate-900 dark:text-slate-100">
                  <a
                    [routerLink]="['/book', item.domain.slug, item.chapter.id]"
                    class="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                  >
                    {{ item.chapter.title }}
                  </a>
                </h2>
                <p class="mt-1 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
                  {{ item.chapter.mentalModel }}
                </p>
              </div>

              <div class="flex items-center gap-2 shrink-0">
                <a
                  [routerLink]="['/book', item.domain.slug, item.chapter.id]"
                  class="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 transition-colors whitespace-nowrap"
                >
                  <span>Review</span>
                  <mat-icon class="!text-[15px] !w-[15px] !h-[15px]">arrow_forward</mat-icon>
                </a>
                <button
                  type="button"
                  (click)="state.toggleBookmark(item.domain.slug, item.chapter.id)"
                  [attr.aria-label]="'Remove bookmark for ' + item.chapter.title"
                  class="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-red-700 dark:hover:text-red-400 transition-colors whitespace-nowrap"
                >
                  <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">bookmark_remove</mat-icon>
                  <span>Remove</span>
                </button>
              </div>
            </article>
          }
        </div>
      } @else {
        <div class="p-14 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center">
          <mat-icon class="!text-[34px] !w-[34px] !h-[34px] text-slate-400">bookmark_border</mat-icon>
          <h2 class="mt-3 text-base font-semibold text-slate-900 dark:text-slate-100">
            Your review shelf is empty
          </h2>
          <p class="mt-1.5 text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            Click "Bookmark" at the top of any handbook chapter to build your personal pre-interview
            cheat sheet.
          </p>
          <a
            routerLink="/"
            class="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 transition-colors"
          >
            <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">menu_book</mat-icon>
            <span>Explore Handbooks</span>
          </a>
        </div>
      }
    </div>
  `,
})
export class BookmarksPage {
  readonly state = inject(StudyState);

  readonly savedItems = computed(() => {
    const keys = Array.from(this.state.bookmarkedKeys());
    return keys
      .map((key) => {
        const [slug, chapterId] = key.split('::');
        const found = findChapter(DOMAIN_BOOKS, slug, chapterId);
        return found ? { key, ...found } : null;
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  });
}
