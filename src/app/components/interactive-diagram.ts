import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { DiagramEdge, InteractiveDiagramSpec } from '../core/models';
import { evaluateDiagramSimulation } from '../core/study-engine';

@Component({
  selector: 'app-interactive-diagram',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
      aria-label="Interactive system architecture diagram"
    >
      <!-- Top Header Strip -->
      <div
        class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-6 py-4 border-b border-slate-200 dark:border-slate-800"
      >
        <div>
          <h3 class="text-base font-semibold text-slate-900 dark:text-slate-100">
            {{ spec().title }}
          </h3>
          <p class="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            {{ spec().subtitle }}
          </p>
        </div>

        <!-- Dual-Coded Status Indicator (Icon + Explicit Text, Never Color Alone) -->
        <div
          class="flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0"
          [class.text-emerald-700]="readout().status === 'nominal'"
          [class.dark:text-emerald-400]="readout().status === 'nominal'"
          [class.text-amber-700]="readout().status === 'elevated'"
          [class.dark:text-amber-400]="readout().status === 'elevated'"
          [class.text-red-700]="readout().status === 'critical'"
          [class.dark:text-red-400]="readout().status === 'critical'"
          data-testid="diagram-status"
        >
          <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">
            @switch (readout().status) {
              @case ('nominal') { check_circle }
              @case ('elevated') { warning }
              @case ('critical') { error }
            }
          </mat-icon>
          <span>{{ readout().statusLabel }}</span>
        </div>
      </div>

      <!-- Two-Zone Educational Sandbox Layout (65% Stage / 35% Control & Concept Deck) -->
      <div class="grid grid-cols-1 lg:grid-cols-12">
        <!-- Left Zone: Interactive Visual Stage -->
        <div
          class="lg:col-span-7 xl:col-span-8 p-5 sm:p-6 bg-[#F8FAFC] dark:bg-[#0B1120] border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-4"
        >
          <!-- Interactive Mode Switcher -->
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div
              class="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800"
              role="group"
              aria-label="Architecture mode comparison"
            >
              @for (mode of spec().modes; track mode.label; let idx = $index) {
                <button
                  type="button"
                  (click)="setMode(idx === 0 ? 0 : 1)"
                  class="px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600"
                  [class.bg-white]="modeIndex() === idx"
                  [class.dark:bg-slate-900]="modeIndex() === idx"
                  [class.text-slate-900]="modeIndex() === idx"
                  [class.dark:text-slate-100]="modeIndex() === idx"
                  [class.shadow-sm]="modeIndex() === idx"
                  [class.text-slate-600]="modeIndex() !== idx"
                  [class.dark:text-slate-400]="modeIndex() !== idx"
                >
                  {{ mode.label }}
                </button>
              }
            </div>

            <span class="text-xs font-tech tabular-nums text-slate-500 dark:text-slate-400">
              Step {{ stepIndex() + 1 }} / {{ spec().steps.length }}
            </span>
          </div>

          <!-- Interactive Blueprint SVG Canvas -->
          <div class="relative w-full overflow-x-auto">
            <svg
              viewBox="0 0 680 326"
              class="w-full min-w-[540px] h-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
              role="img"
              [attr.aria-label]="spec().title + ' interactive architecture canvas'"
            >
              <defs>
                <pattern
                  [id]="'bp-' + spec().id"
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 24 0 L 0 0 0 24"
                    fill="none"
                    class="stroke-slate-200/70 dark:stroke-slate-800/80"
                    stroke-width="0.75"
                  />
                </pattern>
                <marker
                  [id]="'arrow-idle-' + spec().id"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="4"
                  orient="auto"
                >
                  <path d="M 0 1 L 7 4 L 0 7 z" class="fill-slate-400 dark:fill-slate-600" />
                </marker>
                <marker
                  [id]="'arrow-active-' + spec().id"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="4"
                  orient="auto"
                >
                  <path
                    d="M 0 1 L 7 4 L 0 7 z"
                    [attr.class]="
                      readout().status === 'critical'
                        ? 'fill-red-600 dark:fill-red-400'
                        : 'fill-blue-700 dark:fill-blue-400'
                    "
                  />
                </marker>
              </defs>

              <!-- Grid Backdrop -->
              <rect width="680" height="326" [attr.fill]="'url(#bp-' + spec().id + ')'" />

              <!-- Edges -->
              @for (edge of spec().edges; track edge.id) {
                @let geom = computeEdgePath(edge);
                @let active = isEdgeActive(edge);
                <g>
                  <path
                    [attr.d]="geom.path"
                    fill="none"
                    [attr.stroke-width]="active ? 2.5 : 1.5"
                    [attr.class]="
                      active
                        ? readout().status === 'critical'
                          ? 'stroke-red-600 dark:stroke-red-400 diagram-flow-active'
                          : 'stroke-blue-700 dark:stroke-blue-400 diagram-flow-active'
                        : 'stroke-slate-300 dark:stroke-slate-700'
                    "
                    [attr.marker-end]="
                      active
                        ? 'url(#arrow-active-' + spec().id + ')'
                        : 'url(#arrow-idle-' + spec().id + ')'
                    "
                  />
                  @if (edge.label) {
                    <rect
                      [attr.x]="geom.midX - 44"
                      [attr.y]="geom.midY - 11"
                      width="88"
                      height="20"
                      rx="4"
                      class="fill-white/95 dark:fill-slate-900/95 stroke-slate-200 dark:stroke-slate-800"
                      stroke-width="0.8"
                    />
                    <text
                      [attr.x]="geom.midX"
                      [attr.y]="geom.midY + 3"
                      text-anchor="middle"
                      class="text-[10px] font-tech fill-slate-700 dark:fill-slate-300"
                    >
                      {{ edge.label }}
                    </text>
                  }
                </g>
              }

              <!-- Nodes -->
              @for (node of spec().nodes; track node.id) {
                @let isActive = isNodeActive(node.id);
                <g
                  (click)="focusNode(node.id)"
                  class="cursor-pointer"
                  role="button"
                  tabindex="0"
                  [attr.aria-label]="'Inspect ' + node.label + ': ' + node.sublabel"
                  (keydown.enter)="focusNode(node.id)"
                >
                  <rect
                    [attr.x]="node.x"
                    [attr.y]="node.y"
                    [attr.width]="node.width"
                    [attr.height]="node.height"
                    rx="10"
                    [attr.stroke-width]="isActive ? 2.2 : 1.2"
                    [attr.class]="
                      isActive
                        ? readout().status === 'critical'
                          ? 'fill-red-50 dark:fill-red-950/40 stroke-red-600 dark:stroke-red-400'
                          : 'fill-blue-50 dark:fill-blue-950/50 stroke-blue-700 dark:stroke-blue-400'
                        : 'fill-white dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700'
                    "
                  />
                  <text
                    [attr.x]="node.x + node.width / 2"
                    [attr.y]="node.y + node.height / 2 - 5"
                    text-anchor="middle"
                    class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100"
                  >
                    {{ node.label }}
                  </text>
                  <text
                    [attr.x]="node.x + node.width / 2"
                    [attr.y]="node.y + node.height / 2 + 13"
                    text-anchor="middle"
                    class="text-[10px] font-tech fill-slate-500 dark:fill-slate-400"
                  >
                    {{ node.sublabel }}
                  </text>
                </g>
              }
            </svg>
          </div>

          <!-- Playback Controls & Step Bar -->
          <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div class="flex items-center gap-2">
              <button
                type="button"
                (click)="prevStep()"
                [disabled]="stepIndex() === 0"
                class="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
              >
                <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">chevron_left</mat-icon>
                <span>Previous</span>
              </button>

              <button
                type="button"
                (click)="nextStep()"
                [disabled]="stepIndex() === spec().steps.length - 1"
                class="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 dark:hover:bg-blue-500 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Next Step</span>
                <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">chevron_right</mat-icon>
              </button>

              <button
                type="button"
                (click)="toggleAutoPlay()"
                class="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">
                  {{ isPlaying() ? 'pause' : 'play_arrow' }}
                </mat-icon>
                <span>{{ isPlaying() ? 'Pause' : 'Auto-Play' }}</span>
              </button>

              <button
                type="button"
                (click)="resetDiagram()"
                aria-label="Reset diagram simulation"
                class="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
              >
                <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">restart_alt</mat-icon>
                <span>Reset</span>
              </button>
            </div>

            <!-- Direct Step Selectors -->
            <div class="flex items-center gap-1.5" role="tablist" aria-label="Diagram stages">
              @for (st of spec().steps; track st.title; let idx = $index) {
                <button
                  type="button"
                  role="tab"
                  [attr.aria-selected]="stepIndex() === idx"
                  [attr.aria-label]="'Jump to ' + st.title"
                  (click)="goToStep(idx)"
                  class="w-7 h-7 rounded-md text-xs font-tech tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
                  [class.bg-blue-700]="stepIndex() === idx"
                  [class.text-white]="stepIndex() === idx"
                  [class.bg-slate-200]="stepIndex() !== idx"
                  [class.dark:bg-slate-800]="stepIndex() !== idx"
                  [class.text-slate-700]="stepIndex() !== idx"
                  [class.dark:text-slate-300]="stepIndex() !== idx"
                >
                  {{ idx + 1 }}
                </button>
              }
            </div>
          </div>
        </div>

        <!-- Right Zone: Control & Live Concept Deck -->
        <div class="lg:col-span-5 xl:col-span-4 p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div class="space-y-5">
            <!-- Current Stage Narrative -->
            <div>
              <p class="text-xs font-medium text-blue-700 dark:text-blue-400">
                Active Stage
              </p>
              <h4
                class="text-base font-semibold text-slate-900 dark:text-slate-100 mt-1"
                data-testid="diagram-step-title"
              >
                {{ activeStep().title }}
              </h4>
              <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300 mt-2">
                {{ activeStep().summary }}
              </p>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-2.5 pt-2.5 border-t border-slate-100 dark:border-slate-800">
                Interview note: {{ activeStep().highlightMetricNote }}
              </p>
            </div>

            <!-- Interactive Parameter Slider -->
            <div class="pt-4 border-t border-slate-200 dark:border-slate-800">
              <div class="flex items-center justify-between gap-2 mb-2">
                <label
                  [for]="'slider-' + spec().id"
                  class="text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  {{ spec().slider.label }}
                </label>
                <span
                  class="text-xs font-tech font-semibold tabular-nums text-slate-900 dark:text-slate-100"
                  data-testid="diagram-slider-value"
                >
                  {{ sliderValue() }} {{ spec().slider.unit }}
                </span>
              </div>
              <input
                [id]="'slider-' + spec().id"
                type="range"
                [min]="spec().slider.min"
                [max]="spec().slider.max"
                [step]="spec().slider.step"
                [value]="sliderValue()"
                (input)="onSliderInput($event)"
                class="w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
              />
              <div class="flex justify-between text-[11px] font-tech tabular-nums text-slate-400 mt-1">
                <span>{{ spec().slider.min }} {{ spec().slider.unit }}</span>
                <span>{{ spec().slider.max }} {{ spec().slider.unit }}</span>
              </div>
            </div>

            <!-- Live Computed Metrics -->
            <div class="pt-4 border-t border-slate-200 dark:border-slate-800">
              <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 divide-y divide-slate-200 dark:divide-slate-800">
                @for (m of readout().metrics; track m.label) {
                  <div class="flex items-center justify-between gap-3 px-3.5 py-2.5">
                    <span class="text-xs text-slate-600 dark:text-slate-400">
                      {{ m.label }}
                    </span>
                    <span class="text-sm font-tech font-semibold tabular-nums text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0">
                      {{ m.value }}
                    </span>
                  </div>
                }
              </div>
            </div>
          </div>

          <!-- Dynamic Live Insight -->
          <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80">
            <div class="flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
              <mat-icon class="!text-[16px] !w-[16px] !h-[16px] text-blue-700 dark:text-blue-400">
                insights
              </mat-icon>
              <span>Live System Trade-off</span>
            </div>
            <p class="text-xs leading-relaxed text-slate-600 dark:text-slate-300 mt-1.5">
              {{ readout().liveInsight }}
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class InteractiveDiagram {
  readonly spec = input.required<InteractiveDiagramSpec>();

  readonly stepIndex = signal(0);
  readonly modeIndex = signal<0 | 1>(0);
  readonly sliderValue = signal(0);
  readonly isPlaying = signal(false);

  private timerId: ReturnType<typeof setInterval> | null = null;
  private readonly destroyRef = inject(DestroyRef);

  readonly activeStep = computed(() => {
    const steps = this.spec().steps;
    return steps[Math.min(this.stepIndex(), steps.length - 1)] ?? steps[0];
  });

  readonly readout = computed(() =>
    evaluateDiagramSimulation(
      this.spec().id,
      this.stepIndex(),
      this.modeIndex(),
      this.sliderValue(),
    ),
  );

  constructor() {
    effect(() => {
      const current = this.spec();
      this.stepIndex.set(0);
      this.modeIndex.set(0);
      this.sliderValue.set(current.slider.defaultValue);
      this.stopAutoPlay();
    });

    this.destroyRef.onDestroy(() => this.stopAutoPlay());
  }

  setMode(idx: 0 | 1): void {
    this.modeIndex.set(idx);
  }

  onSliderInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    const numeric = Number(target.value);
    if (!Number.isNaN(numeric)) {
      this.sliderValue.set(numeric);
    }
  }

  nextStep(): void {
    const max = this.spec().steps.length - 1;
    this.stepIndex.update((v) => Math.min(max, v + 1));
  }

  prevStep(): void {
    this.stepIndex.update((v) => Math.max(0, v - 1));
  }

  goToStep(idx: number): void {
    this.stopAutoPlay();
    this.stepIndex.set(idx);
  }

  focusNode(nodeId: string): void {
    const idx = this.spec().steps.findIndex((s) => s.activeNodeIds.includes(nodeId));
    if (idx >= 0) {
      this.stopAutoPlay();
      this.stepIndex.set(idx);
    }
  }

  toggleAutoPlay(): void {
    if (this.isPlaying()) {
      this.stopAutoPlay();
      return;
    }
    this.isPlaying.set(true);
    this.timerId = setInterval(() => {
      const total = this.spec().steps.length;
      this.stepIndex.update((v) => (v + 1) % total);
    }, 2400);
  }

  resetDiagram(): void {
    this.stopAutoPlay();
    this.stepIndex.set(0);
    this.modeIndex.set(0);
    this.sliderValue.set(this.spec().slider.defaultValue);
  }

  isNodeActive(nodeId: string): boolean {
    return this.activeStep().activeNodeIds.includes(nodeId);
  }

  isEdgeActive(edge: DiagramEdge): boolean {
    return edge.activeInSteps.includes(this.stepIndex());
  }

  computeEdgePath(edge: DiagramEdge): { path: string; midX: number; midY: number } {
    const nodes = this.spec().nodes;
    const from = nodes.find((n) => n.id === edge.from);
    const to = nodes.find((n) => n.id === edge.to);
    if (!from || !to) {
      return { path: '', midX: 0, midY: 0 };
    }

    const fromCx = from.x + from.width / 2;
    const fromCy = from.y + from.height / 2;
    const toCx = to.x + to.width / 2;
    const toCy = to.y + to.height / 2;

    // Feedback loop (going right-to-left) arcs cleanly above nodes
    if (toCx < fromCx - 20) {
      const startX = fromCx;
      const startY = from.y;
      const endX = toCx;
      const endY = to.y;
      const archY = Math.min(startY, endY) - 54;
      return {
        path: `M ${startX} ${startY} Q ${(startX + endX) / 2} ${archY} ${endX} ${endY}`,
        midX: (startX + endX) / 2,
        midY: archY + 20,
      };
    }

    // Vertical drop to lower auxiliary node
    if (Math.abs(toCy - fromCy) > 70 && Math.abs(toCx - fromCx) < 120) {
      const startX = fromCx;
      const startY = toCy > fromCy ? from.y + from.height : from.y;
      const endX = toCx;
      const endY = toCy > fromCy ? to.y : to.y + to.height;
      return {
        path: `M ${startX} ${startY} L ${endX} ${endY}`,
        midX: (startX + endX) / 2,
        midY: (startY + endY) / 2,
      };
    }

    // Left-to-right smooth horizontal or gentle diagonal curve
    const startX = from.x + from.width;
    const startY = fromCy;
    const endX = to.x;
    const endY = toCy;
    const ctrlOffset = Math.max(24, (endX - startX) * 0.45);
    return {
      path: `M ${startX} ${startY} C ${startX + ctrlOffset} ${startY}, ${endX - ctrlOffset} ${endY}, ${endX} ${endY}`,
      midX: (startX + endX) / 2,
      midY: (startY + endY) / 2 - 14,
    };
  }

  private stopAutoPlay(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    this.isPlaying.set(false);
  }
}
