import { DomainBook } from '../core/models';

export const DOMAINS_AI_SEC: DomainBook[] = [
  {
    slug: 'ai-ml',
    editionNumber: 'Vol. 01',
    title: 'AI & Machine Learning',
    shortTitle: 'AI & ML',
    category: 'AI & Data',
    sprintHours: 3.5,
    tagline:
      'From bias-variance and gradient descent to transformer self-attention, precision-recall trade-offs, and production MLOps.',
    targetRoles: ['ML Engineer', 'Data Scientist', 'Applied AI Engineer', 'AI Software Developer'],
    coverImage: '/src/assets/images/cover_ai_ml_1797277885004.jpg',
    coverPattern: 'neural',
    chapters: [
      {
        id: 'supervised-optimization',
        number: '01',
        title: 'Supervised Learning, Bias-Variance & Gradient Descent',
        estimatedMinutes: 65,
        mentalModel:
          'Every supervised model searches parameter space to minimize a differentiable loss function while staying simple enough to generalize to unseen test data.',
        interviewerFocus:
          'Diagnosing overfitting vs. underfitting from learning curves, L1 vs. L2 regularization, bagging vs. boosting, and preventing train-test data leakage.',
        diagram: {
          id: 'ai-grad-descent',
          title: 'Optimization & Generalization Pipeline',
          subtitle:
            'Trace how features become predictions, compute gradient updates, and converge without overshooting.',
          modes: [
            { label: 'Vanilla SGD', description: 'Uniform step size along negative gradient across all parameters.' },
            { label: 'Adam Optimizer', description: 'Adaptive per-parameter moments with momentum and variance scaling.' },
          ],
          slider: { label: 'Learning rate (×100)', unit: '×10⁻²', min: 2, max: 85, step: 1, defaultValue: 14 },
          nodes: [
            { id: 'features', label: 'Feature Matrix X', sublabel: 'Scaled & encoded', x: 30, y: 120, width: 135, height: 74, kind: 'data' },
            { id: 'model', label: 'Model f(x; θ)', sublabel: 'Linear / Tree / MLP', x: 205, y: 120, width: 135, height: 74, kind: 'compute' },
            { id: 'loss', label: 'Loss + Penalty', sublabel: 'MSE / Cross-Entropy', x: 380, y: 120, width: 135, height: 74, kind: 'service' },
            { id: 'update', label: 'θ ← θ − η∇L', sublabel: 'Backprop update', x: 545, y: 120, width: 115, height: 74, kind: 'layer' },
            { id: 'val', label: 'Validation Split', sublabel: 'Generalization check', x: 292, y: 242, width: 148, height: 64, kind: 'security' },
          ],
          edges: [
            { id: 'e1', from: 'features', to: 'model', label: 'Forward pass', activeInSteps: [0, 1] },
            { id: 'e2', from: 'model', to: 'loss', label: 'ŷ vs y', activeInSteps: [1, 2] },
            { id: 'e3', from: 'loss', to: 'update', label: '∇L(θ)', activeInSteps: [2, 3] },
            { id: 'e4', from: 'update', to: 'model', label: 'New weights', activeInSteps: [3] },
            { id: 'e5', from: 'model', to: 'val', label: 'Holdout eval', activeInSteps: [3] },
          ],
          steps: [
            {
              title: '1. Feature Scaling & Leak-Free Split',
              summary: 'Fit scalers strictly on the training split—never on the full dataset—to prevent test statistics from leaking into validation scores.',
              activeNodeIds: ['features'],
              highlightMetricNote: 'Standardize features so gradient contours are circular, not elongated ravines.',
            },
            {
              title: '2. Forward Pass Prediction',
              summary: 'Map input vectors x to predictions ŷ using current weights θ. Too little capacity yields high bias; too much memorizes noise.',
              activeNodeIds: ['features', 'model'],
              highlightMetricNote: 'Inspect training error first to verify the model can fit the signal.',
            },
            {
              title: '3. Loss & Regularization Penalty',
              summary: 'Compute empirical loss plus λ‖θ‖. L1 (Lasso) drives irrelevant weights to exact zero; L2 (Ridge) shrinks correlated weights smoothly.',
              activeNodeIds: ['model', 'loss'],
              highlightMetricNote: 'Cross-entropy penalizes overconfident wrong probabilities exponentially.',
            },
            {
              title: '4. Gradient Step & Validation Stop',
              summary: 'Update weights opposite the gradient and monitor validation loss. Stop early when validation loss rises while training loss keeps dropping.',
              activeNodeIds: ['loss', 'update', 'val'],
              highlightMetricNote: 'Pair Adam with learning-rate warmup and cosine decay for stability.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Bias-Variance Decomposition',
            body: 'Generalization error equals Bias² + Variance + Irreducible Noise. High bias shows poor training AND validation scores (underfitting). High variance shows near-zero training error paired with poor validation error (overfitting).',
            keyTakeaway: 'Fix high bias with richer features or lower regularization; fix high variance with more data, stronger regularization, dropout, or bagging.',
          },
          {
            heading: 'Bagging vs. Boosting (Random Forest vs. XGBoost)',
            body: 'Bagging trains deep trees independently on bootstrapped samples and averages them, slashing variance. Boosting trains shallow trees sequentially so each tree corrects prior residuals, slashing bias.',
            keyTakeaway: 'On tabular datasets, Gradient Boosted Trees (XGBoost/LightGBM) are the gold-standard baseline.',
          },
        ],
        comparisonTitle: 'Regularization Trade-offs',
        comparisonHeaders: ['L1 Regularization (Lasso)', 'L2 Regularization (Ridge)', 'Interview Rule'],
        comparisonRows: [
          { dimension: 'Penalty term', optionA: 'λ ∑ |wᵢ| (diamond constraint)', optionB: 'λ ∑ wᵢ² (spherical constraint)', interviewRule: 'Diamond corners sit on axes, creating exact zeros.' },
          { dimension: 'Feature selection', optionA: 'Sparse weights (drops noisy columns)', optionB: 'Keeps all features with shrunk weights', interviewRule: 'Pick L1 when sparsity or interpretability matters.' },
          { dimension: 'Correlated features', optionA: 'Selects one arbitrarily', optionB: 'Shares weight evenly across group', interviewRule: 'Use ElasticNet (L1 + L2) under collinearity.' },
        ],
        codeBlueprint: {
          title: 'Leak-Free Cross-Validation Pipeline (Scikit-Learn)',
          language: 'python',
          snippet: `from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold, cross_val_score

pipe = Pipeline([
    ("scaler", StandardScaler()),
    ("clf", LogisticRegression(penalty="l2", C=0.5, max_iter=1000)),
])
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
scores = cross_val_score(pipe, X_train, y_train, cv=cv, scoring="roc_auc")`,
          explanation: 'Placing StandardScaler inside Pipeline guarantees scaling statistics are computed strictly inside each training fold.',
        },
        pitfalls: [
          'Using raw accuracy on a 99:1 imbalanced dataset where a dummy classifier scores 99%.',
          'Forgetting tree models are invariant to monotonic feature scaling, unlike k-NN, SVM, and Neural Nets.',
        ],
        quiz: [
          {
            id: 'ai-c1-q1',
            domainSlug: 'ai-ml',
            chapterId: 'supervised-optimization',
            difficulty: 'Foundational',
            prompt: 'Your gradient boosted model gets 99.4% accuracy on train and 71.2% on validation. Which action addresses the root cause?',
            options: [
              'Increase max tree depth and add polynomial interactions',
              'Reduce tree depth, add L2 regularization, and increase subsampling or training data',
              'Switch StandardScaler to MinMaxScaler before training',
              'Remove cross-validation and train on 100% of rows',
            ],
            correctIndex: 1,
            rationale: 'A wide train-validation gap signals high variance (overfitting). Limiting tree depth, regularizing, and subsampling constrain capacity.',
          },
          {
            id: 'ai-c1-q2',
            domainSlug: 'ai-ml',
            chapterId: 'supervised-optimization',
            difficulty: 'Applied',
            prompt: 'Why does L1 regularization (Lasso) yield exact zero coefficients while L2 shrinks weights smoothly toward zero?',
            options: [
              'L1 uses second-order Hessians that truncate weights below 0.01',
              'L1 has constant subgradient magnitude ±λ down to zero and its diamond constraint intersects contours on coordinate axes',
              'L2 only applies to cross-entropy classification',
              'L1 drops columns containing nulls automatically',
            ],
            correctIndex: 1,
            rationale: 'The derivative of |w| does not shrink as w approaches 0 (unlike 2w in L2), pushing weak features all the way to 0.',
          },
          {
            id: 'ai-c1-q3',
            domainSlug: 'ai-ml',
            chapterId: 'supervised-optimization',
            difficulty: 'Applied',
            prompt: 'Imputing missing salaries using the full dataset median before train/test splitting causes what defect?',
            options: [
              'Median computation overflows 64-bit floats',
              'Test-set distribution statistics leak into training preprocessing, biasing evaluation optimistically',
              'StratifiedKFold refuses to split imputed arrays',
              'Tree models reject imputed floats',
            ],
            correctIndex: 1,
            rationale: 'All stateful preprocessors (imputers, scalers, encoders) must fit strictly on the training fold and transform validation/test.',
          },
          {
            id: 'ai-c1-q4',
            domainSlug: 'ai-ml',
            chapterId: 'supervised-optimization',
            difficulty: 'System Design',
            prompt: 'Training loss oscillates wildly upward after epoch 3. What is the first hyperparameter fix to try?',
            options: [
              'Lower the learning rate (and apply gradient clipping or warmup)',
              'Double hidden layer count to smooth the loss surface',
              'Disable normalization across all layers',
              'Shrink the validation split to 5%',
            ],
            correctIndex: 0,
            rationale: 'Diverging loss indicates a learning rate too large for local curvature or exploding gradients.',
          },
        ],
        vivaPrompts: [
          {
            id: 'ai-c1-v1',
            question: 'Explain the bias-variance trade-off in 45 seconds without equations.',
            modelAnswer:
              'Bias is error from overly rigid assumptions—like fitting a straight line to curved data, causing underfitting on both train and test. Variance is oversensitivity to training noise—memorizing quirks so train error is tiny while test error spikes. Strong ML engineering tunes capacity and regularization to hit the validation sweet spot.',
            likelyFollowUp: 'How does bagging reduce variance without increasing bias?',
          },
          {
            id: 'ai-c1-v2',
            question: 'When would you pick Logistic Regression over XGBoost in production?',
            modelAnswer:
              'When sub-millisecond latency, transparent linear feature weights for regulatory compliance, calibrated probabilities, or sparse high-dimensional text features matter more than non-linear interactions.',
            likelyFollowUp: 'How do you calibrate raw probabilities from an XGBoost model?',
          },
        ],
      },
      {
        id: 'neural-transformers',
        number: '02',
        title: 'Neural Networks, Backpropagation & Transformers',
        estimatedMinutes: 75,
        mentalModel:
          'Transformers replace sequential recurrence with parallel self-attention—every token queries every other token directly in O(1) sequential depth.',
        interviewerFocus:
          'Vanishing gradients, ReLU/Residual/LayerNorm, why scaled dot-product divides by √d_k, KV caching during decoding, and RAG vs. fine-tuning.',
        diagram: {
          id: 'ai-transformer',
          title: 'Transformer Self-Attention & Inference Flow',
          subtitle: 'Inspect Q/K/V projections, context scaling, and Grouped-Query Attention KV cache savings.',
          modes: [
            { label: 'Multi-Head Attention (MHA)', description: 'Each query head owns dedicated Key and Value projections.' },
            { label: 'Grouped-Query (GQA)', description: 'Query groups share K/V heads to cut inference KV-cache VRAM.' },
          ],
          slider: { label: 'Context sequence length', unit: 'tokens', min: 512, max: 16384, step: 512, defaultValue: 4096 },
          nodes: [
            { id: 'embed', label: 'Token + RoPE', sublabel: 'Positional embeddings', x: 24, y: 120, width: 132, height: 74, kind: 'data' },
            { id: 'qkv', label: 'Q / K / V Proj', sublabel: 'Linear projections', x: 186, y: 120, width: 132, height: 74, kind: 'compute' },
            { id: 'attn', label: 'Softmax(QKᵀ/√d)', sublabel: 'Contextual mixing', x: 348, y: 120, width: 146, height: 74, kind: 'service' },
            { id: 'ffn', label: 'Residual + FFN', sublabel: 'LayerNorm & MLP', x: 524, y: 120, width: 132, height: 74, kind: 'layer' },
            { id: 'kv', label: 'KV Cache (VRAM)', sublabel: 'Autoregressive reuse', x: 266, y: 242, width: 156, height: 64, kind: 'security' },
          ],
          edges: [
            { id: 't1', from: 'embed', to: 'qkv', label: 'd_model', activeInSteps: [0, 1] },
            { id: 't2', from: 'qkv', to: 'attn', label: 'Scores', activeInSteps: [1, 2] },
            { id: 't3', from: 'attn', to: 'ffn', label: 'Add & Norm', activeInSteps: [2, 3] },
            { id: 't4', from: 'qkv', to: 'kv', label: 'Cache K,V', activeInSteps: [1, 2, 3] },
          ],
          steps: [
            {
              title: '1. Tokenization & Positional Encoding',
              summary: 'Subword tokens (BPE) map to dense vectors; Rotary Positional Embeddings (RoPE) inject relative token positions since attention is permutation-invariant.',
              activeNodeIds: ['embed'],
              highlightMetricNote: 'Without positional encodings, attention sees a bag of words.',
            },
            {
              title: '2. Q / K / V Projections & KV Cache',
              summary: 'Each token projects into Query, Key, and Value vectors. Caching past K and V tensors avoids recomputing the entire prompt on every generated token.',
              activeNodeIds: ['embed', 'qkv', 'kv'],
              highlightMetricNote: 'KV cache turns O(N²) per-token decoding recomputation into O(N) reads.',
            },
            {
              title: '3. Scaled Dot-Product Attention',
              summary: 'Divide QKᵀ by √d_k so dot-product variance stays near 1, preventing Softmax saturation and vanishing gradients; apply a causal mask for decoders.',
              activeNodeIds: ['qkv', 'attn'],
              highlightMetricNote: 'FlashAttention tiles blocks in GPU SRAM to cut HBM traffic.',
            },
            {
              title: '4. Residual Skip & Feed-Forward MLP',
              summary: 'Residual skips (x + Sublayer(x)) preserve an unobstructed gradient highway during backprop, while FFN applies non-linear per-token capacity.',
              activeNodeIds: ['attn', 'ffn'],
              highlightMetricNote: 'Pre-LayerNorm stabilizes training of very deep Transformer stacks.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Why Scale Attention by √d_k?',
            body: 'Dot products of d_k unit-variance variables have variance d_k. For d_k = 128, large scores push Softmax into flat saturated tails with near-zero derivatives. Dividing by √d_k restores unit variance.',
            keyTakeaway: 'The single most frequently asked Transformer math question in ML interviews.',
          },
          {
            heading: 'RAG vs. Fine-Tuning',
            body: 'RAG retrieves fresh, private, verifiable documents at query time without changing weights. Fine-tuning (LoRA/SFT) adapts output format, domain style, or specialized reasoning patterns.',
            keyTakeaway: 'Start with RAG for volatile facts and citations; fine-tune for consistent behavior or format.',
          },
        ],
        comparisonTitle: 'RNN vs. Transformer Architecture',
        comparisonHeaders: ['RNN / LSTM', 'Transformer', 'Interview Takeaway'],
        comparisonRows: [
          { dimension: 'Training parallelism', optionA: 'Sequential O(N) time steps', optionB: 'Fully parallel across all N tokens', interviewRule: 'Transformers saturate modern GPU throughput.' },
          { dimension: 'Long-range context', optionA: 'Compressed into fixed hidden state', optionB: 'Direct O(1) attention path between tokens', interviewRule: 'Solves long-sequence information bottleneck.' },
          { dimension: 'Decoding memory', optionA: 'Constant O(1) state', optionB: 'O(N) KV cache scales with sequence length', interviewRule: 'Know KV caching, GQA, and INT4/FP8 quantization.' },
        ],
        codeBlueprint: {
          title: 'Scaled Dot-Product Attention (PyTorch)',
          language: 'python',
          snippet: `import math, torch
import torch.nn.functional as F

def attention(Q, K, V, mask=None):
    scores = torch.matmul(Q, K.transpose(-2, -1)) / math.sqrt(Q.size(-1))
    if mask is not None:
        scores = scores.masked_fill(mask == 0, float("-inf"))
    return torch.matmul(F.softmax(scores, dim=-1), V)`,
          explanation: 'Filling masked future tokens with -inf guarantees exact 0.0 probability after Softmax during autoregressive training.',
        },
        pitfalls: [
          'Using BatchNorm instead of LayerNorm on variable-length text sequences.',
          'Assuming self-attention is O(N)—standard attention scales quadratically O(N²) with sequence length.',
        ],
        quiz: [
          {
            id: 'ai-c2-q1',
            domainSlug: 'ai-ml',
            chapterId: 'neural-transformers',
            difficulty: 'Foundational',
            prompt: 'Why is QKᵀ divided by √d_k before Softmax in Transformer attention?',
            options: [
              'To lower quadratic O(N²) complexity to O(N log N)',
              'To keep dot-product variance near 1 so Softmax does not saturate with vanishing gradients',
              'To enforce causal masking of future tokens',
              'To normalize token lengths across batches',
            ],
            correctIndex: 1,
            rationale: 'Scaling by 1/√d_k stabilizes Softmax input variance and maintains healthy gradients.',
          },
          {
            id: 'ai-c2-q2',
            domainSlug: 'ai-ml',
            chapterId: 'neural-transformers',
            difficulty: 'Applied',
            prompt: 'What is the role of the KV cache during autoregressive LLM inference?',
            options: [
              'Quantizing weights from FP16 to INT4',
              'Caching past Key and Value tensors so each generated token avoids recomputing the entire prompt',
              'Sharing optimizer state across GPUs',
              'Preventing overfitting during pretraining',
            ],
            correctIndex: 1,
            rationale: 'Because previous tokens never change during decoding, reusing cached K/V projections cuts per-step compute dramatically.',
          },
          {
            id: 'ai-c2-q3',
            domainSlug: 'ai-ml',
            chapterId: 'neural-transformers',
            difficulty: 'Applied',
            prompt: 'Why do deep architectures rely on residual skip connections (y = F(x) + x)?',
            options: [
              'They remove all non-linear activations',
              'They provide a direct identity gradient path during backprop, preventing vanishing gradients',
              'They halve inference VRAM',
              'They make loss surfaces strictly convex',
            ],
            correctIndex: 1,
            rationale: '∂(F(x)+x)/∂x = ∂F/∂x + 1 guarantees unobstructed gradient flow across dozens of layers.',
          },
          {
            id: 'ai-c2-q4',
            domainSlug: 'ai-ml',
            chapterId: 'neural-transformers',
            difficulty: 'System Design',
            prompt: 'An enterprise needs an assistant answering questions over daily updated policy PDFs with exact citations. What should you propose first?',
            options: [
              'Pretrain a new 7B model nightly from scratch',
              'Retrieval-Augmented Generation (RAG) with hybrid BM25 + dense vector search and source grounding',
              'Fine-tune base weights nightly without retrieval',
              'Raise decoding temperature to 1.4',
            ],
            correctIndex: 1,
            rationale: 'RAG keeps dynamic facts outside static weights, supports instant updates, access controls, and verifiable citations.',
          },
        ],
        vivaPrompts: [
          {
            id: 'ai-c2-v1',
            question: 'When would you choose RAG vs. Fine-Tuning for an LLM product?',
            modelAnswer:
              'Use RAG when knowledge is fresh, private, or requires verifiable citations. Use fine-tuning (LoRA) when you need a consistent domain tone, strict structured output, or specialized reasoning style that prompting alone cannot hold reliably.',
            likelyFollowUp: 'How do you measure retrieval recall separately from generation faithfulness in RAG?',
          },
          {
            id: 'ai-c2-v2',
            question: 'Why does LayerNorm beat BatchNorm in Transformers?',
            modelAnswer:
              'BatchNorm depends on batch statistics that break with variable sequence lengths and small inference batches. LayerNorm normalizes across each token’s feature dimension independently, behaving identically during training and single-request serving.',
            likelyFollowUp: 'What makes RMSNorm faster than standard LayerNorm?',
          },
        ],
      },
      {
        id: 'evaluation-mlops',
        number: '03',
        title: 'Evaluation Metrics, Class Imbalance & Production MLOps',
        estimatedMinutes: 70,
        mentalModel:
          'Production ML is a closed feedback loop: calibrated probabilities, cost-weighted thresholds, offline/online feature parity, drift detection, and shadow rollouts.',
        interviewerFocus:
          'Precision vs. Recall under asymmetric error cost, PR-AUC vs. ROC-AUC, data vs. concept drift, training-serving skew, and shadow deployments.',
        diagram: {
          id: 'ai-threshold',
          title: 'Decision Threshold & MLOps Feedback Loop',
          subtitle: 'Move the threshold slider to observe Precision, Recall, and F1 trade-offs under balanced vs. 1% fraud traffic.',
          modes: [
            { label: 'Balanced Dataset', description: '50/50 split where ROC-AUC and accuracy align.' },
            { label: 'Imbalanced (1% Fraud)', description: 'Rare positives where PR-AUC and recall cost dominate.' },
          ],
          slider: { label: 'Classification threshold', unit: '%', min: 15, max: 90, step: 5, defaultValue: 50 },
          nodes: [
            { id: 'store', label: 'Feature Store', sublabel: 'Offline + Online parity', x: 24, y: 120, width: 136, height: 74, kind: 'data' },
            { id: 'serve', label: 'Model Serving', sublabel: 'Probability p(y=1|x)', x: 194, y: 120, width: 136, height: 74, kind: 'compute' },
            { id: 'gate', label: 'Threshold Gate', sublabel: 'p ≥ τ decision', x: 364, y: 120, width: 136, height: 74, kind: 'security' },
            { id: 'monitor', label: 'Drift Monitor', sublabel: 'PSI / Outcome labels', x: 534, y: 120, width: 126, height: 74, kind: 'service' },
            { id: 'retrain', label: 'Retrain Trigger', sublabel: 'Shadow / Canary eval', x: 278, y: 242, width: 156, height: 64, kind: 'layer' },
          ],
          edges: [
            { id: 'm1', from: 'store', to: 'serve', label: 'Low-latency vec', activeInSteps: [0, 1] },
            { id: 'm2', from: 'serve', to: 'gate', label: 'Score 0..1', activeInSteps: [1, 2] },
            { id: 'm3', from: 'gate', to: 'monitor', label: 'Action + log', activeInSteps: [2, 3] },
            { id: 'm4', from: 'monitor', to: 'retrain', label: 'Drift alert', activeInSteps: [3] },
          ],
          steps: [
            {
              title: '1. Feature Store Parity',
              summary: 'Use shared feature definitions across batch training and online serving to eliminate training-serving skew.',
              activeNodeIds: ['store'],
              highlightMetricNote: 'Point-in-time joins prevent future feature leakage during historical backfills.',
            },
            {
              title: '2. Calibrated Probability Serving',
              summary: 'Serve calibrated probabilities rather than hard binary labels so product thresholds can shift without retraining.',
              activeNodeIds: ['store', 'serve'],
              highlightMetricNote: 'Apply Platt Scaling or Isotonic Regression if scores drift from true empirical rates.',
            },
            {
              title: '3. Business Cost Thresholding',
              summary: 'Lower τ for cancer/fraud screening (high Recall); raise τ for automated account bans (high Precision).',
              activeNodeIds: ['serve', 'gate'],
              highlightMetricNote: 'Threshold selection encodes real asymmetric business costs.',
            },
            {
              title: '4. Drift Detection & Shadow Mode',
              summary: 'Track input Covariate Shift P(X) and Concept Drift P(Y|X). Validate candidates in Shadow Mode before live A/B experiments.',
              activeNodeIds: ['monitor', 'retrain'],
              highlightMetricNote: 'Shadow mode logs live predictions with zero user-facing blast radius.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Precision vs. Recall Shortcut',
            body: 'Precision = TP/(TP+FP) measures how trustworthy positive flags are. Recall = TP/(TP+FN) measures what fraction of actual positives were caught.',
            keyTakeaway: 'Spam filters optimize Precision; medical/fraud detection optimizes Recall.',
          },
          {
            heading: 'Data Drift vs. Concept Drift',
            body: 'Data (covariate) drift means input distribution P(X) changed. Concept drift means the ground-truth relationship P(Y|X) shifted—requiring fresh labels and retraining.',
            keyTakeaway: 'Monitor feature distributions immediately (label-free) and ground truth with delayed feedback.',
          },
        ],
        comparisonTitle: 'ROC-AUC vs. PR-AUC',
        comparisonHeaders: ['ROC-AUC', 'PR-AUC (Precision-Recall)', 'When to Pick'],
        comparisonRows: [
          { dimension: 'Imbalance sensitivity', optionA: 'Can look overly high when True Negatives dominate', optionB: 'Focuses directly on rare positive class', interviewRule: 'Always prefer PR-AUC for fraud, clicks, or anomalies.' },
          { dimension: 'Random baseline', optionA: 'Always 0.50', optionB: 'Equals positive class prevalence (e.g., 0.01)', interviewRule: 'Benchmark PR-AUC against base prevalence.' },
        ],
        codeBlueprint: {
          title: 'SLA-Driven Threshold Tuning',
          language: 'python',
          snippet: `import numpy as np
from sklearn.metrics import precision_recall_curve

prec, rec, thresholds = precision_recall_curve(y_val, y_prob)
valid = np.where(rec[:-1] >= 0.90)[0]
best_threshold = thresholds[valid[np.argmax(prec[valid])]]`,
          explanation: 'Selects the strictest threshold that still guarantees at least 90% recall for fraud triage.',
        },
        pitfalls: [
          'Assuming offline AUC gain guarantees online A/B lift without accounting for latency or feedback loops.',
          'Ignoring 30–60 day label latency in chargeback or churn models.',
        ],
        quiz: [
          {
            id: 'ai-c3-q1',
            domainSlug: 'ai-ml',
            chapterId: 'evaluation-mlops',
            difficulty: 'Foundational',
            prompt: 'For a 0.5% prevalence disease screener where missing a sick patient is 50× costlier than a follow-up test, which metric is highest priority?',
            options: ['Overall accuracy', 'High Recall at an acceptable Precision floor', 'Specificity alone', 'R² score'],
            correctIndex: 1,
            rationale: 'Minimizing false negatives directly maximizes Recall; raw accuracy is misleading at 0.5% prevalence.',
          },
          {
            id: 'ai-c3-q2',
            domainSlug: 'ai-ml',
            chapterId: 'evaluation-mlops',
            difficulty: 'Applied',
            prompt: 'Raising a classifier threshold from 0.50 to 0.85 typically has what effect?',
            options: [
              'Precision rises and Recall falls',
              'Recall rises and Precision falls',
              'Both strictly increase',
              'ROC-AUC drops to 0.50',
            ],
            correctIndex: 0,
            rationale: 'Only the highest-confidence predictions pass (fewer FPs -> higher precision), while borderline true positives are missed (lower recall).',
          },
          {
            id: 'ai-c3-q3',
            domainSlug: 'ai-ml',
            chapterId: 'evaluation-mlops',
            difficulty: 'System Design',
            prompt: 'A model hits 0.91 AUC offline yet degrades immediately on day one in production despite normal traffic. What is the likeliest cause?',
            options: [
              'Training-serving feature skew between offline SQL pipelines and online feature code',
              'Too many Adam epochs',
              'Using JSON over HTTP/2',
              'GPU fan throttling',
            ],
            correctIndex: 0,
            rationale: 'Mismatch in null handling, timezone windows, or scaling between training and online serving is the #1 day-one MLOps failure.',
          },
          {
            id: 'ai-c3-q4',
            domainSlug: 'ai-ml',
            chapterId: 'evaluation-mlops',
            difficulty: 'Applied',
            prompt: 'What does Shadow Deployment do in production MLOps?',
            options: [
              'Quantizes models on client browsers',
              'Mirrors live traffic to the candidate model silently while still serving the incumbent model’s output to users',
              'Trains exclusively on adversarial data',
              'Hides scores from monitoring',
            ],
            correctIndex: 1,
            rationale: 'Shadow mode proves latency, memory stability, and score calibration safely before exposing real users.',
          },
        ],
        vivaPrompts: [
          {
            id: 'ai-c3-v1',
            question: 'How do you monitor a production ML model when true labels arrive 30 days later?',
            modelAnswer:
              'Track three layers: immediate service health (p99 latency, null feature rates, error rates), label-free statistical drift (PSI/KS-test on input features and score distributions), and proxy/delayed feedback (manual audits today, full precision/recall once 30-day outcomes settle).',
            likelyFollowUp: 'What distinguishes covariate shift from concept drift?',
          },
          {
            id: 'ai-c3-v2',
            question: 'Why can an offline AUC winner lose in a live A/B test?',
            modelAnswer:
              'Higher inference latency can reduce page conversion, offline ranking ignores position bias and feedback loops, or the training loss optimizes a short-term proxy (clicks) that hurts long-term retention.',
            likelyFollowUp: 'How do you guard against novelty effect in A/B experiments?',
          },
        ],
      },
    ],
  },
  {
    slug: 'cybersecurity',
    editionNumber: 'Vol. 02',
    title: 'Cybersecurity Engineering',
    shortTitle: 'Cybersecurity',
    category: 'Security',
    sprintHours: 3.0,
    tagline:
      'Master OAuth2/JWT hardening, OWASP Top 10 exploits & mitigations, and applied cryptography for security interviews.',
    targetRoles: ['Security Engineer', 'AppSec Analyst', 'SOC Analyst', 'Backend Security Dev'],
    coverImage: '/src/assets/images/cover_cybersecurity_1797277884768.jpg',
    coverPattern: 'shield',
    chapters: [
      {
        id: 'iam-oauth-jwt',
        number: '01',
        title: 'CIA Triad, Threat Modeling & OAuth2 / JWT Security',
        estimatedMinutes: 55,
        mentalModel:
          'Authentication proves WHO you are (OIDC); Authorization proves WHAT you may access (OAuth2 scopes, RBAC/ABAC). Never trust client claims without cryptographic verification.',
        interviewerFocus:
          'AuthN vs. AuthZ, OAuth2 Authorization Code + PKCE, safe browser token storage (HttpOnly cookies vs. localStorage), and STRIDE threat modeling.',
        diagram: {
          id: 'sec-oauth-jwt',
          title: 'OAuth 2.0 + PKCE & Token Lifecycle',
          subtitle: 'Compare basic long-TTL JWTs against hardened RS256 + PKCE + rotating HttpOnly refresh tokens.',
          modes: [
            { label: 'Basic Stateless JWT', description: 'Long-TTL HS256 token stored client-side without rotation.' },
            { label: 'Hardened OAuth2 + PKCE', description: 'Short-lived RS256 access token + rotating HttpOnly refresh cookie.' },
          ],
          slider: { label: 'Access token TTL', unit: 'min', min: 5, max: 120, step: 5, defaultValue: 15 },
          nodes: [
            { id: 'browser', label: 'Client App', sublabel: 'PKCE code_verifier', x: 24, y: 120, width: 132, height: 74, kind: 'client' },
            { id: 'idp', label: 'Identity Provider', sublabel: 'Auth Server / OIDC', x: 192, y: 120, width: 140, height: 74, kind: 'security' },
            { id: 'gateway', label: 'API Gateway', sublabel: 'Verify JWKS & exp', x: 368, y: 120, width: 136, height: 74, kind: 'service' },
            { id: 'resource', label: 'Resource API', sublabel: 'RBAC / ABAC check', x: 536, y: 120, width: 124, height: 74, kind: 'data' },
            { id: 'revoker', label: 'Refresh Store', sublabel: 'Reuse detection', x: 280, y: 242, width: 154, height: 64, kind: 'layer' },
          ],
          edges: [
            { id: 's1', from: 'browser', to: 'idp', label: 'code_challenge', activeInSteps: [0, 1] },
            { id: 's2', from: 'idp', to: 'browser', label: 'Code -> JWT', activeInSteps: [1] },
            { id: 's3', from: 'browser', to: 'gateway', label: 'Bearer JWT', activeInSteps: [2] },
            { id: 's4', from: 'gateway', to: 'resource', label: 'Verified claims', activeInSteps: [2, 3] },
            { id: 's5', from: 'idp', to: 'revoker', label: 'Rotate refresh', activeInSteps: [3] },
          ],
          steps: [
            {
              title: '1. Authorization Request + PKCE',
              summary: 'Client hashes a random code_verifier into code_challenge. Even if the redirect auth code leaks, an attacker cannot exchange it without the verifier.',
              activeNodeIds: ['browser', 'idp'],
              highlightMetricNote: 'Implicit flow is deprecated; always recommend Auth Code + PKCE.',
            },
            {
              title: '2. Token Exchange',
              summary: 'Exchange the one-time code + verifier for a short-lived signed JWT access token and an HttpOnly, Secure, SameSite refresh cookie.',
              activeNodeIds: ['idp', 'browser'],
              highlightMetricNote: 'Standard JWTs (JWS) are signed and Base64URL-encoded, NOT encrypted.',
            },
            {
              title: '3. Gateway Cryptographic Verification',
              summary: 'Pin allowed asymmetric algorithms (RS256/ES256) against JWKS and verify iss, aud, and exp claims.',
              activeNodeIds: ['gateway', 'resource'],
              highlightMetricNote: 'Pinning algorithms defeats alg:none and RS256-to-HS256 confusion attacks.',
            },
            {
              title: '4. Refresh Rotation & Reuse Detection',
              summary: 'Rotate refresh tokens on every renewal; if an already-used token replays, revoke the entire token family immediately.',
              activeNodeIds: ['idp', 'revoker'],
              highlightMetricNote: 'Short access TTLs cap blast radius if a token leaks.',
            },
          ],
        },
        concepts: [
          {
            heading: 'CIA Triad & STRIDE Threat Modeling',
            body: 'Confidentiality, Integrity, and Availability anchor every design. STRIDE structures security reviews across Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege.',
            keyTakeaway: 'Walking through STRIDE aloud turns vague security questions into senior-level answers.',
          },
          {
            heading: 'Browser Token Storage Rules',
            body: 'localStorage is readable by any injected XSS script. HttpOnly + Secure + SameSite cookies hide session/refresh tokens from JavaScript while SameSite + CSRF tokens defend state-changing routes.',
            keyTakeaway: 'Never store long-lived refresh tokens in localStorage.',
          },
        ],
        comparisonTitle: 'Session Cookies vs. Stateless JWTs',
        comparisonHeaders: ['Server Session Cookie', 'Stateless JWT', 'Security Trade-off'],
        comparisonRows: [
          { dimension: 'Instant revocation', optionA: 'Immediate (delete from Redis)', optionB: 'Hard until expiry (needs denylist)', interviewRule: 'Pair short JWT TTL with stateful refresh store.' },
          { dimension: 'Microservice scaling', optionA: 'Shared session store lookup', optionB: 'Self-contained signature verification', interviewRule: 'JWT excels across federated API gateways.' },
          { dimension: 'Payload confidentiality', optionA: 'Opaque random token', optionB: 'Base64URL readable by anyone', interviewRule: 'Never put passwords or sensitive PII inside JWTs.' },
        ],
        codeBlueprint: {
          title: 'Hardened JWT Verification (Node / TypeScript)',
          language: 'typescript',
          snippet: `import jwt from 'jsonwebtoken';

const payload = jwt.verify(token, publicKeyPem, {
  algorithms: ['RS256'], // Prevents alg confusion
  issuer: 'https://auth.example.com',
  audience: 'api.orders',
  clockTolerance: 5,
});`,
          explanation: 'Always pin algorithms, issuer, and audience explicitly rather than trusting the unverified JWT header.',
        },
        pitfalls: [
          'Claiming JWTs are encrypted (JWS is only signed; anyone can Base64-decode the payload).',
          'Confusing OAuth 2.0 (authorization) with OIDC (authentication layer).',
        ],
        quiz: [
          {
            id: 'sec-c1-q1',
            domainSlug: 'cybersecurity',
            chapterId: 'iam-oauth-jwt',
            difficulty: 'Foundational',
            prompt: 'Why is PKCE mandatory for modern OAuth 2.0 public clients (SPAs & mobile)?',
            options: [
              'It encrypts passwords inside localStorage',
              'It binds the auth code to a per-flow cryptographic verifier so intercepted codes cannot be exchanged by attackers',
              'It replaces TLS encryption',
              'It allows permanent non-expiring JWTs',
            ],
            correctIndex: 1,
            rationale: 'Public clients cannot keep static client secrets safe; PKCE ensures only the original requester can swap the authorization code.',
          },
          {
            id: 'sec-c1-q2',
            domainSlug: 'cybersecurity',
            chapterId: 'iam-oauth-jwt',
            difficulty: 'Applied',
            prompt: 'How do you prevent a JWT algorithm-confusion attack where an attacker changes RS256 to HS256 and signs using the server’s public key?',
            options: [
              'Gzip the token header',
              'Pin an explicit allow-list of expected algorithms (e.g., ["RS256"]) on the server verifier',
              'Move the JWT to sessionStorage',
              'Increase payload length with random padding',
            ],
            correctIndex: 1,
            rationale: 'Never trust the untrusted JWT header to select verification algorithms.',
          },
          {
            id: 'sec-c1-q3',
            domainSlug: 'cybersecurity',
            chapterId: 'iam-oauth-jwt',
            difficulty: 'Foundational',
            prompt: 'Which cookie flag prevents client-side JavaScript (including XSS payloads) from reading a session cookie?',
            options: ['Secure', 'HttpOnly', 'Max-Age', 'Path=/'],
            correctIndex: 1,
            rationale: 'HttpOnly removes cookie visibility from document.cookie; Secure restricts to HTTPS; SameSite mitigates CSRF.',
          },
          {
            id: 'sec-c1-q4',
            domainSlug: 'cybersecurity',
            chapterId: 'iam-oauth-jwt',
            difficulty: 'System Design',
            prompt: 'In STRIDE, a user executing a wire transfer and later denying they made it represents which threat?',
            options: ['Spoofing', 'Repudiation', 'Elevation of Privilege', 'Tampering'],
            correctIndex: 1,
            rationale: 'Repudiation is countered with tamper-evident audit logs and cryptographic signatures.',
          },
        ],
        vivaPrompts: [
          {
            id: 'sec-c1-v1',
            question: 'Explain the difference between OAuth 2.0 and OpenID Connect (OIDC).',
            modelAnswer:
              'OAuth 2.0 handles delegated authorization via scoped Access Tokens—granting an app permission to act on a resource. OIDC layers Authentication on top of OAuth 2.0 by introducing a signed ID Token and UserInfo endpoint that prove who the user is.',
            likelyFollowUp: 'Should backend resource APIs authorize requests using the ID Token or Access Token?',
          },
          {
            id: 'sec-c1-v2',
            question: 'How can you achieve immediate logout with stateless JWTs?',
            modelAnswer:
              'Keep access token TTL short (5–15 min), store refresh tokens server-side so logout revokes renewal immediately, and optionally maintain a small Redis denylist of revoked JWT IDs (jti) expiring automatically at each token’s exp timestamp.',
            likelyFollowUp: 'Why is a short TTL still critical even with a Redis denylist?',
          },
        ],
      },
      {
        id: 'owasp-top-10',
        number: '02',
        title: 'OWASP Top 10: SQLi, XSS, CSRF, SSRF & Broken Access Control',
        estimatedMinutes: 65,
        mentalModel:
          'Web exploits occur when untrusted input crosses an interpreter boundary (SQL, HTML/JS, shell, or internal URL fetcher) without strict separation of code and data.',
        interviewerFocus:
          'Broken Access Control (IDOR), SQL Injection, Stored/Reflected XSS, CSRF, SSRF against cloud metadata IPs, and defense-in-depth.',
        diagram: {
          id: 'sec-owasp',
          title: 'Web Exploit vs. Defense-in-Depth Pipeline',
          subtitle: 'Toggle Vulnerable vs. Defended mode to see how ownership checks, prepared statements, and CSP neutralize payloads.',
          modes: [
            { label: 'Vulnerable App', description: 'Concatenated SQL, raw innerHTML injection, missing IDOR check.' },
            { label: 'Defended App', description: 'Prepared statements, contextual encoding, CSP + server AuthZ.' },
          ],
          slider: { label: 'Probe request rate', unit: 'req/s', min: 10, max: 250, step: 10, defaultValue: 60 },
          nodes: [
            { id: 'attacker', label: 'Untrusted Input', sublabel: 'SQLi / XSS / SSRF', x: 24, y: 120, width: 132, height: 74, kind: 'client' },
            { id: 'waf', label: 'Validation + AuthZ', sublabel: 'Schema + IDOR check', x: 190, y: 120, width: 142, height: 74, kind: 'security' },
            { id: 'app', label: 'App Controller', sublabel: 'Prepared Query / CSP', x: 366, y: 120, width: 140, height: 74, kind: 'service' },
            { id: 'db', label: 'Database / Browser', sublabel: 'Data-only execution', x: 538, y: 120, width: 122, height: 74, kind: 'data' },
          ],
          edges: [
            { id: 'o1', from: 'attacker', to: 'waf', label: 'HTTP payload', activeInSteps: [0, 1] },
            { id: 'o2', from: 'waf', to: 'app', label: 'Validated DTO', activeInSteps: [1, 2] },
            { id: 'o3', from: 'app', to: 'db', label: 'Bound params', activeInSteps: [2, 3], blockedInAlternateMode: true },
          ],
          steps: [
            {
              title: '1. Untrusted Payload Arrives',
              summary: 'Every HTTP header, query param, JSON field, and cookie can be tampered via curl/Burp Suite—never rely on frontend validation.',
              activeNodeIds: ['attacker'],
              highlightMetricNote: 'Treat all inbound bytes as hostile until validated server-side.',
            },
            {
              title: '2. Object-Level Authorization (IDOR)',
              summary: 'Verify resource.ownerId === session.userId on every endpoint. Never trust a userId sent inside the request body.',
              activeNodeIds: ['waf'],
              highlightMetricNote: 'Broken Access Control is #1 on the OWASP Top 10.',
            },
            {
              title: '3. Code/Data Separation (SQLi & SSRF)',
              summary: 'Parameterized queries bind untrusted values strictly as literals. For SSRF, block resolved private/link-local IPs like 169.254.169.254 and enforce IMDSv2.',
              activeNodeIds: ['app'],
              highlightMetricNote: 'Regex blacklists fail against SQLi; prepared statements eliminate it structurally.',
            },
            {
              title: '4. Output Encoding & Strict CSP (XSS)',
              summary: 'Use framework auto-escaping plus a nonce-based Content-Security-Policy header so injected scripts cannot execute.',
              activeNodeIds: ['app', 'db'],
              highlightMetricNote: 'CSP provides a second safety net if sanitization is ever missed.',
            },
          ],
        },
        concepts: [
          {
            heading: 'XSS vs. CSRF',
            body: 'XSS executes attacker JavaScript inside the trusted site’s origin. CSRF tricks a victim’s browser on an external page into sending authenticated cookies automatically to the target site.',
            keyTakeaway: 'Fix XSS with contextual encoding + CSP; fix CSRF with SameSite cookies + anti-CSRF tokens.',
          },
          {
            heading: 'SSRF Against Cloud Metadata',
            body: 'If your backend fetches user-provided URLs (webhooks, link previews), attackers target http://169.254.169.254/latest/meta-data/ to steal cloud IAM roles.',
            keyTakeaway: 'Resolve DNS first, block private RFC1918 & link-local ranges, disable open redirects, and require IMDSv2.',
          },
        ],
        comparisonTitle: 'OWASP Exploit & Defense Matrix',
        comparisonHeaders: ['Root Cause', 'Primary Defense', 'Interview Takeaway'],
        comparisonRows: [
          { dimension: 'SQL Injection', optionA: 'Raw string SQL concatenation', optionB: 'Parameterized queries / Prepared statements', interviewRule: 'Separates SQL grammar from data.' },
          { dimension: 'XSS', optionA: 'Unescaped HTML/DOM injection', optionB: 'Contextual escaping + CSP nonces', interviewRule: 'Avoid innerHTML on user strings.' },
          { dimension: 'IDOR', optionA: 'Missing server ownership check', optionB: 'Server-side RBAC + owner verification', interviewRule: 'UUIDs do not replace authorization.' },
        ],
        codeBlueprint: {
          title: 'Parameterized SQL Query (Safe vs. Vulnerable)',
          language: 'sql',
          snippet: `-- VULNERABLE: Input "' OR '1'='1" alters SQL logic
SELECT * FROM users WHERE email = '<untrusted_input>';

-- SAFE: $1 parameter is transmitted strictly as literal data
SELECT id, email, role FROM users WHERE email = $1;`,
          explanation: 'Database drivers compile the parameterized query plan independently of bound values.',
        },
        pitfalls: [
          'Claiming UUIDs prevent IDOR—if a UUID leaks in logs or URLs, missing server AuthZ still exposes the record.',
          'Confusing CORS with server-side authentication (curl ignores browser CORS headers).',
        ],
        quiz: [
          {
            id: 'sec-c2-q1',
            domainSlug: 'cybersecurity',
            chapterId: 'owasp-top-10',
            difficulty: 'Foundational',
            prompt: 'What is the most reliable primary defense against SQL Injection?',
            options: [
              'Regex filtering keywords like SELECT and UNION',
              'Parameterized queries (prepared statements) with bound parameters',
              'Base64 encoding inputs before concatenating SQL',
              'Turning off verbose error messages',
            ],
            correctIndex: 1,
            rationale: 'Prepared statements separate SQL structure from untrusted values at the database protocol level.',
          },
          {
            id: 'sec-c2-q2',
            domainSlug: 'cybersecurity',
            chapterId: 'owasp-top-10',
            difficulty: 'Applied',
            prompt: 'A malicious webpage auto-submits a hidden POST form to bank.com/transfer using the victim’s stored session cookie. What is this attack and its fix?',
            options: [
              'XSS; fix with prepared statements',
              'CSRF; fix with SameSite=Lax/Strict cookies and anti-CSRF tokens',
              'SSRF; fix with IMDSv2',
              'SQLi; fix with CSP',
            ],
            correctIndex: 1,
            rationale: 'Cross-Site Request Forgery abuses automatic cookie attachment across sites.',
          },
          {
            id: 'sec-c2-q3',
            domainSlug: 'cybersecurity',
            chapterId: 'owasp-top-10',
            difficulty: 'Applied',
            prompt: 'Changing GET /api/invoices/1042 to /api/invoices/1043 downloads another customer’s invoice. Which OWASP flaw is this?',
            options: ['Broken Access Control (IDOR)', 'SSRF', 'Cryptographic Failure', 'Insecure Design'],
            correctIndex: 0,
            rationale: 'Insecure Direct Object Reference occurs when server authorization omits ownership verification.',
          },
          {
            id: 'sec-c2-q4',
            domainSlug: 'cybersecurity',
            chapterId: 'owasp-top-10',
            difficulty: 'System Design',
            prompt: 'An attacker supplies http://169.254.169.254/latest/meta-data/ to your server-side URL preview endpoint. What are they attempting?',
            options: ['DOM XSS', 'SSRF to steal cloud instance IAM credentials', 'ARP Spoofing', 'Clickjacking'],
            correctIndex: 1,
            rationale: '169.254.169.254 is the cloud metadata endpoint; block link-local/private ranges after DNS resolution and enforce IMDSv2.',
          },
        ],
        vivaPrompts: [
          {
            id: 'sec-c2-v1',
            question: 'Contrast XSS and CSRF clearly.',
            modelAnswer:
              'XSS runs attacker JavaScript inside the trusted site’s origin in the victim’s browser—allowing full session theft and page manipulation. CSRF never runs code on the target site; it tricks the browser on an external page into sending an authenticated cookie-bearing request.',
            likelyFollowUp: 'Why does an XSS flaw typically bypass CSRF protections too?',
          },
          {
            id: 'sec-c2-v2',
            question: 'Why isn’t CORS a replacement for API authentication?',
            modelAnswer:
              'CORS is a browser-enforced same-origin relaxation header—it only instructs compliant browsers which frontend origins may read responses. Any attacker using curl, Postman, or a Python script ignores CORS completely, so authentication and authorization must always run on the server.',
            likelyFollowUp: 'What triggers a CORS OPTIONS preflight request?',
          },
        ],
      },
      {
        id: 'applied-cryptography',
        number: '03',
        title: 'Applied Cryptography: Hashing, AES-GCM, Asymmetric Keys & PKI',
        estimatedMinutes: 60,
        mentalModel:
          'Use symmetric AEAD (AES-256-GCM) for fast bulk encryption, asymmetric crypto (ECC/RSA) for key exchange and signatures, and slow memory-hard salted hashes (Argon2id) for passwords.',
        interviewerFocus:
          'Encoding vs. hashing vs. encryption, why SHA-256 fails for passwords, digital signatures, Perfect Forward Secrecy, and constant-time MAC verification.',
        diagram: {
          id: 'sec-crypto',
          title: 'Hybrid Cryptography & Digital Signature Flow',
          subtitle: 'Compare RSA vs. modern ECDHE/Ed25519 key efficiency paired with AES-256-GCM.',
          modes: [
            { label: 'RSA Key Exchange', description: 'Larger 2048–4096 bit keys with higher handshake CPU cost.' },
            { label: 'ECDHE + Ed25519', description: 'Compact elliptic curve keys with Perfect Forward Secrecy.' },
          ],
          slider: { label: 'Equivalent RSA key size', unit: 'bits', min: 1024, max: 4096, step: 512, defaultValue: 2048 },
          nodes: [
            { id: 'ca', label: 'Certificate Authority', sublabel: 'Signed X.509 cert', x: 24, y: 120, width: 138, height: 74, kind: 'security' },
            { id: 'kex', label: 'ECDHE Handshake', sublabel: 'Ephemeral key share', x: 196, y: 120, width: 140, height: 74, kind: 'compute' },
            { id: 'aead', label: 'AES-256-GCM', sublabel: 'Encrypt + Auth Tag', x: 370, y: 120, width: 136, height: 74, kind: 'service' },
            { id: 'vault', label: 'KMS / Password Hash', sublabel: 'Argon2id + Salt', x: 536, y: 120, width: 124, height: 74, kind: 'data' },
          ],
          edges: [
            { id: 'c1', from: 'ca', to: 'kex', label: 'Verify identity', activeInSteps: [0, 1] },
            { id: 'c2', from: 'kex', to: 'aead', label: 'Session key', activeInSteps: [1, 2] },
            { id: 'c3', from: 'aead', to: 'vault', label: 'Authenticated data', activeInSteps: [2, 3] },
          ],
          steps: [
            {
              title: '1. Public Key Infrastructure (PKI)',
              summary: 'Server presents an X.509 certificate signed by a trusted CA, binding domain identity to its public key and preventing MITM impersonation.',
              activeNodeIds: ['ca'],
              highlightMetricNote: 'Certificate chains terminate at trusted OS/browser Root CAs.',
            },
            {
              title: '2. Ephemeral Key Agreement (ECDHE)',
              summary: 'Both peers derive a fresh temporary symmetric session key; compromising long-term private keys later cannot decrypt past sessions (Perfect Forward Secrecy).',
              activeNodeIds: ['ca', 'kex'],
              highlightMetricNote: 'Asymmetric operations are 100–1000× slower than symmetric AES.',
            },
            {
              title: '3. Authenticated Encryption (AES-256-GCM)',
              summary: 'Encrypts payload confidentiality and appends an integrity authentication tag simultaneously so tampered ciphertexts reject immediately.',
              activeNodeIds: ['kex', 'aead'],
              highlightMetricNote: 'Never reuse a nonce/IV with the same AES-GCM key.',
            },
            {
              title: '4. Salted Memory-Hard Password Hashing',
              summary: 'Hash passwords one-way with a unique random salt + Argon2id (or bcrypt) to defeat rainbow tables and GPU brute-force cracking.',
              activeNodeIds: ['vault'],
              highlightMetricNote: 'Plain SHA-256 is too fast for passwords—use Argon2id.',
            },
          ],
        },
        concepts: [
          {
            heading: 'Encoding vs. Hashing vs. Encryption',
            body: 'Encoding (Base64) changes representation with zero secrecy. Hashing (SHA-256, Argon2id) is one-way deterministic fingerprinting. Encryption (AES-GCM) is reversible with a key for confidentiality.',
            keyTakeaway: 'Always say passwords are "salted and hashed with Argon2id", never "encrypted".',
          },
          {
            heading: 'Digital Signatures vs. Public-Key Encryption',
            body: 'To encrypt privately to Bob, use Bob’s PUBLIC key. To sign a message proving Alice wrote it, sign the hash with Alice’s PRIVATE key so anyone can verify with Alice’s PUBLIC key.',
            keyTakeaway: 'Signing = sender private key; Encrypting = recipient public key.',
          },
        ],
        comparisonTitle: 'Modern Cryptographic Primitives',
        comparisonHeaders: ['Recommended Modern Standard', 'Deprecated / Avoid', 'Interview Rule'],
        comparisonRows: [
          { dimension: 'Bulk encryption', optionA: 'AES-256-GCM / ChaCha20-Poly1305', optionB: 'DES, 3DES, AES-ECB', interviewRule: 'Always pick AEAD ciphers.' },
          { dimension: 'Password KDF', optionA: 'Argon2id or bcrypt (unique salt)', optionB: 'MD5, SHA-1, plain SHA-256', interviewRule: 'Requires intentionally slow memory-hard hashing.' },
          { dimension: 'Signatures', optionA: 'Ed25519 / ECDSA P-256', optionB: 'RSA-1024 + SHA-1', interviewRule: 'Keep private signing keys inside KMS/HSM.' },
        ],
        codeBlueprint: {
          title: 'Constant-Time HMAC Webhook Verification',
          language: 'typescript',
          snippet: `import crypto from 'node:crypto';

export function verifyHmac(rawBody: Buffer, sigHex: string, secret: string): boolean {
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest();
  const actual = Buffer.from(sigHex, 'hex');
  return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
}`,
          explanation: 'crypto.timingSafeEqual eliminates microsecond timing side-channels that standard === leaks.',
        },
        pitfalls: [
          'Using === to compare cryptographic tokens or HMAC digests.',
          'Using AES-ECB mode, which leaks data patterns across identical plaintext blocks.',
        ],
        quiz: [
          {
            id: 'sec-c3-q1',
            domainSlug: 'cybersecurity',
            chapterId: 'applied-cryptography',
            difficulty: 'Foundational',
            prompt: 'Why is plain SHA-256 insecure for storing user passwords?',
            options: [
              'SHA-256 is reversible with a secret key',
              'SHA-256 runs at billions of hashes/sec on GPUs and lacks built-in salting and memory hardness',
              'SHA-256 outputs vary randomly for identical strings',
              'Databases cannot index 256-bit hashes',
            ],
            correctIndex: 1,
            rationale: 'Passwords need slow, salted, memory-hard KDFs such as Argon2id or bcrypt.',
          },
          {
            id: 'sec-c3-q2',
            domainSlug: 'cybersecurity',
            chapterId: 'applied-cryptography',
            difficulty: 'Foundational',
            prompt: 'Which key does Alice use to create a digital signature proving she authored a document?',
            options: ['Alice’s private key', 'Alice’s public key', 'Bob’s public key', 'A Base64 salt'],
            correctIndex: 0,
            rationale: 'Signing the digest with Alice’s private key lets anyone verify authenticity and integrity using Alice’s public key.',
          },
          {
            id: 'sec-c3-q3',
            domainSlug: 'cybersecurity',
            chapterId: 'applied-cryptography',
            difficulty: 'Applied',
            prompt: 'What does Perfect Forward Secrecy (ECDHE) guarantee?',
            options: [
              'Faster HTTP compression',
              'Compromising a server’s long-term private key later cannot decrypt previously recorded sessions',
              'Elimination of Certificate Authorities',
              'Protection from SQL Injection',
            ],
            correctIndex: 1,
            rationale: 'Ephemeral session keys are generated per connection and discarded immediately afterward.',
          },
          {
            id: 'sec-c3-q4',
            domainSlug: 'cybersecurity',
            chapterId: 'applied-cryptography',
            difficulty: 'Applied',
            prompt: 'Why should HMAC signatures be compared with timingSafeEqual rather than ===?',
            options: [
              '=== fails on hex strings',
              '=== short-circuits on the first mismatched byte, leaking timing side-channel info',
              'timingSafeEqual auto-rotates keys',
              '=== triggers extra memory allocation',
            ],
            correctIndex: 1,
            rationale: 'Constant-time comparison runs identical work regardless of which byte differs.',
          },
        ],
        vivaPrompts: [
          {
            id: 'sec-c3-v1',
            question: 'Why does TLS combine asymmetric AND symmetric encryption?',
            modelAnswer:
              'Asymmetric cryptography solves trust and key agreement over an untrusted network without pre-shared secrets. Once peers derive a session key, they switch to symmetric AES-GCM because symmetric encryption is orders of magnitude faster for bulk payload transfer.',
            likelyFollowUp: 'What breaks if you reuse a nonce in AES-GCM?',
          },
          {
            id: 'sec-c3-v2',
            question: 'What does a cryptographic salt protect against, and does it need to be secret?',
            modelAnswer:
              'A unique random salt per user ensures identical passwords produce completely distinct hashes, defeating precomputed rainbow tables and forcing attackers to crack each account individually. Salts do not need to be secret—they are stored alongside the hash.',
            likelyFollowUp: 'How does a pepper differ from a salt?',
          },
        ],
      },
    ],
  },
];
