import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { splitInlineCode } from '../core/study-engine';

@Component({
  selector: 'app-rich-text',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline' },
  template: `@for (seg of segments(); track $index) {@if (seg.isCode) {<code class="px-1.5 py-0.5 mx-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-blue-200 font-tech text-[0.88em] border border-slate-200/80 dark:border-slate-700/80">{{ seg.text }}</code>} @else {{{ seg.text }}}}`,
})
export class RichText {
  readonly text = input.required<string>();
  protected readonly segments = computed(() => splitInlineCode(this.text()));
}
