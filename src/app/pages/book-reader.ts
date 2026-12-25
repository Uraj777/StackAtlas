import { hasRoleInterviewPath, ROLE_INTERVIEW_PATHS, ROLE_INTERVIEW_TITLES, ROLE_REHEARSALS } from '../data/role-rehearsals';
import { STUDY_CHAPTER_EXPANSIONS } from '../data/study-chapter-expansions';
import { LEARNING_SEQUENCES } from '../data/learning-sequences';
import { WORKED_LESSONS } from '../data/worked-lessons';
import { INTERVIEW_DEEP_DIVES } from '../data/interview-deep-dives';
import { LOCAL_LESSONS, type LocalLessonExercise } from '../data/local-lesson-exercises';
import { LessonCodeLab } from '../components/lesson-code-lab';
import { BROWSER_LESSONS } from '../data/browser-lesson-exercises';
import { PLACEMENT_WEEK } from '../data/placement-week';
import { PythonDsaLab } from '../components/python-dsa-lab';
import { LESSON_PYTHON } from '../data/lesson-python';
import { bookStudyMinutes, formatStudyTime } from '../core/study-time';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { DOMAIN_BOOKS } from '../data/study-catalog';
import { findChapter } from '../core/study-engine';
import { StudyState } from '../core/study-state';
import { InteractiveDiagram } from '../components/interactive-diagram';
import { ConceptVisual } from '../components/concept-visual';
import { ChapterQuiz } from '../components/chapter-quiz';
import { handbookReadingSource } from '../data/handbook-sources';
import { RichText } from '../components/rich-text';

