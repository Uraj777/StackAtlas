import { Component, effect, input, OnDestroy, signal } from '@angular/core';
import type { BrowserLessonExercise } from '../data/browser-lesson-exercises';

interface LabResult {
  message?: string;
  error?: string;
  columns?: string[];
  rows?: (string | number | null)[][];
  rowCount?: number;
}

@Component({
  selector: 'app-lesson-code-lab',
  template: `
    <section class="space-y-3 rounded-xl border border-slate-300 p-4 dark:border-slate-700">
      <p class="text-sm">{{ exercise().prompt }}</p>
      <label class="block font-medium" [for]="'lesson-code-' + lessonId()">{{ exercise().language === 'sql' ? 'Your SQL query' : 'Your JavaScript code' }}</label>
      <textarea [id]="'lesson-code-' + lessonId()" rows="7" spellcheck="false"
        class="w-full rounded-lg bg-slate-950 p-3 font-mono text-sm text-white"
        [value]="code()" (input)="edit($event)"></textarea>
      <div class="flex flex-wrap gap-2">
        <button type="button" (click)="run()" [disabled]="running()" class="rounded-lg bg-blue-700 px-4 py-2 text-white disabled:opacity-50">Run &amp; check</button>
        <button type="button" (click)="reset()" class="rounded-lg border px-4 py-2">Reset</button>
        @if (running()) { <button type="button" (click)="stop()" class="rounded-lg border px-4 py-2">Stop</button> }
      </div>
      @if (running()) { <p role="status" class="text-sm">Running your code…</p> }
      @if (result(); as data) {
        <p role="status" class="whitespace-pre-wrap text-sm">{{ data.error ?? data.message }}</p>
        @if (data.columns?.length) {
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <caption class="sr-only">Query results, first 25 rows</caption>
              <thead><tr>@for (column of data.columns; track $index) { <th scope="col" class="border-b p-2">{{ column }}</th> }</tr></thead>
              <tbody>
                @for (row of data.rows; track $index) {
                  <tr>@for (value of row; track $index) { <td class="border-b p-2">{{ value ?? 'NULL' }}</td> }</tr>
                }
              </tbody>
            </table>
          </div>
          <p class="text-xs">{{ data.rowCount }} rows returned. Showing up to 25.</p>
        }
      }
    </section>
  `,
})
export class LessonCodeLab implements OnDestroy {
  readonly exercise = input.required<BrowserLessonExercise>();
  readonly lessonId = input.required<string>();
  readonly code = signal('');
  readonly result = signal<LabResult | null>(null);
  readonly running = signal(false);
  private worker?: Worker;
  private frame?: HTMLIFrameElement;
  private port?: MessagePort;
  private timer?: number;

  constructor() {
    effect(() => {
      const starter = this.exercise().starter;
      const key = this.key();
      this.cleanup();
      this.result.set(null);
      try { this.code.set(localStorage.getItem(key) ?? starter); }
      catch { this.code.set(starter); }
    });
  }

  private key(): string { return 'stackatlas-lesson-code:' + this.lessonId(); }

  private save(code: string): void {
    this.cleanup();
    this.result.set(null);
    this.code.set(code);
    try { localStorage.setItem(this.key(), code); } catch { /* Storage is optional. */ }
  }

  edit(event: Event): void { this.save((event.target as HTMLTextAreaElement).value); }
  reset(): void { this.save(this.exercise().starter); }

  run(): void {
    if (!this.code().trim() || this.code().length > 20000) {
      this.result.set({ error: 'Enter a solution under 20,000 characters.' });
      return;
    }
    this.cleanup();
    this.running.set(true);
    this.result.set(null);
    const exercise = this.exercise();
    const code = this.code();
    this.timer = window.setTimeout(() => this.finish({ error: 'Execution timed out or the runner did not start.' }), 15000);
    try {
      if (exercise.language === 'sql') {
        const worker = new Worker(new URL('../core/lesson-sql.worker', import.meta.url), { type: 'module' });
        this.worker = worker;
        worker.onmessage = ({ data }: MessageEvent<LabResult>) => this.finish(data);
        worker.onerror = () => this.finish({ error: 'The SQL runner could not start.' });
        worker.postMessage({ code, solution: exercise.solution, wasmUrl: new URL('sql-wasm.wasm', document.baseURI).href });
      } else {
        const frame = document.createElement('iframe');
        frame.hidden = true;
        frame.title = 'JavaScript runner';
        frame.sandbox.add('allow-scripts');
        frame.src = new URL('javascript-lab.html', document.baseURI).href;
        this.frame = frame;
        const channel = new MessageChannel();
        this.port = channel.port1;
        channel.port1.onmessage = ({ data }: MessageEvent<LabResult>) => this.finish(data);
        frame.addEventListener('load', () => frame.contentWindow?.postMessage(
          { code, entry: exercise.entry, cases: exercise.cases }, '*', [channel.port2],
        ), { once: true });
        document.body.append(frame);
      }
    } catch (error) {
      this.finish({ error: error instanceof Error ? error.message : 'The runner could not start.' });
    }
  }

  stop(): void { this.finish({ message: 'Execution stopped.' }); }

  private finish(result: LabResult): void {
    this.cleanup();
    this.result.set(result);
  }

  private cleanup(): void {
    if (this.timer !== undefined) clearTimeout(this.timer);
    this.timer = undefined;
    this.worker?.terminate();
    this.worker = undefined;
    this.port?.close();
    this.port = undefined;
    this.frame?.remove();
    this.frame = undefined;
    this.running.set(false);
  }

  ngOnDestroy(): void { this.cleanup(); }
}
