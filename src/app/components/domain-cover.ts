import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { DomainBook } from '../core/models';

@Component({
  selector: 'app-domain-cover',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative aspect-[4/3] w-full overflow-hidden rounded-t-xl bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800"
    >
      @if (domain().coverImage && !imageFailed()) {
        <img
          [src]="domain().coverImage?.startsWith('/') ? domain().coverImage?.slice(1) : domain().coverImage"
          [alt]="domain().title + ' technical editorial cover illustration'"
          referrerpolicy="no-referrer"
          (error)="imageFailed.set(true)"
          class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      } @else {
        <!-- Bespoke Swiss-Editorial Architectural Technical Plate -->
        <svg
          viewBox="0 0 400 300"
          class="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]"
          aria-hidden="true"
        >
          <defs>
            <pattern
              [id]="'grid-' + domain().slug"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                class="stroke-slate-300/60 dark:stroke-slate-700/50"
                stroke-width="0.7"
              />
            </pattern>
          </defs>
          <rect
            width="400"
            height="300"
            class="fill-[#F3F5F8] dark:fill-[#0F172A]"
          />
          <rect
            width="400"
            height="300"
            [attr.fill]="'url(#grid-' + domain().slug + ')'"
          />

          @switch (domain().coverPattern) {
            @case ('event-loop') {
              <circle
                cx="200"
                cy="150"
                r="82"
                fill="none"
                class="stroke-slate-800 dark:stroke-slate-200"
                stroke-width="2"
              />
              <circle
                cx="200"
                cy="150"
                r="56"
                fill="none"
                class="stroke-blue-700 dark:stroke-blue-400"
                stroke-width="2.5"
                stroke-dasharray="10 6"
              />
              <rect
                x="66"
                y="112"
                width="68"
                height="76"
                rx="6"
                class="fill-white dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-300"
                stroke-width="1.5"
              />
              <line x1="78" y1="134" x2="122" y2="134" class="stroke-blue-700 dark:stroke-blue-400" stroke-width="2" />
              <line x1="78" y1="150" x2="122" y2="150" class="stroke-slate-400" stroke-width="1.5" />
              <line x1="78" y1="166" x2="112" y2="166" class="stroke-slate-400" stroke-width="1.5" />
              <rect
                x="266"
                y="96"
                width="74"
                height="38"
                rx="6"
                class="fill-blue-700 dark:fill-blue-500"
              />
              <rect
                x="266"
                y="164"
                width="74"
                height="38"
                rx="6"
                class="fill-white dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-300"
                stroke-width="1.5"
              />
              <circle cx="200" cy="68" r="7" class="fill-blue-700 dark:fill-blue-400" />
              <circle cx="200" cy="232" r="7" class="fill-slate-800 dark:fill-slate-200" />
            }
            @case ('pipeline') {
              <path
                d="M 48 150 C 120 150, 120 88, 196 88 L 336 88"
                fill="none"
                class="stroke-blue-700 dark:stroke-blue-400"
                stroke-width="2.5"
              />
              <path
                d="M 48 150 C 120 150, 120 212, 196 212 L 336 212"
                fill="none"
                class="stroke-slate-700 dark:stroke-slate-300"
                stroke-width="2"
              />
              <path
                d="M 48 150 L 336 150"
                fill="none"
                class="stroke-slate-400 dark:stroke-slate-500"
                stroke-width="1.5"
                stroke-dasharray="5 5"
              />
              <rect x="38" y="130" width="44" height="40" rx="6" class="fill-white dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" stroke-width="1.5" />
              <rect x="172" y="68" width="60" height="40" rx="6" class="fill-blue-700 dark:fill-blue-500" />
              <rect x="172" y="192" width="60" height="40" rx="6" class="fill-white dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" stroke-width="1.5" />
              <rect x="306" y="74" width="48" height="152" rx="6" class="fill-white dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" stroke-width="1.5" />
              <line x1="316" y1="104" x2="344" y2="104" class="stroke-blue-700 dark:stroke-blue-400" stroke-width="2.5" />
              <line x1="316" y1="134" x2="344" y2="134" class="stroke-blue-700 dark:stroke-blue-400" stroke-width="2.5" />
              <line x1="316" y1="164" x2="344" y2="164" class="stroke-slate-400" stroke-width="2" />
              <line x1="316" y1="194" x2="344" y2="194" class="stroke-slate-400" stroke-width="2" />
            }
            @case ('packet-grid') {
              <rect x="76" y="54" width="248" height="36" rx="5" class="fill-white dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-300" stroke-width="1.5" />
              <rect x="96" y="106" width="208" height="36" rx="5" class="fill-blue-700/10 dark:fill-blue-500/20 stroke-blue-700 dark:stroke-blue-400" stroke-width="1.8" />
              <rect x="116" y="158" width="168" height="36" rx="5" class="fill-white dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-300" stroke-width="1.5" />
              <rect x="136" y="210" width="128" height="36" rx="5" class="fill-slate-900 dark:fill-slate-200" />
              <line x1="200" y1="34" x2="200" y2="266" class="stroke-blue-700 dark:stroke-blue-400" stroke-width="1.5" stroke-dasharray="4 4" />
              <circle cx="200" cy="124" r="8" class="fill-blue-700 dark:fill-blue-400" />
            }
            @case ('cluster') {
              <polygon
                points="200,52 288,102 288,198 200,248 112,198 112,102"
                fill="none"
                class="stroke-slate-800 dark:stroke-slate-200"
                stroke-width="2"
              />
              <polygon
                points="200,88 256,120 256,180 200,212 144,180 144,120"
                class="fill-blue-700/10 dark:fill-blue-500/20 stroke-blue-700 dark:stroke-blue-400"
                stroke-width="2"
              />
              <circle cx="200" cy="52" r="9" class="fill-blue-700 dark:fill-blue-400" />
              <circle cx="288" cy="102" r="8" class="fill-white dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" stroke-width="2" />
              <circle cx="288" cy="198" r="8" class="fill-white dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" stroke-width="2" />
              <circle cx="200" cy="248" r="8" class="fill-white dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" stroke-width="2" />
              <circle cx="112" cy="198" r="8" class="fill-white dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" stroke-width="2" />
              <circle cx="112" cy="102" r="8" class="fill-white dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" stroke-width="2" />
              <circle cx="200" cy="150" r="14" class="fill-slate-900 dark:fill-slate-100" />
            }
            @case ('dialogue') {
              <rect x="64" y="68" width="164" height="68" rx="10" class="fill-white dark:fill-slate-800 stroke-slate-800 dark:stroke-slate-200" stroke-width="1.8" />
              <line x1="86" y1="92" x2="202" y2="92" class="stroke-blue-700 dark:stroke-blue-400" stroke-width="2.5" />
              <line x1="86" y1="112" x2="176" y2="112" class="stroke-slate-400" stroke-width="2" />
              <rect x="172" y="164" width="164" height="68" rx="10" class="fill-blue-700/10 dark:fill-blue-500/20 stroke-blue-700 dark:stroke-blue-400" stroke-width="1.8" />
              <line x1="194" y1="188" x2="314" y2="188" class="stroke-slate-900 dark:stroke-slate-100" stroke-width="2.5" />
              <line x1="194" y1="208" x2="282" y2="208" class="stroke-blue-700 dark:stroke-blue-400" stroke-width="2" />
              <path d="M 228 102 C 266 102, 266 140, 254 164" fill="none" class="stroke-slate-600 dark:stroke-slate-400" stroke-width="1.6" stroke-dasharray="4 4" />
              <circle cx="228" cy="102" r="6" class="fill-blue-700 dark:fill-blue-400" />
              <circle cx="254" cy="164" r="6" class="fill-slate-900 dark:fill-slate-100" />
            }
            @case ('ticket-flow') {
              <rect x="52" y="64" width="90" height="52" rx="8" class="fill-white dark:fill-slate-800 stroke-slate-700 dark:stroke-slate-300" stroke-width="1.6" />
              <rect x="155" y="124" width="90" height="52" rx="8" class="fill-blue-700/12 dark:fill-blue-500/20 stroke-blue-700 dark:stroke-blue-400" stroke-width="1.8" />
              <rect x="258" y="184" width="90" height="52" rx="8" class="fill-slate-900 dark:fill-slate-200" />
              <path d="M 142 90 L 200 90 L 200 124" fill="none" class="stroke-blue-700 dark:stroke-blue-400" stroke-width="2" />
              <path d="M 245 150 L 303 150 L 303 184" fill="none" class="stroke-slate-700 dark:stroke-slate-300" stroke-width="2" />
              <circle cx="97" cy="90" r="8" class="fill-blue-700 dark:fill-blue-400" />
              <circle cx="200" cy="150" r="8" class="fill-blue-700 dark:fill-blue-400" />
              <circle cx="303" cy="210" r="8" class="fill-white dark:fill-slate-900" />
            }
            @default {
              <circle cx="200" cy="150" r="90" fill="none" class="stroke-slate-800 dark:stroke-slate-200" stroke-width="2" />
              <circle cx="200" cy="150" r="54" fill="none" class="stroke-blue-700 dark:stroke-blue-400" stroke-width="2" stroke-dasharray="8 5" />
              <line x1="200" y1="60" x2="200" y2="240" class="stroke-slate-400/70" stroke-width="1" />
              <line x1="110" y1="150" x2="290" y2="150" class="stroke-slate-400/70" stroke-width="1" />
              <circle cx="200" cy="60" r="10" class="fill-blue-700 dark:fill-blue-400" />
              <circle cx="278" cy="195" r="10" class="fill-slate-900 dark:fill-slate-100" />
              <circle cx="122" cy="195" r="10" class="fill-white dark:fill-slate-800 stroke-blue-700 dark:stroke-blue-400" stroke-width="2.5" />
              <circle cx="200" cy="150" r="10" class="fill-blue-700/20 stroke-blue-700 dark:stroke-blue-400" stroke-width="2" />
            }
          }
        </svg>
      }
    </div>
  `,
})
export class DomainCover {
  readonly domain = input.required<DomainBook>();
  readonly imageFailed = signal(false);
}