@Component({
  selector: 'app-book-reader',
  imports: [RouterLink, MatIconModule, InteractiveDiagram, ConceptVisual, ChapterQuiz, RichText, PythonDsaLab, LessonCodeLab],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (resolved(); as view) {
      @let domain = view.domain;
      @let chapter = view.chapter;
      @let domainProgress = state.getDomainProgress(domain.slug);
      @let completed = state.isCompleted(domain.slug, chapter.id);
      @let bookmarked = state.isBookmarked(domain.slug, chapter.id);

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Mobile Chapter Drawer Trigger -->
        <div class="lg:hidden mb-5 flex items-center justify-between gap-3">
          <button
            type="button"
            (click)="mobileTocOpen.set(!mobileTocOpen())"
            [attr.aria-expanded]="mobileTocOpen()"
            class="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100"
          >
            <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">toc</mat-icon>
            <span>{{ domain.shortTitle }} Chapters</span>
          </button>

          <button
            type="button"
            (click)="state.toggleDarkMode()"
            class="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
          >
            <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">
              {{ state.darkMode() ? 'light_mode' : 'dark_mode' }}
            </mat-icon>
            <span>{{ state.darkMode() ? 'Light' : 'Dark' }}</span>
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <!-- Left Sidebar: Handbook Table of Contents & Volume Switcher -->
          <aside
            class="lg:col-span-3 lg:sticky lg:top-24 space-y-6"
            [class.hidden]="!mobileTocOpen()"
            [class.lg:block]="true"
            aria-label="Handbook table of contents"
          >
            <div class="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
              <div>
                <a
                  routerLink="/library"
                  class="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
                >
                  <mat-icon class="!text-[15px] !w-[15px] !h-[15px]">arrow_back</mat-icon>
                  <span>All Handbooks</span>
                </a>
                <h2 class="mt-2.5 text-lg font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                  {{ domain.title }}
                </h2>
                <p class="mt-1 text-xs text-slate-500 dark:text-slate-400 font-tech tabular-nums">
                  {{ studyTime(domain) }} plan incl. practice · {{ domainProgress.percentComplete }}% done
                </p>
              </div>

              <!-- Fresher Readiness Bar -->
              <div class="space-y-1.5">
                <div class="flex items-center justify-between text-[11px] font-tech tabular-nums text-slate-500 dark:text-slate-400">
                  <span>Quiz Mastery</span>
                  <span>{{ domainProgress.quizCorrect }}/{{ domainProgress.quizTotal }} Qs</span>
                </div>
                <div class="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    class="h-full bg-blue-700 dark:bg-blue-500 transition-all duration-300"
                    [style.width.%]="domainProgress.percentComplete"
                  ></div>
                </div>
              </div>

              <nav class="space-y-4" aria-label="Chapters in this book">
                @for (module of chapterModules(); track module.title) {
                  <section>
                    <h3 class="px-3 pb-1 text-xs font-semibold text-slate-700 dark:text-slate-300">{{ module.title }}</h3>
                    @for (ch of module.chapters; track ch.id) {
                      @let active = ch.id === chapter.id;
                      @let chDone = state.isCompleted(domain.slug, ch.id);
                      <a
                        [routerLink]="['/book', domain.slug, ch.id]"
                        (click)="mobileTocOpen.set(false)"
                        [attr.aria-current]="active ? 'page' : null"
                        class="flex items-start gap-2.5 px-3 py-2.5 rounded-lg text-xs transition-colors"
                        [class.bg-slate-900]="active"
                        [class.dark:bg-blue-600]="active"
                        [class.text-white]="active"
                        [class.text-slate-700]="!active"
                        [class.dark:text-slate-300]="!active"
                        [class.hover:bg-slate-100]="!active"
                        [class.dark:hover:bg-slate-800]="!active"
                      >
                        <mat-icon
                          class="!text-[16px] !w-[16px] !h-[16px] mt-0.5 shrink-0"
                          [class.text-emerald-400]="chDone && active"
                          [class.text-emerald-600]="chDone && !active"
                          [class.dark:text-emerald-400]="chDone && !active"
                          [class.text-slate-400]="!chDone && !active"
                        >
                          {{ chDone ? 'check_circle' : 'radio_button_unchecked' }}
                        </mat-icon>
                        <div class="min-w-0">
                          <div class="font-medium leading-snug">
                            {{ ch.number }}. {{ ch.title }}
                          </div>
                          <div
                            class="text-[11px] font-tech tabular-nums mt-0.5"
                            [class.text-slate-300]="active"
                            [class.text-slate-500]="!active"
                            [class.dark:text-slate-400]="!active"
                          >
                            {{ ch.quiz.length }} checkpoint questions
                          </div>
                        </div>
                      </a>
                    }
                  </section>
                }
              </nav>

              <!-- On-This-Page Jump Links -->
              <div class="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
                <p class="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Inside This Chapter
                </p>
                <div class="flex flex-col gap-1 text-xs">
                  @if (roleRehearsals[chapter.id]) {
                    <button type="button" (click)="scrollToSection('role-rehearsal')" class="rounded px-2 py-1 text-left font-medium text-blue-700 hover:bg-slate-100 dark:text-blue-300 dark:hover:bg-slate-800">Interview rehearsal</button>
                  }
                  @if (chapterExpansions[chapter.id]) {
                    <button type="button" (click)="scrollToSection('chapter-teaching')" class="text-left px-2 py-1 rounded text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">Read the lesson</button>
                  }
                  @if (workedLessons[chapter.id]) {
                    <button type="button" (click)="scrollToSection('guided-walkthrough')" class="text-left px-2 py-1 rounded text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">Guided walkthrough</button>
                  }
                  @if (chapter.plainEnglishGuide) {
                  <button type="button" (click)="scrollToSection('plain-english')" class="text-left px-2 py-1 rounded text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    Introduction &amp; glossary
                  </button>
                  }
                  @if (!chapter.foundationPractice) {
                  <button type="button" (click)="scrollToSection('interactive-lab')" class="text-left px-2 py-1 rounded text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    Architecture diagram
                  </button>
                  }
                  @if (chapter.conceptVisual) {
                  <button type="button" (click)="scrollToSection('visual-schematic')" class="text-left px-2 py-1 rounded text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    Concept visual
                  </button>
                  }
                  <button type="button" (click)="scrollToSection('deep-breakdown')" class="text-left px-2 py-1 rounded text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    Concepts
                  </button>
                  @if (chapter.workedExample) {
                  <button type="button" (click)="scrollToSection('worked-example')" class="text-left px-2 py-1 rounded text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    Worked example
                  </button>
                  }
                  @if (chapter.miniProject) {
                    <button type="button" (click)="scrollToSection('mini-project')" class="text-left px-2 py-1 rounded text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                      Mini-project
                    </button>
                  }
                  <button type="button" (click)="scrollToSection('interview-checkpoint')" class="text-left px-2 py-1 rounded text-blue-700 dark:text-blue-400 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    Quiz and interview practice
                  </button>
                </div>
              </div>

              <!-- Jump to Other Handbooks -->
              <div class="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <p class="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Switch Domain Handbook
                </p>
                <div class="space-y-1">
                  @for (book of allBooks; track book.slug) {
                    @if (book.slug !== domain.slug) {
                      <a
                        [routerLink]="['/book', book.slug, book.chapters[0].id]"
                        (click)="mobileTocOpen.set(false)"
                        class="flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <span class="truncate">{{ book.shortTitle }}</span>
                        <span class="font-tech tabular-nums text-[11px] text-slate-400">
                          {{ studyTime(book) }}
                        </span>
                      </a>
                    }
                  }
                </div>
              </div>
            </div>
          </aside>

          <!-- Main Editorial Handbook Column -->
          <main class="lg:col-span-9 space-y-10 min-w-0">
            <!-- Chapter Masthead -->
            <header class="pb-8 border-b border-slate-200 dark:border-slate-800 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-4">
                <div class="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-tech tabular-nums">
                  <span>{{ domain.title }}</span>
                  <span aria-hidden="true">/</span>
                  <span>Chapter {{ chapter.number }}</span>
                </div>

                <div class="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    (click)="state.toggleDarkMode()"
                    class="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">
                      {{ state.darkMode() ? 'light_mode' : 'dark_mode' }}
                    </mat-icon>
                    <span>{{ state.darkMode() ? 'Light' : 'Dark' }}</span>
                  </button>

                  <button
                    type="button"
                    (click)="state.toggleBookmark(domain.slug, chapter.id)"
                    [attr.aria-pressed]="bookmarked"
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0"
                    [class.border-blue-600]="bookmarked"
                    [class.bg-blue-50]="bookmarked"
                    [class.dark:bg-blue-950/40]="bookmarked"
                    [class.text-blue-700]="bookmarked"
                    [class.dark:text-blue-300]="bookmarked"
                    [class.border-slate-300]="!bookmarked"
                    [class.dark:border-slate-700]="!bookmarked"
                    [class.bg-white]="!bookmarked"
                    [class.dark:bg-slate-900]="!bookmarked"
                    [class.text-slate-700]="!bookmarked"
                    [class.dark:text-slate-200]="!bookmarked"
                  >
                    <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">
                      {{ bookmarked ? 'bookmark' : 'bookmark_border' }}
                    </mat-icon>
                    <span>{{ bookmarked ? 'Bookmarked' : 'Bookmark' }}</span>
                  </button>

                  <button
                    type="button"
                    (click)="state.toggleCompleted(domain.slug, chapter.id)"
                    [disabled]="!checkpointReady()"
                    [attr.aria-pressed]="completed"
                    class="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0"
                    [class.bg-emerald-700]="completed"
                    [class.text-white]="completed"
                    [class.bg-slate-900]="!completed"
                    [class.dark:bg-blue-600]="!completed"
                    [class.text-white]="!completed"
                    [class.hover:bg-slate-800]="!completed"
                  >
                    <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">
                      {{ completed ? 'check_circle' : 'task_alt' }}
                    </mat-icon>
                    <span>{{ completed ? 'Chapter Completed' : 'Mark Chapter Complete' }}</span>
                  </button>
                </div>
              </div>

              <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 leading-tight">
                {{ chapter.title }}
              </h1>

              <!-- Mental Model & Interviewer Focus Split -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3">
                <div class="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                  <p class="text-xs font-semibold text-blue-700 dark:text-blue-400">
                    Core Mental Model
                  </p>
                  <p
                    class="mt-2 text-slate-700 dark:text-slate-300"
                    [class.text-sm]="!comfortableReading()"
                    [class.leading-relaxed]="!comfortableReading()"
                    [class.text-[16px]]="comfortableReading()"
                    [class.leading-[1.78]]="comfortableReading()"
                  >
                    {{ chapter.mentalModel }}
                  </p>
                </div>

                <div class="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                  <p class="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    What Interviewers Actually Test
                  </p>
                  <p
                    class="mt-2 text-slate-700 dark:text-slate-300"
                    [class.text-sm]="!comfortableReading()"
                    [class.leading-relaxed]="!comfortableReading()"
                    [class.text-[16px]]="comfortableReading()"
                    [class.leading-[1.78]]="comfortableReading()"
                  >
                    {{ chapter.interviewerFocus }}
                  </p>
                </div>
              </div>

              <!-- Reading Comfort & 60-Second Rapid Review Bar -->
              <div class="pt-2 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70">
                  <div class="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      (click)="cheatSheetOpen.set(!cheatSheetOpen())"
                      [attr.aria-expanded]="cheatSheetOpen()"
                      class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0"
                      [class.border-blue-600]="cheatSheetOpen()"
                      [class.bg-blue-50]="cheatSheetOpen()"
                      [class.dark:bg-blue-950/40]="cheatSheetOpen()"
                      [class.text-blue-700]="cheatSheetOpen()"
                      [class.dark:text-blue-300]="cheatSheetOpen()"
                      [class.border-slate-300]="!cheatSheetOpen()"
                      [class.dark:border-slate-700]="!cheatSheetOpen()"
                      [class.bg-white]="!cheatSheetOpen()"
                      [class.dark:bg-slate-900]="!cheatSheetOpen()"
                      [class.text-slate-800]="!cheatSheetOpen()"
                      [class.dark:text-slate-100]="!cheatSheetOpen()"
                    >
                      <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">bolt</mat-icon>
                      <span>{{ cheatSheetOpen() ? 'Hide 60-Second Cheat Sheet' : '60-Second Chapter Cheat Sheet' }}</span>
                    </button>

                    <button
                      type="button"
                      (click)="comfortableReading.set(!comfortableReading())"
                      [attr.aria-pressed]="comfortableReading()"
                      class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0"
                      [class.border-slate-900]="comfortableReading()"
                      [class.dark:border-blue-500]="comfortableReading()"
                      [class.bg-slate-900]="comfortableReading()"
                      [class.dark:bg-blue-600]="comfortableReading()"
                      [class.text-white]="comfortableReading()"
                      [class.border-slate-300]="!comfortableReading()"
                      [class.dark:border-slate-700]="!comfortableReading()"
                      [class.bg-white]="!comfortableReading()"
                      [class.dark:bg-slate-900]="!comfortableReading()"
                      [class.text-slate-700]="!comfortableReading()"
                      [class.dark:text-slate-200]="!comfortableReading()"
                    >
                      <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">format_size</mat-icon>
                      <span>{{ comfortableReading() ? 'Large Text: On' : 'Large Easy-Read Text' }}</span>
                    </button>
                  </div>

                  <p class="text-[11px] font-tech tabular-nums text-slate-500 dark:text-slate-400">
                    {{ chapter.concepts.length }} deep concepts · {{ chapter.quiz.length }} MCQs · {{ chapter.vivaPrompts.length }} vivas · {{ chapter.flashcards?.length ?? 0 }} cards
                  </p>
                </div>

                @if (cheatSheetOpen()) {
                  <div class="p-5 rounded-xl border border-blue-200 dark:border-blue-900/70 bg-blue-50/40 dark:bg-blue-950/20 space-y-3">
                    <div class="flex items-center justify-between gap-2">
                      <p class="text-xs font-semibold text-blue-900 dark:text-blue-300">
                        60-Second Pre-Interview Revision Sheet — Memorize These {{ chapter.concepts.length }} Rules
                      </p>
                      <button
                        type="button"
                        (click)="scrollToSection('interview-checkpoint')"
                        class="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                      >
                        Jump to Quiz →
                      </button>
                    </div>
                    <ol class="space-y-2">
                      @for (concept of chapter.concepts; track concept.heading; let cIdx = $index) {
                        <li class="flex items-start gap-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                          <span class="w-5 h-5 rounded-md bg-blue-700 dark:bg-blue-600 text-white font-tech text-[11px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
                            {{ cIdx + 1 }}
                          </span>
                          <span>
                            <strong class="font-semibold text-slate-900 dark:text-slate-100">{{ concept.heading }}: </strong>
                            <app-rich-text [text]="concept.keyTakeaway" />
                          </span>
                        </li>
                      }
                    </ol>
                  </div>
                }
              </div>

              <!-- Optional Live 25-Query MySQL Lab Launch Banner -->
              @if (chapter.sqlLabRecommended) {
                <div class="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div class="flex items-start gap-3">
                    <mat-icon class="!text-[20px] !w-[20px] !h-[20px] text-blue-700 dark:text-blue-400 shrink-0 mt-0.5">
                      terminal
                    </mat-icon>
                    <div class="space-y-0.5">
                      <div class="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        Practice Live: 25 Most-Asked MySQL Interview Queries
                      </div>
                      <p class="text-xs text-slate-600 dark:text-slate-400">
                        Run real JOINs, CTEs, DENSE_RANK(), LAG(), and StoreBook audits right in your browser with instant auto-grading ·
                        <span class="font-tech font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                          {{ state.sqlSolvedCount() }}/25 solved
                        </span>
                      </p>
                    </div>
                  </div>
                  <a
                    routerLink="/sql-lab"
                    class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 dark:bg-blue-600 text-white text-xs font-semibold hover:bg-slate-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    <span>Open SQL Lab</span>
                    <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">arrow_forward</mat-icon>
                  </a>
                </div>
              }
            </header>

            @if (roleInterviewPath(); as path) {
              <section id="role-interview-path" tabindex="-1" aria-labelledby="role-interview-title"
                class="scroll-mt-24 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-800 dark:bg-indigo-950/30 sm:p-6">
                <h2 id="role-interview-title" class="text-xl font-semibold">
                  {{ path.title }}
                </h2>
                <p class="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  Answer each scenario aloud, then reveal the reasoning and try the follow-up.
                </p>
                <ol class="mt-3 list-decimal space-y-1.5 pl-6 leading-relaxed">
                  @for (step of path.steps; track step[1]) {
                    <li><a class="font-medium text-blue-800 underline underline-offset-2 dark:text-blue-300"
                      [routerLink]="['/book', step[0], step[1]]" fragment="role-rehearsal">{{ step[2] }}</a></li>
                  }
                </ol>
                <p class="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  @if (domain.slug === 'cybersecurity') {
                    Finish by explaining one access decision from TerraVault or myMentor that you can point to in the code.
                    If a protection is something you would add, explain how you would test it.
                  } @else if (domain.slug === 'fullstack-java') {
                    Finish by walking through one StoreBook, Student or Employee CRUD request. Name the inputs,
                    validation, service decision and database result, then describe what you actually tested.
                  } @else if (domain.slug === 'fullstack-js') {
                    Finish by tracing one browser action through React, HTTP, Node and SQL. Explain the loading,
                    error and retry behavior.
                  } @else if (domain.slug === 'foundation-python-oop') {
                    Finish by explaining one function from the job tracker, its inputs and failure cases, and the checks
                    you would run before committing a change.
                  } @else {
                    Finish by writing one join from memory and explaining how a real concurrent write affects your database design.
                  }
                </p>
              </section>
            }

            @if (domain.slug === 'system-design' && view.chapterIndex === 0) {
              <section class="rounded-xl border border-slate-200 p-4 text-sm leading-relaxed dark:border-slate-700" aria-label="System Design starting point">
                Use the chapter list to work through 21 foundations before tackling the existing architecture cases.
                The scope follows <a class="font-semibold underline" href="https://neetcode.io/courses/system-design-for-beginners/0">NeetCode’s beginner syllabus</a>.
                Jump straight to <a class="font-semibold underline" [routerLink]="['/book', 'system-design', 'sd-http']">HTTP</a>
                or <a class="font-semibold underline" [routerLink]="['/book', 'system-design', 'sd-api-contract']">REST API design</a>.
              </section>
            }
            @if (chapter.id === 'web-rest-fetch' || chapter.id === 'sd-http' || chapter.id === 'sd-api-contract') {
              <p class="text-sm">
                @if (chapter.id === 'web-rest-fetch') {
                  <a class="font-semibold underline" [routerLink]="['/book', 'system-design', 'sd-api-contract']">Related System Design lesson on REST contracts and retries</a>
                } @else {
                  <a class="font-semibold underline" [routerLink]="['/book', 'fullstack-js', 'web-rest-fetch']">Related full-stack lesson on fetch and browser errors</a>
                }
              </p>
            }

            @if (chapterExpansions[chapter.id]; as lesson) {
              <section id="chapter-teaching" aria-labelledby="chapter-teaching-title"
                class="space-y-7 rounded-2xl border border-slate-200 bg-white px-4 py-6 text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 sm:p-8">
                <h2 id="chapter-teaching-title" class="text-2xl font-semibold leading-tight">{{ lesson.title }}</h2>
                @for (part of lesson.sections; track part.heading; let index = $index) {
                  <div class="max-w-prose space-y-2">
                    <h3 class="text-lg font-semibold">{{ part.heading }}</h3>
                    <p class="text-slate-700 dark:text-slate-200 leading-relaxed"><app-rich-text [text]="part.body" /></p>
                  </div>
                  @if (index === 0 && lesson.example; as example) {
                    <div class="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                      <h3 class="px-4 pt-3 pb-2 text-sm font-semibold">Worked example</h3>
                      <pre class="max-w-full overflow-x-auto bg-slate-950 px-4 py-3 text-sm leading-relaxed text-slate-100"><code>{{ example.code }}</code></pre>
                      <div class="px-4 py-3 bg-slate-50 dark:bg-slate-950">
                        <p class="text-sm font-semibold">Expected result</p>
                        <pre class="mt-1 whitespace-pre-wrap break-words text-sm">{{ example.output }}</pre>
                      </div>
                    </div>
                  }
                }
                <div class="max-w-prose border-t border-slate-200 dark:border-slate-700 pt-4 space-y-2">
                  <h3 class="text-lg font-semibold">Try a variation before moving on</h3>
                  <p class="leading-relaxed"><app-rich-text [text]="lesson.question" /></p>
                  <details class="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2">
                    <summary class="cursor-pointer font-semibold text-blue-800 dark:text-blue-300">Show the answer and why</summary>
                    <p class="mt-2 leading-relaxed"><app-rich-text [text]="lesson.answer" /></p>
                  </details>
                </div>
              </section>
            }

            @if (workedLessons[chapter.id]; as worked) {
              <section id="guided-walkthrough" aria-labelledby="walkthrough-heading"
                class="rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50/60 dark:bg-slate-900 px-4 py-5 sm:p-7 space-y-5 scroll-mt-24">
                <div class="space-y-2">
                  <p class="text-sm font-semibold text-blue-800 dark:text-blue-300">Guided walkthrough</p>
                  <h2 id="walkthrough-heading" class="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-50">{{ worked.title }}</h2>
                  <p class="text-base leading-relaxed text-slate-700 dark:text-slate-200">{{ worked.concept }}</p>
                </div>
                <div>
                  <h3 class="font-semibold text-slate-900 dark:text-slate-100">Work through the example</h3>
                  <ol class="list-decimal pl-6 mt-2 space-y-2 text-base leading-relaxed text-slate-700 dark:text-slate-200">
                    @for (step of worked.steps; track $index) {
                      <li class="pl-1"><app-rich-text [text]="step" /></li>
                    }
                  </ol>
                </div>
                <div class="space-y-2">
                  <h3 class="font-semibold text-slate-900 dark:text-slate-100">Try a variation</h3>
                  <p class="text-base leading-relaxed text-slate-700 dark:text-slate-200">{{ worked.prompt }}</p>
                  <details class="border border-blue-200 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-lg p-3">
                    <summary class="cursor-pointer font-semibold text-blue-800 dark:text-blue-300">Show the reasoning</summary>
                    <p class="mt-2 text-base leading-relaxed text-slate-700 dark:text-slate-200">{{ worked.answer }}</p>
                  </details>
                </div>
                <div class="space-y-2 border-t border-blue-200 dark:border-slate-700 pt-4">
                  <h3 class="font-semibold text-slate-900 dark:text-slate-100">How to explain this in an interview</h3>
                  <p class="text-base leading-relaxed text-slate-700 dark:text-slate-200">{{ worked.interview }}</p>
                </div>
              </section>
            }

            @if (roleRehearsals[chapter.id]; as rehearsal) {
              <section id="role-rehearsal" tabindex="-1" aria-labelledby="role-rehearsal-title"
                class="scroll-mt-24 space-y-4 rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-800 dark:bg-indigo-950/30 sm:p-6">
                <p class="text-sm font-semibold text-indigo-700 dark:text-indigo-300">Interview rehearsal</p>
                <h2 id="role-rehearsal-title" class="text-xl font-semibold">{{ rehearsal.title }}</h2>
                <p class="max-w-prose leading-relaxed">{{ rehearsal.scenario }}</p>
                <details class="space-y-3 rounded-xl border border-indigo-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-950">
                  <summary class="cursor-pointer font-semibold text-indigo-800 dark:text-indigo-300">Show a reasoned answer</summary>
                  <ol class="max-w-prose list-decimal space-y-2 pl-6 leading-relaxed">
                    @for (point of rehearsal.reasoning; track $index) {
                      <li>{{ point }}</li>
                    }
                  </ol>
                  @if (rehearsal.example; as example) {
                    <pre class="max-w-full overflow-x-auto rounded-lg bg-slate-950 p-3 text-sm text-slate-100"><code>{{ example.code }}</code></pre>
                    <p class="max-w-prose text-sm leading-relaxed">{{ example.output }}</p>
                  }
                </details>
                <div class="max-w-prose space-y-2">
                  <h3 class="font-semibold">Follow-up question</h3>
                  <p class="leading-relaxed">{{ rehearsal.followUp }}</p>
                  <details class="space-y-2 rounded-xl border border-indigo-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-950">
                    <summary class="cursor-pointer font-semibold text-indigo-800 dark:text-indigo-300">Show the follow-up answer</summary>
                    <p class="leading-relaxed">{{ rehearsal.answer }}</p>
                  </details>
                </div>
                <a class="inline-block font-medium text-blue-800 underline underline-offset-2 dark:text-blue-300"
                  [routerLink]="['/book', rehearsalBook(domain.slug)]"
                  fragment="role-interview-path">Back to the interview prep sequence</a>
              </section>
            }

            <!-- Plain-English Intuition, Everyday Analogy & Fresher Glossary -->
            @if (chapter.plainEnglishGuide; as guide) {
              <section id="plain-english" class="space-y-5" aria-label="Plain-English introduction and glossary">
                <div>
                  <p class="text-xs font-medium text-blue-700 dark:text-blue-400">
                    Background and vocabulary
                  </p>
                  <h2 class="text-2xl font-semibold text-slate-900 dark:text-slate-100 mt-1">
                    Explain It Simply First
                  </h2>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                    <div class="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-blue-700 dark:text-blue-400">work_outline</mat-icon>
                      <span>Why This Matters on the Job</span>
                    </div>
                    <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {{ guide.whyItMatters }}
                    </p>
                  </div>

                  <div class="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-blue-50/40 dark:bg-blue-950/20 space-y-2">
                    <div class="flex items-center gap-2 text-xs font-semibold text-blue-900 dark:text-blue-300">
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-blue-700 dark:text-blue-400">auto_stories</mat-icon>
                      <span>Real-World Analogy: {{ guide.everydayAnalogyTitle }}</span>
                    </div>
                    <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {{ guide.everydayAnalogy }}
                    </p>
                  </div>
                </div>

                <!-- Plain-English Glossary -->
                <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                  <div class="px-5 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 flex items-center justify-between">
                    <h3 class="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      Essential Vocabulary (Plain-English Glossary)
                    </h3>
                    <span class="text-[11px] font-tech text-slate-500 dark:text-slate-400">
                      {{ guide.glossary.length }} core terms
                    </span>
                  </div>
                  <dl class="divide-y divide-slate-200 dark:divide-slate-800">
                    @for (item of guide.glossary; track item.term) {
                      <div class="px-5 py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                        <dt class="sm:col-span-4 text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {{ item.term }}
                        </dt>
                        <dd class="sm:col-span-8 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {{ item.plainMeaning }}
                        </dd>
                      </div>
                    }
                  </dl>
                </div>
              </section>
            }

            <!-- Interactive Two-Zone Visual Architecture Simulator -->
            @if (!chapter.foundationPractice) {
              <div id="interactive-lab"><app-interactive-diagram [spec]="chapter.diagram" /></div>
            }

            <!-- Bespoke Textbook Visual Infographic -->
            @if (chapter.conceptVisual; as visual) {
              <div id="visual-schematic">
                <app-concept-visual [spec]="visual" />
              </div>
            }

            <!-- Deep Step-by-Step Technical Breakdown (5 Concepts) -->
            <section id="deep-breakdown" class="space-y-6" aria-label="Core engineering concepts">
              <div>
                <p class="text-xs font-medium text-blue-700 dark:text-blue-400">
                  Further explanation
                </p>
                <h2 class="text-2xl font-semibold text-slate-900 dark:text-slate-100 mt-1">
                  Key concepts
                </h2>
              </div>

              <div class="space-y-6">
                @for (concept of chapter.concepts; track concept.heading; let idx = $index) {
                  <article class="p-6 sm:p-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
                    <div class="flex items-start gap-3">
                      <span class="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-blue-700 dark:text-blue-400 font-tech text-xs font-semibold shrink-0 mt-0.5">
                        0{{ idx + 1 }}
                      </span>
                      <h3 class="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                        {{ concept.heading }}
                      </h3>
                    </div>

                    <p
                      class="text-slate-700 dark:text-slate-300 max-w-[74ch]"
                      [class.text-[15px]]="!comfortableReading()"
                      [class.leading-[1.74]]="!comfortableReading()"
                      [class.text-[17px]]="comfortableReading()"
                      [class.leading-[1.82]]="comfortableReading()"
                    >
                      <app-rich-text [text]="concept.body" />
                    </p>

                    @if (concept.steps && concept.steps.length > 0) {
                      <ol class="space-y-2.5 pt-1">
                        @for (stepText of concept.steps; track stepText; let sIdx = $index) {
                          <li
                            class="flex items-start gap-3 text-slate-700 dark:text-slate-300"
                            [class.text-sm]="!comfortableReading()"
                            [class.leading-relaxed]="!comfortableReading()"
                            [class.text-[16px]]="comfortableReading()"
                            [class.leading-[1.76]]="comfortableReading()"
                          >
                            <span class="w-5 h-5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-tech text-[11px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
                              {{ sIdx + 1 }}
                            </span>
                            <span><app-rich-text [text]="stepText" /></span>
                          </li>
                        }
                      </ol>
                    }

                    @if (concept.realWorldExample) {
                      <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 flex items-start gap-2.5">
                        <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-slate-600 dark:text-slate-400 shrink-0 mt-0.5">
                          code_blocks
                        </mat-icon>
                        <p
                          class="text-slate-700 dark:text-slate-300"
                          [class.text-sm]="!comfortableReading()"
                          [class.leading-relaxed]="!comfortableReading()"
                          [class.text-[15.5px]]="comfortableReading()"
                          [class.leading-[1.74]]="comfortableReading()"
                        >
                          <span class="font-semibold text-slate-900 dark:text-slate-100">Real-world example: </span>
                          <app-rich-text [text]="concept.realWorldExample" />
                        </p>
                      </div>
                    }

                    <div class="p-4 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-900/60 flex items-start gap-2.5">
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5">
                        tips_and_updates
                      </mat-icon>
                      <p
                        class="text-slate-800 dark:text-slate-200"
                        [class.text-sm]="!comfortableReading()"
                        [class.leading-relaxed]="!comfortableReading()"
                        [class.text-[15.5px]]="comfortableReading()"
                        [class.leading-[1.74]]="comfortableReading()"
                      >
                        <strong class="font-semibold text-emerald-900 dark:text-emerald-300">30-Second Interview Answer: </strong>
                        <app-rich-text [text]="concept.keyTakeaway" />
                      </p>
                    </div>
                  </article>
                }
              </div>
            </section>

            <!-- Resume Defense Callout: Tie This Topic Directly to Your Projects -->
            @if (chapter.resumeDefense; as defense) {
              <section
                id="resume-defense"
                class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
                aria-label="Resume project defense script"
              >
                <div class="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-emerald-700 dark:text-emerald-400">
                      record_voice_over
                    </mat-icon>
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      Defend This Using Your Resume Projects
                    </span>
                  </div>
                  <span class="text-xs font-tech text-blue-700 dark:text-blue-400">
                    {{ defense.projectName }}
                  </span>
                </div>

                <div class="p-6 space-y-4">
                  <p class="rounded-lg bg-amber-50 dark:bg-slate-800 p-3 text-sm">This is a practice draft. Confirm project details and metrics before using them in an interview.</p>
                  <div class="space-y-1">
                    <p class="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Likely Interviewer Question
                    </p>
                    <p class="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100">
                      “{{ defense.interviewPrompt }}”
                    </p>
                  </div>

                  <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                    <p class="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      Practice answer · verify before using
                    </p>
                    <p class="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                      <app-rich-text [text]="defense.spokenScript" />
                    </p>
                  </div>

                  <div class="space-y-1.5">
                    <p class="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Claims to verify against your code and resume
                    </p>
                    <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300">
                      @for (metric of defense.metricsToCite; track metric) {
                        <li class="flex items-start gap-2">
                          <mat-icon class="!text-[15px] !w-[15px] !h-[15px] text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                            check_circle
                          </mat-icon>
                          <span>{{ metric }}</span>
                        </li>
                      }
                    </ul>
                  </div>
                </div>
              </section>
            }

            <!-- Worked Step-by-Step Interview Problem Walkthrough -->
            @if (chapter.workedExample; as worked) {
              <section
                id="worked-example"
                class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
                aria-label="Worked interview walkthrough"
              >
                <div class="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50">
                  <p class="text-xs font-semibold text-blue-700 dark:text-blue-400">
                    Walk Through a Real Interview Problem
                  </p>
                  <h2 class="text-xl font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                    {{ worked.title }}
                  </h2>
                </div>

                <div class="p-6 space-y-5">
                  <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/70 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                    <app-rich-text [text]="worked.scenario" />
                  </div>

                  <div class="space-y-3">
                    @for (step of worked.steps; track step.stepTitle; let wIdx = $index) {
                      <div class="flex items-start gap-3.5">
                        <span class="w-6 h-6 rounded-md bg-blue-700 dark:bg-blue-600 text-white font-tech text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                          {{ wIdx + 1 }}
                        </span>
                        <div class="space-y-0.5">
                          <h3 class="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {{ step.stepTitle }}
                          </h3>
                          <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            <app-rich-text [text]="step.detail" />
                          </p>
                        </div>
                      </div>
                    }
                  </div>

                  <div class="p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/70 flex items-start gap-2.5">
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5">
                      verified
                    </mat-icon>
                    <p class="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                      <strong class="font-semibold text-emerald-900 dark:text-emerald-300">Winning Interview Summary: </strong>
                      <app-rich-text [text]="worked.finalAnswer" />
                    </p>
                  </div>
                </div>
              </section>
            }

            @if (chapter.foundationPractice; as practice) {
              <section class="space-y-5" aria-label="Worked examples and practice">
                @for (example of practice.examples; track $index) {
                  <article class="space-y-3 rounded-xl border border-slate-300 dark:border-slate-700 p-4 sm:p-5">
                    <h2 class="text-xl font-semibold">Worked example {{ $index + 1 }}</h2>
                    <pre class="overflow-x-auto rounded-lg bg-slate-950 text-white p-4 text-sm"><code>{{ example.code }}</code></pre>
                    <p class="text-sm font-semibold">Expected result</p>
                    <pre class="overflow-x-auto whitespace-pre-wrap text-sm">{{ example.output }}</pre>
                    <p class="leading-7">{{ example.why }}</p>
                  </article>
                }
                <article class="space-y-3 rounded-xl bg-blue-50 dark:bg-slate-800 p-4 sm:p-5">
                  <h2 class="text-xl font-semibold">Try it yourself</h2>
                  <p class="leading-7">{{ practice.task }}</p>
                  @if (pythonExercises[chapter.id]) {
                    <app-python-dsa-lab [problemId]="chapter.id" />
                  } @else if (browserExercises[chapter.id]; as exercise) {
                    <app-lesson-code-lab [lessonId]="chapter.id" [exercise]="exercise" />
                  } @else if (localExercises[chapter.id]; as exercise) {
                    <section class="space-y-2 rounded-lg border border-slate-300 p-4 dark:border-slate-700">
                      <h3 class="font-semibold">{{ exercise.title }}</h3>
                      <p class="text-sm">Download the starter, complete the marked method, then run the checks in your terminal.</p>
                      <button type="button" (click)="downloadLocalExercise(exercise)" class="rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white">Download starter and tests</button>
                      <pre class="overflow-x-auto text-sm"><code>{{ exercise.command }}</code></pre>
                    </section>
                  }
                  <details>
                    <summary class="cursor-pointer font-semibold">Reveal solution</summary>
                    <pre class="mt-3 overflow-x-auto rounded-lg bg-slate-950 text-white p-4 text-sm"><code>{{ practice.solution }}</code></pre>
                  </details>
                </article>
              </section>
            } @else {
            <!-- Architectural Trade-Off Comparison Table -->
            <section class="space-y-4" aria-label="Trade-off comparison matrix">
              <h2 class="text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {{ chapter.comparisonTitle }}
              </h2>
              <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <table class="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr class="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60">
                      <th class="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">Topic / Aspect</th>
                      <th class="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">
                        {{ chapter.comparisonHeaders[0] }}
                      </th>
                      <th class="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">
                        {{ chapter.comparisonHeaders[1] }}
                      </th>
                      <th class="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">
                        {{ chapter.comparisonHeaders[2] }}
                      </th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
                    @for (row of chapter.comparisonRows; track row.dimension) {
                      <tr>
                        <td class="py-3.5 px-4 font-medium text-slate-900 dark:text-slate-100 align-top">
                          {{ row.dimension }}
                        </td>
                        <td class="py-3.5 px-4 text-slate-600 dark:text-slate-300 align-top">
                          {{ row.optionA }}
                        </td>
                        <td class="py-3.5 px-4 text-slate-600 dark:text-slate-300 align-top">
                          {{ row.optionB }}
                        </td>
                        <td class="py-3.5 px-4 text-slate-700 dark:text-slate-200 align-top">
                          {{ row.interviewRule }}
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </section>

            <!-- Production Code / Config Blueprint -->
            <section class="space-y-3" aria-label="Production code blueprint">
              <div class="flex items-center justify-between gap-4">
                <h2 class="text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {{ chapter.codeBlueprint.title }}
                </h2>
                <button
                  type="button"
                  (click)="copySnippet(chapter.codeBlueprint.snippet)"
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  <mat-icon class="!text-[15px] !w-[15px] !h-[15px]">
                    {{ copied() ? 'check' : 'content_copy' }}
                  </mat-icon>
                  <span>{{ copied() ? 'Copied' : 'Copy Code' }}</span>
                </button>
              </div>

              <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#0F172A] text-slate-100 overflow-hidden">
                <div class="px-4 py-2 border-b border-slate-800 text-[11px] font-tech text-slate-400">
                  {{ chapter.codeBlueprint.language }}
                </div>
                <pre class="p-4 text-xs sm:text-[13px] leading-relaxed overflow-x-auto font-tech"><code>{{ chapter.codeBlueprint.snippet }}</code></pre>
              </div>
              <p class="text-sm text-slate-600 dark:text-slate-300">
                <app-rich-text [text]="chapter.codeBlueprint.explanation" />
              </p>
            </section>

            }

            <!-- Common Fresher Interview Traps -->
            <section class="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div class="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-amber-600 dark:text-amber-400">
                  warning_amber
                </mat-icon>
                <span>Common Interview Pitfalls to Avoid</span>
              </div>
              <ul class="mt-3 space-y-2.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                @for (pitfall of chapter.pitfalls; track pitfall) {
                  <li class="leading-relaxed"><app-rich-text [text]="pitfall" /></li>
                }
              </ul>
            </section>

            <!-- Hands-On Mini-Project Brief (When Defined for Chapter) -->
            @if (chapter.miniProject; as project) {
              <section
                id="mini-project"
                class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
                aria-label="Hands-on mini project brief"
              >
                <div class="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p class="text-xs font-semibold text-blue-700 dark:text-blue-400">
                      Hands-On Mini-Project · Build &amp; Defend in Interviews
                    </p>
                    <h2 class="text-xl font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                      {{ project.title }}
                    </h2>
                  </div>
                  <span class="text-xs font-tech tabular-nums text-slate-500 dark:text-slate-400">
                    ~{{ project.estimatedMinutes }} min build
                  </span>
                </div>

                <div class="p-6 space-y-5">
                  <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    <strong class="font-semibold text-slate-900 dark:text-slate-100">Goal: </strong>
                    <app-rich-text [text]="project.goal" />
                  </p>

                  <div class="space-y-2.5">
                    <p class="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Implementation Blueprint
                    </p>
                    <ol class="space-y-2.5">
                      @for (step of project.architectureSteps; track step; let idx = $index) {
                        <li class="flex items-start gap-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                          <span class="w-5 h-5 rounded-md bg-slate-900 dark:bg-blue-600 text-white font-tech text-[11px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
                            {{ idx + 1 }}
                          </span>
                          <span><app-rich-text [text]="step" /></span>
                        </li>
                      }
                    </ol>
                  </div>

                  <div class="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
                    <p class="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                      Resume-Ready Deliverables
                    </p>
                    <ul class="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                      @for (item of project.deliverables; track item) {
                        <li class="flex items-start gap-2">
                          <mat-icon class="!text-[16px] !w-[16px] !h-[16px] text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                            check_circle
                          </mat-icon>
                          <span>{{ item }}</span>
                        </li>
                      }
                    </ul>
                  </div>
                </div>
              </section>
            }

            @if (readingSource(domain.slug); as source) {
              <a class="inline-block underline text-blue-700 dark:text-blue-300" [href]="source.url" target="_blank" rel="noopener">{{ source.label }} ↗</a>
            }
            <!-- End-of-Topic Interview Quiz, Oral Viva & Flashcards -->
            @if (interviewDeepDives[chapter.id]; as drill) {
              <section id="interview-deep-dive" tabindex="-1" class="scroll-mt-6 rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5 sm:p-7 dark:border-indigo-800 dark:bg-indigo-950/30" aria-labelledby="interview-deep-dive-title">
                <p class="text-sm font-semibold text-indigo-800 dark:text-indigo-200">Interview drill</p>
                <h2 id="interview-deep-dive-title" class="mt-1 text-2xl font-semibold tracking-tight">{{ drill.title }}</h2>
                <p class="mt-3 leading-7">{{ drill.prompt }}</p>
                <p class="mt-3 text-sm text-slate-700 dark:text-slate-300">Give your first answer aloud. Then handle the follow-ups before opening their answers.</p>
                <details class="mt-5 rounded-xl bg-white p-4 dark:bg-slate-900">
                  <summary class="cursor-pointer font-semibold">Model answer and walkthrough</summary>
                  <p class="mt-3 leading-7">{{ drill.answer }}</p>
                  <p class="mt-3 leading-7"><strong>Work through it.</strong> {{ drill.walkthrough }}</p>
                </details>
                @if (drill.lab; as lab) {
                  <details class="mt-5 rounded-xl border border-indigo-200 p-4 dark:border-indigo-800">
                    <summary class="cursor-pointer font-semibold">Reproduce it · {{ lab.language }}</summary>
                    <p class="mt-2 text-sm leading-6">{{ lab.observe }}</p>
                    <pre class="mt-3 overflow-x-auto rounded-lg bg-slate-950 p-4 text-sm text-white"><code>{{ lab.code }}</code></pre>
                    <button type="button" class="mt-2 rounded-lg border px-3 py-2 text-sm" (click)="copySnippet(lab.code)">{{ copied() ? 'Copied' : 'Copy example' }}</button>
                  </details>
                }
                <div class="mt-5 space-y-3">
                  @for (followUp of drill.followUps; track followUp[0]) {
                    <details class="rounded-xl border border-indigo-200 p-3 dark:border-indigo-800">
                      <summary class="cursor-pointer font-medium">{{ followUp[0] }}</summary>
                      <p class="mt-2 leading-7">{{ followUp[1] }}</p>
                    </details>
                  }
                </div>
                <p class="mt-5 text-sm leading-6"><strong>What a good answer covers.</strong> {{ drill.rubric }}</p>
              </section>
            }

            <div id="chapter-checkpoint">
            <app-chapter-quiz
              [questions]="chapter.quiz"
              [vivaPrompts]="chapter.vivaPrompts"
              [flashcards]="chapter.flashcards ?? []"
            />
            </div>

            <!-- Chapter Pagination Footer -->
            <nav
              class="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
              aria-label="Chapter navigation"
            >
              @if (prevChapter(); as prev) {
                <a
                  [routerLink]="['/book', domain.slug, prev.id]"
                  class="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-600 transition-colors"
                >
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">arrow_back</mat-icon>
                  <div>
                    <div class="text-[11px] text-slate-500">Previous Chapter</div>
                    <div class="font-medium">{{ prev.number }}. {{ prev.title }}</div>
                  </div>
                </a>
              } @else {
                <div></div>
              }

              @if (!checkpointReady()) {
                <button type="button" (click)="scrollToSection('chapter-checkpoint')" class="rounded-xl bg-blue-700 px-4 py-3 text-white">Pass the checkpoint to continue (70%)</button>
              } @else if (plannedNext(); as next) {
                <a [routerLink]="next.route" [queryParams]="next.query" (click)="completeCurrent()"
                  class="rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white">{{ next.label }}</a>
              } @else if (nextChapter(); as next) {
                <a
                  [routerLink]="['/book', domain.slug, next.id]"
                  (click)="completeCurrent()"
                  class="inline-flex items-center justify-end gap-2 px-4 py-3 rounded-xl bg-slate-900 dark:bg-blue-600 text-sm text-white hover:bg-slate-800 dark:hover:bg-blue-500 transition-colors"
                >
                  <div class="text-right">
                    <div class="text-[11px] text-slate-300 dark:text-blue-100">Next Chapter</div>
                    <div class="font-medium">{{ next.number }}. {{ next.title }}</div>
                  </div>
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">arrow_forward</mat-icon>
                </a>
              } @else {
                <a
                  routerLink="/drill"
                  class="inline-flex items-center justify-end gap-2 px-4 py-3 rounded-xl bg-slate-900 dark:bg-blue-600 text-sm text-white hover:bg-slate-800 dark:hover:bg-blue-500 transition-colors"
                >
                  <div class="text-right">
                    <div class="text-[11px] text-slate-300 dark:text-blue-100">Handbook Complete</div>
                    <div class="font-medium">Launch Full Interview Drill</div>
                  </div>
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">quiz</mat-icon>
                </a>
              }
            </nav>
          </main>
        </div>
      </div>
    } @else {
      <div class="max-w-xl mx-auto px-6 py-24 text-center">
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Handbook not found
        </h1>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Return to the library to select one of the {{ allBooks.length }} computer science domain books.
        </p>
        <a
          routerLink="/"
          class="mt-6 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl bg-slate-900 dark:bg-blue-600 text-white"
        >
          <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">arrow_back</mat-icon>
          <span>Back to Library</span>
        </a>
      </div>
    }
  `,
})
export class BookReaderPage {
  private readonly route = inject(ActivatedRoute);
  readonly state = inject(StudyState);

  readonly allBooks = DOMAIN_BOOKS;
  readonly studyTime = (book: (typeof DOMAIN_BOOKS)[number]) => formatStudyTime(bookStudyMinutes(book));
  readonly mobileTocOpen = signal(false);
  readonly copied = signal(false);
  readonly cheatSheetOpen = signal(false);
  readonly comfortableReading = signal(false);

  private readonly params = toSignal(this.route.paramMap);

  readonly resolved = computed(() => {
    const map = this.params();
    const slug = map?.get('slug') ?? DOMAIN_BOOKS[0].slug;
    const chapterId = map?.get('chapterId') ?? undefined;
    return findChapter(DOMAIN_BOOKS, slug, chapterId);
  });

  readonly workedLessons = WORKED_LESSONS;
  readonly chapterExpansions = STUDY_CHAPTER_EXPANSIONS;
  readonly roleRehearsals = ROLE_REHEARSALS;
  readonly rehearsalBook = (slug: string) => hasRoleInterviewPath(slug) ? slug : 'cybersecurity';
  readonly roleInterviewPath = computed(() => {
    const view = this.resolved();
    if (view?.chapterIndex !== 0) return null;
    const slug = view.domain.slug;
    return hasRoleInterviewPath(slug) ? { title: ROLE_INTERVIEW_TITLES[slug], steps: ROLE_INTERVIEW_PATHS[slug] } : null;
  });
  readonly chapterModules = computed(() => {
    const domain = this.resolved()?.domain;
    if (!domain) return [];
    const sequence = LEARNING_SEQUENCES[domain.slug] ?? [];
    const assigned = new Set(sequence.flatMap(module => module.ids));
    const modules = sequence.map(module => ({
      title: module.title,
      chapters: domain.chapters.filter(chapter => module.ids.includes(chapter.id))
    })).filter(module => module.chapters.length > 0);
    const remaining = domain.chapters.filter(chapter => !assigned.has(chapter.id));
    return remaining.length
      ? [...modules, { title: 'More chapters', chapters: remaining }]
      : modules;
  });

  private readonly query = toSignal(this.route.queryParamMap);
  private readonly fragment = toSignal(this.route.fragment);
  readonly plannedNext = computed(() => {
    const dayNumber = Number(this.query()?.get('weekDay'));
    const day = PLACEMENT_WEEK[dayNumber - 1];
    const view = this.resolved();
    if (!day || !view) return null;
    const index = day.lessons.findIndex(([slug, id]) => slug === view.domain.slug && id === view.chapter.id);
    if (index < 0) return null;
    const next = day.lessons[index + 1];
    return next
      ? { route: ['/book', ...next], query: { weekDay: dayNumber }, label: 'Next lesson in the plan' }
      : { route: ['/paths'], query: { day: dayNumber }, label: 'Continue to practice blocks' };
  });

  readonly checkpointReady = computed(() => {
    const view = this.resolved();
    if (!view || this.state.isCompleted(view.domain.slug, view.chapter.id)) return true;
    const answers = this.state.quizAnswers();
    return view.chapter.quiz.every((question) => answers[question.id] !== undefined)
      && view.chapter.quiz.filter((question) => answers[question.id] === question.correctIndex).length >= Math.ceil(view.chapter.quiz.length * 0.7);
  });

  readonly readingSource = handbookReadingSource;
  readonly interviewDeepDives = INTERVIEW_DEEP_DIVES;
  readonly pythonExercises = LESSON_PYTHON;
  readonly browserExercises = BROWSER_LESSONS;
  readonly localExercises = LOCAL_LESSONS;

  readonly prevChapter = computed(() => {
    const view = this.resolved();
    if (!view || view.chapterIndex <= 0) return null;
    return view.domain.chapters[view.chapterIndex - 1];
  });

  readonly nextChapter = computed(() => {
    const view = this.resolved();
    if (!view || view.chapterIndex >= view.domain.chapters.length - 1) return null;
    return view.domain.chapters[view.chapterIndex + 1];
  });

  constructor() {
    effect(() => {
      const view = this.resolved();
      if (view) {
        this.state.markVisited(view.domain.slug, view.chapter.id);
        this.copied.set(false);
        this.cheatSheetOpen.set(false);
        const fragment = this.fragment();
        if ((fragment === 'interview-deep-dive' || fragment === 'role-rehearsal' || fragment === 'role-interview-path')
            && typeof requestAnimationFrame !== 'undefined') {
          requestAnimationFrame(() => {
            const section = document.getElementById(fragment);
            section?.scrollIntoView({ block: 'start' });
            section?.focus({ preventScroll: true });
          });
        }
      }
    });
  }

  completeCurrent(): void {
    const view = this.resolved();
    if (view && this.checkpointReady() && !this.state.isCompleted(view.domain.slug, view.chapter.id)) {
      this.state.toggleCompleted(view.domain.slug, view.chapter.id);
    }
  }

  scrollToSection(sectionId: string): void {
    this.mobileTocOpen.set(false);
    if (typeof document !== 'undefined') {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  downloadLocalExercise(exercise: LocalLessonExercise): void {
    const url = URL.createObjectURL(new Blob([exercise.code], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = exercise.name;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  copySnippet(code: string): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => undefined);
    }
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1800);
  }
}
