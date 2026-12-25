import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DOMAIN_BOOKS } from '../data/study-catalog';
import { PLACEMENT_WEEK } from '../data/placement-week';
import { StudyState } from '../core/study-state';
import { formatStudyTime } from '../core/study-time';

@Component({
  selector: 'app-placement-week',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      @if (!planner) {
        <section class="overflow-hidden rounded-3xl bg-[#151b38] text-white shadow-xl lg:grid lg:grid-cols-[1.3fr_1fr]">
          <div class="p-6 sm:p-10 lg:p-12">
            <p class="text-xs font-semibold uppercase tracking-widest text-cyan-200">Fresher software engineering</p>
            <h1 class="mt-3 max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl">Your seven-day revision plan</h1>
            <p class="mt-4 max-w-md text-base leading-7 text-slate-200">Review Python, SQL, frontend, HTTP and Java, then practise a mock interview. If a topic is new, use the library and take the time you need before moving on.</p>
            @if (next(); as item) {
              <a class="mt-7 inline-flex rounded-xl bg-cyan-200 px-5 py-3 font-semibold text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4"
                [routerLink]="item.route" [queryParams]="item.query">{{ started() ? 'Continue studying' : 'Start studying' }}</a>
              <p class="mt-3 text-sm text-slate-200">Day {{ item.day }} · {{ item.title }} · {{ formatTime(item.minutes) }}</p>
            } @else {
              <a class="mt-7 inline-flex rounded-xl bg-cyan-200 px-5 py-3 font-semibold text-slate-950" routerLink="/mocks">Open interview revision</a>
            }
          </div>
          <img src="src/assets/images/hero_knowledge_atlas_1797277884727.jpg" alt="" class="hidden h-full min-h-64 w-full object-cover opacity-85 lg:block" />
        </section>
      }

      <section class="mt-8" aria-labelledby="week-title">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          @if (planner) {
            <h1 id="week-title" class="text-3xl font-semibold tracking-tight">Your study plan</h1>
          } @else {
            <h2 id="week-title" class="text-2xl font-semibold tracking-tight">This week</h2>
          }
          <p class="text-sm text-slate-600 dark:text-slate-300">{{ completedDays() }} / 7 days complete</p>
        </div>
        <div class="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          @for (day of days; track day.title; let dayIndex = $index) {
            <a routerLink="/paths" [queryParams]="{ day: dayIndex + 1 }"
              [attr.aria-current]="planner && activeIndex() === dayIndex ? 'step' : null"
              class="group rounded-xl border border-slate-200 bg-white p-3.5 text-slate-900 hover:border-blue-500 aria-[current=step]:border-blue-600 aria-[current=step]:ring-1 aria-[current=step]:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
              <p class="text-xs text-slate-600 dark:text-slate-300">Day {{ dayIndex + 1 }} · {{ formatTime(day.minutes) }} @if (dayDone(dayIndex)) { · Complete }</p>
              <p class="mt-1 text-sm font-semibold">{{ day.title }}</p>
            </a>
          }
        </div>
      </section>

      @if (planner) {
        @let day = days[activeIndex()];
        <div class="mt-8 grid gap-6 lg:grid-cols-2">
          <section class="rounded-2xl border border-slate-200 p-5 dark:border-slate-700">
            <h2 class="text-xl font-semibold">{{ day.title }}</h2>
            <p class="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{{ day.goal }}</p>
            <ol class="mt-4 divide-y divide-slate-200 dark:divide-slate-700">
              @for (lesson of day.lessons; track lesson.id) {
                <li class="flex items-baseline justify-between gap-3 py-3">
                  <a [routerLink]="['/book', lesson.slug, lesson.id]" [queryParams]="{ weekDay: activeIndex() + 1 }" class="font-medium text-blue-700 underline underline-offset-2 dark:text-blue-300">{{ lesson.title }}</a>
                  <span class="shrink-0 text-xs text-slate-600 dark:text-slate-300">{{ formatTime(lesson.minutes) }} @if (state.isCompleted(lesson.slug, lesson.id)) { · Done }</span>
                </li>
              }
            </ol>
          </section>
          <section class="rounded-2xl border border-slate-200 p-5 dark:border-slate-700">
            <h2 class="text-xl font-semibold">Practice blocks</h2>
            <ul class="mt-3 divide-y divide-slate-200 dark:divide-slate-700">
              @for (block of day.practice; track block[0]; let blockIndex = $index) {
                @let key = practiceKey(activeIndex(), blockIndex);
                <li class="py-3">
                  <div class="flex items-baseline gap-3">
                    <input type="checkbox" [id]="key" [checked]="state.isPlannerSessionChecked(key)" (change)="state.togglePlannerSession(key)" />
                    <label [for]="key" class="font-medium">{{ block[0] }} · {{ formatTime(block[1]) }}</label>
                  </div>
                  <p class="mt-1 pl-7 text-sm leading-6 text-slate-600 dark:text-slate-300">{{ block[3] }}</p>
                  @if (block[2]; as route) {
                    <a [routerLink]="route" class="ml-7 text-sm text-blue-700 underline underline-offset-2 dark:text-blue-300">Open practice</a>
                  }
                </li>
              }
            </ul>
          </section>
        </div>
        <section class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200 pt-4 text-sm dark:border-slate-700">
          <h2 class="font-semibold">After day seven · 2–3 h per day</h2>
          <a class="underline" routerLink="/book/branch-python-backend">First, deepen Python backend</a>
          <a class="underline" routerLink="/book/fullstack-java">Then, deepen Java and Spring Boot</a>
          <a class="underline" routerLink="/library">Explore role-specific subjects</a>
        </section>
      }
    </main>
  `,
})
export class PlacementWeekPage {
  private readonly route = inject(ActivatedRoute);
  private readonly query = toSignal(this.route.queryParamMap);
  readonly planner = this.route.snapshot.data['planner'] === true;
  readonly state = inject(StudyState);
  readonly formatTime = formatStudyTime;

  readonly days = PLACEMENT_WEEK.map(day => {
    const lessons = day.lessons.map(([slug, id]) => {
      const chapter = DOMAIN_BOOKS.find(book => book.slug === slug)?.chapters.find(item => item.id === id);
      return { slug, id, title: chapter?.title ?? id, minutes: chapter?.estimatedMinutes ?? 0 };
    });
    const minutes = lessons.reduce((sum, lesson) => sum + lesson.minutes, 0)
      + day.practice.reduce((sum, block) => sum + block[1], 0);
    return { ...day, lessons, minutes };
  });

  readonly next = computed(() => {
    for (const [index, day] of this.days.entries()) {
      const lesson = day.lessons.find(item => !this.state.isCompleted(item.slug, item.id));
      if (lesson) return { ...lesson, day: index + 1, route: ['/book', lesson.slug, lesson.id], query: { weekDay: index + 1 } };
      if (!this.dayDone(index)) return { title: 'Practice blocks', minutes: day.practice.filter((_, blockIndex) =>
        !this.state.isPlannerSessionChecked(this.practiceKey(index, blockIndex))).reduce((sum, block) => sum + block[1], 0),
        day: index + 1, route: ['/paths'], query: { day: index + 1 } };
    }
    return null;
  });

  readonly started = computed(() => this.days.some(day => day.lessons.some(lesson =>
    this.state.isCompleted(lesson.slug, lesson.id)
    || (this.state.lastVisited()?.domainSlug === lesson.slug && this.state.lastVisited()?.chapterId === lesson.id))));
  readonly completedDays = computed(() => this.days.filter((_, index) => this.dayDone(index)).length);
  readonly activeIndex = computed(() => {
    const requested = Number(this.query()?.get('day'));
    return Number.isInteger(requested) && requested >= 1 && requested <= this.days.length
      ? requested - 1
      : Math.max(0, this.days.findIndex((_, index) => !this.dayDone(index)));
  });

  practiceKey(dayIndex: number, blockIndex: number): string {
    return 'placement-week:' + dayIndex + ':' + blockIndex;
  }

  dayDone(index: number): boolean {
    const day = this.days[index];
    return day.lessons.every(lesson => this.state.isCompleted(lesson.slug, lesson.id))
      && day.practice.every((_, blockIndex) => this.state.isPlannerSessionChecked(this.practiceKey(index, blockIndex)));
  }
}
