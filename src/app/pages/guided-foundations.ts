import { ChangeDetectionStrategy, Component, computed, inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GUIDED_LESSONS } from '../data/guided-foundations';

interface GuideProgress {
  completed: string[];
  notes: Record<string, string>;
  answers: Record<string, number>;
}

const STORAGE_KEY = 'stackatlas-guided-foundations-v1';
const emptyProgress = (): GuideProgress => ({ completed: [], notes: {}, answers: {} });
const lessonKey = (index: number): string => {
  const lesson = GUIDED_LESSONS[index];
  return lesson.track + '/' + lesson.title;
};

@Component({
  selector: 'app-guided-foundations',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-7">
      <header class="rounded-2xl bg-slate-900 text-white p-6 sm:p-8 space-y-3">
        <a routerLink="/" class="text-sm text-blue-200 underline">Back to library</a>
        <p class="text-xs uppercase tracking-widest text-blue-300">Guided learning</p>
        <h1 class="text-3xl sm:text-4xl font-semibold">Start from the basics</h1>
        <p class="max-w-2xl text-slate-200 leading-relaxed">
          Learn Python, SQL and Java in small steps before opening the advanced handbooks.
          Read the examples, try the task yourself and check your understanding.
        </p>
        <p class="text-sm text-blue-200">{{ progress().completed.length }} / {{ lessons.length }} lessons marked complete</p>
      </header>
      <div class="grid lg:grid-cols-[260px_minmax(0,1fr)] gap-6 items-start">
        <aside class="rounded-xl border border-slate-300 dark:border-slate-700 p-4 space-y-3">
          <h2 class="font-semibold text-lg">Lesson sequence</h2>
          @for (track of tracks; track track) {
            <section class="space-y-1">
              <h3 class="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-3">{{ track }}</h3>
              @for (item of lessons; track item.title; let i = $index) {
                @if (item.track === track) {
                  <button type="button" (click)="select(i)" [attr.aria-current]="index() === i ? 'step' : null"
                    class="w-full text-left text-sm rounded-lg px-3 py-2 hover:bg-blue-100 dark:hover:bg-slate-800"
                    [class.bg-blue-100]="index() === i" [class.text-slate-900]="index() === i">
                    {{ isDone(i) ? '✓' : '○' }} {{ item.title }}
                  </button>
                }
              }
            </section>
          }
        </aside>
        <article class="space-y-5 min-w-0">
          @let lesson = current();
          <p class="text-sm text-blue-700 dark:text-blue-300">{{ lesson.track }} · {{ lesson.level }} · Lesson {{ index() + 1 }} of {{ lessons.length }}</p>
          <h2 class="text-3xl font-semibold">{{ lesson.title }}</h2>
          <p class="text-base sm:text-lg leading-8">{{ lesson.intro }}</p>
          <section class="rounded-xl bg-blue-50 dark:bg-slate-800 p-5 space-y-2">
            <h3 class="font-semibold">Think of it this way</h3>
            <p class="leading-7">{{ lesson.analogy }}</p>
          </section>
          <section class="space-y-2">
            <h3 class="text-xl font-semibold">Rules to remember</h3>
            <ul class="list-disc pl-6 space-y-2 leading-7">
              @for (rule of lesson.rules; track rule) { <li>{{ rule }}</li> }
            </ul>
          </section>
          @for (example of lesson.examples; track example.code; let i = $index) {
            <section class="rounded-xl border border-slate-300 dark:border-slate-700 p-4 sm:p-5 space-y-3">
              <h3 class="text-lg font-semibold">Worked example {{ i + 1 }}</h3>
              <pre class="overflow-x-auto rounded-lg bg-slate-950 text-slate-100 p-4 text-sm leading-6"><code>{{ example.code }}</code></pre>
              <p class="text-sm font-semibold">Expected result</p>
              <pre class="overflow-x-auto text-sm whitespace-pre-wrap">{{ example.output }}</pre>
              <p class="leading-7">{{ example.why }}</p>
            </section>
          }
          <section class="rounded-xl bg-amber-50 dark:bg-slate-800 p-5 space-y-2">
            <h3 class="font-semibold">Debugging tip</h3>
            <p class="leading-7">{{ lesson.mistake }}</p>
          </section>
          <section class="rounded-xl border border-slate-300 dark:border-slate-700 p-5 space-y-3">
            <h3 class="text-xl font-semibold">Try it yourself</h3>
            <p class="leading-7">{{ lesson.task }}</p>
            <p class="text-sm text-slate-600 dark:text-slate-300">
              Write and run your answer in your local {{ lesson.track }} environment.
              For SQL, you can also use the <a routerLink="/sql-lab" class="underline">SQL Lab</a> with its own tables.
            </p>
            <button type="button" class="underline text-blue-700 dark:text-blue-300" (click)="solutionOpen.set(!solutionOpen())" [attr.aria-expanded]="solutionOpen()">
              {{ solutionOpen() ? 'Hide solution' : 'Reveal solution' }}
            </button>
            @if (solutionOpen()) {
              <pre class="overflow-x-auto rounded-lg bg-slate-950 text-slate-100 p-4 text-sm"><code>{{ lesson.solution }}</code></pre>
            }
          </section>
          <section class="space-y-3">
            <h3 class="text-xl font-semibold">Interview checkpoint</h3>
            <p>{{ lesson.question }}</p>
            @for (choice of lesson.choices; track choice; let i = $index) {
              <button type="button" class="block w-full text-left rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-3"
                [attr.aria-pressed]="answer() === i" (click)="choose(i)"
                [class.bg-blue-100]="answer() === i" [class.text-slate-900]="answer() === i">{{ choice }}</button>
            }
            @if (answer() !== undefined) {
              <p role="status" class="leading-7">
                {{ answer() === lesson.correct ? 'Correct. ' + lesson.answer : 'Try again. Review the rules and examples above.' }}
              </p>
            }
            <button type="button" (click)="modelOpen.set(!modelOpen())" class="underline text-blue-700 dark:text-blue-300" [attr.aria-expanded]="modelOpen()">
              {{ modelOpen() ? 'Hide model answer' : 'Show model answer' }}
            </button>
            @if (modelOpen()) { <p class="leading-7">{{ lesson.answer }}</p> }
          </section>
          <section class="space-y-2">
            <label for="guide-notes" class="font-semibold">Your notes</label>
            <textarea id="guide-notes" rows="4" class="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent p-3"
              [value]="note()" (input)="saveNote($event)" placeholder="Explain the idea in your own words."></textarea>
            <p class="text-xs text-slate-500">Notes and progress are saved in this browser when storage is available.</p>
          </section>
          <div class="flex flex-wrap gap-3 items-center border-t border-slate-300 dark:border-slate-700 pt-4">
            <button type="button" [disabled]="index() === 0" (click)="select(index() - 1)" class="rounded-lg border px-4 py-2 disabled:opacity-40">Previous</button>
            <button type="button" [disabled]="answer() !== current().correct" (click)="complete()" class="rounded-lg bg-blue-700 text-white px-4 py-2 disabled:opacity-40">
              {{ isDone(index()) ? 'Completed' : 'Mark complete' }}
            </button>
            <button type="button" [disabled]="index() === lessons.length - 1" (click)="select(index() + 1)" class="rounded-lg border px-4 py-2 disabled:opacity-40">Next</button>
          </div>
          @if (index() === lessons.length - 1) {
            <p>Continue with the <a routerLink="/book/foundation-python-oop/python-internals-generators" class="underline">Python internals handbook</a>
              or the <a routerLink="/paths" class="underline">role study paths</a>.</p>
          }
        </article>
      </div>
    </main>
  `,
})
export class GuidedFoundationsPage {
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly lessons = GUIDED_LESSONS;
  readonly tracks = ['Python', 'SQL', 'Java'];
  readonly index = signal(0);
  readonly current = computed(() => this.lessons[this.index()]);
  readonly progress = signal<GuideProgress>(this.load());
  readonly solutionOpen = signal(false);
  readonly modelOpen = signal(false);
  readonly answer = computed(() => this.progress().answers[lessonKey(this.index())]);
  readonly note = computed(() => this.progress().notes[lessonKey(this.index())] ?? '');

  private load(): GuideProgress {
    if (!this.browser) return emptyProgress();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return emptyProgress();
      const data = JSON.parse(raw) as Partial<GuideProgress>;
      return {
        completed: Array.isArray(data.completed) ? data.completed.filter((v) => typeof v === 'string') : [],
        notes: data.notes && typeof data.notes === 'object' ? data.notes : {},
        answers: data.answers && typeof data.answers === 'object' ? data.answers : {},
      };
    } catch { return emptyProgress(); }
  }

  private save(value: GuideProgress): void {
    this.progress.set(value);
    if (this.browser) {
      try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value)); } catch { /* Storage may be unavailable. */ }
    }
  }

  select(index: number): void {
    if (index < 0 || index >= this.lessons.length) return;
    this.index.set(index);
    this.solutionOpen.set(false);
    this.modelOpen.set(false);
  }

  isDone(index: number): boolean { return this.progress().completed.includes(lessonKey(index)); }

  choose(answer: number): void {
    const p = this.progress();
    this.save({ ...p, answers: { ...p.answers, [lessonKey(this.index())]: answer } });
  }

  saveNote(event: Event): void {
    const p = this.progress();
    this.save({ ...p, notes: { ...p.notes, [lessonKey(this.index())]: (event.target as HTMLTextAreaElement).value } });
  }

  complete(): void {
    if (this.answer() !== this.current().correct || this.isDone(this.index())) return;
    const p = this.progress();
    this.save({ ...p, completed: [...p.completed, lessonKey(this.index())] });
  }
}
