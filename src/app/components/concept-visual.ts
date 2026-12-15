import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ConceptVisualSpec } from '../core/models';

@Component({
  selector: 'app-concept-visual',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure
      class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
      aria-label="Visual concept diagram"
    >
      <div class="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4">
        <div>
          <p class="text-xs font-medium text-blue-700 dark:text-blue-400">
            Visual Textbook Schematic
          </p>
          <h3 class="text-base font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
            {{ spec().title }}
          </h3>
          <p class="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            {{ spec().caption }}
          </p>
        </div>
        <mat-icon class="text-blue-700 dark:text-blue-400 shrink-0 !text-[22px] !w-[22px] !h-[22px]">
          schema
        </mat-icon>
      </div>

      <div class="p-4 sm:p-6 bg-[#F8FAFC] dark:bg-[#0B1120] overflow-x-auto">
        <svg
          viewBox="0 0 760 270"
          class="w-full min-w-[600px] h-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
          role="img"
          [attr.aria-label]="spec().title"
        >
          @switch (spec().kind) {
            @case ('bias-variance') {
              <!-- Axes -->
              <line x1="70" y1="225" x2="430" y2="225" class="stroke-slate-400 dark:stroke-slate-600" stroke-width="1.5" />
              <line x1="70" y1="35" x2="70" y2="225" class="stroke-slate-400 dark:stroke-slate-600" stroke-width="1.5" />
              <text x="250" y="250" text-anchor="middle" class="text-[11px] font-semibold fill-slate-600 dark:fill-slate-400">Model Complexity (Simple → Very Deep)</text>
              <text x="28" y="130" text-anchor="middle" transform="rotate(-90 28 130)" class="text-[11px] font-semibold fill-slate-600 dark:fill-slate-400">Prediction Error</text>
              <!-- Sweet spot band -->
              <rect x="215" y="40" width="70" height="184" class="fill-emerald-50/80 dark:fill-emerald-950/30" />
              <line x1="250" y1="40" x2="250" y2="225" class="stroke-emerald-600 dark:stroke-emerald-400" stroke-dasharray="4 4" stroke-width="1.5" />
              <text x="250" y="32" text-anchor="middle" class="text-[10px] font-semibold fill-emerald-700 dark:fill-emerald-400">SWEET SPOT</text>
              <!-- Training Error Curve -->
              <path d="M 85 70 Q 200 185 415 212" fill="none" class="stroke-blue-600 dark:stroke-blue-400" stroke-width="3" />
              <text x="355" y="200" class="text-[11px] font-semibold fill-blue-700 dark:fill-blue-400">Train Error ↓</text>
              <!-- Validation Error U-Curve -->
              <path d="M 85 60 Q 245 205 415 68" fill="none" class="stroke-red-600 dark:stroke-red-400" stroke-width="3" />
              <text x="332" y="60" class="text-[11px] font-semibold fill-red-700 dark:fill-red-400">Validation Error ↗</text>
              <!-- Zone Labels -->
              <text x="140" y="210" text-anchor="middle" class="text-[10px] font-tech fill-amber-700 dark:fill-amber-400">UNDERFITTING (High Bias)</text>
              <text x="355" y="155" text-anchor="middle" class="text-[10px] font-tech fill-red-700 dark:fill-red-400">OVERFITTING (High Variance)</text>
              <!-- Right Side Diagnosis Cards -->
              <rect x="465" y="35" width="270" height="62" rx="10" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-300 dark:stroke-amber-800" />
              <text x="480" y="56" class="text-[12px] font-semibold fill-amber-900 dark:fill-amber-200">High Bias (Too Simple)</text>
              <text x="480" y="74" class="text-[11px] fill-slate-700 dark:fill-slate-300">Train: 65% · Val: 64% → Both bad</text>
              <text x="480" y="89" class="text-[10px] font-tech fill-amber-800 dark:fill-amber-300">Fix: richer features, deeper model</text>
              <rect x="465" y="108" width="270" height="62" rx="10" class="fill-emerald-50 dark:fill-emerald-950/30 stroke-emerald-300 dark:stroke-emerald-800" />
              <text x="480" y="129" class="text-[12px] font-semibold fill-emerald-900 dark:fill-emerald-200">Balanced Fit (Goal)</text>
              <text x="480" y="147" class="text-[11px] fill-slate-700 dark:fill-slate-300">Train: 93% · Val: 91% → Small gap</text>
              <text x="480" y="162" class="text-[10px] font-tech fill-emerald-800 dark:fill-emerald-300">Generalizes cleanly to unseen users</text>
              <rect x="465" y="181" width="270" height="62" rx="10" class="fill-red-50 dark:fill-red-950/30 stroke-red-300 dark:stroke-red-800" />
              <text x="480" y="202" class="text-[12px] font-semibold fill-red-900 dark:fill-red-200">High Variance (Memorized Noise)</text>
              <text x="480" y="220" class="text-[11px] fill-slate-700 dark:fill-slate-300">Train: 99% · Val: 70% → Huge gap</text>
              <text x="480" y="235" class="text-[10px] font-tech fill-red-800 dark:fill-red-300">Fix: L1/L2, dropout, more data</text>
            }

            @case ('attention-matrix') {
              <text x="380" y="28" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">How Self-Attention Resolves "The animal didn't cross the street because IT was tired"</text>
              <!-- Query Token -->
              <rect x="36" y="95" width="135" height="72" rx="10" class="fill-blue-50 dark:fill-blue-950/50 stroke-blue-600 dark:stroke-blue-400" stroke-width="2" />
              <text x="103" y="124" text-anchor="middle" class="text-[13px] font-semibold fill-blue-900 dark:fill-blue-200">Query Token: "IT"</text>
              <text x="103" y="145" text-anchor="middle" class="text-[10px] font-tech fill-blue-700 dark:fill-blue-300">Q = W_q · x("it")</text>
              <!-- Weighted Bars to Key Tokens -->
              <text x="315" y="62" text-anchor="middle" class="text-[11px] font-semibold fill-slate-600 dark:fill-slate-400">Softmax( Q · Kᵀ / √d_k ) Attention Weights</text>
              <!-- Row 1: animal -->
              <rect x="235" y="75" width="220" height="30" rx="6" class="fill-slate-100 dark:fill-slate-800" />
              <rect x="235" y="75" width="150" height="30" rx="6" class="fill-blue-600 dark:fill-blue-500" />
              <text x="245" y="94" class="text-[11px] font-semibold fill-white">animal  (0.68)</text>
              <!-- Row 2: tired -->
              <rect x="235" y="114" width="220" height="30" rx="6" class="fill-slate-100 dark:fill-slate-800" />
              <rect x="235" y="114" width="52" height="30" rx="6" class="fill-blue-400 dark:fill-blue-600" />
              <text x="295" y="133" class="text-[11px] font-medium fill-slate-800 dark:fill-slate-200">tired (0.21)</text>
              <!-- Row 3: street -->
              <rect x="235" y="153" width="220" height="30" rx="6" class="fill-slate-100 dark:fill-slate-800" />
              <rect x="235" y="153" width="18" height="30" rx="6" class="fill-slate-400 dark:fill-slate-600" />
              <text x="262" y="172" class="text-[11px] fill-slate-700 dark:fill-slate-300">street (0.07)</text>
              <!-- Row 4: the -->
              <rect x="235" y="192" width="220" height="30" rx="6" class="fill-slate-100 dark:fill-slate-800" />
              <rect x="235" y="192" width="10" height="30" rx="6" class="fill-slate-300 dark:fill-slate-700" />
              <text x="255" y="211" class="text-[11px] fill-slate-600 dark:fill-slate-400">other tokens (0.04)</text>
              <!-- Arrows -->
              <line x1="171" y1="131" x2="228" y2="90" class="stroke-blue-600 dark:stroke-blue-400" stroke-width="2.5" />
              <line x1="171" y1="131" x2="228" y2="129" class="stroke-blue-400" stroke-width="1.5" />
              <line x1="171" y1="131" x2="228" y2="168" class="stroke-slate-300 dark:stroke-slate-700" stroke-width="1" />
              <!-- Output Contextual Vector -->
              <line x1="462" y1="140" x2="508" y2="140" class="stroke-emerald-600 dark:stroke-emerald-400" stroke-width="2.5" />
              <rect x="512" y="82" width="218" height="118" rx="12" class="fill-emerald-50 dark:fill-emerald-950/30 stroke-emerald-500" stroke-width="1.8" />
              <text x="621" y="108" text-anchor="middle" class="text-[12px] font-semibold fill-emerald-900 dark:fill-emerald-200">New Contextual Vector</text>
              <text x="621" y="130" text-anchor="middle" class="text-[11px] font-tech fill-slate-700 dark:fill-slate-300">0.68·V(animal) + 0.21·V(tired)</text>
              <text x="621" y="152" text-anchor="middle" class="text-[11px] fill-slate-600 dark:fill-slate-300">"IT" now carries the meaning</text>
              <text x="621" y="168" text-anchor="middle" class="text-[11px] fill-slate-600 dark:fill-slate-300">of "tired animal" directly!</text>
              <text x="380" y="252" text-anchor="middle" class="text-[11px] font-tech fill-slate-500 dark:fill-slate-400">Every token looks at every other token in parallel — no waiting for sequential RNN steps</text>
            }

            @case ('confusion-matrix') {
              <text x="215" y="28" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Fraud Detection Confusion Matrix (1,000 Transactions)</text>
              <text x="235" y="52" text-anchor="middle" class="text-[11px] font-semibold fill-slate-600 dark:fill-slate-400">Predicted: FRAUD (1)               Predicted: LEGIT (0)</text>
              <text x="48" y="110" text-anchor="middle" class="text-[11px] font-semibold fill-slate-600 dark:fill-slate-400">Actual</text>
              <text x="48" y="125" text-anchor="middle" class="text-[11px] font-semibold fill-red-700 dark:fill-red-400">FRAUD</text>
              <text x="48" y="195" text-anchor="middle" class="text-[11px] font-semibold fill-slate-600 dark:fill-slate-400">Actual</text>
              <text x="48" y="210" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-700 dark:fill-emerald-400">LEGIT</text>
              <!-- TP -->
              <rect x="92" y="64" width="150" height="84" rx="10" class="fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-500" stroke-width="1.8" />
              <text x="167" y="92" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-800 dark:fill-emerald-300">True Positive (TP)</text>
              <text x="167" y="117" text-anchor="middle" class="text-[20px] font-tech font-bold fill-slate-900 dark:fill-slate-100">40</text>
              <text x="167" y="136" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-400">Caught real fraud!</text>
              <!-- FN -->
              <rect x="252" y="64" width="150" height="84" rx="10" class="fill-red-50 dark:fill-red-950/40 stroke-red-500" stroke-width="1.8" />
              <text x="327" y="92" text-anchor="middle" class="text-[11px] font-semibold fill-red-800 dark:fill-red-300">False Negative (FN)</text>
              <text x="327" y="117" text-anchor="middle" class="text-[20px] font-tech font-bold fill-slate-900 dark:fill-slate-100">10</text>
              <text x="327" y="136" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-400">Missed fraud (costly!)</text>
              <!-- FP -->
              <rect x="92" y="158" width="150" height="84" rx="10" class="fill-amber-50 dark:fill-amber-950/40 stroke-amber-500" stroke-width="1.8" />
              <text x="167" y="186" text-anchor="middle" class="text-[11px] font-semibold fill-amber-800 dark:fill-amber-300">False Positive (FP)</text>
              <text x="167" y="211" text-anchor="middle" class="text-[20px] font-tech font-bold fill-slate-900 dark:fill-slate-100">20</text>
              <text x="167" y="230" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-400">Blocked real customer</text>
              <!-- TN -->
              <rect x="252" y="158" width="150" height="84" rx="10" class="fill-slate-50 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" stroke-width="1.5" />
              <text x="327" y="186" text-anchor="middle" class="text-[11px] font-semibold fill-slate-700 dark:fill-slate-300">True Negative (TN)</text>
              <text x="327" y="211" text-anchor="middle" class="text-[20px] font-tech font-bold fill-slate-900 dark:fill-slate-100">930</text>
              <text x="327" y="230" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">Approved legit order</text>
              <!-- Right Side Formulas -->
              <rect x="430" y="64" width="302" height="54" rx="10" class="fill-blue-50 dark:fill-blue-950/30 stroke-blue-300 dark:stroke-blue-800" />
              <text x="446" y="85" class="text-[12px] font-semibold fill-blue-900 dark:fill-blue-200">Precision = TP / (TP + FP) = 40 / 60 = 66.7%</text>
              <text x="446" y="104" class="text-[11px] fill-slate-600 dark:fill-slate-300">"When we raise an alarm, how often is it real?"</text>
              <rect x="430" y="126" width="302" height="54" rx="10" class="fill-emerald-50 dark:fill-emerald-950/30 stroke-emerald-300 dark:stroke-emerald-800" />
              <text x="446" y="147" class="text-[12px] font-semibold fill-emerald-900 dark:fill-emerald-200">Recall = TP / (TP + FN) = 40 / 50 = 80.0%</text>
              <text x="446" y="166" class="text-[11px] fill-slate-600 dark:fill-slate-300">"Out of all real frauds, how many did we catch?"</text>
              <rect x="430" y="188" width="302" height="54" rx="10" class="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
              <text x="446" y="209" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">F1 Score = 2 · (P · R) / (P + R) = 72.7%</text>
              <text x="446" y="228" class="text-[11px] fill-slate-600 dark:fill-slate-300">Note: Dummy "all legit" model gets 95% Accuracy!</text>
            }

            @case ('jwt-anatomy') {
              <text x="380" y="28" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Anatomy of a Signed JSON Web Token (JWT) — Base64Url Encoded, NOT Encrypted</text>
              <!-- Part 1: Header -->
              <rect x="30" y="54" width="210" height="146" rx="12" class="fill-red-50 dark:fill-red-950/30 stroke-red-400 dark:stroke-red-700" stroke-width="1.8" />
              <text x="135" y="78" text-anchor="middle" class="text-[12px] font-semibold fill-red-800 dark:fill-red-300">1. HEADER</text>
              <text x="135" y="96" text-anchor="middle" class="text-[10px] font-tech fill-red-700 dark:fill-red-400">eyJhbGciOiJSUzI1NiJ9</text>
              <text x="48" y="124" class="text-[11px] font-tech fill-slate-800 dark:fill-slate-200">{{ '{' }}</text>
              <text x="60" y="142" class="text-[11px] font-tech fill-slate-800 dark:fill-slate-200">"alg": "RS256",</text>
              <text x="60" y="160" class="text-[11px] font-tech fill-slate-800 dark:fill-slate-200">"typ": "JWT"</text>
              <text x="48" y="178" class="text-[11px] font-tech fill-slate-800 dark:fill-slate-200">{{ '}' }}</text>
              <text x="255" y="132" text-anchor="middle" class="text-[24px] font-bold fill-slate-400">.</text>
              <!-- Part 2: Payload -->
              <rect x="270" y="54" width="220" height="146" rx="12" class="fill-blue-50 dark:fill-blue-950/30 stroke-blue-500 dark:stroke-blue-700" stroke-width="1.8" />
              <text x="380" y="78" text-anchor="middle" class="text-[12px] font-semibold fill-blue-800 dark:fill-blue-300">2. PAYLOAD (Claims)</text>
              <text x="380" y="96" text-anchor="middle" class="text-[10px] font-tech fill-blue-700 dark:fill-blue-400">Readable by anyone!</text>
              <text x="288" y="122" class="text-[11px] font-tech fill-slate-800 dark:fill-slate-200">"sub": "user_42",</text>
              <text x="288" y="140" class="text-[11px] font-tech fill-slate-800 dark:fill-slate-200">"role": "student",</text>
              <text x="288" y="158" class="text-[11px] font-tech fill-slate-800 dark:fill-slate-200">"exp": 1735000900</text>
              <text x="288" y="182" class="text-[10px] font-semibold fill-red-700 dark:fill-red-400">Never put passwords here!</text>
              <text x="505" y="132" text-anchor="middle" class="text-[24px] font-bold fill-slate-400">.</text>
              <!-- Part 3: Signature -->
              <rect x="520" y="54" width="210" height="146" rx="12" class="fill-emerald-50 dark:fill-emerald-950/30 stroke-emerald-500 dark:stroke-emerald-700" stroke-width="1.8" />
              <text x="625" y="78" text-anchor="middle" class="text-[12px] font-semibold fill-emerald-800 dark:fill-emerald-300">3. SIGNATURE</text>
              <text x="625" y="96" text-anchor="middle" class="text-[10px] font-tech fill-emerald-700 dark:fill-emerald-400">Tamper-proof seal</text>
              <text x="536" y="124" class="text-[11px] font-tech fill-slate-800 dark:fill-slate-200">RSA_Sign(</text>
              <text x="546" y="142" class="text-[10px] font-tech fill-slate-700 dark:fill-slate-300">header + "." + payload,</text>
              <text x="546" y="158" class="text-[10px] font-tech fill-slate-700 dark:fill-slate-300">SERVER_PRIVATE_KEY</text>
              <text x="536" y="176" class="text-[11px] font-tech fill-slate-800 dark:fill-slate-200">)</text>
              <!-- Bottom Callout -->
              <rect x="30" y="216" width="700" height="36" rx="8" class="fill-slate-100 dark:fill-slate-800" />
              <text x="380" y="238" text-anchor="middle" class="text-[11px] font-medium fill-slate-700 dark:fill-slate-300">If an attacker edits "role" from "student" to "admin", the signature verification immediately FAILS on the backend.</text>
            }

            @case ('sqli-split') {
              <!-- Vulnerable Left -->
              <rect x="28" y="24" width="342" height="222" rx="12" class="fill-red-50/70 dark:fill-red-950/25 stroke-red-400 dark:stroke-red-800" stroke-width="1.8" />
              <text x="199" y="50" text-anchor="middle" class="text-[12px] font-semibold fill-red-800 dark:fill-red-300">VULNERABLE: String Concatenation</text>
              <text x="46" y="76" class="text-[11px] fill-slate-700 dark:fill-slate-300">Attacker types into email box:</text>
              <rect x="46" y="84" width="306" height="28" rx="6" class="fill-white dark:fill-slate-900 stroke-red-300 dark:stroke-red-700" />
              <text x="56" y="102" class="text-[11px] font-tech font-semibold fill-red-700 dark:fill-red-400">' OR '1'='1' --</text>
              <text x="46" y="134" class="text-[11px] fill-slate-700 dark:fill-slate-300">Database sees altered SQL command:</text>
              <rect x="46" y="142" width="306" height="48" rx="6" class="fill-slate-900" />
              <text x="56" y="161" class="text-[10px] font-tech fill-slate-200">SELECT * FROM users WHERE email = ''</text>
              <text x="56" y="178" class="text-[10px] font-tech fill-red-400">OR '1'='1' --' AND password='...'</text>
              <text x="199" y="216" text-anchor="middle" class="text-[11px] font-semibold fill-red-700 dark:fill-red-400">Result: Condition is ALWAYS TRUE → Admin Login!</text>
              <!-- Safe Right -->
              <rect x="390" y="24" width="342" height="222" rx="12" class="fill-emerald-50/70 dark:fill-emerald-950/25 stroke-emerald-500 dark:stroke-emerald-800" stroke-width="1.8" />
              <text x="561" y="50" text-anchor="middle" class="text-[12px] font-semibold fill-emerald-800 dark:fill-emerald-300">SAFE: Parameterized Query ($1)</text>
              <text x="408" y="76" class="text-[11px] fill-slate-700 dark:fill-slate-300">Step 1: Compile SQL structure FIRST:</text>
              <rect x="408" y="84" width="306" height="32" rx="6" class="fill-slate-900" />
              <text x="418" y="104" class="text-[10px] font-tech fill-emerald-400">SELECT * FROM users WHERE email = $1</text>
              <text x="408" y="138" class="text-[11px] fill-slate-700 dark:fill-slate-300">Step 2: Bind attacker input strictly as literal string:</text>
              <rect x="408" y="146" width="306" height="34" rx="6" class="fill-white dark:fill-slate-900 stroke-emerald-400" />
              <text x="418" y="167" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">$1 = "' OR '1'='1' --"  (treated as plain text)</text>
              <text x="561" y="216" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-700 dark:fill-emerald-400">Result: Searches for literal email → 0 rows found!</text>
            }

            @case ('crypto-vault') {
              <text x="380" y="28" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">The 3 Pillars of Applied Cryptography (Never Confuse Them in Interviews!)</text>
              <!-- Pillar 1: Hashing -->
              <rect x="28" y="48" width="222" height="196" rx="12" class="fill-blue-50/70 dark:fill-blue-950/30 stroke-blue-400 dark:stroke-blue-800" stroke-width="1.5" />
              <text x="139" y="74" text-anchor="middle" class="text-[12px] font-semibold fill-blue-900 dark:fill-blue-200">1. HASHING (One-Way)</text>
              <text x="139" y="94" text-anchor="middle" class="text-[10px] font-tech fill-blue-700 dark:fill-blue-400">Argon2id / bcrypt / SHA-256</text>
              <rect x="46" y="108" width="186" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
              <text x="139" y="128" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">"pass123" + Random Salt</text>
              <text x="139" y="156" text-anchor="middle" class="text-[11px] font-bold fill-blue-600">↓ Cannot Reverse!</text>
              <rect x="46" y="166" width="186" height="28" rx="6" class="fill-slate-900" />
              <text x="139" y="184" text-anchor="middle" class="text-[10px] font-tech fill-emerald-400">$argon2id$v=19$9f2a...</text>
              <text x="139" y="220" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">Use for: Passwords & integrity</text>
              <!-- Pillar 2: Symmetric -->
              <rect x="269" y="48" width="222" height="196" rx="12" class="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-400 dark:stroke-emerald-800" stroke-width="1.5" />
              <text x="380" y="74" text-anchor="middle" class="text-[12px] font-semibold fill-emerald-900 dark:fill-emerald-200">2. SYMMETRIC (1 Shared Key)</text>
              <text x="380" y="94" text-anchor="middle" class="text-[10px] font-tech fill-emerald-700 dark:fill-emerald-400">AES-256-GCM / ChaCha20</text>
              <rect x="287" y="114" width="186" height="66" rx="8" class="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
              <text x="380" y="136" text-anchor="middle" class="text-[11px] fill-slate-800 dark:fill-slate-200">Same Secret Key locks</text>
              <text x="380" y="154" text-anchor="middle" class="text-[11px] fill-slate-800 dark:fill-slate-200">&amp; unlocks bulk data</text>
              <text x="380" y="171" text-anchor="middle" class="text-[10px] font-tech fill-emerald-700 dark:fill-emerald-400">Ultra fast (GB/sec)</text>
              <text x="380" y="210" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">Use for: Disks, DBs, TLS data</text>
              <text x="380" y="226" text-anchor="middle" class="text-[10px] fill-slate-500 dark:fill-slate-400">GCM mode also detects tampering</text>
              <!-- Pillar 3: Asymmetric -->
              <rect x="510" y="48" width="222" height="196" rx="12" class="fill-amber-50/70 dark:fill-amber-950/30 stroke-amber-400 dark:stroke-amber-800" stroke-width="1.5" />
              <text x="621" y="74" text-anchor="middle" class="text-[12px] font-semibold fill-amber-900 dark:fill-amber-200">3. ASYMMETRIC (Key Pair)</text>
              <text x="621" y="94" text-anchor="middle" class="text-[10px] font-tech fill-amber-700 dark:fill-amber-400">RSA / ECDSA / X25519</text>
              <rect x="528" y="114" width="186" height="66" rx="8" class="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
              <text x="621" y="136" text-anchor="middle" class="text-[11px] fill-slate-800 dark:fill-slate-200">Public Key: share freely</text>
              <text x="621" y="154" text-anchor="middle" class="text-[11px] fill-slate-800 dark:fill-slate-200">Private Key: keep secret</text>
              <text x="621" y="171" text-anchor="middle" class="text-[10px] font-tech fill-amber-700 dark:fill-amber-400">Slower (math-heavy)</text>
              <text x="621" y="210" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">Use for: Key exchange, TLS certs,</text>
              <text x="621" y="226" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">JWT signing &amp; SSH logins</text>
            }

            @case ('jvm-memory') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">JVM Runtime Memory Layout — Where Every Variable &amp; Object Lives</text>
              <!-- Heap Container -->
              <rect x="28" y="44" width="462" height="196" rx="12" class="fill-blue-50/50 dark:fill-blue-950/20 stroke-blue-500 dark:stroke-blue-700" stroke-width="1.8" />
              <text x="44" y="66" class="text-[12px] font-semibold fill-blue-900 dark:fill-blue-200">HEAP MEMORY (Shared across all threads — Garbage Collected)</text>
              <!-- Young Gen -->
              <rect x="44" y="80" width="248" height="142" rx="10" class="fill-white dark:fill-slate-900 stroke-blue-300 dark:stroke-blue-800" />
              <text x="58" y="100" class="text-[11px] font-semibold fill-blue-800 dark:fill-blue-300">Young Generation (Fast Minor GC)</text>
              <rect x="58" y="112" width="110" height="94" rx="8" class="fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-400" />
              <text x="113" y="144" text-anchor="middle" class="text-[12px] font-semibold fill-emerald-900 dark:fill-emerald-200">Eden Space</text>
              <text x="113" y="164" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-300">new Object()</text>
              <text x="113" y="180" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-300">90% die young</text>
              <rect x="178" y="112" width="100" height="42" rx="6" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-400" />
              <text x="228" y="137" text-anchor="middle" class="text-[11px] font-medium fill-amber-900 dark:fill-amber-200">Survivor S0</text>
              <rect x="178" y="164" width="100" height="42" rx="6" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-400" />
              <text x="228" y="189" text-anchor="middle" class="text-[11px] font-medium fill-amber-900 dark:fill-amber-200">Survivor S1</text>
              <!-- Old Gen -->
              <rect x="308" y="80" width="166" height="142" rx="10" class="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
              <text x="391" y="106" text-anchor="middle" class="text-[11px] font-semibold fill-slate-800 dark:fill-slate-200">Old / Tenured Gen</text>
              <text x="391" y="132" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-400">Long-lived objects</text>
              <text x="391" y="150" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-400">(caches, Spring beans)</text>
              <text x="391" y="182" text-anchor="middle" class="text-[10px] font-tech fill-red-700 dark:fill-red-400">Full GC pauses here!</text>
              <text x="391" y="200" text-anchor="middle" class="text-[10px] font-tech fill-slate-500">OutOfMemoryError</text>
              <!-- Right Side: Stack & Metaspace -->
              <rect x="510" y="44" width="222" height="106" rx="12" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" stroke-width="1.5" />
              <text x="621" y="68" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Thread Stacks (Per Thread)</text>
              <text x="621" y="90" text-anchor="middle" class="text-[11px] fill-slate-600 dark:fill-slate-300">Method frames, local primitives</text>
              <text x="621" y="108" text-anchor="middle" class="text-[11px] fill-slate-600 dark:fill-slate-300">&amp; references pointing to Heap</text>
              <text x="621" y="132" text-anchor="middle" class="text-[10px] font-tech fill-red-600 dark:fill-red-400">Recursion bug → StackOverflowError</text>
              <rect x="510" y="164" width="222" height="76" rx="12" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" stroke-width="1.5" />
              <text x="621" y="188" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Metaspace (Native RAM)</text>
              <text x="621" y="210" text-anchor="middle" class="text-[11px] fill-slate-600 dark:fill-slate-300">Loaded .class metadata &amp; bytecode</text>
              <text x="621" y="226" text-anchor="middle" class="text-[10px] font-tech fill-slate-500">Replaced PermGen in Java 8+</text>
            }

            @case ('spring-lifecycle') {
              <text x="380" y="28" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Exact Path of an HTTP Request Inside Spring Boot</text>
              <!-- 5 Pipeline Boxes -->
              <rect x="24" y="70" width="122" height="96" rx="10" class="fill-slate-100 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600" />
              <text x="85" y="98" text-anchor="middle" class="text-[11px] font-semibold fill-slate-900 dark:fill-slate-100">1. Filter Chain</text>
              <text x="85" y="118" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-400">Spring Security</text>
              <text x="85" y="134" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-400">JWT / CORS check</text>
              <text x="85" y="152" text-anchor="middle" class="text-[9px] font-tech fill-blue-700 dark:fill-blue-400">Servlet Layer</text>

              <rect x="172" y="70" width="130" height="96" rx="10" class="fill-blue-50 dark:fill-blue-950/40 stroke-blue-500" />
              <text x="237" y="98" text-anchor="middle" class="text-[11px] font-semibold fill-blue-900 dark:fill-blue-200">2. DispatcherServlet</text>
              <text x="237" y="118" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">Front Controller</text>
              <text x="237" y="134" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">Matches @GetMapping</text>
              <text x="237" y="152" text-anchor="middle" class="text-[9px] font-tech fill-blue-700 dark:fill-blue-400">Jackson JSON parse</text>

              <rect x="328" y="70" width="128" height="96" rx="10" class="fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600" />
              <text x="392" y="98" text-anchor="middle" class="text-[11px] font-semibold fill-slate-900 dark:fill-slate-100">3. @RestController</text>
              <text x="392" y="118" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-400">Validates DTO</text>
              <text x="392" y="134" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-400">(@Valid / Bean)</text>
              <text x="392" y="152" text-anchor="middle" class="text-[9px] font-tech fill-slate-500">Thin HTTP layer</text>

              <rect x="482" y="70" width="132" height="96" rx="10" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-500" />
              <text x="548" y="98" text-anchor="middle" class="text-[11px] font-semibold fill-amber-900 dark:fill-amber-200">4. AOP Proxy</text>
              <text x="548" y="118" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">@Transactional</text>
              <text x="548" y="134" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">@Service logic</text>
              <text x="548" y="152" text-anchor="middle" class="text-[9px] font-tech fill-amber-700 dark:fill-amber-400">Opens DB Tx</text>

              <rect x="640" y="70" width="98" height="96" rx="10" class="fill-emerald-50 dark:fill-emerald-950/30 stroke-emerald-500" />
              <text x="689" y="98" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-900 dark:fill-emerald-200">5. JPA Repo</text>
              <text x="689" y="118" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">Hibernate SQL</text>
              <text x="689" y="134" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">HikariCP Pool</text>
              <text x="689" y="152" text-anchor="middle" class="text-[9px] font-tech fill-emerald-700 dark:fill-emerald-400">PostgreSQL</text>

              <!-- Connecting Arrows -->
              <line x1="146" y1="118" x2="170" y2="118" class="stroke-slate-500" stroke-width="2" />
              <line x1="302" y1="118" x2="326" y2="118" class="stroke-slate-500" stroke-width="2" />
              <line x1="456" y1="118" x2="480" y2="118" class="stroke-slate-500" stroke-width="2" />
              <line x1="614" y1="118" x2="638" y2="118" class="stroke-slate-500" stroke-width="2" />

              <!-- Bottom Exception Handler Note -->
              <rect x="44" y="196" width="672" height="46" rx="10" class="fill-slate-100 dark:fill-slate-800" />
              <text x="380" y="216" text-anchor="middle" class="text-[11px] font-semibold fill-slate-900 dark:fill-slate-100">Global Error Handling: @RestControllerAdvice catches exceptions from layers 3–5 cleanly into HTTP 400/404/500 JSON.</text>
              <text x="380" y="233" text-anchor="middle" class="text-[10px] font-tech fill-slate-600 dark:fill-slate-400">Warning: Calling this.otherMethod() inside Layer 4 skips the AOP Proxy so @Transactional will silently NOT run!</text>
            }

            @case ('n-plus-one') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">SQL Timeline Comparison: Fetching 50 Orders + Their Customer Names</text>
              <!-- Bad Waterfall -->
              <rect x="28" y="46" width="704" height="102" rx="10" class="fill-red-50/70 dark:fill-red-950/25 stroke-red-300 dark:stroke-red-800" />
              <text x="44" y="68" class="text-[11px] font-semibold fill-red-800 dark:fill-red-300">BAD: Default Lazy Loop (N + 1 = 51 separate network round-trips → ~165 ms)</text>
              <rect x="44" y="80" width="90" height="22" rx="4" class="fill-blue-600" />
              <text x="89" y="95" text-anchor="middle" class="text-[9px] font-tech fill-white">1: SELECT orders</text>
              <rect x="142" y="80" width="54" height="22" rx="4" class="fill-red-500" />
              <text x="169" y="95" text-anchor="middle" class="text-[9px] font-tech fill-white">cust #1</text>
              <rect x="202" y="80" width="54" height="22" rx="4" class="fill-red-500" />
              <text x="229" y="95" text-anchor="middle" class="text-[9px] font-tech fill-white">cust #2</text>
              <rect x="262" y="80" width="54" height="22" rx="4" class="fill-red-500" />
              <text x="289" y="95" text-anchor="middle" class="text-[9px] font-tech fill-white">cust #3</text>
              <rect x="322" y="80" width="54" height="22" rx="4" class="fill-red-500" />
              <text x="349" y="95" text-anchor="middle" class="text-[9px] font-tech fill-white">cust #4</text>
              <text x="415" y="95" class="text-[12px] font-bold fill-red-700 dark:fill-red-400">· · · × 50 sequential DB waits · · ·</text>
              <rect x="646" y="80" width="66" height="22" rx="4" class="fill-red-600" />
              <text x="679" y="95" text-anchor="middle" class="text-[9px] font-tech fill-white">cust #50</text>
              <text x="44" y="128" class="text-[10px] fill-slate-700 dark:fill-slate-300">Each order.getCustomer().getName() fires a hidden SQL query inside your for-loop — silently starving HikariCP connections!</text>
              <!-- Good Single Query -->
              <rect x="28" y="162" width="704" height="84" rx="10" class="fill-emerald-50/70 dark:fill-emerald-950/25 stroke-emerald-400 dark:stroke-emerald-800" />
              <text x="44" y="184" class="text-[11px] font-semibold fill-emerald-800 dark:fill-emerald-300">GOOD: JOIN FETCH or @EntityGraph (Exactly 1 SQL round-trip → ~4 ms, 40× faster)</text>
              <rect x="44" y="196" width="230" height="26" rx="5" class="fill-emerald-600" />
              <text x="159" y="213" text-anchor="middle" class="text-[10px] font-tech fill-white">1: SELECT o.*, c.* FROM orders o JOIN customer c</text>
              <text x="292" y="213" class="text-[11px] font-semibold fill-emerald-800 dark:fill-emerald-300">Done! Connection returned to pool immediately.</text>
            }

            @case ('event-loop') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">JavaScript Runtime Execution Priority — Why Promises Always Run Before setTimeout(0)</text>
              <!-- Call Stack -->
              <rect x="30" y="54" width="168" height="176" rx="12" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" stroke-width="1.8" />
              <text x="114" y="78" text-anchor="middle" class="text-[12px] font-semibold fill-blue-900 dark:fill-blue-200">1. Call Stack</text>
              <text x="114" y="96" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-400">Runs sync code FIRST</text>
              <rect x="46" y="112" width="136" height="28" rx="6" class="fill-white dark:fill-slate-900 stroke-blue-300" />
              <text x="114" y="130" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">console.log('1')</text>
              <rect x="46" y="148" width="136" height="28" rx="6" class="fill-white dark:fill-slate-900 stroke-blue-300" />
              <text x="114" y="166" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">main()</text>
              <text x="114" y="212" text-anchor="middle" class="text-[10px] font-semibold fill-blue-700 dark:fill-blue-400">Must be EMPTY first!</text>

              <!-- Priority 1: Microtask Queue -->
              <rect x="240" y="54" width="234" height="82" rx="12" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" stroke-width="1.8" />
              <text x="357" y="76" text-anchor="middle" class="text-[12px] font-semibold fill-emerald-900 dark:fill-emerald-200">2. Microtask Queue (VIP Lane)</text>
              <text x="357" y="96" text-anchor="middle" class="text-[10px] font-tech fill-slate-700 dark:fill-slate-300">Promise.then · await · queueMicrotask</text>
              <text x="357" y="118" text-anchor="middle" class="text-[10px] font-semibold fill-emerald-700 dark:fill-emerald-400">Drains 100% completely before ANY timer!</text>

              <!-- Priority 2: Macrotask Queue -->
              <rect x="240" y="148" width="234" height="82" rx="12" class="fill-amber-50 dark:fill-amber-950/35 stroke-amber-500" stroke-width="1.8" />
              <text x="357" y="170" text-anchor="middle" class="text-[12px] font-semibold fill-amber-900 dark:fill-amber-200">3. Macrotask Queue (Regular)</text>
              <text x="357" y="190" text-anchor="middle" class="text-[10px] font-tech fill-slate-700 dark:fill-slate-300">setTimeout · setInterval · DOM clicks</text>
              <text x="357" y="212" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-400">Runs 1 task, then re-checks VIP Microtasks</text>

              <!-- Output Order Box -->
              <rect x="514" y="54" width="216" height="176" rx="12" class="fill-slate-900 stroke-slate-700" />
              <text x="622" y="80" text-anchor="middle" class="text-[12px] font-semibold fill-white">Classic Interview Output</text>
              <text x="534" y="108" class="text-[11px] font-tech fill-blue-400">1. Sync start</text>
              <text x="534" y="130" class="text-[11px] font-tech fill-blue-400">2. Sync end</text>
              <text x="534" y="152" class="text-[11px] font-tech fill-emerald-400">3. Promise.then (VIP)</text>
              <text x="534" y="174" class="text-[11px] font-tech fill-amber-400">4. setTimeout(0)</text>
              <text x="534" y="206" class="text-[10px] fill-slate-400">Always trace: Sync → Micro → Macro</text>

              <!-- Arrows -->
              <line x1="198" y1="95" x2="238" y2="95" class="stroke-emerald-600" stroke-width="2" />
              <line x1="198" y1="188" x2="238" y2="188" class="stroke-amber-500" stroke-width="2" />
              <line x1="474" y1="142" x2="512" y2="142" class="stroke-slate-500" stroke-width="2" />
            }

            @case ('render-pipeline') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Browser Critical Rendering Path — Why transform &amp; opacity Never Lag</text>
              <rect x="26" y="64" width="122" height="86" rx="10" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="87" y="96" text-anchor="middle" class="text-[11px] font-semibold fill-blue-900 dark:fill-blue-200">1. DOM + CSSOM</text>
              <text x="87" y="116" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-400">Parse HTML &amp; CSS</text>
              <text x="87" y="132" text-anchor="middle" class="text-[9px] font-tech fill-blue-700 dark:fill-blue-400">Merge Render Tree</text>

              <rect x="174" y="64" width="124" height="86" rx="10" class="fill-red-50 dark:fill-red-950/30 stroke-red-400" />
              <text x="236" y="96" text-anchor="middle" class="text-[11px] font-semibold fill-red-900 dark:fill-red-200">2. Layout (Reflow)</text>
              <text x="236" y="116" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">Calculate x, y, w, h</text>
              <text x="236" y="132" text-anchor="middle" class="text-[9px] font-tech fill-red-700 dark:fill-red-400">Triggered by width/top</text>

              <rect x="324" y="64" width="122" height="86" rx="10" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-400" />
              <text x="385" y="96" text-anchor="middle" class="text-[11px] font-semibold fill-amber-900 dark:fill-amber-200">3. Paint</text>
              <text x="385" y="116" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">Fill pixels, text, shadows</text>
              <text x="385" y="132" text-anchor="middle" class="text-[9px] font-tech fill-amber-700 dark:fill-amber-400">Triggered by color/bg</text>

              <rect x="472" y="64" width="128" height="86" rx="10" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="536" y="96" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-900 dark:fill-emerald-200">4. Composite (GPU)</text>
              <text x="536" y="116" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">Blend layers at 60fps</text>
              <text x="536" y="132" text-anchor="middle" class="text-[9px] font-tech fill-emerald-700 dark:fill-emerald-400">transform &amp; opacity!</text>

              <rect x="626" y="64" width="108" height="86" rx="10" class="fill-slate-900" />
              <text x="680" y="102" text-anchor="middle" class="text-[12px] font-semibold fill-white">Screen</text>
              <text x="680" y="122" text-anchor="middle" class="text-[10px] font-tech fill-emerald-400">16.6 ms budget</text>

              <line x1="148" y1="107" x2="172" y2="107" class="stroke-slate-500" stroke-width="2" />
              <line x1="298" y1="107" x2="322" y2="107" class="stroke-slate-500" stroke-width="2" />
              <line x1="446" y1="107" x2="470" y2="107" class="stroke-slate-500" stroke-width="2" />
              <line x1="600" y1="107" x2="624" y2="107" class="stroke-slate-500" stroke-width="2" />

              <rect x="26" y="176" width="708" height="68" rx="10" class="fill-slate-100 dark:fill-slate-800" />
              <text x="380" y="200" text-anchor="middle" class="text-[11px] font-semibold fill-slate-900 dark:fill-slate-100">Core Web Vitals to Memorize for Interviews:</text>
              <text x="380" y="222" text-anchor="middle" class="text-[11px] font-tech fill-slate-700 dark:fill-slate-300">LCP (&lt;2.5s hero load)  ·  INP (&lt;200ms click responsiveness)  ·  CLS (&lt;0.1 zero layout jumps)</text>
            }

            @case ('btree-index') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Why a SQL B-Tree Index Finds 1 Row Among 10,000,000 in Only 3 Disk Hops — O(log N)</text>
              <!-- Root Node -->
              <rect x="275" y="44" width="210" height="40" rx="8" class="fill-blue-600" />
              <text x="380" y="68" text-anchor="middle" class="text-[11px] font-tech font-semibold fill-white">Root: [ 1 .. 500k | 500k .. 10M ]</text>
              <!-- Branch Nodes -->
              <line x1="330" y1="84" x2="210" y2="114" class="stroke-slate-400" stroke-width="1.5" />
              <line x1="430" y1="84" x2="550" y2="114" class="stroke-blue-600" stroke-width="2.5" />
              <rect x="105" y="114" width="210" height="38" rx="8" class="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
              <text x="210" y="137" text-anchor="middle" class="text-[10px] font-tech fill-slate-500">Skipped! (IDs 1–500k)</text>
              <rect x="445" y="114" width="210" height="38" rx="8" class="fill-blue-50 dark:fill-blue-950/50 stroke-blue-500" stroke-width="1.8" />
              <text x="550" y="137" text-anchor="middle" class="text-[10px] font-tech font-semibold fill-blue-900 dark:fill-blue-200">Branch: [ 500k..2M | 2M..10M ]</text>
              <!-- Leaf Nodes -->
              <line x1="510" y1="152" x2="455" y2="184" class="stroke-blue-600" stroke-width="2.5" />
              <line x1="590" y1="152" x2="640" y2="184" class="stroke-slate-300 dark:stroke-slate-700" stroke-width="1.5" />
              <rect x="340" y="184" width="230" height="44" rx="8" class="fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-500" stroke-width="2" />
              <text x="455" y="204" text-anchor="middle" class="text-[11px] font-tech font-semibold fill-emerald-900 dark:fill-emerald-200">Leaf: id=1,420,009 → Row Ptr</text>
              <text x="455" y="220" text-anchor="middle" class="text-[10px] fill-emerald-700 dark:fill-emerald-400">Sorted doubly-linked leaves (fast RANGE!)</text>
              <rect x="586" y="184" width="144" height="44" rx="8" class="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
              <text x="658" y="210" text-anchor="middle" class="text-[10px] font-tech fill-slate-500">IDs 2M..10M</text>
              <!-- Left Comparison Note -->
              <rect x="28" y="174" width="286" height="66" rx="10" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-400" />
              <text x="44" y="196" class="text-[11px] font-semibold fill-amber-900 dark:fill-amber-200">Leftmost Prefix Rule:</text>
              <text x="44" y="214" class="text-[10px] font-tech fill-slate-700 dark:fill-slate-300">INDEX(tenant_id, status) speeds up</text>
              <text x="44" y="229" class="text-[10px] font-tech fill-slate-700 dark:fill-slate-300">WHERE tenant_id=? — NOT status alone!</text>
            }

            @case ('row-vs-column') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Query: SELECT SUM(price) FROM orders — Why Columnar Parquet Beats Row Storage by 20×</text>
              <!-- Row Store -->
              <rect x="28" y="48" width="340" height="194" rx="12" class="fill-amber-50/60 dark:fill-amber-950/20 stroke-amber-400" />
              <text x="198" y="72" text-anchor="middle" class="text-[12px] font-semibold fill-amber-900 dark:fill-amber-200">Row Store (PostgreSQL / MySQL)</text>
              <text x="198" y="90" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-400">Must read ALL columns from disk for every row</text>
              <rect x="46" y="104" width="304" height="28" rx="5" class="fill-red-100 dark:fill-red-950/50 stroke-red-300" />
              <text x="198" y="122" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">[id:1 | user:A | addr:... | price:50 | notes:...]</text>
              <rect x="46" y="138" width="304" height="28" rx="5" class="fill-red-100 dark:fill-red-950/50 stroke-red-300" />
              <text x="198" y="156" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">[id:2 | user:B | addr:... | price:80 | notes:...]</text>
              <rect x="46" y="172" width="304" height="28" rx="5" class="fill-red-100 dark:fill-red-950/50 stroke-red-300" />
              <text x="198" y="190" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">[id:3 | user:C | addr:... | price:35 | notes:...]</text>
              <text x="198" y="226" text-anchor="middle" class="text-[11px] font-semibold fill-amber-800 dark:fill-amber-300">Best for OLTP: fast single-row INSERT/UPDATE</text>
              <!-- Column Store -->
              <rect x="392" y="48" width="340" height="194" rx="12" class="fill-emerald-50/60 dark:fill-emerald-950/20 stroke-emerald-500" />
              <text x="562" y="72" text-anchor="middle" class="text-[12px] font-semibold fill-emerald-900 dark:fill-emerald-200">Columnar Store (Parquet / Iceberg / Snowflake)</text>
              <text x="562" y="90" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-400">Reads ONLY the price block — skips 90% of disk!</text>
              <rect x="410" y="104" width="304" height="28" rx="5" class="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
              <text x="562" y="122" text-anchor="middle" class="text-[10px] font-tech fill-slate-400">id block: [1, 2, 3]  — SKIPPED</text>
              <rect x="410" y="138" width="304" height="28" rx="5" class="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
              <text x="562" y="156" text-anchor="middle" class="text-[10px] font-tech fill-slate-400">addr &amp; notes blocks  — SKIPPED</text>
              <rect x="410" y="172" width="304" height="28" rx="5" class="fill-emerald-600" />
              <text x="562" y="190" text-anchor="middle" class="text-[10px] font-tech font-semibold fill-white">price block: [50, 80, 35]  ← ONLY THIS READ!</text>
              <text x="562" y="226" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-800 dark:fill-emerald-300">Best for OLAP: billions of rows + high compression</text>
            }

            @case ('spark-shuffle') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Apache Spark: Narrow Transformations (Zero Network) vs. Wide Shuffle (Expensive)</text>
              <!-- Narrow -->
              <rect x="28" y="48" width="330" height="194" rx="12" class="fill-emerald-50/60 dark:fill-emerald-950/20 stroke-emerald-500" />
              <text x="193" y="72" text-anchor="middle" class="text-[12px] font-semibold fill-emerald-900 dark:fill-emerald-200">Narrow: map(), filter(), select()</text>
              <rect x="52" y="92" width="100" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-emerald-400" />
              <text x="102" y="112" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">Part 1</text>
              <line x1="152" y1="108" x2="232" y2="108" class="stroke-emerald-600" stroke-width="2.5" />
              <rect x="234" y="92" width="100" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-emerald-400" />
              <text x="284" y="112" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">Part 1'</text>
              <rect x="52" y="140" width="100" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-emerald-400" />
              <text x="102" y="160" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">Part 2</text>
              <line x1="152" y1="156" x2="232" y2="156" class="stroke-emerald-600" stroke-width="2.5" />
              <rect x="234" y="140" width="100" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-emerald-400" />
              <text x="284" y="160" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">Part 2'</text>
              <text x="193" y="210" text-anchor="middle" class="text-[11px] font-medium fill-emerald-800 dark:fill-emerald-300">1-to-1 in memory inside same Stage!</text>
              <!-- Wide Shuffle -->
              <rect x="382" y="48" width="350" height="194" rx="12" class="fill-red-50/60 dark:fill-red-950/20 stroke-red-400" />
              <text x="557" y="72" text-anchor="middle" class="text-[12px] font-semibold fill-red-900 dark:fill-red-200">Wide Shuffle: groupBy(), join(), repartition()</text>
              <rect x="406" y="92" width="96" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-red-400" />
              <text x="454" y="112" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">Exec A</text>
              <rect x="406" y="140" width="96" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-red-400" />
              <text x="454" y="160" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">Exec B</text>
              <rect x="610" y="92" width="96" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-red-400" />
              <text x="658" y="112" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">Key Hash 0</text>
              <rect x="610" y="140" width="96" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-red-400" />
              <text x="658" y="160" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">Key Hash 1</text>
              <!-- Crossing shuffle lines -->
              <line x1="502" y1="108" x2="608" y2="108" class="stroke-red-500" stroke-width="1.8" />
              <line x1="502" y1="108" x2="608" y2="156" class="stroke-red-500" stroke-width="1.8" stroke-dasharray="4 3" />
              <line x1="502" y1="156" x2="608" y2="108" class="stroke-red-500" stroke-width="1.8" stroke-dasharray="4 3" />
              <line x1="502" y1="156" x2="608" y2="156" class="stroke-red-500" stroke-width="1.8" />
              <text x="557" y="204" text-anchor="middle" class="text-[10px] font-semibold fill-red-800 dark:fill-red-300">Disk spill + network transfer across nodes</text>
              <text x="557" y="222" text-anchor="middle" class="text-[10px] font-tech fill-slate-600 dark:fill-slate-400">Fix: Broadcast tiny tables &amp; salt skewed keys</text>
            }

            @case ('kafka-partitions') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Kafka Topic "orders" (3 Partitions) — Ordering Guarantee &amp; Consumer Group Parallelism</text>
              <!-- Partition 0 -->
              <rect x="34" y="54" width="380" height="46" rx="8" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="50" y="81" class="text-[11px] font-semibold fill-blue-900 dark:fill-blue-200">Partition 0:</text>
              <rect x="136" y="63" width="54" height="28" rx="4" class="fill-blue-600" />
              <text x="163" y="81" text-anchor="middle" class="text-[10px] font-tech fill-white">off:0</text>
              <rect x="196" y="63" width="54" height="28" rx="4" class="fill-blue-600" />
              <text x="223" y="81" text-anchor="middle" class="text-[10px] font-tech fill-white">off:1</text>
              <rect x="256" y="63" width="54" height="28" rx="4" class="fill-blue-600" />
              <text x="283" y="81" text-anchor="middle" class="text-[10px] font-tech fill-white">off:2</text>
              <rect x="316" y="63" width="84" height="28" rx="4" class="fill-emerald-600" />
              <text x="358" y="81" text-anchor="middle" class="text-[10px] font-tech fill-white">off:3 (new)</text>
              <!-- Partition 1 -->
              <rect x="34" y="112" width="380" height="46" rx="8" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="50" y="139" class="text-[11px] font-semibold fill-blue-900 dark:fill-blue-200">Partition 1:</text>
              <rect x="136" y="121" width="54" height="28" rx="4" class="fill-blue-600" />
              <text x="163" y="139" text-anchor="middle" class="text-[10px] font-tech fill-white">off:0</text>
              <rect x="196" y="121" width="54" height="28" rx="4" class="fill-blue-600" />
              <text x="223" y="139" text-anchor="middle" class="text-[10px] font-tech fill-white">off:1</text>
              <rect x="256" y="121" width="84" height="28" rx="4" class="fill-emerald-600" />
              <text x="298" y="139" text-anchor="middle" class="text-[10px] font-tech fill-white">off:2 (new)</text>
              <!-- Partition 2 -->
              <rect x="34" y="170" width="380" height="46" rx="8" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="50" y="197" class="text-[11px] font-semibold fill-blue-900 dark:fill-blue-200">Partition 2:</text>
              <rect x="136" y="179" width="54" height="28" rx="4" class="fill-blue-600" />
              <text x="163" y="197" text-anchor="middle" class="text-[10px] font-tech fill-white">off:0</text>
              <rect x="196" y="179" width="84" height="28" rx="4" class="fill-emerald-600" />
              <text x="238" y="197" text-anchor="middle" class="text-[10px] font-tech fill-white">off:1 (new)</text>
              <!-- Consumers -->
              <line x1="414" y1="77" x2="494" y2="77" class="stroke-slate-500" stroke-width="2" />
              <line x1="414" y1="135" x2="494" y2="135" class="stroke-slate-500" stroke-width="2" />
              <line x1="414" y1="193" x2="494" y2="193" class="stroke-slate-500" stroke-width="2" />
              <rect x="498" y="56" width="226" height="42" rx="8" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="611" y="81" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-900 dark:fill-emerald-200">Consumer A (Billing Group)</text>
              <rect x="498" y="114" width="226" height="42" rx="8" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="611" y="139" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-900 dark:fill-emerald-200">Consumer B (Billing Group)</text>
              <rect x="498" y="172" width="226" height="42" rx="8" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="611" y="197" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-900 dark:fill-emerald-200">Consumer C (Billing Group)</text>
              <text x="380" y="246" text-anchor="middle" class="text-[11px] font-tech fill-slate-600 dark:fill-slate-400">Rule: Max active consumers in a group = Number of Partitions (a 4th consumer sits completely IDLE!)</text>
            }

            @case ('tls-handshake') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">HTTPS Connection Setup: TCP 3-Way Handshake + TLS 1.3 (Only 1 Extra RTT!)</text>
              <!-- Vertical Lifelines -->
              <rect x="92" y="42" width="120" height="30" rx="6" class="fill-blue-600" />
              <text x="152" y="61" text-anchor="middle" class="text-[11px] font-semibold fill-white">Browser (Client)</text>
              <line x1="152" y1="72" x2="152" y2="246" class="stroke-slate-400" stroke-width="2" />
              <rect x="548" y="42" width="120" height="30" rx="6" class="fill-slate-900" />
              <text x="608" y="61" text-anchor="middle" class="text-[11px] font-semibold fill-white">API Server</text>
              <line x1="608" y1="72" x2="608" y2="246" class="stroke-slate-400" stroke-width="2" />
              <!-- Arrows -->
              <line x1="154" y1="92" x2="604" y2="104" class="stroke-blue-600" stroke-width="2" />
              <text x="380" y="92" text-anchor="middle" class="text-[10px] font-tech fill-blue-700 dark:fill-blue-400">1. TCP SYN (seq=x)</text>
              <line x1="604" y1="116" x2="154" y2="128" class="stroke-blue-600" stroke-width="2" />
              <text x="380" y="116" text-anchor="middle" class="text-[10px] font-tech fill-blue-700 dark:fill-blue-400">2. TCP SYN-ACK (seq=y, ack=x+1)</text>
              <line x1="154" y1="142" x2="604" y2="154" class="stroke-emerald-600" stroke-width="2.2" />
              <text x="380" y="142" text-anchor="middle" class="text-[10px] font-tech font-semibold fill-emerald-700 dark:fill-emerald-400">3. TCP ACK + TLS ClientHello (Cipher list + Ephemeral Key Share)</text>
              <line x1="604" y1="170" x2="154" y2="182" class="stroke-emerald-600" stroke-width="2.2" />
              <text x="380" y="170" text-anchor="middle" class="text-[10px] font-tech font-semibold fill-emerald-700 dark:fill-emerald-400">4. TLS ServerHello + Signed Certificate + Key Share + Finished</text>
              <line x1="154" y1="204" x2="604" y2="216" class="stroke-slate-800 dark:stroke-slate-200" stroke-width="2.5" />
              <text x="380" y="203" text-anchor="middle" class="text-[11px] font-semibold fill-slate-900 dark:fill-slate-100">5. Encrypted HTTP GET /api/orders (AES-256-GCM session key!)</text>
              <text x="380" y="242" text-anchor="middle" class="text-[10px] font-tech fill-slate-500">Forward Secrecy: Ephemeral Diffie-Hellman keys mean stolen private keys cannot decrypt past traffic</text>
            }

            @case ('network-zones') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Defense-in-Depth Cloud VPC Architecture — Zero Direct Internet Access to Databases</text>
              <rect x="26" y="54" width="118" height="156" rx="10" class="fill-red-50 dark:fill-red-950/30 stroke-red-400" />
              <text x="85" y="114" text-anchor="middle" class="text-[11px] font-semibold fill-red-800 dark:fill-red-300">Untrusted</text>
              <text x="85" y="132" text-anchor="middle" class="text-[11px] font-semibold fill-red-800 dark:fill-red-300">Internet</text>
              <text x="85" y="154" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-400">Users + Bots</text>

              <rect x="172" y="54" width="140" height="156" rx="10" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-400" />
              <text x="242" y="84" text-anchor="middle" class="text-[11px] font-semibold fill-amber-900 dark:fill-amber-200">Edge / DMZ</text>
              <rect x="188" y="98" width="108" height="38" rx="6" class="fill-white dark:fill-slate-900 stroke-amber-300" />
              <text x="242" y="121" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">CDN + WAF</text>
              <rect x="188" y="148" width="108" height="42" rx="6" class="fill-white dark:fill-slate-900 stroke-amber-300" />
              <text x="242" y="173" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">Public ALB :443</text>

              <rect x="340" y="54" width="184" height="156" rx="10" class="fill-blue-50 dark:fill-blue-950/30 stroke-blue-500" />
              <text x="432" y="84" text-anchor="middle" class="text-[11px] font-semibold fill-blue-900 dark:fill-blue-200">Private App Subnet</text>
              <rect x="358" y="102" width="148" height="42" rx="6" class="fill-white dark:fill-slate-900 stroke-blue-400" />
              <text x="432" y="127" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">App Pods (mTLS)</text>
              <text x="432" y="172" text-anchor="middle" class="text-[10px] fill-blue-800 dark:fill-blue-300">No Public IP!</text>
              <text x="432" y="188" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-400">Outbound via NAT GW</text>

              <rect x="552" y="54" width="180" height="156" rx="10" class="fill-emerald-50 dark:fill-emerald-950/30 stroke-emerald-500" />
              <text x="642" y="84" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-900 dark:fill-emerald-200">Isolated Data Tier</text>
              <rect x="570" y="102" width="144" height="42" rx="6" class="fill-white dark:fill-slate-900 stroke-emerald-400" />
              <text x="642" y="127" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">PostgreSQL :5432</text>
              <text x="642" y="172" text-anchor="middle" class="text-[10px] font-semibold fill-emerald-800 dark:fill-emerald-300">Accepts ONLY App SG</text>
              <text x="642" y="188" text-anchor="middle" class="text-[10px] fill-slate-600 dark:fill-slate-400">Zero internet route</text>

              <line x1="144" y1="132" x2="170" y2="132" class="stroke-slate-500" stroke-width="2" />
              <line x1="312" y1="132" x2="338" y2="132" class="stroke-slate-500" stroke-width="2" />
              <line x1="524" y1="132" x2="550" y2="132" class="stroke-slate-500" stroke-width="2" />
              <text x="380" y="240" text-anchor="middle" class="text-[11px] font-tech fill-slate-600 dark:fill-slate-400">Zero Trust Principle: Even inside the VPC, microservices verify identity with mTLS certificates</text>
            }

            @case ('syn-cookies') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">How SYN Cookies Stop TCP SYN Flood Attacks Without Running Out of RAM</text>
              <rect x="28" y="48" width="340" height="192" rx="12" class="fill-red-50/60 dark:fill-red-950/20 stroke-red-400" />
              <text x="198" y="72" text-anchor="middle" class="text-[12px] font-semibold fill-red-800 dark:fill-red-300">Without SYN Cookies (Kernel Exhausted)</text>
              <text x="198" y="100" text-anchor="middle" class="text-[11px] fill-slate-700 dark:fill-slate-300">Botnet sends 100,000 fake SYN packets</text>
              <text x="198" y="122" text-anchor="middle" class="text-[11px] fill-slate-700 dark:fill-slate-300">Server allocates memory slot for each one</text>
              <text x="198" y="144" text-anchor="middle" class="text-[11px] fill-slate-700 dark:fill-slate-300">Bots NEVER send the final ACK!</text>
              <rect x="58" y="164" width="280" height="52" rx="8" class="fill-red-600" />
              <text x="198" y="187" text-anchor="middle" class="text-[11px] font-semibold fill-white">SYN Backlog Queue: 100% FULL</text>
              <text x="198" y="205" text-anchor="middle" class="text-[10px] font-tech fill-red-100">Real users get dropped &amp; timed out!</text>

              <rect x="392" y="48" width="340" height="192" rx="12" class="fill-emerald-50/60 dark:fill-emerald-950/20 stroke-emerald-500" />
              <text x="562" y="72" text-anchor="middle" class="text-[12px] font-semibold fill-emerald-800 dark:fill-emerald-300">With SYN Cookies (Zero RAM Until Verified)</text>
              <text x="562" y="100" text-anchor="middle" class="text-[11px] fill-slate-700 dark:fill-slate-300">1. Server receives SYN → allocates 0 bytes RAM</text>
              <text x="562" y="122" text-anchor="middle" class="text-[11px] fill-slate-700 dark:fill-slate-300">2. Encodes state into hashed seq# ("cookie")</text>
              <text x="562" y="144" text-anchor="middle" class="text-[11px] fill-slate-700 dark:fill-slate-300">3. Real client returns ACK(cookie+1) → Verified!</text>
              <rect x="422" y="164" width="280" height="52" rx="8" class="fill-emerald-600" />
              <text x="562" y="187" text-anchor="middle" class="text-[11px] font-semibold fill-white">Fake spoofed SYNs use 0 bytes memory</text>
              <text x="562" y="205" text-anchor="middle" class="text-[10px] font-tech fill-emerald-100">Server stays online for real users!</text>
            }

            @case ('k8s-anatomy') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Kubernetes Traffic Flow — How Users Reach Replicated Containers Safely</text>
              <rect x="28" y="64" width="114" height="122" rx="10" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-400" />
              <text x="85" y="114" text-anchor="middle" class="text-[11px] font-semibold fill-amber-900 dark:fill-amber-200">Ingress</text>
              <text x="85" y="134" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">TLS + URL routing</text>
              <text x="85" y="150" text-anchor="middle" class="text-[9px] font-tech fill-slate-500">/api → api-svc</text>

              <rect x="172" y="64" width="136" height="122" rx="10" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="240" y="106" text-anchor="middle" class="text-[11px] font-semibold fill-blue-900 dark:fill-blue-200">ClusterIP Service</text>
              <text x="240" y="128" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">Stable virtual IP</text>
              <text x="240" y="146" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">Balances across</text>
              <text x="240" y="162" text-anchor="middle" class="text-[9px] font-tech fill-blue-700 dark:fill-blue-400">Ready Pods only!</text>

              <rect x="338" y="48" width="394" height="156" rx="12" class="fill-slate-50 dark:fill-slate-800/60 stroke-slate-300 dark:stroke-slate-700" />
              <text x="356" y="70" class="text-[11px] font-semibold fill-slate-900 dark:fill-slate-100">Deployment (Desired Replicas = 3, managed by ReplicaSet)</text>
              <rect x="356" y="84" width="112" height="98" rx="8" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="412" y="110" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-900 dark:fill-emerald-200">Pod #1</text>
              <text x="412" y="130" text-anchor="middle" class="text-[10px] font-tech fill-slate-700 dark:fill-slate-300">10.244.1.4</text>
              <text x="412" y="152" text-anchor="middle" class="text-[10px] fill-emerald-700 dark:fill-emerald-400">Ready: YES</text>
              <rect x="479" y="84" width="112" height="98" rx="8" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="535" y="110" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-900 dark:fill-emerald-200">Pod #2</text>
              <text x="535" y="130" text-anchor="middle" class="text-[10px] font-tech fill-slate-700 dark:fill-slate-300">10.244.2.9</text>
              <text x="535" y="152" text-anchor="middle" class="text-[10px] fill-emerald-700 dark:fill-emerald-400">Ready: YES</text>
              <rect x="602" y="84" width="112" height="98" rx="8" class="fill-amber-50 dark:fill-amber-950/35 stroke-amber-400" />
              <text x="658" y="110" text-anchor="middle" class="text-[11px] font-semibold fill-amber-900 dark:fill-amber-200">Pod #3</text>
              <text x="658" y="130" text-anchor="middle" class="text-[10px] font-tech fill-slate-700 dark:fill-slate-300">Starting...</text>
              <text x="658" y="152" text-anchor="middle" class="text-[10px] fill-amber-700 dark:fill-amber-400">No traffic yet</text>

              <line x1="142" y1="125" x2="170" y2="125" class="stroke-slate-500" stroke-width="2" />
              <line x1="308" y1="125" x2="336" y2="125" class="stroke-slate-500" stroke-width="2" />
              <text x="380" y="236" text-anchor="middle" class="text-[11px] font-tech fill-slate-600 dark:fill-slate-400">Pod IPs are ephemeral (change on crash) — Services give your apps a permanent DNS name</text>
            }

            @case ('canary-rollout') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Progressive Canary Deployment — Catching Bugs on 5% of Traffic Instead of 100%</text>
              <rect x="30" y="90" width="142" height="86" rx="10" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="101" y="124" text-anchor="middle" class="text-[12px] font-semibold fill-blue-900 dark:fill-blue-200">Load Balancer</text>
              <text x="101" y="146" text-anchor="middle" class="text-[10px] font-tech fill-slate-600 dark:fill-slate-400">Weighted Router</text>
              <!-- 95% Bar -->
              <line x1="172" y1="115" x2="258" y2="85" class="stroke-emerald-600" stroke-width="4" />
              <rect x="262" y="52" width="468" height="68" rx="10" class="fill-emerald-50 dark:fill-emerald-950/30 stroke-emerald-500" />
              <text x="280" y="80" class="text-[12px] font-semibold fill-emerald-900 dark:fill-emerald-200">Stable Fleet (v1.4) — 95% of Live Users</text>
              <text x="280" y="102" class="text-[10px] font-tech fill-slate-700 dark:fill-slate-300">Error rate: 0.04% · p99 latency: 48 ms · Healthy</text>
              <!-- 5% Canary Bar -->
              <line x1="172" y1="150" x2="258" y2="178" class="stroke-amber-500" stroke-width="2" stroke-dasharray="5 3" />
              <rect x="262" y="144" width="468" height="72" rx="10" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-500" />
              <text x="280" y="172" class="text-[12px] font-semibold fill-amber-900 dark:fill-amber-200">Canary Pod (v1.5) — 5% of Live Users</text>
              <text x="280" y="194" class="text-[10px] font-tech fill-slate-700 dark:fill-slate-300">If errors &gt; 1% → auto-rollback to 0% in 2 seconds! If healthy → 25% → 50% → 100%</text>
              <text x="380" y="246" text-anchor="middle" class="text-[11px] font-tech fill-slate-600 dark:fill-slate-400">Always pair Canary with backward-compatible DB migrations (Expand-and-Contract)</text>
            }

            @case ('observability-trace') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">How Metrics, Traces &amp; Logs Work Together to Debug a 1.8s Checkout Slowdown</text>
              <!-- Trace Waterfall -->
              <rect x="28" y="48" width="704" height="148" rx="12" class="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
              <text x="46" y="72" class="text-[11px] font-tech font-semibold fill-blue-700 dark:fill-blue-400">trace_id: 9f8c2a1e  ·  Total Request Duration: 1,840 ms</text>
              <!-- Span 1 -->
              <text x="46" y="102" class="text-[11px] fill-slate-700 dark:fill-slate-300">API Gateway</text>
              <rect x="176" y="88" width="530" height="20" rx="4" class="fill-blue-500" />
              <text x="184" y="102" class="text-[10px] font-tech fill-white">1,840 ms</text>
              <!-- Span 2 -->
              <text x="46" y="132" class="text-[11px] fill-slate-700 dark:fill-slate-300">Auth Service</text>
              <rect x="188" y="118" width="44" height="20" rx="4" class="fill-emerald-500" />
              <text x="240" y="132" class="text-[10px] font-tech fill-emerald-700 dark:fill-emerald-400">35 ms (fast)</text>
              <!-- Span 3 -->
              <text x="46" y="162" class="text-[11px] font-semibold fill-red-700 dark:fill-red-400">Inventory DB</text>
              <rect x="242" y="148" width="430" height="20" rx="4" class="fill-red-600" />
              <text x="252" y="162" class="text-[10px] font-tech font-semibold fill-white">1,690 ms — BOTTLENECK FOUND! (Lock wait timeout)</text>
              <!-- Bottom Correlation Strip -->
              <rect x="28" y="210" width="704" height="40" rx="8" class="fill-slate-100 dark:fill-slate-800" />
              <text x="380" y="234" text-anchor="middle" class="text-[11px] font-medium fill-slate-800 dark:fill-slate-200">1. Metric alerts ("p99 &gt; 1s")  →  2. Trace pinpoints Inventory DB  →  3. Search JSON Logs by trace_id for exact SQL error</text>
            }

            @case ('cache-hierarchy') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Multi-Layer Read Architecture — Keeping 95%+ of Reads Away From the Database</text>
              <rect x="28" y="64" width="122" height="128" rx="10" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="89" y="98" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-900 dark:fill-emerald-200">1. Edge CDN</text>
              <text x="89" y="120" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">Images, JS, CSS</text>
              <text x="89" y="142" text-anchor="middle" class="text-[10px] font-tech font-semibold fill-emerald-700 dark:fill-emerald-400">~10 ms</text>
              <text x="89" y="164" text-anchor="middle" class="text-[9px] fill-slate-500">Global PoPs</text>

              <rect x="180" y="64" width="134" height="128" rx="10" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="247" y="98" text-anchor="middle" class="text-[11px] font-semibold fill-blue-900 dark:fill-blue-200">2. L7 Load Balancer</text>
              <text x="247" y="120" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">TLS + Health Check</text>
              <text x="247" y="142" text-anchor="middle" class="text-[10px] font-tech fill-blue-700 dark:fill-blue-400">Stateless App Pool</text>

              <rect x="344" y="64" width="166" height="128" rx="10" class="fill-amber-50 dark:fill-amber-950/35 stroke-amber-500" />
              <text x="427" y="98" text-anchor="middle" class="text-[11px] font-semibold fill-amber-900 dark:fill-amber-200">3. Redis Cache (RAM)</text>
              <text x="427" y="120" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">95% Cache Hit Rate</text>
              <text x="427" y="142" text-anchor="middle" class="text-[10px] font-tech font-semibold fill-amber-800 dark:fill-amber-300">~1 ms lookup</text>
              <text x="427" y="164" text-anchor="middle" class="text-[9px] fill-slate-500">TTL + jitter + LRU</text>

              <rect x="540" y="64" width="192" height="128" rx="10" class="fill-slate-100 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600" />
              <text x="636" y="98" text-anchor="middle" class="text-[11px] font-semibold fill-slate-900 dark:fill-slate-100">4. Primary + Read Replicas</text>
              <text x="636" y="120" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">Only 5% Cache Misses</text>
              <text x="636" y="142" text-anchor="middle" class="text-[10px] font-tech fill-slate-600 dark:fill-slate-400">~15–40 ms disk/index</text>
              <text x="636" y="164" text-anchor="middle" class="text-[9px] fill-slate-500">Source of truth</text>

              <line x1="150" y1="128" x2="178" y2="128" class="stroke-slate-500" stroke-width="2" />
              <line x1="314" y1="128" x2="342" y2="128" class="stroke-slate-500" stroke-width="2" />
              <line x1="510" y1="128" x2="538" y2="128" class="stroke-slate-500" stroke-width="2" stroke-dasharray="4 3" />
              <text x="380" y="230" text-anchor="middle" class="text-[11px] font-tech fill-slate-600 dark:fill-slate-400">Cache-Aside: Check Redis → Hit? Return fast. Miss? Query DB, save to Redis with TTL, return.</text>
            }

            @case ('hash-ring') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Consistent Hashing Ring — Adding a 4th Shard Moves Only ~1/4 of Keys (Not 75%!)</text>
              <!-- Circular Ring -->
              <circle cx="215" cy="146" r="88" fill="none" class="stroke-slate-300 dark:stroke-slate-700" stroke-width="3" />
              <!-- Shard Nodes on Ring -->
              <circle cx="215" cy="58" r="16" class="fill-blue-600" />
              <text x="215" y="62" text-anchor="middle" class="text-[10px] font-tech font-bold fill-white">S1</text>
              <circle cx="303" cy="146" r="16" class="fill-blue-600" />
              <text x="303" y="150" text-anchor="middle" class="text-[10px] font-tech font-bold fill-white">S2</text>
              <circle cx="215" cy="234" r="16" class="fill-blue-600" />
              <text x="215" y="238" text-anchor="middle" class="text-[10px] font-tech font-bold fill-white">S3</text>
              <circle cx="127" cy="146" r="16" class="fill-emerald-600" />
              <text x="127" y="150" text-anchor="middle" class="text-[10px] font-tech font-bold fill-white">S4+</text>
              <!-- Sample Key dot -->
              <circle cx="277" cy="84" r="6" class="fill-amber-500" />
              <text x="328" y="88" class="text-[10px] font-tech font-semibold fill-amber-700 dark:fill-amber-400">Key "u42" → walks clockwise to S2</text>
              <!-- Right Side Explanation -->
              <rect x="420" y="60" width="310" height="172" rx="12" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" />
              <text x="440" y="88" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">How Keys Find Their Shard:</text>
              <text x="440" y="112" class="text-[11px] fill-slate-700 dark:fill-slate-300">1. Hash servers &amp; keys onto a 0..2³²−1 ring.</text>
              <text x="440" y="134" class="text-[11px] fill-slate-700 dark:fill-slate-300">2. Walk clockwise to the next server node.</text>
              <text x="440" y="156" class="text-[11px] fill-slate-700 dark:fill-slate-300">3. When S4 joins, ONLY keys between S3→S4</text>
              <text x="440" y="174" class="text-[11px] fill-slate-700 dark:fill-slate-300">move (~25% instead of remapping ~75%).</text>
              <text x="440" y="204" class="text-[10px] font-tech font-semibold fill-blue-700 dark:fill-blue-400">Virtual Nodes (100+ per server) keep load even!</text>
            }

            @case ('token-bucket') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Token Bucket Rate Limiter + Message Queue Load Leveling</text>
              <!-- Spiky Traffic -->
              <rect x="28" y="66" width="144" height="132" rx="10" class="fill-red-50 dark:fill-red-950/30 stroke-red-400" />
              <text x="100" y="92" text-anchor="middle" class="text-[11px] font-semibold fill-red-900 dark:fill-red-200">Spiky Client Burst</text>
              <rect x="52" y="112" width="16" height="62" rx="3" class="fill-red-500" />
              <rect x="76" y="148" width="16" height="26" rx="3" class="fill-red-400" />
              <rect x="100" y="102" width="16" height="72" rx="3" class="fill-red-600" />
              <rect x="124" y="136" width="16" height="38" rx="3" class="fill-red-400" />
              <!-- Token Bucket -->
              <rect x="212" y="54" width="194" height="156" rx="12" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" stroke-width="1.8" />
              <text x="309" y="78" text-anchor="middle" class="text-[12px] font-semibold fill-blue-900 dark:fill-blue-200">Redis Token Bucket</text>
              <text x="309" y="98" text-anchor="middle" class="text-[10px] font-tech fill-blue-700 dark:fill-blue-400">Refills +10 tokens/sec</text>
              <circle cx="268" cy="134" r="14" class="fill-blue-600" />
              <circle cx="309" cy="134" r="14" class="fill-blue-600" />
              <circle cx="350" cy="134" r="14" class="fill-blue-600" />
              <text x="309" y="170" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">Has token → Allow (200 OK)</text>
              <text x="309" y="188" text-anchor="middle" class="text-[10px] font-semibold fill-red-700 dark:fill-red-400">Empty → Reject (429 Retry-After)</text>
              <!-- Async Queue + Steady DB -->
              <rect x="446" y="66" width="128" height="132" rx="10" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-400" />
              <text x="510" y="108" text-anchor="middle" class="text-[11px] font-semibold fill-amber-900 dark:fill-amber-200">Queue (SQS/Kafka)</text>
              <text x="510" y="130" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">Absorbs heavy jobs</text>
              <text x="510" y="150" text-anchor="middle" class="text-[10px] font-tech fill-amber-800 dark:fill-amber-300">202 Accepted</text>

              <rect x="604" y="66" width="128" height="132" rx="10" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="668" y="108" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-900 dark:fill-emerald-200">Workers &amp; DB</text>
              <text x="668" y="130" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">Steady safe rate</text>
              <text x="668" y="150" text-anchor="middle" class="text-[10px] font-tech fill-emerald-700 dark:fill-emerald-400">Zero DB crash!</text>

              <line x1="172" y1="132" x2="210" y2="132" class="stroke-slate-500" stroke-width="2" />
              <line x1="406" y1="132" x2="444" y2="132" class="stroke-slate-500" stroke-width="2" />
              <line x1="574" y1="132" x2="602" y2="132" class="stroke-slate-500" stroke-width="2" />
              <text x="380" y="242" text-anchor="middle" class="text-[11px] font-tech fill-slate-600 dark:fill-slate-400">Always execute Token Bucket check-and-decrement atomically via a Redis Lua script</text>
            }

            @case ('python-oop-memory') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Python Names-to-Objects Memory Model: Alias vs. Shallow Copy vs. Deep Copy</text>
              <!-- Aliasing Panel -->
              <rect x="24" y="48" width="222" height="178" rx="10" class="fill-red-50 dark:fill-red-950/30 stroke-red-400" />
              <text x="135" y="70" text-anchor="middle" class="text-[11px] font-semibold fill-red-900 dark:fill-red-200">1. Alias (b = a)</text>
              <rect x="40" y="88" width="54" height="26" rx="6" class="fill-white dark:fill-slate-900 stroke-slate-400" />
              <text x="67" y="105" text-anchor="middle" class="text-[10px] font-tech font-bold fill-slate-800 dark:fill-slate-200">a</text>
              <rect x="40" y="128" width="54" height="26" rx="6" class="fill-white dark:fill-slate-900 stroke-slate-400" />
              <text x="67" y="145" text-anchor="middle" class="text-[10px] font-tech font-bold fill-slate-800 dark:fill-slate-200">b</text>
              <line x1="94" y1="101" x2="132" y2="118" class="stroke-red-500" stroke-width="2" />
              <line x1="94" y1="141" x2="132" y2="124" class="stroke-red-500" stroke-width="2" />
              <rect x="134" y="96" width="96" height="52" rx="8" class="fill-white dark:fill-slate-900 stroke-red-500" stroke-width="1.5" />
              <text x="182" y="117" text-anchor="middle" class="text-[10px] font-tech fill-slate-900 dark:fill-slate-100">List @ 0x7f1</text>
              <text x="182" y="135" text-anchor="middle" class="text-[10px] font-tech fill-red-700 dark:fill-red-400">[1, [2, 3]]</text>
              <text x="135" y="176" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">Same object ID! Mutating b</text>
              <text x="135" y="192" text-anchor="middle" class="text-[10px] font-semibold fill-red-700 dark:fill-red-400">silently mutates a too.</text>

              <!-- Shallow Copy Panel -->
              <rect x="268" y="48" width="224" height="178" rx="10" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-400" />
              <text x="380" y="70" text-anchor="middle" class="text-[11px] font-semibold fill-amber-900 dark:fill-amber-200">2. Shallow (b = a.copy())</text>
              <rect x="284" y="84" width="84" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-slate-400" />
              <text x="326" y="104" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">a → 0x7f1</text>
              <rect x="284" y="130" width="84" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-amber-500" />
              <text x="326" y="150" text-anchor="middle" class="text-[10px] font-tech fill-amber-800 dark:fill-amber-300">b → 0x9c4</text>
              <line x1="368" y1="100" x2="404" y2="118" class="stroke-amber-600" stroke-width="1.8" />
              <line x1="368" y1="146" x2="404" y2="128" class="stroke-amber-600" stroke-width="1.8" />
              <rect x="406" y="102" width="72" height="44" rx="8" class="fill-white dark:fill-slate-900 stroke-amber-500" />
              <text x="442" y="121" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-900 dark:fill-slate-100">Inner List</text>
              <text x="442" y="136" text-anchor="middle" class="text-[10px] font-tech fill-amber-700 dark:fill-amber-400">[2, 3]</text>
              <text x="380" y="182" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">Outer list is new, but nested</text>
              <text x="380" y="198" text-anchor="middle" class="text-[10px] font-semibold fill-amber-800 dark:fill-amber-300">inner lists are STILL shared!</text>

              <!-- Deep Copy Panel -->
              <rect x="514" y="48" width="222" height="178" rx="10" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="625" y="70" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-900 dark:fill-emerald-200">3. Deep (copy.deepcopy)</text>
              <rect x="530" y="84" width="78" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-slate-400" />
              <text x="569" y="104" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">a → 0x7f1</text>
              <rect x="640" y="84" width="80" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-emerald-500" />
              <text x="680" y="104" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">[2, 3] @A</text>
              <line x1="608" y1="100" x2="640" y2="100" class="stroke-emerald-600" stroke-width="1.8" />

              <rect x="530" y="130" width="78" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-emerald-500" />
              <text x="569" y="150" text-anchor="middle" class="text-[10px] font-tech fill-emerald-800 dark:fill-emerald-300">b → 0x9c4</text>
              <rect x="640" y="130" width="80" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-emerald-500" />
              <text x="680" y="150" text-anchor="middle" class="text-[10px] font-tech fill-emerald-700 dark:fill-emerald-400">[2, 3] @B</text>
              <line x1="608" y1="146" x2="640" y2="146" class="stroke-emerald-600" stroke-width="1.8" />
              <text x="625" y="182" text-anchor="middle" class="text-[10px] fill-slate-700 dark:fill-slate-300">Recursively clones every level.</text>
              <text x="625" y="198" text-anchor="middle" class="text-[10px] font-semibold fill-emerald-700 dark:fill-emerald-400">100% isolated state!</text>

              <text x="380" y="246" text-anchor="middle" class="text-[11px] font-tech fill-slate-600 dark:fill-slate-400">Rule: Never write def add(x, items=[]): — default lists are created ONCE at function definition time!</text>
            }

            @case ('dbms-acid-locks') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Normalization (1NF → 3NF) &amp; MVCC Snapshot Isolation</text>
              <!-- Left: 1NF -> 2NF -> 3NF -->
              <rect x="24" y="48" width="346" height="178" rx="10" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" />
              <text x="197" y="70" text-anchor="middle" class="text-[11px] font-semibold fill-slate-900 dark:fill-slate-100">Eliminating Redundancy (Normal Forms)</text>

              <rect x="40" y="84" width="314" height="36" rx="6" class="fill-white dark:fill-slate-900 stroke-blue-400" />
              <text x="52" y="100" class="text-[10px] font-tech font-bold fill-blue-700 dark:fill-blue-400">1NF</text>
              <text x="90" y="100" class="text-[10px] fill-slate-800 dark:fill-slate-200">Atomic cells only (no comma lists "Java,SQL").</text>
              <text x="90" y="113" class="text-[9.5px] fill-slate-500 dark:fill-slate-400">Every row has a Primary Key.</text>

              <rect x="40" y="128" width="314" height="36" rx="6" class="fill-white dark:fill-slate-900 stroke-emerald-500" />
              <text x="52" y="144" class="text-[10px] font-tech font-bold fill-emerald-700 dark:fill-emerald-400">2NF</text>
              <text x="90" y="144" class="text-[10px] fill-slate-800 dark:fill-slate-200">No partial dependency on composite PK.</text>
              <text x="90" y="157" class="text-[9.5px] fill-slate-500 dark:fill-slate-400">Non-key cols depend on the WHOLE key.</text>

              <rect x="40" y="172" width="314" height="36" rx="6" class="fill-white dark:fill-slate-900 stroke-violet-500" />
              <text x="52" y="188" class="text-[10px] font-tech font-bold fill-violet-700 dark:fill-violet-400">3NF</text>
              <text x="90" y="188" class="text-[10px] fill-slate-800 dark:fill-slate-200">No transitive dependency (A → B → C).</text>
              <text x="90" y="201" class="text-[9.5px] fill-slate-500 dark:fill-slate-400">Move Dept_Name out of Employee to Dept table.</text>

              <!-- Right: MVCC Row Versions -->
              <rect x="390" y="48" width="346" height="178" rx="10" class="fill-blue-50 dark:fill-blue-950/30 stroke-blue-400" />
              <text x="563" y="70" text-anchor="middle" class="text-[11px] font-semibold fill-blue-900 dark:fill-blue-200">MVCC: Readers Never Block Writers</text>

              <rect x="408" y="88" width="136" height="46" rx="8" class="fill-white dark:fill-slate-900 stroke-emerald-500" />
              <text x="476" y="108" text-anchor="middle" class="text-[10px] font-semibold fill-emerald-800 dark:fill-emerald-300">Tx-101 (Reader)</text>
              <text x="476" y="124" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-600 dark:fill-slate-400">Snapshot @ T=101</text>

              <rect x="408" y="152" width="136" height="46" rx="8" class="fill-white dark:fill-slate-900 stroke-amber-500" />
              <text x="476" y="172" text-anchor="middle" class="text-[10px] font-semibold fill-amber-800 dark:fill-amber-300">Tx-102 (Writer)</text>
              <text x="476" y="188" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-600 dark:fill-slate-400">UPDATE bal = 400</text>

              <rect x="576" y="88" width="144" height="46" rx="8" class="fill-emerald-100 dark:fill-emerald-950/60 stroke-emerald-500" />
              <text x="648" y="108" text-anchor="middle" class="text-[10px] font-tech font-bold fill-emerald-900 dark:fill-emerald-200">Row v1: ₹500</text>
              <text x="648" y="124" text-anchor="middle" class="text-[9.5px] font-tech fill-emerald-800 dark:fill-emerald-300">xmin=90, xmax=102</text>

              <rect x="576" y="152" width="144" height="46" rx="8" class="fill-amber-100 dark:fill-amber-950/60 stroke-amber-500" />
              <text x="648" y="172" text-anchor="middle" class="text-[10px] font-tech font-bold fill-amber-900 dark:fill-amber-200">Row v2: ₹400</text>
              <text x="648" y="188" text-anchor="middle" class="text-[9.5px] font-tech fill-amber-800 dark:fill-amber-300">xmin=102 (uncommitted)</text>

              <line x1="544" y1="111" x2="574" y2="111" class="stroke-emerald-600" stroke-width="2" />
              <line x1="544" y1="175" x2="574" y2="175" class="stroke-amber-600" stroke-width="2" />
              <text x="380" y="246" text-anchor="middle" class="text-[11px] font-tech fill-slate-600 dark:fill-slate-400">Key, the whole Key, and nothing but the Key (3NF) · Use SELECT ... FOR UPDATE when decrementing stock/money</text>
            }

            @case ('os-process-deadlock') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Process Memory Isolation vs. Threads &amp; Breaking Deadlocks via Lock Ordering</text>
              <!-- Left: Process & Shared Heap / Private Stacks -->
              <rect x="24" y="48" width="330" height="178" rx="10" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" />
              <text x="189" y="70" text-anchor="middle" class="text-[11px] font-semibold fill-slate-900 dark:fill-slate-100">1 Process = Shared Heap + Private Thread Stacks</text>
              <rect x="44" y="84" width="290" height="44" rx="8" class="fill-blue-50 dark:fill-blue-950/40 stroke-blue-500" />
              <text x="189" y="103" text-anchor="middle" class="text-[10px] font-semibold fill-blue-900 dark:fill-blue-200">Shared Code · Heap · Open Files</text>
              <text x="189" y="119" text-anchor="middle" class="text-[9px] font-tech fill-blue-700 dark:fill-blue-400">Fast IPC · Needs Mutexes vs Race Conditions</text>

              <rect x="44" y="142" width="136" height="68" rx="8" class="fill-white dark:fill-slate-900 stroke-emerald-500" />
              <text x="112" y="164" text-anchor="middle" class="text-[10px] font-semibold fill-emerald-800 dark:fill-emerald-300">Thread 1</text>
              <text x="112" y="182" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-600 dark:fill-slate-400">Own Stack + PC</text>
              <text x="112" y="198" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-600 dark:fill-slate-400">+ CPU Registers</text>

              <rect x="198" y="142" width="136" height="68" rx="8" class="fill-white dark:fill-slate-900 stroke-emerald-500" />
              <text x="266" y="164" text-anchor="middle" class="text-[10px] font-semibold fill-emerald-800 dark:fill-emerald-300">Thread 2</text>
              <text x="266" y="182" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-600 dark:fill-slate-400">Own Stack + PC</text>
              <text x="266" y="198" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-600 dark:fill-slate-400">+ CPU Registers</text>

              <!-- Right: Circular Wait Deadlock vs Ordered Lock Fix -->
              <rect x="374" y="48" width="362" height="178" rx="10" class="fill-red-50 dark:fill-red-950/25 stroke-red-400" />
              <text x="555" y="70" text-anchor="middle" class="text-[11px] font-semibold fill-red-900 dark:fill-red-200">Deadlock (Circular Wait) vs. Global Lock Ordering</text>

              <rect x="392" y="88" width="84" height="36" rx="8" class="fill-white dark:fill-slate-900 stroke-red-500" />
              <text x="434" y="110" text-anchor="middle" class="text-[10px] font-tech font-bold fill-slate-900 dark:fill-slate-100">Thread A</text>
              <rect x="526" y="88" width="84" height="36" rx="8" class="fill-white dark:fill-slate-900 stroke-red-500" />
              <text x="568" y="110" text-anchor="middle" class="text-[10px] font-tech font-bold fill-slate-900 dark:fill-slate-100">Lock 1</text>

              <rect x="392" y="148" width="84" height="36" rx="8" class="fill-white dark:fill-slate-900 stroke-red-500" />
              <text x="434" y="170" text-anchor="middle" class="text-[10px] font-tech font-bold fill-slate-900 dark:fill-slate-100">Lock 2</text>
              <rect x="526" y="148" width="84" height="36" rx="8" class="fill-white dark:fill-slate-900 stroke-red-500" />
              <text x="568" y="170" text-anchor="middle" class="text-[10px] font-tech font-bold fill-slate-900 dark:fill-slate-100">Thread B</text>

              <line x1="476" y1="106" x2="526" y2="106" class="stroke-red-600" stroke-width="2" />
              <line x1="568" y1="124" x2="568" y2="148" class="stroke-red-600" stroke-width="2" stroke-dasharray="4 3" />
              <line x1="526" y1="166" x2="476" y2="166" class="stroke-red-600" stroke-width="2" />
              <line x1="434" y1="148" x2="434" y2="124" class="stroke-red-600" stroke-width="2" stroke-dasharray="4 3" />

              <rect x="624" y="88" width="98" height="96" rx="8" class="fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-500" />
              <text x="673" y="112" text-anchor="middle" class="text-[10px] font-semibold fill-emerald-900 dark:fill-emerald-200">THE FIX</text>
              <text x="673" y="132" text-anchor="middle" class="text-[9.5px] fill-slate-700 dark:fill-slate-300">Always lock</text>
              <text x="673" y="148" text-anchor="middle" class="text-[10px] font-tech font-bold fill-emerald-700 dark:fill-emerald-400">min(id) first</text>
              <text x="673" y="168" text-anchor="middle" class="text-[9px] fill-slate-600 dark:fill-slate-400">Breaks cycle!</text>

              <text x="380" y="246" text-anchor="middle" class="text-[11px] font-tech fill-slate-600 dark:fill-slate-400">4 Coffman Deadlock Conditions: Mutual Exclusion + Hold &amp; Wait + No Preemption + Circular Wait</text>
            }

            @case ('node-rest-pipeline') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">HTTP/REST Middleware Pipeline &amp; Semantic Status Codes</text>
              <rect x="24" y="64" width="110" height="122" rx="10" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-400" />
              <text x="79" y="106" text-anchor="middle" class="text-[11px] font-semibold fill-slate-900 dark:fill-slate-100">Client</text>
              <text x="79" y="126" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-600 dark:fill-slate-400">POST /orders</text>
              <text x="79" y="144" text-anchor="middle" class="text-[9.5px] font-tech fill-blue-700 dark:fill-blue-400">Bearer JWT</text>

              <rect x="162" y="64" width="136" height="122" rx="10" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-500" />
              <text x="230" y="96" text-anchor="middle" class="text-[11px] font-semibold fill-amber-900 dark:fill-amber-200">Middleware</text>
              <text x="230" y="118" text-anchor="middle" class="text-[9.5px] fill-slate-700 dark:fill-slate-300">1. Rate Limit (429)</text>
              <text x="230" y="136" text-anchor="middle" class="text-[9.5px] fill-slate-700 dark:fill-slate-300">2. AuthN (401) / Z (403)</text>
              <text x="230" y="154" text-anchor="middle" class="text-[9.5px] fill-slate-700 dark:fill-slate-300">3. Schema Valid (400)</text>

              <rect x="326" y="64" width="134" height="122" rx="10" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="393" y="102" text-anchor="middle" class="text-[11px] font-semibold fill-blue-900 dark:fill-blue-200">Controller</text>
              <text x="393" y="122" text-anchor="middle" class="text-[9.5px] fill-slate-700 dark:fill-slate-300">Parses DTO &amp; calls</text>
              <text x="393" y="140" text-anchor="middle" class="text-[9.5px] fill-slate-700 dark:fill-slate-300">Service layer only</text>

              <rect x="488" y="64" width="118" height="122" rx="10" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="547" y="102" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-900 dark:fill-emerald-200">Service</text>
              <text x="547" y="122" text-anchor="middle" class="text-[9.5px] fill-slate-700 dark:fill-slate-300">Business rules,</text>
              <text x="547" y="140" text-anchor="middle" class="text-[9.5px] fill-slate-700 dark:fill-slate-300">Idempotency</text>

              <rect x="632" y="64" width="104" height="122" rx="10" class="fill-violet-50 dark:fill-violet-950/35 stroke-violet-500" />
              <text x="684" y="106" text-anchor="middle" class="text-[11px] font-semibold fill-violet-900 dark:fill-violet-200">Repository</text>
              <text x="684" y="126" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-700 dark:fill-slate-300">SQL ACID</text>
              <text x="684" y="144" text-anchor="middle" class="text-[9.5px] font-tech fill-emerald-700 dark:fill-emerald-400">→ 201 Created</text>

              <line x1="134" y1="125" x2="160" y2="125" class="stroke-slate-500" stroke-width="2" />
              <line x1="298" y1="125" x2="324" y2="125" class="stroke-slate-500" stroke-width="2" />
              <line x1="460" y1="125" x2="486" y2="125" class="stroke-slate-500" stroke-width="2" />
              <line x1="606" y1="125" x2="630" y2="125" class="stroke-slate-500" stroke-width="2" />
              <text x="380" y="232" text-anchor="middle" class="text-[11px] font-tech fill-slate-600 dark:fill-slate-400">200 OK · 201 Created · 204 No Content · 400 Bad Request · 401 Unauthenticated · 403 Forbidden · 404 Not Found · 409 Conflict</text>
            }

            @case ('py-collections-complexity') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Python Built-In Containers &amp; collections Time-Complexity Map</text>
              <!-- list -->
              <rect x="24" y="48" width="166" height="176" rx="10" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" />
              <text x="107" y="72" text-anchor="middle" class="text-[11px] font-semibold fill-slate-900 dark:fill-slate-100">list (Dynamic Array)</text>
              <text x="107" y="96" text-anchor="middle" class="text-[10px] font-tech fill-emerald-700 dark:fill-emerald-400">a[i] / append: O(1)</text>
              <text x="107" y="116" text-anchor="middle" class="text-[10px] font-tech fill-red-700 dark:fill-red-400">pop(0) / x in a: O(N)</text>
              <rect x="42" y="136" width="130" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-600" />
              <text x="107" y="156" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-700 dark:fill-slate-300">[0] [1] [2] [3] ...</text>
              <text x="107" y="198" text-anchor="middle" class="text-[9.5px] fill-slate-600 dark:fill-slate-400">Use as Stack (LIFO)</text>

              <!-- deque -->
              <rect x="204" y="48" width="166" height="176" rx="10" class="fill-blue-50 dark:fill-blue-950/30 stroke-blue-400" />
              <text x="287" y="72" text-anchor="middle" class="text-[11px] font-semibold fill-blue-900 dark:fill-blue-200">collections.deque</text>
              <text x="287" y="96" text-anchor="middle" class="text-[10px] font-tech fill-emerald-700 dark:fill-emerald-400">appendleft/popleft: O(1)</text>
              <text x="287" y="116" text-anchor="middle" class="text-[10px] font-tech fill-amber-700 dark:fill-amber-400">Middle index: O(N)</text>
              <rect x="222" y="136" width="130" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-blue-400" />
              <text x="287" y="156" text-anchor="middle" class="text-[9.5px] font-tech fill-blue-700 dark:fill-blue-300">← Head ··· Tail →</text>
              <text x="287" y="198" text-anchor="middle" class="text-[9.5px] fill-slate-600 dark:fill-slate-400">Use for BFS Queue &amp; Windows</text>

              <!-- dict / set -->
              <rect x="384" y="48" width="166" height="176" rx="10" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="467" y="72" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-900 dark:fill-emerald-200">dict / set / Counter</text>
              <text x="467" y="96" text-anchor="middle" class="text-[10px] font-tech fill-emerald-700 dark:fill-emerald-400">Lookup / Insert: O(1) avg</text>
              <text x="467" y="116" text-anchor="middle" class="text-[10px] font-tech fill-slate-600 dark:fill-slate-400">Preserves insert order</text>
              <rect x="402" y="136" width="130" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-emerald-500" />
              <text x="467" y="156" text-anchor="middle" class="text-[9.5px] font-tech fill-emerald-800 dark:fill-emerald-300">hash(k) → Slot</text>
              <text x="467" y="198" text-anchor="middle" class="text-[9.5px] fill-slate-600 dark:fill-slate-400">Always prefer for membership</text>

              <!-- heapq -->
              <rect x="564" y="48" width="172" height="176" rx="10" class="fill-violet-50 dark:fill-violet-950/30 stroke-violet-400" />
              <text x="650" y="72" text-anchor="middle" class="text-[11px] font-semibold fill-violet-900 dark:fill-violet-200">heapq (Min-Heap)</text>
              <text x="650" y="96" text-anchor="middle" class="text-[10px] font-tech fill-emerald-700 dark:fill-emerald-400">push / pop: O(log N)</text>
              <text x="650" y="116" text-anchor="middle" class="text-[10px] font-tech fill-violet-700 dark:fill-violet-300">peek heap[0]: O(1)</text>
              <rect x="582" y="136" width="136" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-violet-400" />
              <text x="650" y="156" text-anchor="middle" class="text-[9.5px] font-tech fill-violet-800 dark:fill-violet-300">Negate (-x) for Max</text>
              <text x="650" y="198" text-anchor="middle" class="text-[9.5px] fill-slate-600 dark:fill-slate-400">Top-K &amp; Dijkstra Priority Q</text>

              <text x="380" y="246" text-anchor="middle" class="text-[11px] font-tech fill-slate-600 dark:fill-slate-400">Never call list.pop(0) inside a BFS loop — use collections.deque.popleft() for O(1)</text>
            }

            @case ('sql-joins-windows') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">SQL JOIN Semantics &amp; Window Functions (ROW_NUMBER vs. RANK vs. DENSE_RANK)</text>
              <!-- Left: JOINs -->
              <rect x="24" y="48" width="332" height="178" rx="10" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" />
              <text x="190" y="70" text-anchor="middle" class="text-[11px] font-semibold fill-slate-900 dark:fill-slate-100">JOIN Selection Guide</text>
              <!-- INNER -->
              <circle cx="84" cy="116" r="24" class="fill-slate-200/70 dark:fill-slate-700/70 stroke-slate-400" />
              <circle cx="114" cy="116" r="24" class="fill-blue-500/35 stroke-blue-500" />
              <text x="99" y="156" text-anchor="middle" class="text-[9.5px] font-tech font-bold fill-slate-800 dark:fill-slate-200">INNER JOIN</text>
              <text x="99" y="170" text-anchor="middle" class="text-[9px] fill-slate-500 dark:fill-slate-400">Matches only</text>

              <!-- LEFT -->
              <circle cx="236" cy="116" r="24" class="fill-emerald-500/40 stroke-emerald-600" />
              <circle cx="266" cy="116" r="24" class="fill-slate-200/60 dark:fill-slate-700/60 stroke-slate-400" />
              <text x="251" y="156" text-anchor="middle" class="text-[9.5px] font-tech font-bold fill-emerald-800 dark:fill-emerald-300">LEFT JOIN</text>
              <text x="251" y="170" text-anchor="middle" class="text-[9px] fill-slate-500 dark:fill-slate-400">All Left + NULLs</text>
              <text x="190" y="206" text-anchor="middle" class="text-[9.5px] font-tech fill-blue-700 dark:fill-blue-400">Anti-Join: LEFT JOIN ... WHERE right.id IS NULL</text>

              <!-- Right: Window Functions Tie Comparison -->
              <rect x="376" y="48" width="360" height="178" rx="10" class="fill-blue-50 dark:fill-blue-950/30 stroke-blue-400" />
              <text x="556" y="70" text-anchor="middle" class="text-[11px] font-semibold fill-blue-900 dark:fill-blue-200">Tie Handling on Salaries [90k, 80k, 80k, 70k]</text>

              <rect x="394" y="84" width="324" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
              <text x="410" y="104" class="text-[10px] font-tech font-bold fill-blue-700 dark:fill-blue-400">ROW_NUMBER()</text>
              <text x="530" y="104" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">1, 2, 3, 4  (unique seq)</text>

              <rect x="394" y="124" width="324" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-amber-400" />
              <text x="410" y="144" class="text-[10px] font-tech font-bold fill-amber-700 dark:fill-amber-400">RANK()</text>
              <text x="530" y="144" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">1, 2, 2, 4  (skips 3!)</text>

              <rect x="394" y="164" width="324" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-emerald-500" />
              <text x="410" y="184" class="text-[10px] font-tech font-bold fill-emerald-700 dark:fill-emerald-400">DENSE_RANK()</text>
              <text x="530" y="184" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">1, 2, 2, 3  (Top-N ties!)</text>

              <text x="380" y="246" text-anchor="middle" class="text-[11px] font-tech fill-slate-600 dark:fill-slate-400">Window functions keep every row intact (unlike GROUP BY) · Use DENSE_RANK() for "2nd Highest Salary"</text>
            }

            @case ('http-dns-cors') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">What Happens When You Type a URL: DNS → TCP/TLS → CORS Preflight → HTTP Response</text>
              <rect x="22" y="64" width="122" height="128" rx="10" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-400" />
              <text x="83" y="96" text-anchor="middle" class="text-[11px] font-semibold fill-slate-900 dark:fill-slate-100">1. DNS Lookup</text>
              <text x="83" y="118" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-600 dark:fill-slate-400">Browser Cache</text>
              <text x="83" y="136" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-600 dark:fill-slate-400">→ Resolver</text>
              <text x="83" y="154" text-anchor="middle" class="text-[9.5px] font-tech fill-blue-700 dark:fill-blue-400">A / AAAA IP</text>

              <rect x="170" y="64" width="132" height="128" rx="10" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="236" y="96" text-anchor="middle" class="text-[11px] font-semibold fill-blue-900 dark:fill-blue-200">2. TCP + TLS 1.3</text>
              <text x="236" y="118" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-700 dark:fill-slate-300">SYN / SYN-ACK / ACK</text>
              <text x="236" y="136" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-700 dark:fill-slate-300">1-RTT Key Exchange</text>
              <text x="236" y="154" text-anchor="middle" class="text-[9.5px] font-tech fill-emerald-700 dark:fill-emerald-400">Encrypted Pipe</text>

              <rect x="328" y="64" width="150" height="128" rx="10" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-500" />
              <text x="403" y="96" text-anchor="middle" class="text-[11px] font-semibold fill-amber-900 dark:fill-amber-200">3. CORS Preflight</text>
              <text x="403" y="118" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-700 dark:fill-slate-300">OPTIONS /api/orders</text>
              <text x="403" y="136" text-anchor="middle" class="text-[9.5px] font-tech fill-amber-800 dark:fill-amber-300">Origin: app.com</text>
              <text x="403" y="154" text-anchor="middle" class="text-[9.5px] fill-slate-600 dark:fill-slate-400">Browser-enforced SOP</text>

              <rect x="504" y="64" width="232" height="128" rx="10" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="620" y="96" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-900 dark:fill-emerald-200">4. HTTP/2 Multiplexed Stream</text>
              <text x="620" y="118" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-700 dark:fill-slate-300">GET/POST JSON + Auth Cookie</text>
              <text x="620" y="136" text-anchor="middle" class="text-[9.5px] font-tech fill-emerald-700 dark:fill-emerald-400">Access-Control-Allow-Origin</text>
              <text x="620" y="154" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-600 dark:fill-slate-400">HttpOnly · Secure · SameSite=Lax</text>

              <line x1="144" y1="128" x2="168" y2="128" class="stroke-slate-500" stroke-width="2" />
              <line x1="302" y1="128" x2="326" y2="128" class="stroke-slate-500" stroke-width="2" />
              <line x1="478" y1="128" x2="502" y2="128" class="stroke-slate-500" stroke-width="2" />
              <text x="380" y="238" text-anchor="middle" class="text-[11px] font-tech fill-slate-600 dark:fill-slate-400">CORS is enforced by Browsers (not Postman/curl) · HTTP/2 eliminates HTTP/1.1 head-of-line blocking</text>
            }

            @case ('fastapi-di-async') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">FastAPI ASGI Request Lifecycle: Uvicorn Event Loop, Pydantic v2 &amp; Depends() Tree</text>
              <rect x="22" y="58" width="116" height="140" rx="10" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-400" />
              <text x="80" y="96" text-anchor="middle" class="text-[11px] font-semibold fill-slate-900 dark:fill-slate-100">Uvicorn ASGI</text>
              <text x="80" y="118" text-anchor="middle" class="text-[9.5px] font-tech fill-blue-700 dark:fill-blue-400">asyncio loop</text>
              <text x="80" y="138" text-anchor="middle" class="text-[9.5px] fill-slate-600 dark:fill-slate-400">Handles 1000s</text>
              <text x="80" y="154" text-anchor="middle" class="text-[9.5px] fill-slate-600 dark:fill-slate-400">concurrent I/O</text>

              <rect x="164" y="58" width="146" height="140" rx="10" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-500" />
              <text x="237" y="88" text-anchor="middle" class="text-[11px] font-semibold fill-amber-900 dark:fill-amber-200">Pydantic v2</text>
              <text x="237" y="110" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-700 dark:fill-slate-300">Rust core parser</text>
              <text x="237" y="130" text-anchor="middle" class="text-[9.5px] fill-slate-700 dark:fill-slate-300">Validates JSON</text>
              <text x="237" y="148" text-anchor="middle" class="text-[9.5px] font-tech fill-red-700 dark:fill-red-400">Invalid → 422</text>
              <text x="237" y="172" text-anchor="middle" class="text-[9.5px] font-tech fill-emerald-700 dark:fill-emerald-400">Auto OpenAPI</text>

              <rect x="336" y="58" width="174" height="140" rx="10" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="423" y="88" text-anchor="middle" class="text-[11px] font-semibold fill-blue-900 dark:fill-blue-200">Depends() DI Graph</text>
              <rect x="346" y="102" width="154" height="30" rx="6" class="fill-white dark:fill-slate-900 stroke-blue-400" />
              <text x="423" y="121" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-800 dark:fill-slate-200">get_db() → yield Session</text>
              <rect x="346" y="142" width="154" height="30" rx="6" class="fill-white dark:fill-slate-900 stroke-emerald-500" />
              <text x="423" y="161" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-800 dark:fill-slate-200">get_current_user(JWT)</text>

              <rect x="536" y="58" width="200" height="140" rx="10" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="636" y="88" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-900 dark:fill-emerald-200">Route Handler Execution</text>
              <text x="636" y="114" text-anchor="middle" class="text-[9.5px] font-tech fill-emerald-800 dark:fill-emerald-300">async def → Event Loop</text>
              <text x="636" y="134" text-anchor="middle" class="text-[9.5px] font-tech fill-amber-800 dark:fill-amber-300">def → AnyIO Threadpool</text>
              <text x="636" y="158" text-anchor="middle" class="text-[9.5px] fill-slate-700 dark:fill-slate-300">response_model strips</text>
              <text x="636" y="174" text-anchor="middle" class="text-[9.5px] fill-slate-700 dark:fill-slate-300">hashed_password safely</text>

              <line x1="138" y1="128" x2="162" y2="128" class="stroke-slate-500" stroke-width="2" />
              <line x1="310" y1="128" x2="334" y2="128" class="stroke-slate-500" stroke-width="2" />
              <line x1="510" y1="128" x2="534" y2="128" class="stroke-slate-500" stroke-width="2" />
              <text x="380" y="238" text-anchor="middle" class="text-[11px] font-tech fill-slate-600 dark:fill-slate-400">CRITICAL TRAP: Never call blocking requests.get() or sync SQL inside async def — use httpx.AsyncClient or plain def!</text>
            }

            @case ('flask-factory-wsgi') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Production Flask Architecture: Nginx → Gunicorn WSGI Workers → App Factory &amp; Blueprints</text>
              <rect x="22" y="60" width="124" height="136" rx="10" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-400" />
              <text x="84" y="96" text-anchor="middle" class="text-[11px] font-semibold fill-slate-900 dark:fill-slate-100">Nginx Proxy</text>
              <text x="84" y="118" text-anchor="middle" class="text-[9.5px] fill-slate-600 dark:fill-slate-400">TLS + Static files</text>
              <text x="84" y="136" text-anchor="middle" class="text-[9.5px] fill-slate-600 dark:fill-slate-400">Slow-client buffer</text>
              <text x="84" y="156" text-anchor="middle" class="text-[9.5px] font-tech fill-blue-700 dark:fill-blue-400">Port 443 → 8000</text>

              <rect x="172" y="60" width="154" height="136" rx="10" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="249" y="88" text-anchor="middle" class="text-[11px] font-semibold fill-blue-900 dark:fill-blue-200">Gunicorn (WSGI)</text>
              <rect x="188" y="102" width="122" height="24" rx="5" class="fill-white dark:fill-slate-900 stroke-blue-400" />
              <text x="249" y="118" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-800 dark:fill-slate-200">Worker Process 1</text>
              <rect x="188" y="132" width="122" height="24" rx="5" class="fill-white dark:fill-slate-900 stroke-blue-400" />
              <text x="249" y="148" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-800 dark:fill-slate-200">Worker Process 2..N</text>
              <text x="249" y="178" text-anchor="middle" class="text-[9px] font-tech fill-blue-700 dark:fill-blue-400">Formula: 2 × CPU + 1</text>

              <rect x="352" y="60" width="194" height="136" rx="10" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="449" y="88" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-900 dark:fill-emerald-200">create_app(Config)</text>
              <rect x="368" y="102" width="162" height="24" rx="5" class="fill-white dark:fill-slate-900 stroke-emerald-500" />
              <text x="449" y="118" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-800 dark:fill-slate-200">Blueprint: /api/auth</text>
              <rect x="368" y="132" width="162" height="24" rx="5" class="fill-white dark:fill-slate-900 stroke-emerald-500" />
              <text x="449" y="148" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-800 dark:fill-slate-200">Blueprint: /api/vault</text>
              <text x="449" y="178" text-anchor="middle" class="text-[9px] font-tech fill-emerald-800 dark:fill-emerald-300">g &amp; request context</text>

              <rect x="572" y="60" width="164" height="136" rx="10" class="fill-violet-50 dark:fill-violet-950/30 stroke-violet-400" />
              <text x="654" y="96" text-anchor="middle" class="text-[11px] font-semibold fill-violet-900 dark:fill-violet-200">Extensions</text>
              <text x="654" y="118" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-700 dark:fill-slate-300">db.init_app(app)</text>
              <text x="654" y="138" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-700 dark:fill-slate-300">migrate.init_app()</text>
              <text x="654" y="158" text-anchor="middle" class="text-[9.5px] font-tech fill-violet-700 dark:fill-violet-300">Zero circular imports</text>

              <line x1="146" y1="128" x2="170" y2="128" class="stroke-slate-500" stroke-width="2" />
              <line x1="326" y1="128" x2="350" y2="128" class="stroke-slate-500" stroke-width="2" />
              <line x1="546" y1="128" x2="570" y2="128" class="stroke-slate-500" stroke-width="2" />
              <text x="380" y="238" text-anchor="middle" class="text-[11px] font-tech fill-slate-600 dark:fill-slate-400">Never run flask run / app.run(debug=True) in production — always serve behind Gunicorn + App Factory</text>
            }

            @case ('auth-jwt-rbac') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Production Auth Architecture: Argon2/bcrypt + Short Access JWT + Rotating HttpOnly Refresh</text>
              <!-- Login Flow -->
              <rect x="24" y="52" width="222" height="164" rx="10" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" />
              <text x="135" y="76" text-anchor="middle" class="text-[11px] font-semibold fill-slate-900 dark:fill-slate-100">1. Login Verification</text>
              <text x="135" y="102" text-anchor="middle" class="text-[10px] font-tech fill-slate-700 dark:fill-slate-300">POST /auth/login</text>
              <rect x="44" y="114" width="182" height="36" rx="6" class="fill-white dark:fill-slate-900 stroke-emerald-500" />
              <text x="135" y="136" text-anchor="middle" class="text-[9.5px] font-tech fill-emerald-700 dark:fill-emerald-400">Argon2id / bcrypt verify</text>
              <text x="135" y="174" text-anchor="middle" class="text-[9.5px] fill-slate-600 dark:fill-slate-400">Unique per-user salt</text>
              <text x="135" y="190" text-anchor="middle" class="text-[9.5px] fill-slate-600 dark:fill-slate-400">Generic 401 on failure</text>

              <!-- Token Pair -->
              <rect x="268" y="52" width="224" height="164" rx="10" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="380" y="76" text-anchor="middle" class="text-[11px] font-semibold fill-blue-900 dark:fill-blue-200">2. Dual-Token Strategy</text>
              <rect x="284" y="92" width="192" height="46" rx="6" class="fill-white dark:fill-slate-900 stroke-blue-400" />
              <text x="380" y="112" text-anchor="middle" class="text-[10px] font-semibold fill-blue-900 dark:fill-blue-200">Access JWT (15 min TTL)</text>
              <text x="380" y="128" text-anchor="middle" class="text-[9px] font-tech fill-slate-600 dark:fill-slate-400">Stateless sub + role claim</text>

              <rect x="284" y="150" width="192" height="48" rx="6" class="fill-white dark:fill-slate-900 stroke-amber-500" />
              <text x="380" y="170" text-anchor="middle" class="text-[10px] font-semibold fill-amber-900 dark:fill-amber-200">Refresh Token (7d DB Hash)</text>
              <text x="380" y="186" text-anchor="middle" class="text-[9px] font-tech fill-amber-800 dark:fill-amber-300">HttpOnly · Secure · Rotated</text>

              <!-- RBAC + IDOR -->
              <rect x="514" y="52" width="222" height="164" rx="10" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="625" y="76" text-anchor="middle" class="text-[11px] font-semibold fill-emerald-900 dark:fill-emerald-200">3. AuthZ &amp; IDOR Guard</text>
              <text x="625" y="106" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">1. Valid JWT? No → 401</text>
              <text x="625" y="128" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">2. Role allowed? No → 403</text>
              <text x="625" y="150" text-anchor="middle" class="text-[10px] font-tech fill-emerald-800 dark:fill-emerald-300">3. row.user_id == jwt.sub</text>
              <text x="625" y="180" text-anchor="middle" class="text-[9.5px] fill-slate-600 dark:fill-slate-400">Stops Horizontal IDOR!</text>

              <line x1="246" y1="134" x2="266" y2="134" class="stroke-slate-500" stroke-width="2" />
              <line x1="492" y1="134" x2="512" y2="134" class="stroke-slate-500" stroke-width="2" />
              <text x="380" y="242" text-anchor="middle" class="text-[11px] font-tech fill-slate-600 dark:fill-slate-400">JWT payload is Base64-encoded (NOT encrypted) — never store secrets inside claims; always check ownership!</text>
            }

            @case ('java-hashmap-streams') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Java 8+ HashMap Bucket Treeification &amp; Lazy Stream Pipeline</text>
              <!-- Left: HashMap -->
              <rect x="24" y="48" width="352" height="178" rx="10" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" />
              <text x="200" y="70" text-anchor="middle" class="text-[11px] font-semibold fill-slate-900 dark:fill-slate-100">HashMap&lt;K, V&gt; (Load Factor 0.75)</text>
              <rect x="40" y="88" width="66" height="28" rx="5" class="fill-white dark:fill-slate-900 stroke-slate-400" />
              <text x="73" y="106" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-800 dark:fill-slate-200">Bucket 0</text>
              <rect x="40" y="124" width="66" height="28" rx="5" class="fill-blue-100 dark:fill-blue-950/60 stroke-blue-500" />
              <text x="73" y="142" text-anchor="middle" class="text-[9.5px] font-tech font-bold fill-blue-800 dark:fill-blue-300">Bucket 1</text>
              <rect x="40" y="160" width="66" height="28" rx="5" class="fill-emerald-100 dark:fill-emerald-950/60 stroke-emerald-500" />
              <text x="73" y="178" text-anchor="middle" class="text-[9.5px] font-tech font-bold fill-emerald-800 dark:fill-emerald-300">Bucket 2</text>

              <line x1="106" y1="138" x2="132" y2="138" class="stroke-blue-500" stroke-width="2" />
              <rect x="134" y="124" width="224" height="28" rx="6" class="fill-white dark:fill-slate-900 stroke-blue-400" />
              <text x="246" y="142" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-800 dark:fill-slate-200">Node A → Node B (Linked List &lt; 8)</text>

              <line x1="106" y1="174" x2="132" y2="174" class="stroke-emerald-500" stroke-width="2" />
              <rect x="134" y="160" width="224" height="28" rx="6" class="fill-white dark:fill-slate-900 stroke-emerald-500" />
              <text x="246" y="178" text-anchor="middle" class="text-[9.5px] font-tech fill-emerald-800 dark:fill-emerald-300">Red-Black Tree (≥ 8 &amp; cap ≥ 64) O(log N)</text>

              <text x="200" y="212" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-600 dark:fill-slate-400">equals() == true MUST imply same hashCode()</text>

              <!-- Right: Java Stream Pipeline -->
              <rect x="394" y="48" width="342" height="178" rx="10" class="fill-blue-50 dark:fill-blue-950/30 stroke-blue-400" />
              <text x="565" y="70" text-anchor="middle" class="text-[11px] font-semibold fill-blue-900 dark:fill-blue-200">Lazy Java Stream Pipeline (Single Pass)</text>

              <rect x="412" y="88" width="306" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
              <text x="565" y="108" text-anchor="middle" class="text-[10px] font-tech fill-slate-800 dark:fill-slate-200">Source: orders.stream()</text>

              <rect x="412" y="130" width="306" height="32" rx="6" class="fill-white dark:fill-slate-900 stroke-amber-400" />
              <text x="565" y="150" text-anchor="middle" class="text-[10px] font-tech fill-amber-800 dark:fill-amber-300">Intermediate (LAZY): .filter() .map()</text>

              <rect x="412" y="172" width="306" height="32" rx="6" class="fill-emerald-100 dark:fill-emerald-950/60 stroke-emerald-500" />
              <text x="565" y="192" text-anchor="middle" class="text-[10px] font-tech font-bold fill-emerald-900 dark:fill-emerald-200">Terminal (TRIGGERS): .toList() / .collect()</text>

              <text x="380" y="246" text-anchor="middle" class="text-[11px] font-tech fill-slate-600 dark:fill-slate-400">Use ConcurrentHashMap for thread-safe maps &amp; StringBuilder for loop concatenation</text>
            }

            @case ('spring-microservices-storebook') {
              <text x="380" y="26" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">StoreBook Microservices Blueprint: API Gateway + Eureka Discovery + Stateless JWT Security</text>
              <!-- React Client -->
              <rect x="20" y="70" width="96" height="114" rx="10" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-400" />
              <text x="68" y="114" text-anchor="middle" class="text-[11px] font-semibold fill-slate-900 dark:fill-slate-100">React UI</text>
              <text x="68" y="134" text-anchor="middle" class="text-[9px] font-tech fill-blue-700 dark:fill-blue-400">Bearer JWT</text>
              <text x="68" y="150" text-anchor="middle" class="text-[9px] font-tech fill-slate-500 dark:fill-slate-400">HTTPS REST</text>

              <!-- Spring Cloud Gateway -->
              <rect x="140" y="60" width="144" height="134" rx="10" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="212" y="88" text-anchor="middle" class="text-[11px] font-semibold fill-blue-900 dark:fill-blue-200">API Gateway</text>
              <text x="212" y="110" text-anchor="middle" class="text-[9.5px] fill-slate-700 dark:fill-slate-300">1. JWT Auth Filter</text>
              <text x="212" y="128" text-anchor="middle" class="text-[9.5px] fill-slate-700 dark:fill-slate-300">2. Rate Limiter</text>
              <text x="212" y="146" text-anchor="middle" class="text-[9.5px] fill-slate-700 dark:fill-slate-300">3. Route lb://svc</text>
              <text x="212" y="170" text-anchor="middle" class="text-[9px] font-tech fill-blue-700 dark:fill-blue-400">Single Entry Point</text>

              <!-- Services Stack -->
              <rect x="312" y="52" width="170" height="66" rx="8" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="397" y="78" text-anchor="middle" class="text-[10.5px] font-semibold fill-emerald-900 dark:fill-emerald-200">Catalog / Book Service</text>
              <text x="397" y="98" text-anchor="middle" class="text-[9px] font-tech fill-slate-700 dark:fill-slate-300">Controller → Service → JPA</text>

              <rect x="312" y="132" width="170" height="66" rx="8" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="397" y="158" text-anchor="middle" class="text-[10.5px] font-semibold fill-emerald-900 dark:fill-emerald-200">Order &amp; Auth Service</text>
              <text x="397" y="178" text-anchor="middle" class="text-[9px] font-tech fill-slate-700 dark:fill-slate-300">Stateless SecurityFilterChain</text>

              <!-- Eureka + MySQL -->
              <rect x="510" y="52" width="224" height="66" rx="8" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-500" />
              <text x="622" y="78" text-anchor="middle" class="text-[10.5px] font-semibold fill-amber-900 dark:fill-amber-200">Netflix Eureka Server</text>
              <text x="622" y="98" text-anchor="middle" class="text-[9px] font-tech fill-amber-800 dark:fill-amber-300">Dynamic Service Registry + Heartbeats</text>

              <rect x="510" y="132" width="224" height="66" rx="8" class="fill-violet-50 dark:fill-violet-950/30 stroke-violet-500" />
              <text x="622" y="158" text-anchor="middle" class="text-[10.5px] font-semibold fill-violet-900 dark:fill-violet-200">MySQL (Docker Compose)</text>
              <text x="622" y="178" text-anchor="middle" class="text-[9px] font-tech fill-slate-700 dark:fill-slate-300">Isolated Schemas · HikariCP Pool</text>

              <line x1="116" y1="127" x2="138" y2="127" class="stroke-slate-500" stroke-width="2" />
              <line x1="284" y1="100" x2="310" y2="85" class="stroke-emerald-600" stroke-width="2" />
              <line x1="284" y1="150" x2="310" y2="165" class="stroke-emerald-600" stroke-width="2" />
              <line x1="482" y1="85" x2="508" y2="85" class="stroke-amber-600" stroke-width="1.8" stroke-dasharray="4 3" />
              <line x1="482" y1="165" x2="508" y2="165" class="stroke-violet-600" stroke-width="2" />
              <text x="380" y="238" text-anchor="middle" class="text-[11px] font-tech fill-slate-600 dark:fill-slate-400">Always return DTOs (never @Entity) · Global @RestControllerAdvice · Test with JUnit 5 + Mockito + Postman</text>
            }

            @case ('mysql-innodb-btree') {
              <text x="380" y="24" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">MySQL InnoDB B+Tree: Clustered Primary Key vs. Secondary Index Double Lookup &amp; EXPLAIN Ladder</text>
              <!-- Left: Secondary Index -> Clustered Index -->
              <rect x="20" y="44" width="446" height="182" rx="10" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" />
              <text x="243" y="66" text-anchor="middle" class="text-[10.5px] font-semibold fill-slate-900 dark:fill-slate-100">Secondary Index Lookup vs. Covering Index</text>

              <!-- Secondary B+Tree -->
              <rect x="34" y="80" width="186" height="110" rx="8" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-500" />
              <text x="127" y="100" text-anchor="middle" class="text-[10px] font-semibold fill-amber-900 dark:fill-amber-200">Secondary Index (cust_id, date)</text>
              <rect x="42" y="110" width="170" height="28" rx="5" class="fill-white dark:fill-slate-900 stroke-amber-400" />
              <text x="127" y="128" text-anchor="middle" class="text-[8.2px] font-tech fill-slate-800 dark:fill-slate-200">Leaf: (cust=1, 2025-02) → #108</text>
              <text x="127" y="156" text-anchor="middle" class="text-[8.8px] fill-slate-600 dark:fill-slate-400">Stores indexed cols + PK only</text>
              <text x="127" y="174" text-anchor="middle" class="text-[8.8px] font-tech font-bold fill-emerald-700 dark:fill-emerald-400">Using index = Covering (1 hop!)</text>

              <!-- Arrow -->
              <line x1="220" y1="126" x2="256" y2="126" class="stroke-blue-600" stroke-width="2" />
              <text x="238" y="118" text-anchor="middle" class="text-[8.5px] font-tech fill-blue-700 dark:fill-blue-400">Hop 2</text>

              <!-- Clustered B+Tree -->
              <rect x="260" y="80" width="192" height="110" rx="8" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="356" y="100" text-anchor="middle" class="text-[10px] font-semibold fill-blue-900 dark:fill-blue-200">Clustered Index (PRIMARY KEY)</text>
              <rect x="270" y="110" width="172" height="28" rx="5" class="fill-white dark:fill-slate-900 stroke-blue-400" />
              <text x="356" y="128" text-anchor="middle" class="text-[8.4px] font-tech fill-slate-800 dark:fill-slate-200">PK #108 → Full Row (all cols)</text>
              <text x="356" y="156" text-anchor="middle" class="text-[8.8px] fill-slate-600 dark:fill-slate-400">Leaves hold actual table rows</text>
              <text x="356" y="174" text-anchor="middle" class="text-[8.8px] font-tech fill-blue-700 dark:fill-blue-400">Use monotonic BIGINT PK</text>

              <text x="243" y="212" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-600 dark:fill-slate-400">Composite (A, B, C): serves (A), (A,B), (A,B,C) — skips (B) alone!</text>

              <!-- Right: EXPLAIN Type Ladder -->
              <rect x="482" y="44" width="258" height="182" rx="10" class="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
              <text x="611" y="66" text-anchor="middle" class="text-[10.5px] font-semibold fill-slate-900 dark:fill-slate-100">EXPLAIN type: Best → Worst</text>

              <rect x="498" y="78" width="226" height="24" rx="5" class="fill-emerald-100 dark:fill-emerald-950/50 stroke-emerald-500" />
              <text x="611" y="94" text-anchor="middle" class="text-[9.5px] font-tech font-bold fill-emerald-900 dark:fill-emerald-200">const / eq_ref · O(log N) PK lookup</text>

              <rect x="498" y="108" width="226" height="24" rx="5" class="fill-blue-100 dark:fill-blue-950/50 stroke-blue-500" />
              <text x="611" y="124" text-anchor="middle" class="text-[9.5px] font-tech font-bold fill-blue-900 dark:fill-blue-200">ref · Non-unique index match</text>

              <rect x="498" y="138" width="226" height="24" rx="5" class="fill-amber-100 dark:fill-amber-950/40 stroke-amber-500" />
              <text x="611" y="154" text-anchor="middle" class="text-[9.5px] font-tech font-bold fill-amber-900 dark:fill-amber-200">range · BETWEEN / &gt; / IN()</text>

              <rect x="498" y="168" width="226" height="24" rx="5" class="fill-red-100 dark:fill-red-950/45 stroke-red-500" />
              <text x="611" y="184" text-anchor="middle" class="text-[9.5px] font-tech font-bold fill-red-900 dark:fill-red-200">ALL · Full Table Scan O(N)!</text>

              <text x="611" y="212" text-anchor="middle" class="text-[9px] font-tech fill-slate-500 dark:fill-slate-400">Watch Extra: avoid Using filesort</text>

              <text x="380" y="246" text-anchor="middle" class="text-[10.2px] font-tech fill-slate-600 dark:fill-slate-400">Equality columns FIRST, Range/Sort SECOND · Never wrap indexed cols in YEAR() or LOWER()</text>
            }

            @case ('sysdesign-case-blueprint') {
              <text x="380" y="24" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Production High-Scale Blueprint (StoreBook Checkout &amp; myMentor AI Coach)</text>
              <!-- Edge -->
              <rect x="18" y="64" width="96" height="126" rx="10" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-400" />
              <text x="66" y="96" text-anchor="middle" class="text-[10.5px] font-semibold fill-slate-900 dark:fill-slate-100">Edge / CDN</text>
              <text x="66" y="118" text-anchor="middle" class="text-[9px] font-tech fill-slate-600 dark:fill-slate-400">Cloudflare</text>
              <text x="66" y="136" text-anchor="middle" class="text-[9px] font-tech fill-blue-700 dark:fill-blue-400">Static + WebP</text>
              <text x="66" y="156" text-anchor="middle" class="text-[9px] font-tech fill-slate-500 dark:fill-slate-400">DDoS / TLS</text>

              <!-- Gateway -->
              <rect x="136" y="64" width="124" height="126" rx="10" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-500" />
              <text x="198" y="94" text-anchor="middle" class="text-[10.5px] font-semibold fill-amber-900 dark:fill-amber-200">L7 LB + Gateway</text>
              <text x="198" y="116" text-anchor="middle" class="text-[9px] font-tech fill-slate-700 dark:fill-slate-300">Token Bucket RL</text>
              <text x="198" y="134" text-anchor="middle" class="text-[9px] font-tech fill-slate-700 dark:fill-slate-300">JWT Verify</text>
              <text x="198" y="152" text-anchor="middle" class="text-[9px] font-tech fill-amber-800 dark:fill-amber-300">Idempotency Key</text>

              <!-- Stateless App Pool -->
              <rect x="282" y="64" width="144" height="126" rx="10" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="354" y="92" text-anchor="middle" class="text-[10.5px] font-semibold fill-blue-900 dark:fill-blue-200">Stateless App Tier</text>
              <rect x="296" y="104" width="116" height="24" rx="5" class="fill-white dark:fill-slate-900 stroke-blue-400" />
              <text x="354" y="120" text-anchor="middle" class="text-[9px] font-tech fill-slate-800 dark:fill-slate-200">StoreBook / FastAPI</text>
              <rect x="296" y="136" width="116" height="24" rx="5" class="fill-white dark:fill-slate-900 stroke-blue-400" />
              <text x="354" y="152" text-anchor="middle" class="text-[9px] font-tech fill-slate-800 dark:fill-slate-200">Auto-Scaled Pods</text>
              <text x="354" y="178" text-anchor="middle" class="text-[8.5px] font-tech fill-blue-700 dark:fill-blue-400">Horizontal Scale</text>

              <!-- Right Stack: Redis + MySQL + Async Queue -->
              <rect x="454" y="44" width="286" height="48" rx="8" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="597" y="64" text-anchor="middle" class="text-[10px] font-semibold fill-emerald-900 dark:fill-emerald-200">Redis Cache Cluster (~90% Read Hit)</text>
              <text x="597" y="80" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">Catalog · Rate Limits · LLM Prompt Cache</text>

              <rect x="454" y="102" width="286" height="48" rx="8" class="fill-violet-50 dark:fill-violet-950/35 stroke-violet-500" />
              <text x="597" y="122" text-anchor="middle" class="text-[10px] font-semibold fill-violet-900 dark:fill-violet-200">MySQL / Postgres Primary + Read Replicas</text>
              <text x="597" y="138" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">ACID Writes + Outbox Table · Indexed Reads</text>

              <rect x="454" y="160" width="286" height="48" rx="8" class="fill-slate-50 dark:fill-slate-800/80 stroke-slate-400" />
              <text x="597" y="180" text-anchor="middle" class="text-[10px] font-semibold fill-slate-900 dark:fill-slate-100">Async Queue (Kafka / SQS) + Workers + DLQ</text>
              <text x="597" y="196" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-600 dark:fill-slate-400">Emails · Invoices · Webhooks · LLM Jobs</text>

              <line x1="114" y1="127" x2="134" y2="127" class="stroke-slate-500" stroke-width="2" />
              <line x1="260" y1="127" x2="280" y2="127" class="stroke-slate-500" stroke-width="2" />
              <line x1="426" y1="100" x2="452" y2="68" class="stroke-emerald-600" stroke-width="2" />
              <line x1="426" y1="127" x2="452" y2="127" class="stroke-violet-600" stroke-width="2" />
              <line x1="426" y1="154" x2="452" y2="184" class="stroke-slate-500" stroke-width="2" stroke-dasharray="4 3" />

              <text x="380" y="242" text-anchor="middle" class="text-[10.2px] font-tech fill-slate-600 dark:fill-slate-400">4-Step Order: 1. Requirements &amp; Math → 2. High-Level API/DB → 3. Bottlenecks → 4. Failures &amp; Metrics</text>
            }

            @case ('docker-layers-compose') {
              <text x="380" y="24" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Docker Multi-Stage Layer Cache &amp; Compose Bridge Network</text>
              <rect x="20" y="46" width="236" height="174" rx="10" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" />
              <text x="138" y="66" text-anchor="middle" class="text-[10.5px] font-semibold fill-slate-900 dark:fill-slate-100">Multi-Stage Image Layers</text>

              <rect x="34" y="78" width="208" height="28" rx="6" class="fill-amber-50 dark:fill-amber-950/35 stroke-amber-400" />
              <text x="138" y="96" text-anchor="middle" class="text-[9px] font-tech fill-amber-900 dark:fill-amber-200">Stage 1: Builder (JDK / gcc · Discarded)</text>

              <rect x="34" y="114" width="208" height="28" rx="6" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="138" y="132" text-anchor="middle" class="text-[9px] font-tech fill-blue-900 dark:fill-blue-200">Stage 2: Slim Runtime + Cached Deps</text>

              <rect x="34" y="150" width="208" height="28" rx="6" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="138" y="168" text-anchor="middle" class="text-[9px] font-tech fill-emerald-900 dark:fill-emerald-200">COPY App · USER appuser (Non-Root)</text>

              <text x="138" y="202" text-anchor="middle" class="text-[9px] font-tech fill-slate-600 dark:fill-slate-400">~850 MB → ~110 MB · Fast Layer Hits</text>

              <line x1="258" y1="133" x2="292" y2="133" class="stroke-slate-500" stroke-width="2" />
              <polygon points="292,133 284,128 284,138" class="fill-slate-500" />

              <rect x="296" y="46" width="444" height="174" rx="10" class="fill-blue-50/50 dark:fill-blue-950/20 stroke-blue-400" stroke-dasharray="5 3" />
              <text x="518" y="66" text-anchor="middle" class="text-[10.5px] font-semibold fill-blue-900 dark:fill-blue-200">Compose User-Defined Bridge (Internal DNS)</text>

              <rect x="314" y="84" width="128" height="72" rx="8" class="fill-white dark:fill-slate-900 stroke-blue-500" />
              <text x="378" y="106" text-anchor="middle" class="text-[10px] font-semibold fill-slate-900 dark:fill-slate-100">api container</text>
              <text x="378" y="124" text-anchor="middle" class="text-[8.8px] font-tech fill-blue-700 dark:fill-blue-400">FastAPI / Flask</text>
              <text x="378" y="142" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-500 dark:fill-slate-400">depends_on: healthy</text>

              <line x1="442" y1="120" x2="486" y2="120" class="stroke-emerald-600" stroke-width="2" />
              <polygon points="486,120 478,115 478,125" class="fill-emerald-600" />
              <text x="464" y="112" text-anchor="middle" class="text-[8.5px] font-tech fill-emerald-700 dark:fill-emerald-400">db:5432</text>

              <rect x="490" y="84" width="118" height="72" rx="8" class="fill-white dark:fill-slate-900 stroke-emerald-500" />
              <text x="549" y="106" text-anchor="middle" class="text-[10px] font-semibold fill-slate-900 dark:fill-slate-100">db container</text>
              <text x="549" y="124" text-anchor="middle" class="text-[8.8px] font-tech fill-emerald-700 dark:fill-emerald-400">Postgres / MySQL</text>
              <text x="549" y="142" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-500 dark:fill-slate-400">pg_isready probe</text>

              <line x1="608" y1="120" x2="634" y2="120" class="stroke-violet-500" stroke-width="2" />

              <rect x="636" y="84" width="90" height="72" rx="8" class="fill-violet-50 dark:fill-violet-950/35 stroke-violet-500" />
              <text x="681" y="108" text-anchor="middle" class="text-[9.5px] font-semibold fill-violet-900 dark:fill-violet-200">Named</text>
              <text x="681" y="124" text-anchor="middle" class="text-[9.5px] font-semibold fill-violet-900 dark:fill-violet-200">Volume</text>
              <text x="681" y="142" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-600 dark:fill-slate-400">Persists Data</text>

              <rect x="314" y="170" width="412" height="34" rx="6" class="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
              <text x="520" y="191" text-anchor="middle" class="text-[9px] font-tech fill-slate-700 dark:fill-slate-300">.dockerignore skips .git/.env/node_modules · Memory cgroup + Non-Root UID</text>

              <text x="380" y="244" text-anchor="middle" class="text-[10px] font-tech fill-slate-600 dark:fill-slate-400">Containers share the host Linux kernel via Namespaces (isolation) + cgroups (CPU/RAM limits)</text>
            }

            @case ('soc-siem-ir-loop') {
              <text x="380" y="24" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">SOC Telemetry → SIEM Correlation → NIST 4-Phase Incident Response</text>
              <rect x="18" y="48" width="144" height="160" rx="10" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-400" />
              <text x="90" y="70" text-anchor="middle" class="text-[10px] font-semibold fill-slate-900 dark:fill-slate-100">Log &amp; Telemetry</text>
              <rect x="30" y="84" width="120" height="24" rx="5" class="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
              <text x="90" y="100" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">SSH / Linux Audit</text>
              <rect x="30" y="116" width="120" height="24" rx="5" class="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
              <text x="90" y="132" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">WAF &amp; Firewall</text>
              <rect x="30" y="148" width="120" height="24" rx="5" class="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
              <text x="90" y="164" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">EDR &amp; CloudTrail</text>
              <text x="90" y="194" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-500 dark:fill-slate-400">Syslog / JSON</text>

              <rect x="186" y="70" width="150" height="116" rx="10" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="261" y="96" text-anchor="middle" class="text-[10.5px] font-semibold fill-blue-900 dark:fill-blue-200">SIEM Correlation</text>
              <text x="261" y="116" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">Splunk / Sentinel / ELK</text>
              <text x="261" y="136" text-anchor="middle" class="text-[8.8px] font-tech fill-blue-700 dark:fill-blue-400">20× Fail + 1× Login</text>
              <text x="261" y="156" text-anchor="middle" class="text-[8.8px] font-tech fill-amber-700 dark:fill-amber-400">Triage TP vs. FP</text>
              <text x="261" y="174" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-500 dark:fill-slate-400">MITRE ATT&amp;CK Tag</text>

              <rect x="362" y="48" width="180" height="72" rx="8" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="452" y="70" text-anchor="middle" class="text-[10px] font-semibold fill-emerald-900 dark:fill-emerald-200">1. Preparation</text>
              <text x="452" y="90" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">Playbooks · SSH Keys · Backups</text>
              <text x="452" y="108" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-500 dark:fill-slate-400">Trivy / Gitleaks Pre-Commit</text>

              <rect x="556" y="48" width="184" height="72" rx="8" class="fill-amber-50 dark:fill-amber-950/35 stroke-amber-500" />
              <text x="648" y="70" text-anchor="middle" class="text-[10px] font-semibold fill-amber-900 dark:fill-amber-200">2. Detection &amp; Analysis</text>
              <text x="648" y="90" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">Verify IOCs · Scope Blast Radius</text>
              <text x="648" y="108" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-500 dark:fill-slate-400">Preserve Logs &amp; Memory</text>

              <rect x="556" y="136" width="184" height="72" rx="8" class="fill-rose-50 dark:fill-rose-950/35 stroke-rose-500" />
              <text x="648" y="158" text-anchor="middle" class="text-[10px] font-semibold fill-rose-900 dark:fill-rose-200">3. Contain · Eradicate</text>
              <text x="648" y="178" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">Isolate Host · Rotate Secrets</text>
              <text x="648" y="196" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-500 dark:fill-slate-400">Patch CVE · Restore Clean</text>

              <rect x="362" y="136" width="180" height="72" rx="8" class="fill-violet-50 dark:fill-violet-950/35 stroke-violet-500" />
              <text x="452" y="158" text-anchor="middle" class="text-[10px] font-semibold fill-violet-900 dark:fill-violet-200">4. Post-Incident</text>
              <text x="452" y="178" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">Blameless RCA · New Rule</text>
              <text x="452" y="196" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-500 dark:fill-slate-400">Feed Back to Prep</text>

              <line x1="162" y1="128" x2="184" y2="128" class="stroke-slate-500" stroke-width="2" />
              <line x1="336" y1="128" x2="360" y2="128" class="stroke-blue-600" stroke-width="2" />
              <line x1="542" y1="84" x2="554" y2="84" class="stroke-slate-500" stroke-width="2" />
              <line x1="648" y1="120" x2="648" y2="134" class="stroke-rose-500" stroke-width="2" />
              <line x1="556" y1="172" x2="544" y2="172" class="stroke-violet-500" stroke-width="2" />
              <line x1="452" y1="136" x2="452" y2="122" class="stroke-emerald-600" stroke-width="2" stroke-dasharray="3 3" />

              <text x="380" y="244" text-anchor="middle" class="text-[10px] font-tech fill-slate-600 dark:fill-slate-400">Contain FIRST (isolate/revoke keys), never wipe live RAM evidence before forensic capture</text>
            }

            @case ('genai-rag-pipeline') {
              <text x="380" y="24" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Production Hybrid RAG Pipeline (myMentor PDF &amp; Notes Coach)</text>
              <rect x="20" y="42" width="720" height="66" rx="10" class="fill-slate-50 dark:fill-slate-800/60 stroke-slate-300 dark:stroke-slate-700" />
              <text x="36" y="60" class="text-[9.5px] font-semibold fill-slate-600 dark:fill-slate-400">OFFLINE INDEXING</text>

              <rect x="160" y="54" width="120" height="42" rx="7" class="fill-white dark:fill-slate-900 stroke-slate-400" />
              <text x="220" y="72" text-anchor="middle" class="text-[9.5px] font-semibold fill-slate-900 dark:fill-slate-100">PDF / Notes</text>
              <text x="220" y="88" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-500 dark:fill-slate-400">Recursive Chunk</text>

              <line x1="280" y1="75" x2="314" y2="75" class="stroke-slate-500" stroke-width="2" />

              <rect x="316" y="54" width="144" height="42" rx="7" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="388" y="72" text-anchor="middle" class="text-[9.5px] font-semibold fill-blue-900 dark:fill-blue-200">Embedding Model</text>
              <text x="388" y="88" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-600 dark:fill-slate-400">768-dim Dense Vector</text>

              <line x1="460" y1="75" x2="494" y2="75" class="stroke-blue-500" stroke-width="2" />

              <rect x="496" y="54" width="224" height="42" rx="7" class="fill-violet-50 dark:fill-violet-950/35 stroke-violet-500" />
              <text x="608" y="72" text-anchor="middle" class="text-[9.5px] font-semibold fill-violet-900 dark:fill-violet-200">Postgres pgvector (HNSW) + BM25</text>
              <text x="608" y="88" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-600 dark:fill-slate-400">Semantic + Exact Keyword Index</text>

              <rect x="20" y="126" width="128" height="86" rx="9" class="fill-white dark:fill-slate-900 stroke-slate-400" />
              <text x="84" y="152" text-anchor="middle" class="text-[10px] font-semibold fill-slate-900 dark:fill-slate-100">User Query</text>
              <text x="84" y="170" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-600 dark:fill-slate-400">Input Guardrail</text>
              <text x="84" y="188" text-anchor="middle" class="text-[8.5px] font-tech fill-blue-700 dark:fill-blue-400">Embed + Tokenize</text>

              <rect x="174" y="126" width="152" height="86" rx="9" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="250" y="150" text-anchor="middle" class="text-[10px] font-semibold fill-emerald-900 dark:fill-emerald-200">Hybrid Retrieval</text>
              <text x="250" y="170" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">Vector + BM25 (RRF)</text>
              <text x="250" y="188" text-anchor="middle" class="text-[8.5px] font-tech fill-emerald-700 dark:fill-emerald-400">Top-20 Candidates</text>

              <rect x="352" y="126" width="136" height="86" rx="9" class="fill-amber-50 dark:fill-amber-950/35 stroke-amber-500" />
              <text x="420" y="150" text-anchor="middle" class="text-[10px] font-semibold fill-amber-900 dark:fill-amber-200">Cross-Encoder</text>
              <text x="420" y="170" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">Rerank → Top-5</text>
              <text x="420" y="188" text-anchor="middle" class="text-[8.5px] font-tech fill-amber-800 dark:fill-amber-300">High Precision</text>

              <rect x="514" y="126" width="226" height="86" rx="9" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="627" y="148" text-anchor="middle" class="text-[10px] font-semibold fill-blue-900 dark:fill-blue-200">LLM + SSE Streaming</text>
              <text x="627" y="168" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">XML-Delimited Grounded Context</text>
              <text x="627" y="188" text-anchor="middle" class="text-[8.5px] font-tech fill-blue-700 dark:fill-blue-400">Cited Reply · Triad Eval Checked</text>

              <line x1="148" y1="169" x2="172" y2="169" class="stroke-slate-500" stroke-width="2" />
              <line x1="326" y1="169" x2="350" y2="169" class="stroke-emerald-600" stroke-width="2" />
              <line x1="488" y1="169" x2="512" y2="169" class="stroke-amber-600" stroke-width="2" />
              <line x1="608" y1="96" x2="250" y2="124" class="stroke-violet-500" stroke-width="1.6" stroke-dasharray="4 3" />

              <text x="380" y="244" text-anchor="middle" class="text-[10px] font-tech fill-slate-600 dark:fill-slate-400">RAG Triad Evals: Context Relevance · Groundedness (No Hallucination) · Answer Relevance</text>
            }

            @case ('cidr-subnet-troubleshoot') {
              <text x="380" y="24" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">IPv4 CIDR Subnet Anatomy &amp; Bottom-Up L1 → L7 Triage Ladder</text>
              <rect x="20" y="46" width="326" height="172" rx="10" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" />
              <text x="183" y="68" text-anchor="middle" class="text-[10.5px] font-semibold fill-slate-900 dark:fill-slate-100">CIDR Split: 192.168.10.0 / 26</text>

              <rect x="36" y="80" width="212" height="32" rx="6" class="fill-blue-50 dark:fill-blue-950/40 stroke-blue-500" />
              <text x="142" y="100" text-anchor="middle" class="text-[9.2px] font-tech font-semibold fill-blue-900 dark:fill-blue-200">26 Network Bits (Fixed Prefix)</text>

              <rect x="252" y="80" width="78" height="32" rx="6" class="fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-500" />
              <text x="291" y="100" text-anchor="middle" class="text-[9.2px] font-tech font-semibold fill-emerald-900 dark:fill-emerald-200">6 Host Bits</text>

              <text x="36" y="136" class="text-[9.2px] font-tech fill-slate-700 dark:fill-slate-300">Mask: 255.255.255.192 (Block = 64)</text>
              <text x="36" y="156" class="text-[9.2px] font-tech fill-slate-700 dark:fill-slate-300">Usable Hosts: 2⁶ − 2 = 62 (.1 to .62)</text>
              <text x="36" y="176" class="text-[9.2px] font-tech fill-amber-700 dark:fill-amber-400">Reserved: .0 (Network) &amp; .63 (Broadcast)</text>
              <text x="36" y="198" class="text-[8.8px] font-tech fill-slate-500 dark:fill-slate-400">/24=254 · /25=126 · /26=62 · /28=14 · /30=2</text>

              <rect x="368" y="46" width="372" height="172" rx="10" class="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
              <text x="554" y="68" text-anchor="middle" class="text-[10.5px] font-semibold fill-slate-900 dark:fill-slate-100">6-Step CLI Isolation Ladder (L1 → L7)</text>

              <rect x="384" y="80" width="164" height="36" rx="6" class="fill-slate-50 dark:fill-slate-800/80 stroke-slate-300 dark:stroke-slate-700" />
              <text x="466" y="96" text-anchor="middle" class="text-[9px] font-semibold fill-slate-900 dark:fill-slate-100">1. L2/L3 NIC &amp; IP</text>
              <text x="466" y="110" text-anchor="middle" class="text-[8.4px] font-tech fill-blue-700 dark:fill-blue-400">ip addr · Not 169.254.x</text>

              <rect x="560" y="80" width="164" height="36" rx="6" class="fill-slate-50 dark:fill-slate-800/80 stroke-slate-300 dark:stroke-slate-700" />
              <text x="642" y="96" text-anchor="middle" class="text-[9px] font-semibold fill-slate-900 dark:fill-slate-100">2. Local Gateway</text>
              <text x="642" y="110" text-anchor="middle" class="text-[8.4px] font-tech fill-blue-700 dark:fill-blue-400">ping gateway · arp -a</text>

              <rect x="384" y="124" width="164" height="36" rx="6" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-400" />
              <text x="466" y="140" text-anchor="middle" class="text-[9px] font-semibold fill-emerald-900 dark:fill-emerald-200">3. WAN &amp; Path</text>
              <text x="466" y="154" text-anchor="middle" class="text-[8.4px] font-tech fill-slate-700 dark:fill-slate-300">ping 8.8.8.8 · traceroute</text>

              <rect x="560" y="124" width="164" height="36" rx="6" class="fill-amber-50 dark:fill-amber-950/35 stroke-amber-400" />
              <text x="642" y="140" text-anchor="middle" class="text-[9px] font-semibold fill-amber-900 dark:fill-amber-200">4. DNS Resolution</text>
              <text x="642" y="154" text-anchor="middle" class="text-[8.4px] font-tech fill-slate-700 dark:fill-slate-300">nslookup / dig A record</text>

              <rect x="384" y="168" width="164" height="36" rx="6" class="fill-violet-50 dark:fill-violet-950/35 stroke-violet-400" />
              <text x="466" y="184" text-anchor="middle" class="text-[9px] font-semibold fill-violet-900 dark:fill-violet-200">5. L4 Port Socket</text>
              <text x="466" y="198" text-anchor="middle" class="text-[8.4px] font-tech fill-slate-700 dark:fill-slate-300">ss -tulpn · nc -zv 443</text>

              <rect x="560" y="168" width="164" height="36" rx="6" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="642" y="184" text-anchor="middle" class="text-[9px] font-semibold fill-blue-900 dark:fill-blue-200">6. L7 TLS &amp; HTTP</text>
              <text x="642" y="198" text-anchor="middle" class="text-[8.4px] font-tech fill-slate-700 dark:fill-slate-300">curl -Iv https://api</text>

              <text x="380" y="244" text-anchor="middle" class="text-[10px] font-tech fill-slate-600 dark:fill-slate-400">Ping 8.8.8.8 works + ping google.com fails = DNS fault (L7), NOT a broken NIC or ISP link</text>
            }

            @case ('hr-star-framework') {
              <text x="380" y="24" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">STAR-L Time Budget for Crisp 90-Second Behavioral Answers</text>
              <rect x="20" y="54" width="106" height="148" rx="9" class="fill-slate-50 dark:fill-slate-800/80 stroke-slate-400" />
              <text x="73" y="80" text-anchor="middle" class="text-[12px] font-bold fill-slate-900 dark:fill-slate-100">S</text>
              <text x="73" y="98" text-anchor="middle" class="text-[9.5px] font-semibold fill-slate-800 dark:fill-slate-200">Situation</text>
              <text x="73" y="118" text-anchor="middle" class="text-[9.5px] font-tech font-semibold fill-blue-700 dark:fill-blue-400">15% (~12s)</text>
              <text x="73" y="144" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-600 dark:fill-slate-400">Project context</text>
              <text x="73" y="160" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-600 dark:fill-slate-400">&amp; constraint</text>
              <text x="73" y="182" text-anchor="middle" class="text-[8.2px] font-tech fill-slate-500 dark:fill-slate-400">1–2 sentences</text>

              <rect x="138" y="54" width="106" height="148" rx="9" class="fill-amber-50 dark:fill-amber-950/35 stroke-amber-400" />
              <text x="191" y="80" text-anchor="middle" class="text-[12px] font-bold fill-amber-900 dark:fill-amber-200">T</text>
              <text x="191" y="98" text-anchor="middle" class="text-[9.5px] font-semibold fill-amber-900 dark:fill-amber-200">Task</text>
              <text x="191" y="118" text-anchor="middle" class="text-[9.5px] font-tech font-semibold fill-amber-800 dark:fill-amber-300">10% (~10s)</text>
              <text x="191" y="144" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-700 dark:fill-slate-300">Your specific</text>
              <text x="191" y="160" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-700 dark:fill-slate-300">responsibility</text>
              <text x="191" y="182" text-anchor="middle" class="text-[8.2px] font-tech fill-slate-500 dark:fill-slate-400">Clear goal</text>

              <rect x="256" y="54" width="240" height="148" rx="9" class="fill-blue-50 dark:fill-blue-950/40 stroke-blue-500" stroke-width="1.8" />
              <text x="376" y="80" text-anchor="middle" class="text-[12px] font-bold fill-blue-900 dark:fill-blue-200">A — Action (Core Signal)</text>
              <text x="376" y="100" text-anchor="middle" class="text-[10px] font-tech font-semibold fill-blue-700 dark:fill-blue-400">55% (~48 seconds)</text>
              <text x="376" y="126" text-anchor="middle" class="text-[9px] font-tech fill-slate-800 dark:fill-slate-200">Use "I" — exact decisions, debugging</text>
              <text x="376" y="146" text-anchor="middle" class="text-[9px] font-tech fill-slate-800 dark:fill-slate-200">steps, trade-offs &amp; tools used</text>
              <text x="376" y="168" text-anchor="middle" class="text-[8.8px] font-tech fill-blue-800 dark:fill-blue-300">e.g. Lighthouse audit, JSON-LD, WebP</text>
              <text x="376" y="188" text-anchor="middle" class="text-[8.4px] font-tech fill-slate-500 dark:fill-slate-400">Avoid vague "we fixed it"</text>

              <rect x="508" y="54" width="124" height="148" rx="9" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="570" y="80" text-anchor="middle" class="text-[12px] font-bold fill-emerald-900 dark:fill-emerald-200">R</text>
              <text x="570" y="98" text-anchor="middle" class="text-[9.5px] font-semibold fill-emerald-900 dark:fill-emerald-200">Result</text>
              <text x="570" y="118" text-anchor="middle" class="text-[9.5px] font-tech font-semibold fill-emerald-700 dark:fill-emerald-400">15% (~15s)</text>
              <text x="570" y="144" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-700 dark:fill-slate-300">Measurable</text>
              <text x="570" y="160" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-700 dark:fill-slate-300">before → after</text>
              <text x="570" y="182" text-anchor="middle" class="text-[8.2px] font-tech fill-emerald-700 dark:fill-emerald-400">SEO 56 → 85</text>

              <rect x="644" y="54" width="96" height="148" rx="9" class="fill-violet-50 dark:fill-violet-950/35 stroke-violet-500" />
              <text x="692" y="80" text-anchor="middle" class="text-[12px] font-bold fill-violet-900 dark:fill-violet-200">L</text>
              <text x="692" y="98" text-anchor="middle" class="text-[9.5px] font-semibold fill-violet-900 dark:fill-violet-200">Learning</text>
              <text x="692" y="118" text-anchor="middle" class="text-[9.5px] font-tech font-semibold fill-violet-700 dark:fill-violet-400">5% (~5s)</text>
              <text x="692" y="144" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-700 dark:fill-slate-300">Preventive</text>
              <text x="692" y="160" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-700 dark:fill-slate-300">engineering</text>
              <text x="692" y="182" text-anchor="middle" class="text-[8.2px] font-tech fill-slate-500 dark:fill-slate-400">habit gained</text>

              <text x="380" y="242" text-anchor="middle" class="text-[10px] font-tech fill-slate-600 dark:fill-slate-400">30s Pitch Formula: Present Role/CS Strength → 2 Proven Build Metrics → Why This Role Today</text>
            }

            @case ('hr-project-defense-map') {
              <text x="380" y="24" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Your 4-Project Portfolio Defense Matrix (Uraj777 GitHub &amp; Resume)</text>

              <rect x="20" y="48" width="170" height="162" rx="10" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="105" y="70" text-anchor="middle" class="text-[10.5px] font-semibold fill-blue-900 dark:fill-blue-200">TerraVault</text>
              <text x="105" y="88" text-anchor="middle" class="text-[8.6px] font-tech fill-blue-700 dark:fill-blue-400">Flask 3 · Supabase · Docker</text>
              <text x="105" y="114" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">Immutable Revisions</text>
              <text x="105" y="132" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">Flask-Login + CSRF</text>
              <text x="105" y="150" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">Gunicorn + Alembic</text>
              <text x="105" y="182" text-anchor="middle" class="text-[8.4px] font-tech fill-amber-700 dark:fill-amber-400">Tip: Clean tracked .env</text>

              <rect x="204" y="48" width="170" height="162" rx="10" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="289" y="70" text-anchor="middle" class="text-[10.5px] font-semibold fill-emerald-900 dark:fill-emerald-200">myMentor</text>
              <text x="289" y="88" text-anchor="middle" class="text-[8.6px] font-tech fill-emerald-700 dark:fill-emerald-400">FastAPI · React 19 · TS</text>
              <text x="289" y="114" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">Modular Monolith</text>
              <text x="289" y="132" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">Zustand + React Query</text>
              <text x="289" y="150" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">Pydantic + Loguru</text>
              <text x="289" y="182" text-anchor="middle" class="text-[8.4px] font-tech fill-emerald-700 dark:fill-emerald-400">V2: Async AI + S3</text>

              <rect x="388" y="48" width="170" height="162" rx="10" class="fill-amber-50 dark:fill-amber-950/35 stroke-amber-500" />
              <text x="473" y="70" text-anchor="middle" class="text-[10.5px] font-semibold fill-amber-900 dark:fill-amber-200">StoreBook</text>
              <text x="473" y="88" text-anchor="middle" class="text-[8.6px] font-tech fill-amber-800 dark:fill-amber-300">Java · Spring · MySQL</text>
              <text x="473" y="114" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">API Gateway + Eureka</text>
              <text x="473" y="132" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">Stateless JWT Auth</text>
              <text x="473" y="150" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">25+ Postman APIs</text>
              <text x="473" y="182" text-anchor="middle" class="text-[8.4px] font-tech fill-amber-800 dark:fill-amber-300">V2: Redis + Outbox</text>

              <rect x="572" y="48" width="168" height="162" rx="10" class="fill-violet-50 dark:fill-violet-950/35 stroke-violet-500" />
              <text x="656" y="70" text-anchor="middle" class="text-[10.5px] font-semibold fill-violet-900 dark:fill-violet-200">Banking Digest</text>
              <text x="656" y="88" text-anchor="middle" class="text-[8.6px] font-tech fill-violet-700 dark:fill-violet-400">Contract Production</text>
              <text x="656" y="114" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">SEO 56 → 85 (+29)</text>
              <text x="656" y="132" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">99.9% Live Uptime</text>
              <text x="656" y="150" text-anchor="middle" class="text-[8.8px] font-tech fill-slate-700 dark:fill-slate-300">JSON-LD + WebP</text>
              <text x="656" y="182" text-anchor="middle" class="text-[8.4px] font-tech fill-violet-700 dark:fill-violet-400">Zero CLS Layout</text>

              <text x="380" y="242" text-anchor="middle" class="text-[10px] font-tech fill-slate-600 dark:fill-slate-400">For every project, prepare: 1. Architecture Flow · 2. Why This Stack · 3. Toughest Bug · 4. Scale-to-100K Plan</text>
            }

            @case ('hr-ctc-negotiation') {
              <text x="380" y="24" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Indian Fresher Offer Breakdown: Headline CTC vs. Monthly In-Hand</text>
              <rect x="20" y="48" width="440" height="164" rx="10" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" />
              <text x="240" y="70" text-anchor="middle" class="text-[10.5px] font-semibold fill-slate-900 dark:fill-slate-100">Example 6.0 LPA Offer Anatomy</text>

              <rect x="36" y="84" width="268" height="44" rx="7" class="fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-500" />
              <text x="170" y="103" text-anchor="middle" class="text-[9.5px] font-semibold fill-emerald-900 dark:fill-emerald-200">Fixed Gross (~75–85%)</text>
              <text x="170" y="119" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-700 dark:fill-slate-300">Basic + HRA + Special Allowance</text>

              <rect x="312" y="84" width="132" height="44" rx="7" class="fill-amber-50 dark:fill-amber-950/35 stroke-amber-400" />
              <text x="378" y="103" text-anchor="middle" class="text-[9.5px] font-semibold fill-amber-900 dark:fill-amber-200">Variable (10–15%)</text>
              <text x="378" y="119" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-700 dark:fill-slate-300">Perf / Retention</text>

              <rect x="36" y="138" width="196" height="54" rx="7" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-400" />
              <text x="134" y="160" text-anchor="middle" class="text-[9.2px] font-semibold fill-blue-900 dark:fill-blue-200">Statutory Retirals</text>
              <text x="134" y="178" text-anchor="middle" class="text-[8.4px] font-tech fill-slate-700 dark:fill-slate-300">Employer PF + Gratuity</text>

              <rect x="242" y="138" width="202" height="54" rx="7" class="fill-rose-50 dark:fill-rose-950/35 stroke-rose-400" />
              <text x="343" y="160" text-anchor="middle" class="text-[9.2px] font-semibold fill-rose-900 dark:fill-rose-200">Monthly Deductions</text>
              <text x="343" y="178" text-anchor="middle" class="text-[8.4px] font-tech fill-slate-700 dark:fill-slate-300">Employee PF + Prof Tax + TDS</text>

              <rect x="480" y="48" width="260" height="164" rx="10" class="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
              <text x="610" y="70" text-anchor="middle" class="text-[10.5px] font-semibold fill-slate-900 dark:fill-slate-100">Offer Verification Checklist</text>

              <text x="498" y="96" class="text-[9px] font-tech fill-emerald-700 dark:fill-emerald-400">1. Fixed Base vs. Variable %</text>
              <text x="498" y="118" class="text-[9px] font-tech fill-slate-700 dark:fill-slate-300">2. Notice Period (30 vs. 90 days)</text>
              <text x="498" y="140" class="text-[9px] font-tech fill-slate-700 dark:fill-slate-300">3. Service Bond / Clawback Clause</text>
              <text x="498" y="162" class="text-[9px] font-tech fill-slate-700 dark:fill-slate-300">4. Tech Stack &amp; Probation Period</text>
              <text x="498" y="184" class="text-[9px] font-tech fill-blue-700 dark:fill-blue-400">5. Location / Hybrid &amp; Medical</text>

              <text x="380" y="242" text-anchor="middle" class="text-[10px] font-tech fill-slate-600 dark:fill-slate-400">Always compare Fixed Base + Role Learning Velocity, not inflated Joining/ESOP headline CTC</text>
            }

            @case ('itil-priority-lifecycle') {
              <text x="380" y="24" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">ITIL v4 Priority Matrix (Impact × Urgency) &amp; Ticket Lifecycle</text>
              <rect x="20" y="48" width="256" height="164" rx="10" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" />
              <text x="148" y="68" text-anchor="middle" class="text-[10px] font-semibold fill-slate-900 dark:fill-slate-100">Impact × Urgency Matrix</text>

              <text x="128" y="88" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-600 dark:fill-slate-400">Urg: High</text>
              <text x="184" y="88" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-600 dark:fill-slate-400">Med</text>
              <text x="236" y="88" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-600 dark:fill-slate-400">Low</text>

              <text x="64" y="114" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-600 dark:fill-slate-400">Imp: High</text>
              <rect x="104" y="96" width="48" height="28" rx="4" class="fill-rose-100 dark:fill-rose-950/60 stroke-rose-500" />
              <text x="128" y="114" text-anchor="middle" class="text-[9.5px] font-tech font-bold fill-rose-900 dark:fill-rose-200">P1</text>
              <rect x="158" y="96" width="48" height="28" rx="4" class="fill-amber-100 dark:fill-amber-950/60 stroke-amber-500" />
              <text x="182" y="114" text-anchor="middle" class="text-[9.5px] font-tech font-bold fill-amber-900 dark:fill-amber-200">P2</text>
              <rect x="212" y="96" width="48" height="28" rx="4" class="fill-blue-50 dark:fill-blue-950/40 stroke-blue-400" />
              <text x="236" y="114" text-anchor="middle" class="text-[9.5px] font-tech font-semibold fill-blue-900 dark:fill-blue-200">P3</text>

              <text x="64" y="148" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-600 dark:fill-slate-400">Imp: Med</text>
              <rect x="104" y="130" width="48" height="28" rx="4" class="fill-amber-100 dark:fill-amber-950/60 stroke-amber-500" />
              <text x="128" y="148" text-anchor="middle" class="text-[9.5px] font-tech font-bold fill-amber-900 dark:fill-amber-200">P2</text>
              <rect x="158" y="130" width="48" height="28" rx="4" class="fill-blue-50 dark:fill-blue-950/40 stroke-blue-400" />
              <text x="182" y="148" text-anchor="middle" class="text-[9.5px] font-tech font-semibold fill-blue-900 dark:fill-blue-200">P3</text>
              <rect x="212" y="130" width="48" height="28" rx="4" class="fill-slate-100 dark:fill-slate-800 stroke-slate-400" />
              <text x="236" y="148" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-700 dark:fill-slate-300">P4</text>

              <text x="64" y="182" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-600 dark:fill-slate-400">Imp: Low</text>
              <rect x="104" y="164" width="48" height="28" rx="4" class="fill-blue-50 dark:fill-blue-950/40 stroke-blue-400" />
              <text x="128" y="182" text-anchor="middle" class="text-[9.5px] font-tech font-semibold fill-blue-900 dark:fill-blue-200">P3</text>
              <rect x="158" y="164" width="48" height="28" rx="4" class="fill-slate-100 dark:fill-slate-800 stroke-slate-400" />
              <text x="182" y="182" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-700 dark:fill-slate-300">P4</text>
              <rect x="212" y="164" width="48" height="28" rx="4" class="fill-slate-100 dark:fill-slate-800 stroke-slate-400" />
              <text x="236" y="182" text-anchor="middle" class="text-[9.5px] font-tech fill-slate-700 dark:fill-slate-300">P4</text>

              <rect x="298" y="48" width="442" height="164" rx="10" class="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
              <text x="519" y="70" text-anchor="middle" class="text-[10.5px] font-semibold fill-slate-900 dark:fill-slate-100">ITIL v4 Value Flow: Restore Fast → Fix Root Cause Safely</text>

              <rect x="314" y="88" width="122" height="62" rx="8" class="fill-rose-50 dark:fill-rose-950/35 stroke-rose-500" />
              <text x="375" y="110" text-anchor="middle" class="text-[9.5px] font-semibold fill-rose-900 dark:fill-rose-200">Incident (INC)</text>
              <text x="375" y="128" text-anchor="middle" class="text-[8.4px] font-tech fill-slate-700 dark:fill-slate-300">Restore service</text>
              <text x="375" y="142" text-anchor="middle" class="text-[8.2px] font-tech fill-rose-700 dark:fill-rose-400">within SLA</text>

              <line x1="436" y1="119" x2="456" y2="119" class="stroke-slate-500" stroke-width="2" />

              <rect x="458" y="88" width="124" height="62" rx="8" class="fill-amber-50 dark:fill-amber-950/35 stroke-amber-500" />
              <text x="520" y="110" text-anchor="middle" class="text-[9.5px] font-semibold fill-amber-900 dark:fill-amber-200">Problem (PRB)</text>
              <text x="520" y="128" text-anchor="middle" class="text-[8.4px] font-tech fill-slate-700 dark:fill-slate-300">Find root cause</text>
              <text x="520" y="142" text-anchor="middle" class="text-[8.2px] font-tech fill-amber-800 dark:fill-amber-300">+ KEDB Workaround</text>

              <line x1="582" y1="119" x2="602" y2="119" class="stroke-slate-500" stroke-width="2" />

              <rect x="604" y="88" width="122" height="62" rx="8" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
              <text x="665" y="110" text-anchor="middle" class="text-[9.5px] font-semibold fill-emerald-900 dark:fill-emerald-200">Change (CHG)</text>
              <text x="665" y="128" text-anchor="middle" class="text-[8.4px] font-tech fill-slate-700 dark:fill-slate-300">CAB / ECAB</text>
              <text x="665" y="142" text-anchor="middle" class="text-[8.2px] font-tech fill-emerald-700 dark:fill-emerald-400">Permanent Fix</text>

              <rect x="314" y="164" width="412" height="34" rx="6" class="fill-blue-50 dark:fill-blue-950/30 stroke-blue-400" />
              <text x="520" y="185" text-anchor="middle" class="text-[8.8px] font-tech fill-blue-900 dark:fill-blue-200">Separate Track: Service Request (REQ/RITM) = Planned access / software (not broken!)</text>

              <text x="380" y="242" text-anchor="middle" class="text-[10px] font-tech fill-slate-600 dark:fill-slate-400">SLA = Customer promise · OLA = Internal team target · UC = External vendor contract</text>
            }

            @case ('servicenow-cmdb-tables') {
              <text x="380" y="24" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">ServiceNow Table Inheritance (task) &amp; CMDB Impact Mapping</text>
              <rect x="20" y="46" width="356" height="172" rx="10" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" />
              <text x="198" y="66" text-anchor="middle" class="text-[10px] font-semibold fill-slate-900 dark:fill-slate-100">Base Table Inheritance</text>

              <rect x="116" y="76" width="164" height="32" rx="7" class="fill-blue-50 dark:fill-blue-950/40 stroke-blue-500" />
              <text x="198" y="96" text-anchor="middle" class="text-[9.5px] font-tech font-semibold fill-blue-900 dark:fill-blue-200">task (Parent Table)</text>

              <line x1="198" y1="108" x2="198" y2="124" class="stroke-slate-500" stroke-width="1.8" />
              <line x1="78" y1="124" x2="318" y2="124" class="stroke-slate-500" stroke-width="1.8" />
              <line x1="78" y1="124" x2="78" y2="138" class="stroke-slate-500" stroke-width="1.8" />
              <line x1="198" y1="124" x2="198" y2="138" class="stroke-slate-500" stroke-width="1.8" />
              <line x1="318" y1="124" x2="318" y2="138" class="stroke-slate-500" stroke-width="1.8" />

              <rect x="32" y="138" width="94" height="64" rx="7" class="fill-rose-50 dark:fill-rose-950/35 stroke-rose-400" />
              <text x="79" y="158" text-anchor="middle" class="text-[9px] font-tech font-semibold fill-rose-900 dark:fill-rose-200">incident</text>
              <text x="79" y="176" text-anchor="middle" class="text-[8.2px] font-tech fill-slate-600 dark:fill-slate-400">INC001024</text>
              <text x="79" y="192" text-anchor="middle" class="text-[8px] font-tech fill-slate-500 dark:fill-slate-400">Outage / Break</text>

              <rect x="150" y="138" width="96" height="64" rx="7" class="fill-amber-50 dark:fill-amber-950/35 stroke-amber-400" />
              <text x="198" y="158" text-anchor="middle" class="text-[9px] font-tech font-semibold fill-amber-900 dark:fill-amber-200">problem</text>
              <text x="198" y="176" text-anchor="middle" class="text-[8.2px] font-tech fill-slate-600 dark:fill-slate-400">PRB00412</text>
              <text x="198" y="192" text-anchor="middle" class="text-[8px] font-tech fill-slate-500 dark:fill-slate-400">Root Cause</text>

              <rect x="270" y="138" width="94" height="64" rx="7" class="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-400" />
              <text x="317" y="158" text-anchor="middle" class="text-[9px] font-tech font-semibold fill-emerald-900 dark:fill-emerald-200">sc_req_item</text>
              <text x="317" y="176" text-anchor="middle" class="text-[8.2px] font-tech fill-slate-600 dark:fill-slate-400">REQ→RITM→TASK</text>
              <text x="317" y="192" text-anchor="middle" class="text-[8px] font-tech fill-slate-500 dark:fill-slate-400">Catalog Order</text>

              <rect x="394" y="46" width="346" height="172" rx="10" class="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
              <text x="567" y="66" text-anchor="middle" class="text-[10px] font-semibold fill-slate-900 dark:fill-slate-100">CMDB CI Dependency Graph &amp; Rules</text>

              <rect x="412" y="80" width="92" height="52" rx="7" class="fill-violet-50 dark:fill-violet-950/35 stroke-violet-500" />
              <text x="458" y="102" text-anchor="middle" class="text-[9px] font-semibold fill-violet-900 dark:fill-violet-200">Payroll App</text>
              <text x="458" y="120" text-anchor="middle" class="text-[8px] font-tech fill-slate-600 dark:fill-slate-400">cmdb_ci_appl</text>

              <line x1="504" y1="106" x2="526" y2="106" class="stroke-violet-500" stroke-width="1.8" />

              <rect x="528" y="80" width="92" height="52" rx="7" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="574" y="102" text-anchor="middle" class="text-[9px] font-semibold fill-blue-900 dark:fill-blue-200">DB Cluster</text>
              <text x="574" y="120" text-anchor="middle" class="text-[8px] font-tech fill-slate-600 dark:fill-slate-400">Depends on</text>

              <line x1="620" y1="106" x2="642" y2="106" class="stroke-blue-500" stroke-width="1.8" />

              <rect x="644" y="80" width="82" height="52" rx="7" class="fill-slate-100 dark:fill-slate-800 stroke-slate-400" />
              <text x="685" y="102" text-anchor="middle" class="text-[9px] font-semibold fill-slate-900 dark:fill-slate-100">VM Host</text>
              <text x="685" y="120" text-anchor="middle" class="text-[8px] font-tech fill-slate-600 dark:fill-slate-400">Hosted on</text>

              <rect x="412" y="148" width="314" height="54" rx="7" class="fill-slate-50 dark:fill-slate-800/80 stroke-slate-300 dark:stroke-slate-700" />
              <text x="569" y="168" text-anchor="middle" class="text-[9px] font-semibold fill-slate-900 dark:fill-slate-100">Automation Stack</text>
              <text x="569" y="188" text-anchor="middle" class="text-[8.4px] font-tech fill-slate-700 dark:fill-slate-300">UI Policy (Browser) · Business Rule (Server) · ACL · Flow Designer</text>

              <text x="380" y="242" text-anchor="middle" class="text-[10px] font-tech fill-slate-600 dark:fill-slate-400">Work Notes = Internal IT Only (Yellow) · Additional Comments = Emailed to Caller (Customer-Facing)</text>
            }

            @case ('itsm-triage-escalation') {
              <text x="380" y="24" text-anchor="middle" class="text-[12px] font-semibold fill-slate-900 dark:fill-slate-100">Service Desk L0 → L3 Support Tiering &amp; Clean Escalation Handoff</text>

              <rect x="20" y="54" width="144" height="148" rx="9" class="fill-slate-50 dark:fill-slate-800/70 stroke-slate-400" />
              <text x="92" y="78" text-anchor="middle" class="text-[10.5px] font-semibold fill-slate-900 dark:fill-slate-100">L0 Self-Service</text>
              <text x="92" y="100" text-anchor="middle" class="text-[8.6px] font-tech fill-blue-700 dark:fill-blue-400">Portal &amp; KB Articles</text>
              <text x="92" y="124" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-600 dark:fill-slate-400">SSPR Password Reset</text>
              <text x="92" y="142" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-600 dark:fill-slate-400">Catalog Requests</text>
              <text x="92" y="176" text-anchor="middle" class="text-[8.4px] font-tech fill-emerald-700 dark:fill-emerald-400">Shift-Left Deflection</text>

              <line x1="164" y1="128" x2="188" y2="128" class="stroke-slate-500" stroke-width="2" />

              <rect x="190" y="54" width="176" height="148" rx="9" class="fill-blue-50 dark:fill-blue-950/35 stroke-blue-500" />
              <text x="278" y="78" text-anchor="middle" class="text-[10.5px] font-semibold fill-blue-900 dark:fill-blue-200">L1 Service Desk</text>
              <text x="278" y="100" text-anchor="middle" class="text-[8.6px] font-tech fill-blue-700 dark:fill-blue-400">Target FCR: 70–80%</text>
              <text x="278" y="124" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-700 dark:fill-slate-300">AD Unlock · M365 · VPN</text>
              <text x="278" y="142" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-700 dark:fill-slate-300">DNS Flush · Browser/Wi-Fi</text>
              <text x="278" y="160" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-700 dark:fill-slate-300">Verify Scope + Impact</text>
              <text x="278" y="182" text-anchor="middle" class="text-[8.4px] font-tech fill-amber-700 dark:fill-amber-400">Clean Work Notes Handoff</text>

              <line x1="366" y1="128" x2="390" y2="128" class="stroke-blue-600" stroke-width="2" />

              <rect x="392" y="54" width="166" height="148" rx="9" class="fill-amber-50 dark:fill-amber-950/35 stroke-amber-500" />
              <text x="475" y="78" text-anchor="middle" class="text-[10.5px] font-semibold fill-amber-900 dark:fill-amber-200">L2 Specialists</text>
              <text x="475" y="100" text-anchor="middle" class="text-[8.6px] font-tech fill-amber-800 dark:fill-amber-300">Admin &amp; Server Ops</text>
              <text x="475" y="124" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-700 dark:fill-slate-300">GPO · Exchange · Firewall</text>
              <text x="475" y="142" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-700 dark:fill-slate-300">Event Viewer · DB Locks</text>
              <text x="475" y="160" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-700 dark:fill-slate-300">Deep Log Diagnostics</text>
              <text x="475" y="182" text-anchor="middle" class="text-[8.4px] font-tech fill-slate-500 dark:fill-slate-400">Zero Ticket Ping-Pong</text>

              <line x1="558" y1="128" x2="582" y2="128" class="stroke-amber-600" stroke-width="2" />

              <rect x="584" y="54" width="156" height="148" rx="9" class="fill-violet-50 dark:fill-violet-950/35 stroke-violet-500" />
              <text x="662" y="78" text-anchor="middle" class="text-[10.5px] font-semibold fill-violet-900 dark:fill-violet-200">L3 Engineering</text>
              <text x="662" y="100" text-anchor="middle" class="text-[8.6px] font-tech fill-violet-700 dark:fill-violet-400">App Devs / Vendors</text>
              <text x="662" y="124" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-700 dark:fill-slate-300">Code Patches &amp; Hotfixes</text>
              <text x="662" y="142" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-700 dark:fill-slate-300">Cloud / Architecture</text>
              <text x="662" y="160" text-anchor="middle" class="text-[8.5px] font-tech fill-slate-700 dark:fill-slate-300">Root-Cause PRB Closure</text>
              <text x="662" y="182" text-anchor="middle" class="text-[8.4px] font-tech fill-violet-700 dark:fill-violet-400">Publishes KB to L1</text>

              <text x="380" y="242" text-anchor="middle" class="text-[10px] font-tech fill-slate-600 dark:fill-slate-400">Functional Escalation = Higher Tech Skill (L1→L2) · Hierarchical Escalation = Management / P1 SLA Risk</text>
            }
          }
        </svg>
      </div>

      <figcaption class="px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
        <mat-icon class="!text-[16px] !w-[16px] !h-[16px] text-blue-700 dark:text-blue-400 shrink-0">
          lightbulb
        </mat-icon>
        <span><strong class="font-semibold text-slate-900 dark:text-slate-100">Visual Anchor:</strong> {{ spec().keyTakeawayCallout }}</span>
      </figcaption>
    </figure>
  `,
})
export class ConceptVisual {
  readonly spec = input.required<ConceptVisualSpec>();
}
