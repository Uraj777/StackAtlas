import { Component, computed, effect, input, OnDestroy, output, signal } from '@angular/core';
import { PYTHON_EXERCISES, PYTHON_FIXTURE } from '../data/python-exercises';

import { LESSON_PYTHON, LESSON_PYTHON_FIXTURE } from '../data/lesson-python';

interface CaseResult { pass: boolean; actual: string; }
interface SandboxMessage { phase: string; message?: string; results?: CaseResult[]; }

@Component({
  selector: 'app-python-dsa-lab',
  template: `
    <section class="rounded-xl border border-slate-300 dark:border-slate-700 p-4 space-y-3" aria-label="Python test bench">
      <h3 class="text-lg font-semibold">Python test bench</h3>
      <p class="text-sm">Edit the starter code, then run it against the examples below.</p>
      <label class="block text-sm font-semibold" for="dsa-python-code">Your Python code</label>
      <textarea id="dsa-python-code" class="w-full rounded-lg bg-slate-950 text-white p-3 font-mono text-sm leading-6"
        rows="9" spellcheck="false" [value]="code()" (input)="edit($event)"></textarea>
      <div class="flex flex-wrap gap-2">
        <button type="button" (click)="run()" [disabled]="running()" class="rounded-lg bg-blue-700 px-4 py-2 text-white disabled:opacity-50">Run &amp; check Python</button>
        <button type="button" (click)="reset()" class="rounded-lg border px-4 py-2">Reset code</button>
        <button type="button" (click)="download()" class="rounded-lg border px-4 py-2">Download Python tests</button>
        @if (running()) {
          <button type="button" (click)="stop()" class="rounded-lg border px-4 py-2">Stop</button>
        }
      </div>
      <p role="status" class="text-sm">{{ status() }}</p>
      <ol class="space-y-2">
        @for (test of exercise().cases; track $index) {
          <li class="rounded-lg bg-slate-100 dark:bg-slate-800 p-3 text-sm space-y-1">
            <p class="font-semibold">Case {{ $index + 1 }} @if (results()[$index]; as result) { · {{ result.pass ? 'Passed' : 'Failed' }} }</p>
            <code class="break-all">{{ test.expression }}</code>
            <p>Expected <code>{{ test.expected }}</code></p>
            @if (results()[$index]; as result) { <p>Received <code class="break-all">{{ result.actual }}</code></p> }
          </li>
        }
      </ol>
    </section>
  `,
})
export class PythonDsaLab implements OnDestroy {
  readonly problemId = input.required<string>();
  readonly passed = output<string>();
  readonly exercise = computed(() => LESSON_PYTHON[this.problemId()] ?? PYTHON_EXERCISES[this.problemId()]);
  private readonly fixture = computed(() => LESSON_PYTHON[this.problemId()] ? LESSON_PYTHON_FIXTURE : PYTHON_FIXTURE);
  readonly code = signal('');
  readonly running = signal(false);
  readonly status = signal('');
  readonly results = signal<CaseResult[]>([]);
  private frame?: HTMLIFrameElement;
  private port?: MessagePort;
  private timeout?: number;

  constructor() {
    effect(() => {
      const exercise = this.exercise();
      const key = this.storageKey();
      this.cleanup();
      this.results.set([]);
      this.status.set('');
      let saved: string | null = null;
      try { saved = localStorage.getItem(key); } catch { /* Storage is optional. */ }
      this.code.set(saved ?? exercise.starter);
    });
  }

  private storageKey(): string { return 'stackatlas-dsa-code:' + this.problemId(); }

  private save(code: string): void {
    this.code.set(code);
    try { localStorage.setItem(this.storageKey(), code); } catch { /* Storage is optional. */ }
  }

  edit(event: Event): void {
    this.cleanup();
    this.results.set([]);
    this.status.set('');
    this.save((event.target as HTMLTextAreaElement).value);
  }

  reset(): void {
    this.cleanup();
    this.results.set([]);
    this.status.set('');
    this.save(this.exercise().starter);
  }

  run(): void {
    if (this.running()) return;
    if (this.code().length > 20000) {
      this.status.set('Keep your solution below 20,000 characters.');
      return;
    }
    this.running.set(true);
    this.results.set([]);
    this.status.set('Starting Python. The first run loads the Python runtime.');
    const frame = document.createElement('iframe');
    frame.hidden = true;
    frame.title = 'Python runner';
    frame.sandbox.add('allow-scripts');
    frame.src = new URL('python-lab.html', document.baseURI).href;
    const channel = new MessageChannel();
    this.frame = frame;
    this.port = channel.port1;
    const id = this.problemId();
    const cases = this.exercise().cases;
    channel.port1.onmessage = ({ data }: MessageEvent<SandboxMessage>) => {
      if (data.phase === 'ready') {
        this.status.set('Running your tests…');
        return;
      }
      this.cleanup();
      if (data.phase === 'done' && data.results?.length === cases.length) {
        this.results.set(data.results);
        const good = data.results.filter((result) => result.pass).length;
        this.status.set(good + ' / ' + cases.length + ' cases passed.');
        if (good === cases.length) this.passed.emit(id);
      } else {
        this.status.set((data.message || 'The Python runner returned an invalid result.') + ' You can download the same tests to run with Python 3.');
      }
    };
    frame.addEventListener('load', () => {
      frame.contentWindow?.postMessage({ code: this.code(), fixture: this.fixture(), cases }, '*', [channel.port2]);
    }, { once: true });
    this.timeout = window.setTimeout(() => {
      this.cleanup();
      this.status.set('The Python runner did not respond. Try again.');
    }, 55000);
    document.body.append(frame);
  }

  download(): void {
    const casesJson = JSON.stringify(this.exercise().cases);
    const script = [
      '# Run with python stackatlas-' + this.problemId() + '.py',
      '# The test helpers below provide the list, tree and graph fixtures.',
      this.fixture(),
      '# --- Edit your solution below ---',
      'import io as _atlas_io',
      'from contextlib import redirect_stdout as _atlas_redirect_stdout',
      '_atlas_output = _atlas_io.StringIO()',
      'with _atlas_redirect_stdout(_atlas_output):',
      ...this.code().split('\n').map(line => '    ' + line),
      '_output = _atlas_output.getvalue()',
      '# --- Test cases ---',
      'import json as _atlas_json',
      'cases = _atlas_json.loads(' + JSON.stringify(casesJson) + ')',
      '',
      'passed = 0',
      'for index, case in enumerate(cases, 1):',
      '    try:',
      '        actual = eval(case["expression"])',
      '        expected = eval(case["expected"], {})',
      '        ok = actual == expected',
      '        passed += bool(ok)',
      '        print(f"Case {index}: {\'PASS\' if ok else \'FAIL\'} | expected {expected!r}, received {actual!r}")',
      '    except Exception as error:',
      '        print(f"Case {index}: FAIL | {type(error).__name__}: {error}")',
      'print(f"{passed}/{len(cases)} cases passed")',
      'raise SystemExit(0 if passed == len(cases) else 1)',
      '',
    ].join('\n');
    const url = URL.createObjectURL(new Blob([script], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'stackatlas-' + this.problemId() + '.py';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  stop(): void {
    this.cleanup();
    this.status.set('Run stopped.');
  }

  private cleanup(): void {
    if (this.timeout !== undefined) clearTimeout(this.timeout);
    this.timeout = undefined;
    this.port?.close();
    this.port = undefined;
    this.frame?.remove();
    this.frame = undefined;
    this.running.set(false);
  }

  ngOnDestroy(): void { this.cleanup(); }
}
