import { ChapterDepthPack } from '../core/models';

export const DEPTH_AI_SEC: Record<string, ChapterDepthPack> = {
  'ai-ml/supervised-optimization': {
    plainEnglishGuide: {
      whyItMatters:
        'In almost every ML or Data Science fresher interview, the first 15 minutes test whether you understand how a model actually learns from labeled examples—and how to tell when it is merely memorizing training rows instead of learning real patterns.',
      everydayAnalogyTitle: 'Studying for a Final Exam',
      everydayAnalogy:
        'Imagine preparing for a college exam using past papers. If you barely read the syllabus, you fail both practice papers and the real exam (Underfitting / High Bias). If you memorize every practice question word-for-word without understanding the concepts, you score 100% on practice papers but fail the real exam when wording changes (Overfitting / High Variance). True learning hits the middle sweet spot.',
      glossary: [
        { term: 'Feature (X)', plainMeaning: 'An input column given to the model, such as house square footage, user age, or click count.' },
        { term: 'Label (y)', plainMeaning: 'The true answer you want to predict, like house price (regression) or spam vs. not-spam (classification).' },
        { term: 'Loss Function', plainMeaning: 'A scoreboard measuring how wrong the model predictions are—training tries to push this number down.' },
        { term: 'Gradient Descent', plainMeaning: 'Walking downhill step-by-step on the loss curve by nudging weights slightly in the direction that lowers error.' },
        { term: 'Regularization', plainMeaning: 'A penalty added to the loss that stops weights from growing huge so the model stays simple and generalizes.' },
      ],
    },
    conceptVisual: {
      kind: 'bias-variance',
      title: 'Bias-Variance Curve & Train/Validation Diagnosis Chart',
      caption: 'Watch how training error keeps falling while validation error turns upward once the model starts memorizing noise.',
      keyTakeawayCallout: 'In interviews, ALWAYS ask for both training score and validation score before suggesting a fix—the gap tells you immediately whether you have a Bias or Variance problem.',
    },
    deepConcepts: [
      {
        heading: 'How Gradient Descent Actually Updates Weights (No Mystery Math)',
        body: 'Picture standing blindfolded on a foggy mountain trying to reach the lowest valley (minimum error). You feel the slope under your feet (the gradient) and take one small step downhill. The size of your step is called the learning rate.',
        steps: [
          'Start with random small weights for every feature.',
          'Feed a mini-batch of training rows through the model to get predictions.',
          'Measure the error using a loss function (MSE for numbers, Cross-Entropy for classes).',
          'Compute the slope (derivative) of the loss with respect to each weight.',
          'Subtract learning_rate × slope from each weight and repeat for multiple epochs until validation loss stops improving.',
        ],
        realWorldExample: 'If your learning rate is 0.5 (too huge), you jump right over the valley onto the opposite peak and loss shoots to infinity. If it is 0.000001 (too tiny), training takes 10 hours and gets stuck.',
        keyTakeaway: 'Adam is the default optimizer for neural nets because it automatically adapts the step size per weight using momentum.',
      },
      {
        heading: 'Linear vs. Logistic Regression vs. Decision Trees — Which One to Pick?',
        body: 'Freshers often jump straight to Deep Learning when a simpler model is faster, cheaper, and easier to explain. Interviewers love candidates who know which algorithm matches which kind of data.',
        steps: [
          'Linear Regression predicts continuous numbers (salary, house price) using a weighted sum of features.',
          'Logistic Regression is actually for classification (yes/no probability between 0 and 1 via the Sigmoid curve), NOT regression.',
          'Decision Trees split data using if/else threshold rules—they handle non-linear patterns automatically and do NOT require feature scaling.',
          'Random Forest averages hundreds of independent deep trees (reduces overfitting); XGBoost builds shallow trees one-by-one to fix prior mistakes (wins on tabular datasets).',
        ],
        realWorldExample: 'For predicting bank loan default from a 30-column SQL table, start with Logistic Regression as a simple interpretable baseline, then try LightGBM or XGBoost for top accuracy.',
        keyTakeaway: 'Never confuse Logistic Regression with a regression model—it outputs a probability between 0 and 1 for classification.',
      },
      {
        heading: 'Data Leakage & K-Fold Cross-Validation Explained Simply',
        body: 'Data leakage happens when clues from the future or the test set accidentally sneak into training. Your model looks like a genius in your notebook (99% accuracy) and crashes horribly in production.',
        steps: [
          'Always split your dataset into Train and Test FIRST before touching missing values, scaling, or target encoding.',
          'Never compute the mean or standard deviation on the whole dataset—fit your scaler on Train only, then call .transform() on Test.',
          'For time-series data (stock prices, sales forecasts), NEVER shuffle randomly—train on past months and validate on future months.',
          'Use 5-fold Stratified Cross-Validation on small datasets so every class ratio stays balanced across folds.',
        ],
        realWorldExample: 'Including a column called "loan_collection_agency_assigned" to predict if a new applicant will default leaks future information that you will not have on application day.',
        keyTakeaway: 'Wrap all preprocessing inside a Scikit-Learn Pipeline so cross-validation never leaks validation statistics into training.',
      },
    ],
    workedExample: {
      title: 'Diagnosing a Real Interview Overfitting Scenario',
      scenario: 'An interviewer tells you: "Our fresher trained a Random Forest on 20,000 customer rows to predict churn. Training accuracy is 99.6%, validation accuracy is 72.1%, and inference is slow. Walk me through how you fix it."',
      steps: [
        { stepTitle: 'Step 1: Name the exact problem', detail: 'Point out the 27.5% gap between train (99.6%) and validation (72.1%). This is classic High Variance (overfitting)—the trees grew so deep they memorized individual customers.' },
        { stepTitle: 'Step 2: Check for data leakage & class imbalance', detail: 'Ask if churn is rare (e.g., 5% churn) because accuracy can be misleading; switch primary metric to PR-AUC / F1 and verify train/test split happened before scaling/imputation.' },
        { stepTitle: 'Step 3: Regularize the trees', detail: 'Cap max_depth (e.g., 6–10), raise min_samples_leaf (e.g., 20–50), and lower max_features per split so trees cannot memorize single noisy rows.' },
        { stepTitle: 'Step 4: Improve speed & accuracy', detail: 'Prune redundant correlated features via feature importance, or switch to LightGBM/XGBoost with early stopping on validation loss.' },
      ],
      finalAnswer: 'Identify high variance from the train/val gap, verify leak-free splits and imbalance metrics, constrain tree depth/leaf size, and validate improvements with 5-fold Stratified CV.',
    },
    extraPitfalls: [
      'Saying "Logistic Regression is used for continuous regression problems" (it is strictly a classification algorithm outputting probabilities).',
      'Applying random K-Fold cross-validation to time-series data, which lets the model peek at tomorrow to predict yesterday.',
    ],
    extraQuiz: [
      {
        id: 'ai-c1-q5',
        domainSlug: 'ai-ml',
        chapterId: 'supervised-optimization',
        difficulty: 'Foundational',
        prompt: 'Why is Logistic Regression called "regression" even though it is used for binary classification?',
        options: [
          'It can only predict house prices and salaries',
          'It computes a linear regression score (log-odds) internally and passes it through a Sigmoid function to output a 0–1 probability',
          'It uses Decision Trees underneath',
          'It requires no loss function during training',
        ],
        correctIndex: 1,
        rationale: 'Logistic Regression models the log-odds linearly and squashes the result via Sigmoid into a class probability between 0 and 1.',
      },
      {
        id: 'ai-c1-q6',
        domainSlug: 'ai-ml',
        chapterId: 'supervised-optimization',
        difficulty: 'Foundational',
        prompt: 'Which model family does NOT require StandardScaler or MinMaxScaler to perform well?',
        options: [
          'k-Nearest Neighbors (k-NN)',
          'Support Vector Machine with RBF kernel',
          'Decision Trees, Random Forests, and XGBoost',
          'Multi-Layer Perceptron (Neural Network)',
        ],
        correctIndex: 2,
        rationale: 'Tree models split on feature thresholds (x > 50), so multiplying a column by 1,000 leaves the exact same split order; distance and gradient models depend heavily on scale.',
      },
      {
        id: 'ai-c1-q7',
        domainSlug: 'ai-ml',
        chapterId: 'supervised-optimization',
        difficulty: 'Applied',
        prompt: 'You are predicting next week retail sales using 2 years of daily history. How should you validate your model?',
        options: [
          'Randomly shuffle all rows and use 80/20 split',
          'Use time-based (walk-forward) splits where training dates strictly precede validation dates',
          'Train on 2025 and test on 2024',
          'Duplicate the validation rows inside training for higher stability',
        ],
        correctIndex: 1,
        rationale: 'Random shuffling leaks future trends and seasonality into past training windows; always validate chronologically on time series.',
      },
    ],
    extraViva: [
      {
        id: 'ai-c1-v3',
        question: 'What is the difference between Bagging (Random Forest) and Boosting (XGBoost) in simple terms?',
        modelAnswer:
          'Bagging trains many deep trees in parallel on random subsets of data and averages their votes—like asking 100 independent doctors and taking the majority opinion, which cuts variance. Boosting trains shallow trees one after another where each new tree focuses specifically on the mistakes the previous trees got wrong, which cuts bias.',
        likelyFollowUp: 'Which one is more prone to overfitting if you add too many trees without tuning?',
      },
      {
        id: 'ai-c1-v4',
        question: 'Why do we need feature scaling for Gradient Descent and k-NN?',
        modelAnswer:
          'If salary ranges from 0 to 100,000 while age ranges from 0 to 80, k-NN distances get totally dominated by salary, and Gradient Descent sees a long narrow canyon where updates zigzag back and forth slowly. Scaling both to mean 0 and standard deviation 1 makes distances fair and lets Gradient Descent march straight to the minimum.',
        likelyFollowUp: 'What is the difference between Standardization (StandardScaler) and Normalization (MinMaxScaler)?',
      },
      {
        id: 'ai-c1-v5',
        question: 'What is Early Stopping and why is it considered a form of regularization?',
        modelAnswer:
          'During iterative training, we check validation loss after every epoch. Once validation loss stops improving for N epochs—even if training loss keeps dropping—we stop training and keep the best checkpoint. That stops the weights from growing complex enough to memorize noise.',
        likelyFollowUp: 'Why must you still keep a separate final test set untouched even if you use Early Stopping?',
      },
    ],
    flashcards: [
      { id: 'ai-c1-f1', front: 'Train 62%, Val 61% — Bias or Variance?', back: 'High Bias (Underfitting). The model is too simple to even learn the training data.', interviewTip: 'Fix with richer features, less regularization, or a higher-capacity model.' },
      { id: 'ai-c1-f2', front: 'Train 99%, Val 71% — Bias or Variance?', back: 'High Variance (Overfitting). The model memorized noise in training rows.', interviewTip: 'Fix with more data, stronger L1/L2 regularization, dropout, or lower tree depth.' },
      { id: 'ai-c1-f3', front: 'L1 (Lasso) vs. L2 (Ridge) main difference?', back: 'L1 creates exact ZERO weights (feature selection); L2 shrinks all weights smoothly near zero.', interviewTip: 'Combine both with ElasticNet when features are strongly correlated.' },
      { id: 'ai-c1-f4', front: 'Why fit StandardScaler ONLY on X_train?', back: 'Computing mean/std on the full dataset leaks test-set distribution into training, inflating validation scores falsely.', interviewTip: 'Always put scalers inside a Scikit-Learn Pipeline.' },
      { id: 'ai-c1-f5', front: 'Why does Cross-Entropy beat MSE for classification?', back: 'MSE produces flat gradients when Sigmoid is confident and wrong; Cross-Entropy gives a strong steep gradient to fix confident mistakes quickly.', interviewTip: 'Mention log-loss penalizes confident wrong predictions exponentially.' },
    ],
  },

  'ai-ml/neural-transformers': {
    plainEnglishGuide: {
      whyItMatters:
        'Almost every modern AI role—from entry-level ML Engineer to Software Engineer building LLM features—asks how Neural Networks learn via backpropagation, why Transformers replaced RNNs, and how RAG works in production.',
      everydayAnalogyTitle: 'Reading a Paragraph All at Once vs. Through a Keyhole',
      everydayAnalogy:
        'An older RNN reads a sentence one word at a time through a tiny keyhole, trying to remember word #1 by the time it reaches word #500. A Transformer lays the entire page open on a desk and draws highlighter lines connecting every word directly to the other words that clarify its meaning (Self-Attention).',
      glossary: [
        { term: 'Activation Function (ReLU)', plainMeaning: 'A simple non-linear rule (keep positive numbers, turn negatives to 0) so stacked neural layers can learn curves instead of just straight lines.' },
        { term: 'Backpropagation', plainMeaning: 'Using the calculus Chain Rule backwards from the final error to figure out how much each neuron weight was to blame.' },
        { term: 'Token & Embedding', plainMeaning: 'Breaking text into subword pieces (tokens) and turning each piece into a list of numbers (vector) where similar meanings sit close together.' },
        { term: 'Self-Attention (Q, K, V)', plainMeaning: 'Each token asks a Query (Q) against every token Key (K) to decide how much of each token Value (V) to blend into its meaning.' },
        { term: 'RAG (Retrieval-Augmented Generation)', plainMeaning: 'Searching your company documents first and pasting the relevant paragraphs into the LLM prompt so it answers accurately with citations.' },
      ],
    },
    conceptVisual: {
      kind: 'attention-matrix',
      title: 'Self-Attention Weighting Visual — Resolving Context Across Distant Words',
      caption: 'See how the word "IT" dynamically places 68% of its attention weight on "animal" and 21% on "tired" to build a context-aware vector.',
      keyTakeawayCallout: 'Think of Q/K/V like a library search: Query is your search string, Key is every book title, and Value is the content inside the best-matching books.',
    },
    deepConcepts: [
      {
        heading: 'How a Neural Network Actually Learns (Forward Pass → Loss → Backprop)',
        body: 'At its core, a neural network is just stacked matrix multiplications followed by simple non-linear switches (like ReLU or GELU). Without non-linear activation functions, 100 stacked layers collapse mathematically into a single linear equation!',
        steps: [
          'Forward pass: multiply input vector by layer weights, add bias, and pass through ReLU/GELU to produce hidden activations.',
          'Compute the prediction error at the output layer (e.g., Cross-Entropy predicting the next word).',
          'Backpropagation walks backward layer-by-layer applying the Chain Rule to compute each weight gradient.',
          'If gradients shrink toward zero in early layers (vanishing gradients), add ReLU, Residual Skip Connections (y = F(x) + x), and LayerNorm so signals flow cleanly even across 100+ layers.',
        ],
        realWorldExample: 'Think of Residual Skip Connections like an express highway lane running alongside local streets—even if a layer learns almost nothing, the original signal and gradient still travel safely end-to-end.',
        keyTakeaway: 'Know the 3 modern fixes for vanishing gradients: ReLU/GELU activations, Residual Connections, and LayerNorm/BatchNorm.',
      },
      {
        heading: 'Embeddings, Vector Databases & How RAG Actually Works End-to-End',
        body: 'LLMs freeze their knowledge on the day pretraining finishes and cannot magically read your private company PDFs or today’s database rows. RAG solves this cleanly without retraining weights.',
        steps: [
          'Offline Ingestion: split PDFs/docs into 300–500 token overlapping chunks so paragraphs stay intact.',
          'Convert each chunk into an embedding vector using an embedding model and store it in a vector index (pgvector, Pinecone, FAISS) alongside BM25 keyword search.',
          'Online Query: convert the user question into a vector and retrieve the top 5–10 most relevant chunks using Hybrid Search + optional Reranker.',
          'Inject those chunks into the system prompt and instruct the LLM to answer strictly from the provided context and cite sources.',
        ],
        realWorldExample: 'An HR helpdesk bot using RAG instantly reflects a new leave policy uploaded 5 minutes ago—no GPU fine-tuning required and far fewer hallucinations.',
        keyTakeaway: 'Use RAG for fresh or private facts; use Fine-Tuning (LoRA) to teach a specific tone, JSON structure, or specialized task style.',
      },
      {
        heading: 'Understanding LLM Decoding: Temperature, Top-P & KV Cache',
        body: 'During chat generation, an LLM generates ONE token at a time by predicting a probability distribution over the entire vocabulary (e.g., 100,000 subwords).',
        steps: [
          'Temperature controls randomness: 0.0 picks the highest-probability token deterministically (great for SQL/JSON/code); 0.8 flattens probabilities for creative writing.',
          'Top-P (Nucleus Sampling) keeps only the smallest set of top tokens whose probabilities sum to P (e.g., 0.9), cutting off bizarre low-probability tail words.',
          'Without a KV Cache, generating token #500 would recompute Key and Value vectors for tokens 1..499 all over again. Caching K and V in GPU VRAM turns decoding from O(N³) work into fast O(N) per step.',
        ],
        realWorldExample: 'When extracting structured invoice fields from text, set temperature = 0 so the model produces consistent JSON every single time instead of improvising.',
        keyTakeaway: 'KV caching trades GPU VRAM for dramatically faster token-by-token generation—which is why Grouped-Query Attention (GQA) is used in modern LLMs to shrink KV cache size.',
      },
    ],
    workedExample: {
      title: 'Choosing RAG vs. Fine-Tuning in a Fresher AI System Design Round',
      scenario: 'Interviewer asks: "We want an AI assistant for our e-commerce support team that answers customer questions about live order policies and outputs strict JSON tickets. Should we fine-tune Llama-3 or use RAG?"',
      steps: [
        { stepTitle: 'Step 1: Separate Knowledge vs. Behavior', detail: 'Explain clearly that live policies change weekly (knowledge problem → RAG), whereas outputting strict JSON ticket schemas is a formatting problem (prompting/structured outputs, or light LoRA fine-tuning if needed).' },
        { stepTitle: 'Step 2: Design the RAG pipeline simply', detail: 'Chunk policy docs by section heading, index with Hybrid Search (keyword BM25 + dense embeddings), retrieve top 5 chunks, and enforce strict JSON schema generation at temperature 0.' },
        { stepTitle: 'Step 3: Explain how you evaluate quality', detail: 'Measure Retrieval Recall@5 (did we fetch the right policy?) separately from Generation Faithfulness (did the LLM stick to the fetched text without hallucinating?).' },
      ],
      finalAnswer: 'Start with Hybrid RAG + structured JSON decoding at temperature 0 for instant accuracy and zero retraining cost; add lightweight LoRA fine-tuning only if domain tone or latency demands a smaller specialized model.',
    },
    extraPitfalls: [
      'Saying "We should fine-tune an LLM every time a company document changes"—fine-tuning is expensive and does not reliably inject fresh facts like RAG does.',
      'Forgetting why non-linear activations (ReLU/GELU) are mandatory—without them, a 50-layer neural network is mathematically identical to 1 single linear layer.',
    ],
    extraQuiz: [
      {
        id: 'ai-c2-q5',
        domainSlug: 'ai-ml',
        chapterId: 'neural-transformers',
        difficulty: 'Foundational',
        prompt: 'What happens if you remove all non-linear activation functions (like ReLU or GELU) from a 10-layer neural network?',
        options: [
          'It trains 10× more accurately on images',
          'All 10 linear matrix multiplications collapse mathematically into a single linear transformation',
          'Backpropagation stops working completely',
          'It automatically becomes a Transformer',
        ],
        correctIndex: 1,
        rationale: 'A linear function of a linear function is still just a straight line; non-linear activations allow neural networks to approximate curved complex boundaries.',
      },
      {
        id: 'ai-c2-q6',
        domainSlug: 'ai-ml',
        chapterId: 'neural-transformers',
        difficulty: 'Applied',
        prompt: 'Why do Transformers need Positional Encodings (such as Sinusoidal or RoPE)?',
        options: [
          'To compress image pixels into text',
          'Because pure Self-Attention treats input tokens as an unordered set and has no built-in sense of word order',
          'To replace the Softmax layer',
          'To stop GPU memory overflow',
        ],
        correctIndex: 1,
        rationale: 'Without positional information, "Dog bites man" and "Man bites dog" would produce identical attention outputs.',
      },
      {
        id: 'ai-c2-q7',
        domainSlug: 'ai-ml',
        chapterId: 'neural-transformers',
        difficulty: 'Applied',
        prompt: 'You are building an LLM pipeline that outputs strict JSON for a backend API. What Temperature setting should you choose?',
        options: [
          'Temperature = 1.5 for maximum diversity',
          'Temperature = 0.0 (or near 0) for deterministic, reliable token selection',
          'Temperature = -1.0',
          'Temperature has no effect on output tokens',
        ],
        correctIndex: 1,
        rationale: 'Low or zero temperature sharpens the probability distribution so the model consistently chooses the highest-probability valid JSON tokens.',
      },
    ],
    extraViva: [
      {
        id: 'ai-c2-v3',
        question: 'Explain Q, K, and V in Self-Attention using a simple everyday analogy.',
        modelAnswer:
          'Imagine searching YouTube. Your typed search box text is the Query (Q). Each video’s title and tags are the Keys (K). You match your Query against every Key to get similarity scores, turn them into percentages via Softmax, and blend the actual video contents—the Values (V)—weighted by how relevant each video matched.',
        likelyFollowUp: 'Why do we use Multi-Head Attention instead of just one single attention head?',
      },
      {
        id: 'ai-c2-v4',
        question: 'What is the vanishing gradient problem and how do modern architectures solve it?',
        modelAnswer:
          'In deep networks using Sigmoid or Tanh activations, derivatives are smaller than 1. Multiplying 20 small fractions during backpropagation shrinks the gradient near zero, so early layers stop learning. We fix this using ReLU/GELU activations, Residual Skip Connections that carry gradients directly backward, and Layer/Batch Normalization.',
        likelyFollowUp: 'What is the opposite problem—exploding gradients—and how do you fix it?',
      },
      {
        id: 'ai-c2-v5',
        question: 'What is LoRA (Low-Rank Adaptation) in simple terms?',
        modelAnswer:
          'Instead of updating all 8 billion weights of an LLM during fine-tuning—which needs massive GPU memory—LoRA freezes the original weights and attaches two tiny trainable adapter matrices side-by-side. You train less than 1% of parameters, cutting VRAM dramatically while keeping base knowledge intact.',
        likelyFollowUp: 'Can LoRA weights be merged back into the base weights so inference has zero extra latency?',
      },
    ],
    flashcards: [
      { id: 'ai-c2-f1', front: 'Why divide QKᵀ by √d_k before Softmax?', back: 'Prevents large dot products from pushing Softmax into flat saturated regions with near-zero gradients.', interviewTip: 'Variance of d_k summed products is d_k, so dividing by √d_k restores variance = 1.' },
      { id: 'ai-c2-f2', front: 'Why LayerNorm instead of BatchNorm in Transformers?', back: 'Text sentences have different lengths and small batch sizes; LayerNorm normalizes across features of each single token independently.', interviewTip: 'BatchNorm works well on fixed-size CNN images, not variable-length text.' },
      { id: 'ai-c2-f3', front: 'What does Residual Connection y = F(x) + x do?', back: 'Gives gradients an unobstructed highway straight to early layers during backpropagation.', interviewTip: 'Essential for training networks deeper than ~15 layers.' },
      { id: 'ai-c2-f4', front: 'RAG vs. Fine-Tuning rule of thumb?', back: 'RAG = fresh/private facts with citations. Fine-Tuning = specialized style, format, or domain skill.', interviewTip: 'In real systems, teams often combine RAG + a small fine-tuned model.' },
      { id: 'ai-c2-f5', front: 'What does the KV Cache store during LLM chat?', back: 'Previously computed Key and Value tensors for past tokens so each new generated token avoids recomputing the entire prompt.', interviewTip: 'Main bottleneck for long-context GPU VRAM usage.' },
    ],
  },

  'ai-ml/evaluation-mlops': {
    plainEnglishGuide: {
      whyItMatters:
        'Companies hire freshers who think beyond Jupyter notebooks. Knowing how to pick the right metric (Precision vs. Recall vs. PR-AUC) and how models degrade after launch separates top candidates from average ones.',
      everydayAnalogyTitle: 'Smoke Alarm vs. Spam Filter',
      everydayAnalogy:
        'Think of a fire smoke alarm: missing a real fire (False Negative) is catastrophic, so you want ultra-high Recall even if burnt toast causes an occasional false alarm. Now think of a spam filter: hiding a real job offer email in Spam (False Positive) is terrible, so you demand ultra-high Precision!',
      glossary: [
        { term: 'Precision', plainMeaning: 'Of all items the model flagged as positive, what percentage were ACTUALLY positive? (Focuses on avoiding false alarms.)' },
        { term: 'Recall', plainMeaning: 'Of all true positives in the world, what percentage did our model successfully catch? (Focuses on not missing real cases.)' },
        { term: 'F1 Score', plainMeaning: 'The harmonic mean of Precision and Recall—only high when BOTH Precision and Recall are strong.' },
        { term: 'Decision Threshold', plainMeaning: 'The probability cutoff (default 0.50) where you turn a probability like 0.63 into a Yes/No action.' },
        { term: 'Data Drift', plainMeaning: 'When real-world incoming user inputs gradually change after deployment (e.g., holiday shopping or inflation), causing model accuracy to silently drop.' },
      ],
    },
    conceptVisual: {
      kind: 'confusion-matrix',
      title: 'Visual Confusion Matrix & Precision/Recall Calculator',
      caption: 'See exactly why a dummy classifier gets 95% accuracy on imbalanced fraud data while Precision and Recall reveal the real business trade-off.',
      keyTakeawayCallout: 'Never memorize Precision and Recall blindly—remember: Precision = "How clean are my alarms?" and Recall = "How many real culprits did I catch?"',
    },
    deepConcepts: [
      {
        heading: 'The Accuracy Paradox — Why 99% Accuracy Can Mean a Completely Useless Model',
        body: 'Suppose 99 out of 100 credit card transactions are legitimate and only 1 is fraud. A lazy program that simply returns "NOT FRAUD" for every single card achieves 99% accuracy—while catching ZERO criminals!',
        steps: [
          'Always check class balance first before picking an evaluation metric.',
          'Build a 2×2 Confusion Matrix (TP, FP, FN, TN) and attach real dollar or human cost to False Positives vs. False Negatives.',
          'If missing a positive is dangerous (cancer screening, fraud, intrusion detection), optimize Recall at an acceptable Precision floor.',
          'If false alarms hurt user trust (spam filter, kids YouTube recommendations, auto-banning accounts), optimize Precision first.',
        ],
        realWorldExample: 'In medical cancer screening, doctors set a lower threshold (say 0.25 instead of 0.50) to maximize Recall so no patient is missed—any false positives get cleared by a cheap follow-up lab test.',
        keyTakeaway: 'State the business cost of FP vs. FN out loud in interviews—it instantly signals senior-level engineering maturity.',
      },
      {
        heading: 'How to Handle Imbalanced Datasets Without Ruining Probabilities',
        body: 'Freshers often blindly apply SMOTE (generating fake minority rows) before splitting data—which leaks synthetic copies into the validation set and destroys probability calibration.',
        steps: [
          'First, keep the real test set completely untouched so your evaluation mirrors production reality.',
          'Try class_weight="balanced" (cost-sensitive learning) or focal loss—this penalizes missing the rare class harder without inventing fake rows.',
          'Tune the probability decision threshold on a validation set instead of leaving it stuck at 0.50.',
          'If you do use oversampling/SMOTE, apply it strictly inside each training fold only—never on validation or test.',
        ],
        realWorldExample: 'A fraud team shifted their Logistic Regression threshold from 0.50 down to 0.18 using the Precision-Recall curve, jumping fraud Recall from 54% to 86% without changing a single line of model architecture.',
        keyTakeaway: 'Tuning the decision threshold and using class weights usually beats synthetic oversampling in production.',
      },
      {
        heading: 'Production MLOps Lifecycle: Shadow Mode, Canary, & Drift Monitoring',
        body: 'Deploying an ML model is only day one. Real users behave differently from historical CSV files, and silent pipeline bugs (like a column unit changing from dollars to cents) break predictions without throwing HTTP 500 errors.',
        steps: [
          'Version three artifacts together: Code + Model Weights + Training Dataset snapshot (MLflow / DVC).',
          'Launch in Shadow Mode first: route live traffic to the new model silently and log its predictions without showing them to users.',
          'Roll out via an A/B Test (e.g., 5% → 50%) measuring real business KPIs (revenue, clicks, chargebacks), not just offline F1.',
          'Monitor input feature distributions (PSI / KL-Divergence) daily so you catch Data Drift weeks before delayed labels arrive.',
        ],
        realWorldExample: 'When a marketing campaign suddenly brought mobile users from a new country, input drift alerts fired within 6 hours—allowing the team to retrain before conversion rate collapsed.',
        keyTakeaway: 'Offline validation metrics prove a model is safe to test; online A/B tests prove it actually helps users.',
      },
    ],
    workedExample: {
      title: 'Computing Precision, Recall & F1 Live on a Whiteboard',
      scenario: 'Interviewer draws: "Out of 500 emails, 50 are real spam. Your filter marks 40 emails as spam, and 30 of those 40 really are spam. Compute Precision, Recall, and Accuracy."',
      steps: [
        { stepTitle: 'Step 1: Fill the 4 Confusion Matrix boxes', detail: 'TP = 30 (correctly caught spam). FP = 40 − 30 = 10 (good emails wrongly sent to spam!). FN = 50 − 30 = 20 (spam that slipped into inbox). TN = 450 − 10 = 440.' },
        { stepTitle: 'Step 2: Calculate Precision', detail: 'Precision = TP / (TP + FP) = 30 / 40 = 75%. Meaning 1 in 4 emails put in the spam folder was actually a legitimate email—too risky for users!' },
        { stepTitle: 'Step 3: Calculate Recall', detail: 'Recall = TP / (TP + FN) = 30 / 50 = 60%. We caught 60% of total spam.' },
        { stepTitle: 'Step 4: Recommend the business fix', detail: 'Because 10 lost legitimate emails hurts users badly, raise the classification threshold (e.g., from 0.50 to 0.80) to push Precision above 98%.' },
      ],
      finalAnswer: 'Precision = 75%, Recall = 60%, Accuracy = 470/500 = 94%—and raise the threshold because spam filtering prioritizes ultra-high Precision.',
    },
    extraPitfalls: [
      'Applying SMOTE oversampling to the entire dataset before train/test split—this causes massive data leakage and fake 99% scores.',
      'Assuming a 0.50 classification threshold is mandatory—threshold tuning is free and directly aligns models with business costs.',
    ],
    extraQuiz: [
      {
        id: 'ai-c3-q5',
        domainSlug: 'ai-ml',
        chapterId: 'evaluation-mlops',
        difficulty: 'Foundational',
        prompt: 'Why does F1-Score use the Harmonic Mean instead of a simple Arithmetic Average of Precision and Recall?',
        options: [
          'Because Harmonic Mean is faster to compute on GPUs',
          'Because Harmonic Mean heavily penalizes extreme imbalance — a model with 100% Recall and 1% Precision gets F1 ≈ 2%, not 50.5%',
          'Because Arithmetic Average cannot exceed 0.5',
          'Because F1-Score only works for regression models',
        ],
        correctIndex: 1,
        rationale: 'A naive model predicting "positive" for every row gets 100% Recall and ~1% Precision; Harmonic Mean exposes this failure immediately instead of averaging to ~50%.',
      },
      {
        id: 'ai-c3-q6',
        domainSlug: 'ai-ml',
        chapterId: 'evaluation-mlops',
        difficulty: 'Applied',
        prompt: 'What is the difference between Data Drift (Covariate Shift) and Concept Drift in production ML?',
        options: [
          'Data Drift means server RAM leaked; Concept Drift means GPU ran hot',
          'Data Drift means input feature distributions P(X) shifted over time; Concept Drift means the real-world relationship P(Y|X) between inputs and labels changed',
          'They are identical terms for training loss',
          'Concept Drift only occurs before deployment',
        ],
        correctIndex: 1,
        rationale: 'Example: a new demographic joining your app is Data Drift; fraudsters inventing a brand-new scam pattern that changes what counts as fraud is Concept Drift.',
      },
      {
        id: 'ai-c3-q7',
        domainSlug: 'ai-ml',
        chapterId: 'evaluation-mlops',
        difficulty: 'System Design',
        prompt: 'On a 99.6% non-fraud / 0.4% fraud dataset, why do ML engineers prefer Precision-Recall AUC (PR-AUC) over ROC-AUC?',
        options: [
          'ROC-AUC ignores True Positives completely',
          'ROC-AUC’s False Positive Rate divides by huge True Negatives, making weak fraud models still look artificially high (~0.95), whereas PR-AUC focuses directly on minority-class performance',
          'PR-AUC requires zero labeled test data',
          'ROC-AUC cannot be computed for binary classifiers',
        ],
        correctIndex: 1,
        rationale: 'When 99.6% of rows are negative, thousands of false alarms barely move the False Positive Rate on a ROC curve, hiding poor precision until you inspect PR-AUC.',
      },
    ],
    extraViva: [
      {
        id: 'ai-c3-v3',
        question: 'Explain the difference between Data Drift and Concept Drift with a simple example.',
        modelAnswer:
          'Data Drift means the incoming input features changed—for example, a shopping app suddenly gets mostly mobile visitors instead of desktop users. Concept Drift means the relationship between inputs and the right answer changed—like during a pandemic when people with the exact same income suddenly bought masks and groceries instead of travel tickets.',
        likelyFollowUp: 'How do you detect Data Drift early if real ground-truth labels take 30 days to arrive?',
      },
      {
        id: 'ai-c3-v4',
        question: 'When should you use F1 Score vs. Precision/Recall separately?',
        modelAnswer:
          'F1 is the harmonic mean of Precision and Recall, which is great when you want a single summary number that punishes extreme imbalance (for instance, 100% Recall with 1% Precision gives an F1 of just 2%). However, when False Positives and False Negatives have very different costs, track Precision and Recall separately or use F-beta.',
        likelyFollowUp: 'Why does F1 use the harmonic mean instead of a normal average?',
      },
      {
        id: 'ai-c3-v5',
        question: 'What is Training-Serving Skew and how do Feature Stores prevent it?',
        modelAnswer:
          'Training-serving skew happens when a feature is calculated one way offline in Python/SQL during training and a slightly different way in Java/Node during live API serving—say using a 7-day rolling average vs. calendar week. A Feature Store computes and shares the exact same feature definitions across offline training and online low-latency serving.',
        likelyFollowUp: 'How can you catch feature skew during unit/integration tests?',
      },
    ],
    flashcards: [
      { id: 'ai-c3-f1', front: 'Formula for Precision?', back: 'TP / (TP + FP) — "When I say YES, how often am I right?"', interviewTip: 'Critical for spam filters and auto-moderation.' },
      { id: 'ai-c3-f2', front: 'Formula for Recall?', back: 'TP / (TP + FN) — "Of all true YES cases, how many did I find?"', interviewTip: 'Critical for fraud, security alerts, and disease screening.' },
      { id: 'ai-c3-f3', front: 'Why PR-AUC over ROC-AUC for 0.1% fraud?', back: 'ROC-AUC looks artificially high (~0.98) due to huge True Negatives; PR-AUC focuses squarely on the rare fraud class.', interviewTip: 'Huge green flag in ML interviews.' },
      { id: 'ai-c3-f4', front: 'Data Drift vs. Concept Drift?', back: 'Data Drift = input X distribution shifts. Concept Drift = meaning P(Y|X) shifts.', interviewTip: 'Monitor input stats daily using PSI or KS tests.' },
      { id: 'ai-c3-f5', front: 'What is Shadow Deployment?', back: 'Mirroring live requests to a new model in the background without returning its output to users.', interviewTip: 'Zero-risk check for latency and schema crashes.' },
    ],
  },

  'cybersecurity/iam-oauth-jwt': {
    plainEnglishGuide: {
      whyItMatters:
        'Authentication and Authorization are asked in almost EVERY Backend, Full Stack, and Cybersecurity fresher interview. If you can clearly explain AuthN vs. AuthZ, Sessions vs. JWT, and OAuth2 + PKCE in plain English, you will outshine 90% of candidates.',
      everydayAnalogyTitle: 'Airport Boarding Pass & Hotel Keycard',
      everydayAnalogy:
        'Showing your passport at the airport proves WHO you are (Authentication / AuthN). Your boarding pass proving you are allowed into Seat 12A—not the cockpit—is WHAT you are allowed to do (Authorization / AuthZ). OAuth2 is like a hotel valet key: it lets the valet park your car without giving them the key to your trunk or your house!',
      glossary: [
        { term: 'Authentication (AuthN)', plainMeaning: 'Verifying identity ("Who are you?") via password, passkey, MFA, or SSO.' },
        { term: 'Authorization (AuthZ)', plainMeaning: 'Checking permissions ("Are you allowed to delete this invoice?") via RBAC or ABAC.' },
        { term: 'JWT (JSON Web Token)', plainMeaning: 'A signed digital ID card containing Header, Payload claims, and a cryptographic Signature.' },
        { term: 'OAuth 2.0 & OIDC', plainMeaning: 'OAuth 2.0 delegates access permissions (scopes); OpenID Connect (OIDC) sits on top to prove user identity via an ID Token.' },
        { term: 'HttpOnly Cookie', plainMeaning: 'A browser cookie that JavaScript (document.cookie) CANNOT read—protecting tokens from XSS theft.' },
      ],
    },
    conceptVisual: {
      kind: 'jwt-anatomy',
      title: 'Inside a Signed JWT — Why Base64Url Is Readable, Not Encrypted',
      caption: 'Understand the 3 dot-separated segments of a JWT and why tampering with the payload breaks signature verification immediately.',
      keyTakeawayCallout: 'Classic fresher trap: Anyone can decode a JWT payload in 1 second on jwt.io! Signatures prevent TAMPERING, not reading—never put secrets inside a JWT.',
    },
    deepConcepts: [
      {
        heading: 'How Stateful Sessions vs. Stateless JWTs Actually Work',
        body: 'After you type your email and password, HTTP itself is stateless—it forgets who you are on the very next click. Web apps solve this in two main ways.',
        steps: [
          'Stateful Session: The server generates a random opaque ID (like sess_9f81a), saves user data in Redis, and sends that ID in an HttpOnly cookie. On every click, the server looks up Redis. Logging out is instant—just delete the Redis key!',
          'Stateless JWT: The server signs a JSON payload containing user_id, role, and expiry (exp) using a private key. Any microservice verifies the signature mathematically using the public key without calling a central database.',
          'The Hybrid Production Pattern: Use a short-lived JWT Access Token (5–15 min) for fast API calls paired with a long-lived opaque Refresh Token stored in Redis + HttpOnly cookie so you can still revoke compromised users!',
        ],
        realWorldExample: 'If an employee is fired at 2:00 PM, a 30-day stateless JWT would let them keep calling APIs for a month! A 10-minute Access Token + revoked Redis Refresh Token locks them out quickly.',
        keyTakeaway: 'Never claim JWTs are "always better than sessions"—know the revocation trade-off and the short-access + refresh-token hybrid.',
      },
      {
        heading: 'OAuth 2.0 Authorization Code + PKCE Walked Through Step-by-Step',
        body: 'Have you ever clicked "Sign in with Google" on a job portal? You never typed your Google password into that portal! That is OAuth 2.0 Authorization Code flow with PKCE.',
        steps: [
          'Step 1: Your browser creates a secret random string (code_verifier) and hashes it into a code_challenge.',
          'Step 2: Browser redirects to Google with code_challenge; you log in directly on Google and click Allow.',
          'Step 3: Google redirects back to the portal with a short-lived one-time Authorization Code (not the token yet!).',
          'Step 4: The app sends the Authorization Code + original code_verifier directly to Google’s token endpoint.',
          'Step 5: Google hashes the verifier, checks it matches the original challenge, and returns the real Access + ID Tokens.',
        ],
        realWorldExample: 'Even if malware intercepts the temporary Authorization Code from the browser URL bar, it cannot exchange it for tokens because it does not possess the secret code_verifier.',
        keyTakeaway: 'PKCE is now mandatory for SPAs and mobile apps—never recommend the deprecated Implicit Flow.',
      },
      {
        heading: 'Cookie Flags Every Fresher Must Know: HttpOnly, Secure, SameSite',
        body: 'Storing auth tokens in localStorage makes them easy prey for any third-party script or XSS bug. Modern browsers give us three surgical cookie shields instead.',
        steps: [
          'HttpOnly: Blocks JavaScript from reading the cookie via document.cookie—stopping XSS scripts from exfiltrating tokens.',
          'Secure: Ensures the browser only sends the cookie over encrypted HTTPS connections, never plain HTTP.',
          'SameSite=Lax (or Strict): Stops the browser from attaching your cookie on cross-site forged POST forms, shutting down most CSRF attacks automatically.',
        ],
        realWorldExample: 'Setting Set-Cookie: session=xyz; HttpOnly; Secure; SameSite=Lax; Path=/ protects a Spring Boot or Express login cookie against both XSS theft and cross-site form attacks.',
        keyTakeaway: 'Memorize the trio: HttpOnly stops JS theft, Secure requires HTTPS, SameSite defends against CSRF.',
      },
    ],
    workedExample: {
      title: 'Securing a Single-Page App Login Architecture',
      scenario: 'Interviewer asks: "A fresher on our team stored a 7-day JWT inside localStorage so React could send it in Authorization headers. What are the two security flaws and how would you redesign it?"',
      steps: [
        { stepTitle: 'Flaw 1: XSS Token Exfiltration', detail: 'Any XSS bug or compromised npm package can run localStorage.getItem("token") and steal the user’s session silently.' },
        { stepTitle: 'Flaw 2: Unrevocable 7-Day Window', detail: 'Because the JWT is valid for 7 days statelessly, even if the user clicks "Log out all devices" or changes their password, the stolen JWT keeps working for a full week.' },
        { stepTitle: 'Redesign Step 1', detail: 'Shorten Access Token expiry to 10–15 minutes and keep it in memory (or use a Backend-for-Frontend session cookie).' },
        { stepTitle: 'Redesign Step 2', detail: 'Store a rotating Refresh Token inside an HttpOnly, Secure, SameSite=Lax cookie backed by Redis so logout or theft detection revokes the entire token family immediately.' },
      ],
      finalAnswer: 'Move refresh tokens out of localStorage into HttpOnly + Secure + SameSite cookies, shorten access JWTs to 10–15 minutes, and rotate refresh tokens in Redis for instant revocation.',
    },
    extraPitfalls: [
      'Saying "JWT encrypts your user data so nobody can read it"—standard JWS JWTs are only Base64Url-encoded and readable by anyone!',
      'Using HTTP 401 (Unauthenticated) and 403 (Forbidden) interchangeably—401 means "I do not know who you are", 403 means "I know who you are, and you lack permission."',
    ],
    extraQuiz: [
      {
        id: 'sec-c1-q5',
        domainSlug: 'cybersecurity',
        chapterId: 'iam-oauth-jwt',
        difficulty: 'Foundational',
        prompt: 'A logged-in regular user tries to call DELETE /api/admin/users/5. Which HTTP status code should the server return?',
        options: [
          '200 OK with empty body',
          '401 Unauthorized',
          '403 Forbidden (authenticated identity lacks required permission)',
          '500 Internal Server Error',
        ],
        correctIndex: 2,
        rationale: '401 means missing or invalid authentication; 403 means the user is authenticated (AuthN passed) but lacks authorization (AuthZ failed).',
      },
      {
        id: 'sec-c1-q6',
        domainSlug: 'cybersecurity',
        chapterId: 'iam-oauth-jwt',
        difficulty: 'Foundational',
        prompt: 'Can an attacker read the claims (like email and role) inside a standard signed JWT without knowing your server secret key?',
        options: [
          'No, JWT payloads are AES-256 encrypted by default',
          'Yes — standard JWTs are Base64Url-encoded (readable by anyone), and the signature only proves nobody tampered with them',
          'Only if the algorithm is HS256',
          'Only after the token expires',
        ],
        correctIndex: 1,
        rationale: 'Never store passwords, SSNs, or private secrets inside a standard JWT payload because Base64Url decoding requires no key.',
      },
      {
        id: 'sec-c1-q7',
        domainSlug: 'cybersecurity',
        chapterId: 'iam-oauth-jwt',
        difficulty: 'Applied',
        prompt: 'Why do production apps pair a short-lived JWT Access Token (15 min) with a longer-lived Refresh Token stored in the database?',
        options: [
          'To double the size of every HTTP header',
          'Because stateless JWTs cannot easily be revoked before expiry, so short access lifetimes limit stolen-token damage while revocable refresh tokens allow instant logout or breach lockouts',
          'Because browsers delete JWTs after 15 minutes automatically',
          'To avoid using HTTPS',
        ],
        correctIndex: 1,
        rationale: 'Combining short stateless access tokens with server-tracked rotating refresh tokens gives you both fast API scaling and real revocation control.',
      },
    ],
    extraViva: [
      {
        id: 'sec-c1-v3',
        question: 'What is the difference between OAuth 2.0 and OpenID Connect (OIDC)?',
        modelAnswer:
          'OAuth 2.0 is an authorization protocol—it gives an app scoped permission to access resources (like "read Google Calendar") via an Access Token. OpenID Connect is a thin identity layer built on top of OAuth 2.0 that adds a signed ID Token telling your app WHO logged in (name, email, subject ID).',
        likelyFollowUp: 'Should a backend API accept an ID Token or an Access Token to authorize API calls?',
      },
      {
        id: 'sec-c1-v4',
        question: 'Explain RBAC vs. ABAC in plain language.',
        modelAnswer:
          'RBAC (Role-Based Access Control) grants permissions based on job titles like Admin, Editor, or Viewer—simple and great for most apps. ABAC (Attribute-Based Access Control) checks fine-grained rules combining user, resource, and context attributes—like "allow only if user.department == document.department AND time is business hours."',
        likelyFollowUp: 'What is the Principle of Least Privilege?',
      },
      {
        id: 'sec-c1-v5',
        question: 'Why is the "alg: none" JWT vulnerability famous and how do you prevent it?',
        modelAnswer:
          'Early JWT libraries trusted the algorithm header sent inside the attacker’s token. An attacker could change alg to "none", edit role to "admin", strip the signature, and the server accepted it! Always hardcode an explicit allowlist of expected algorithms like ["RS256"] in your server verify call.',
        likelyFollowUp: 'Why is RS256 (asymmetric) often preferred over HS256 (shared secret) across multiple microservices?',
      },
    ],
    flashcards: [
      { id: 'sec-c1-f1', front: '401 vs. 403 HTTP Status Codes?', back: '401 = Who are you? (AuthN missing/invalid). 403 = I know who you are, access denied (AuthZ failed).', interviewTip: 'Very common backend fresher screening question.' },
      { id: 'sec-c1-f2', front: 'Is a JWT encrypted by default?', back: 'NO! It is Base64Url encoded + cryptographically signed (tamper-evident, not hidden).', interviewTip: 'Never put passwords or PII secrets inside JWT claims.' },
      { id: 'sec-c1-f3', front: 'What do HttpOnly, Secure, SameSite do?', back: 'HttpOnly blocks JS read (XSS); Secure forces HTTPS; SameSite blocks cross-site requests (CSRF).', interviewTip: 'Always recite all three together.' },
      { id: 'sec-c1-f4', front: 'How do you revoke a stateless JWT quickly?', back: 'Keep Access JWT TTL short (5–15 min) + store revocable Refresh Tokens in Redis (or a short JTI denylist).', interviewTip: 'Shows real production design thinking.' },
      { id: 'sec-c1-f5', front: 'Why does OAuth2 need PKCE?', back: 'Binds the temporary Authorization Code to the exact client that started login using a SHA-256 code_challenge/verifier pair.', interviewTip: 'Mandatory for SPAs and mobile apps.' },
    ],
  },

  'cybersecurity/owasp-top-10': {
    plainEnglishGuide: {
      whyItMatters:
        'Whether you apply for a Security Analyst, Penetration Tester, or Software Developer role, interviewers routinely hand you a short piece of code or API URL and ask: "Spot the OWASP vulnerability and fix it."',
      everydayAnalogyTitle: 'Checking Both the ID Badge AND the Room Number',
      everydayAnalogy:
        'Imagine a hotel where the front desk checks your keycard at the lobby (Authentication), but forgets to check which room you actually booked—so changing "/room/101" to "/room/102" unlocks your neighbor’s suite! That is Broken Object Level Authorization (IDOR), the #1 API bug in the real world.',
      glossary: [
        { term: 'SQL Injection (SQLi)', plainMeaning: 'Tricking a database into running attacker SQL code because user text was glued directly into a query string.' },
        { term: 'XSS (Cross-Site Scripting)', plainMeaning: 'Injecting malicious JavaScript into a website so it runs inside other victims’ browsers and steals sessions.' },
        { term: 'CSRF (Cross-Site Request Forgery)', plainMeaning: 'Tricking a victim’s browser into silently sending a cookie-authenticated action (like transferring money) from a malicious site.' },
        { term: 'IDOR / BOLA', plainMeaning: 'Accessing another user’s record simply by changing an ID in the URL (e.g., /invoices/1002 instead of /invoices/1001).' },
        { term: 'SSRF (Server-Side Request Forgery)', plainMeaning: 'Tricking a backend server into fetching an internal URL (like cloud metadata 169.254.169.254) on the attacker’s behalf.' },
      ],
    },
    conceptVisual: {
      kind: 'sqli-split',
      title: 'SQL Injection vs. Parameterized Queries — Side-by-Side Execution',
      caption: 'Watch how string concatenation lets attacker quotes rewrite SQL logic, while Prepared Statements freeze the SQL grammar first.',
      keyTakeawayCallout: 'Never try to block SQL Injection by blacklisting words like "SELECT" or "DROP"—always use Parameterized Queries / Prepared Statements so code and data never mix.',
    },
    deepConcepts: [
      {
        heading: 'How XSS Attacks Happen & The 3 Types Interviewers Ask About',
        body: 'Cross-Site Scripting happens when untrusted user input is injected into HTML without proper encoding, letting attacker JavaScript execute inside an innocent user’s browser with full access to the page.',
        steps: [
          'Stored XSS (Most Dangerous): Attacker posts <script>...</script> in a comment or profile bio; it saves in the DB and attacks every single user who views that page.',
          'Reflected XSS: Malicious script sits inside a crafted URL query parameter (like ?search=<script>...) that the server echoes straight back into HTML.',
          'DOM-Based XSS: Client-side JavaScript reads window.location.hash and assigns it straight to element.innerHTML without sanitization.',
          'Defense: Use safe framework bindings (Angular/React auto-escape), avoid innerHTML/bypassSecurityTrustHtml, and deploy a strict Content-Security-Policy (CSP) header.',
        ],
        realWorldExample: 'If a search page renders "Results for: " + userQuery using raw innerHTML, an attacker sends a phishing link containing an <img onerror=...> tag that steals the user’s session or redirects them to a fake login.',
        keyTakeaway: 'Escape output contextually (HTML, attribute, JS, URL) and add a strict CSP header as defense-in-depth.',
      },
      {
        heading: 'Broken Access Control (IDOR) — Why Checking Login Is Not Enough',
        body: 'OWASP #1 is Broken Access Control. A huge percentage of fresher code checks "Is this user logged in?" while forgetting to check "Does this logged-in user OWN this specific order or file?"',
        steps: [
          'Bad Code: SELECT * FROM invoices WHERE id = $1 — any logged-in customer can loop id = 1, 2, 3... and download everyone’s invoices!',
          'Good Code: Always scope queries to the authenticated user identity from the server token: SELECT * FROM invoices WHERE id = $1 AND owner_id = $2.',
          'Never trust client-supplied hidden form fields like userId or isAdmin in JSON bodies—read identity strictly from the verified session/JWT on the server.',
          'Use UUIDs as a secondary defense against easy enumeration, but remember UUIDs NEVER replace server-side ownership checks!',
        ],
        realWorldExample: 'A student portal had GET /api/grades?studentId=402. Simply changing 402 to 403 revealed every classmate’s transcript because the backend never checked req.user.id === studentId.',
        keyTakeaway: 'Enforce object-level ownership checks on the server for EVERY read, update, and delete endpoint.',
      },
      {
        heading: 'SSRF & Input Validation — Defending Internal Cloud Services',
        body: 'Many apps take a user-supplied URL (like "Import avatar from URL" or "Test webhook"). If the backend calls fetch(userUrl) blindly, an attacker can point it at internal services firewalled off from the internet!',
        steps: [
          'Attacker submits http://169.254.169.254/latest/meta-data/iam/security-credentials/ (AWS metadata service) or http://localhost:6379 (internal Redis).',
          'Your server dutifully fetches those internal secrets and returns them in the error message or preview image.',
          'Defense 1: Allowlist only HTTPS schemes and specific approved domains.',
          'Defense 2: Resolve DNS first and block all private/loopback/link-local IP ranges (127.0.0.0/8, 10.0.0.0/8, 169.254.169.254) and enable IMDSv2 in AWS.',
        ],
        realWorldExample: 'The infamous 2019 Capital One cloud breach leveraged SSRF against an EC2 metadata endpoint to steal temporary IAM role credentials.',
        keyTakeaway: 'Never let user-controlled URLs reach private IPs, localhost, or cloud metadata endpoints.',
      },
    ],
    workedExample: {
      title: 'Live Code Review: Spotting 3 OWASP Bugs in 6 Lines of Backend Code',
      scenario: 'Interviewer shows: app.get("/profile", async (req, res) => { const u = await db.query("SELECT * FROM users WHERE id = " + req.query.id); res.send("<h1>Welcome " + u.rows[0].bio + "</h1>"); });',
      steps: [
        { stepTitle: 'Bug 1: SQL Injection (A03)', detail: 'req.query.id is concatenated directly into SQL. Fix: use parameterized query db.query("SELECT id, name, bio FROM users WHERE id = $1", [id]).' },
        { stepTitle: 'Bug 2: Broken Access Control / IDOR (A01)', detail: 'Any user can pass ?id=1 and read the admin’s full database row (including password_hash via SELECT *). Fix: use authenticated req.user.id or enforce ownership + never SELECT *.' },
        { stepTitle: 'Bug 3: Stored XSS (A03)', detail: 'u.rows[0].bio is concatenated raw into HTML! If bio contains <script>...</script>, it executes in visitors’ browsers. Fix: return JSON and let the frontend escape HTML, or escape bio strictly before rendering.' },
      ],
      finalAnswer: 'Three critical flaws in 6 lines: SQL Injection, IDOR/over-fetching via SELECT *, and Stored XSS—fixed with parameterized queries, server-enforced auth checks, explicit column lists, and HTML escaping.',
    },
    extraPitfalls: [
      'Thinking client-side frontend validation (HTML required or React regex) protects your API—attackers bypass browsers using curl or Postman in 2 seconds.',
      'Relying on UUIDs alone to stop IDOR without verifying resource ownership on the server.',
    ],
    extraQuiz: [
      {
        id: 'sec-c2-q5',
        domainSlug: 'cybersecurity',
        chapterId: 'owasp-top-10',
        difficulty: 'Foundational',
        prompt: 'What is the difference between Stored XSS and Reflected XSS?',
        options: [
          'Stored XSS runs in SQL; Reflected XSS runs in CSS',
          'Stored XSS is saved permanently in the server database and hits every viewer; Reflected XSS bounces immediately off a crafted request URL',
          'Reflected XSS cannot steal cookies',
          'There is no difference',
        ],
        correctIndex: 1,
        rationale: 'Stored (persistent) XSS affects every visitor who loads the compromised record (like a forum post), whereas Reflected XSS requires tricking a victim into clicking a malicious link.',
      },
      {
        id: 'sec-c2-q6',
        domainSlug: 'cybersecurity',
        chapterId: 'owasp-top-10',
        difficulty: 'Applied',
        prompt: 'Why is input blacklisting (like stripping the word "SELECT" or "--") a weak defense against SQL Injection?',
        options: [
          'Databases do not support the word SELECT',
          'Attackers easily bypass blacklists with case variation (SeLeCt), comments (SEL/**/ECT), or encoding; only Parameterized Queries separate code from data',
          'Blacklists slow down HTTPS',
          'Blacklists only work in Java',
        ],
        correctIndex: 1,
        rationale: 'Parameterized queries compile the SQL syntax tree before binding user input, making syntax breakout structurally impossible.',
      },
      {
        id: 'sec-c2-q7',
        domainSlug: 'cybersecurity',
        chapterId: 'owasp-top-10',
        difficulty: 'Applied',
        prompt: 'Why must you still validate inputs on the backend even when your Angular/React form already validates them?',
        options: [
          'Browsers cannot run JavaScript validation',
          'Attackers can send raw HTTP requests directly to your API using curl, Burp Suite, or scripts, completely bypassing frontend code',
          'Backend validation makes CSS faster',
          'Databases refuse JSON from browsers',
        ],
        correctIndex: 1,
        rationale: 'Frontend validation is for UX convenience only; security enforcement ALWAYS lives on the server.',
      },
    ],
    extraViva: [
      {
        id: 'sec-c2-v3',
        question: 'Explain CSRF (Cross-Site Request Forgery) in simple terms and how to stop it.',
        modelAnswer:
          'Suppose you are logged into your bank in Tab 1 (session cookie saved in browser). In Tab 2 you visit an attacker’s blog containing a hidden form that auto-submits POST bank.com/transfer. Your browser helpfully attaches your bank cookie automatically! We stop it with SameSite=Lax/Strict cookies plus anti-CSRF synchronizer tokens that an external site cannot read.',
        likelyFollowUp: 'Why does SameSite=Lax allow top-level GET links from Google Search while still blocking forged POST transfers?',
      },
      {
        id: 'sec-c2-v4',
        question: 'What is Content-Security-Policy (CSP) and why does it help against XSS?',
        modelAnswer:
          'CSP is an HTTP response header telling the browser strictly which domains or cryptographic nonces are allowed to execute JavaScript. Even if an attacker manages to inject an inline <script> tag into your HTML, a strict CSP without unsafe-inline blocks the browser from running it.',
        likelyFollowUp: 'Why is including unsafe-inline in a CSP header dangerous?',
      },
      {
        id: 'sec-c2-v5',
        question: 'What is Mass Assignment and how do you prevent it in Spring Boot or Express?',
        modelAnswer:
          'Mass Assignment happens when an API passes req.body straight into User.update(req.body). An attacker simply adds "role": "admin" or "accountBalance": 99999 to the JSON request and overwrites protected database columns! Always bind requests into strict allowlisted DTOs containing only fields the user is permitted to edit.',
        likelyFollowUp: 'How does TypeScript or Java DTO mapping help stop Mass Assignment?',
      },
    ],
    flashcards: [
      { id: 'sec-c2-f1', front: 'Single best defense against SQL Injection?', back: 'Parameterized Queries / Prepared Statements (never concatenate user strings into SQL).', interviewTip: 'Also apply least-privilege DB users.' },
      { id: 'sec-c2-f2', front: 'What is IDOR (Broken Object Level Auth)?', back: 'Changing /orders/101 to /orders/102 lets you view someone else’s data because the server forgot to verify ownership.', interviewTip: 'OWASP API Security #1 vulnerability.' },
      { id: 'sec-c2-f3', front: 'How to defend against XSS?', back: 'Context-aware output encoding, avoid raw innerHTML, HttpOnly cookies, and strict CSP header.', interviewTip: 'Know Stored vs. Reflected vs. DOM XSS.' },
      { id: 'sec-c2-f4', front: 'How to defend against CSRF?', back: 'SameSite=Lax/Strict cookies + unpredictable anti-CSRF tokens on state-changing requests.', interviewTip: 'Never use GET requests to mutate state!' },
      { id: 'sec-c2-f5', front: 'What is SSRF?', back: 'Tricking a backend server into requesting internal URLs like localhost or AWS metadata (169.254.169.254).', interviewTip: 'Allowlist domains and block private IP ranges after DNS resolution.' },
    ],
  },

  'cybersecurity/applied-cryptography': {
    plainEnglishGuide: {
      whyItMatters:
        'Freshers often mix up encoding, hashing, and encryption—and interviewers catch that in seconds. Mastering these 3 concepts plus TLS hybrid encryption and password hashing gives you rock-solid security fundamentals.',
      everydayAnalogyTitle: 'Blender vs. Padlock vs. Mailbox',
      everydayAnalogy:
        'Hashing is a blender: you can turn strawberries into a smoothie, but you can NEVER turn the smoothie back into whole strawberries (one-way). Symmetric encryption (AES) is a padlock: one shared key locks and unlocks the box super fast. Asymmetric encryption (RSA/ECC) is a public mailbox: anyone can drop a letter through the slot (Public Key), but ONLY you hold the Private Key to open the back door!',
      glossary: [
        { term: 'Encoding (Base64 / URL)', plainMeaning: 'Changing data format for safe transport—ZERO security! Anyone can decode it without a key.' },
        { term: 'Hashing (SHA-256 / Argon2id)', plainMeaning: 'One-way mathematical fingerprint of data. Changing 1 single bit changes the entire hash completely.' },
        { term: 'Salt', plainMeaning: 'A unique random string mixed into EACH user’s password before hashing so two users with "123456" produce totally different hashes.' },
        { term: 'AEAD (AES-256-GCM)', plainMeaning: 'Modern encryption that provides BOTH secrecy (ciphertext) AND tamper detection (authentication tag).' },
        { term: 'Digital Signature', plainMeaning: 'Signing a hash with your Private Key so anyone with your Public Key can verify it truly came from you and was not edited.' },
      ],
    },
    conceptVisual: {
      kind: 'crypto-vault',
      title: 'The 3 Cryptographic Primitives — Hashing vs. Symmetric vs. Asymmetric',
      caption: 'Never mix up when to use Argon2id, AES-256-GCM, and RSA/ECDSA during a security interview.',
      keyTakeawayCallout: 'Pass every crypto question with this rule: Passwords → Argon2id/bcrypt + Salt; Bulk Data → AES-256-GCM; Key Exchange & Signatures → ECC/RSA.',
    },
    deepConcepts: [
      {
        heading: 'Encoding vs. Hashing vs. Encryption — The #1 Fresher Screening Question',
        body: 'Interviewers LOVE asking this exact 3-way comparison because mixing them up leads to catastrophic bugs (like Base64-encoding API tokens thinking they are encrypted, or encrypting passwords instead of hashing them).',
        steps: [
          'Encoding (Base64, Hex, UTF-8): Reversible WITHOUT any key. Exists only for data representation, never for secrecy.',
          'Hashing (SHA-256 for files; Argon2id/bcrypt for passwords): Strictly ONE-WAY. You verify a login by hashing the typed password with the stored salt and checking if the hashes match.',
          'Encryption (AES-256-GCM, RSA): Reversible ONLY with the right cryptographic key. Used when you actually need to read the original data back later (credit cards, chat messages, HTTPS packets).',
        ],
        realWorldExample: 'Never encrypt user passwords with AES! If an attacker steals both your database and your AES key, they decrypt every single user’s password. With salted Argon2id hashes, there IS no decryption key to steal.',
        keyTakeaway: 'Passwords are ALWAYS hashed (never encrypted); files/traffic needing recovery are ALWAYS encrypted.',
      },
      {
        heading: 'Why Plain SHA-256 Is Terrible for Passwords (Even Though It Is Secure for Files!)',
        body: 'This surprises almost every CS graduate! SHA-256 is an awesome cryptographic hash for verifying Git commits and downloads—precisely because it is blazingly FAST. That speed is fatal for passwords.',
        steps: [
          'A single modern GPU can compute over 10 BILLION plain SHA-256 hashes per second, cracking 8-character passwords in minutes.',
          'Password KDFs like Argon2id, scrypt, and bcrypt are engineered to be intentionally SLOW (~100–250ms per hash) and memory-hard so GPUs cannot brute-force them.',
          'Always attach a unique 128-bit random Salt per user (stored right alongside the hash string) to defeat precomputed Rainbow Tables and hide identical passwords.',
        ],
        realWorldExample: 'An Argon2id hash string like $argon2id$v=19$m=65536,t=3,p=1$randomSalt$hashOutput automatically stores the algorithm, cost parameters, salt, and hash together in one database column.',
        keyTakeaway: 'Use SHA-256 for file integrity & HMAC; use Argon2id or bcrypt for user passwords.',
      },
      {
        heading: 'Hybrid Encryption & Digital Certificates (How HTTPS Trusts a Server)',
        body: 'If Symmetric AES is 1,000× faster than Asymmetric RSA/ECC, why does HTTPS use BOTH? Because AES needs both sides to share the same secret key first—and you cannot shout that secret key over public Wi-Fi!',
        steps: [
          'Asymmetric cryptography (X25519 / ECDHE) lets browser and server safely negotiate a fresh shared secret over an untrusted network.',
          'Once negotiated, BOTH sides immediately switch to fast Symmetric AES-256-GCM to encrypt all gigabytes of web pages and video.',
          'How do you know the server Public Key really belongs to your bank and not a coffee-shop hacker? A trusted Certificate Authority (CA) digitally signed the bank’s X.509 certificate, and your OS/browser checks that signature chain.',
        ],
        realWorldExample: 'Using a single AES-256-GCM key without fresh nonces (IVs) breaks security completely—always generate a fresh random 96-bit nonce per encrypted message.',
        keyTakeaway: 'HTTPS uses Asymmetric crypto for identity & key agreement, then Symmetric AEAD for high-speed encrypted data.',
      },
    ],
    workedExample: {
      title: 'Designing Secure Password Login & Sensitive PII Storage',
      scenario: 'Interviewer asks: "Your startup stores user passwords and government tax IDs (which must be displayed back on invoices). How do you protect each column in PostgreSQL?"',
      steps: [
        { stepTitle: 'Step 1: Protect Passwords (One-Way)', detail: 'Hash passwords with Argon2id (or bcrypt cost 12) with a unique per-user random salt. Verify logins using constant-time comparison so timing attacks cannot leak hints.' },
        { stepTitle: 'Step 2: Protect Tax IDs (Needs Decryption)', detail: 'Because invoices must print the tax ID back out, hashing will not work. Encrypt each tax ID with AES-256-GCM using a unique random 96-bit IV/nonce per row.' },
        { stepTitle: 'Step 3: Protect the Encryption Key (Envelope Encryption)', detail: 'Never hardcode the AES key in source code or commit it to Git! Store a Master Key (KEK) inside AWS KMS / GCP KMS, wrap per-table Data Encryption Keys (DEKs), and rotate keys cleanly.' },
      ],
      finalAnswer: 'Passwords use salted Argon2id hashing; retrievable Tax IDs use AES-256-GCM with unique nonces and KMS-managed envelope encryption.',
    },
    extraPitfalls: [
      'Using AES-ECB mode—ECB encrypts identical plaintext blocks into identical ciphertext blocks, leaking visual patterns (remember the famous ECB Penguin!).',
      'Comparing password hashes or HMAC signatures with normal == instead of timingSafeEqual, which leaks bytes via tiny nanosecond timing differences.',
    ],
    extraQuiz: [
      {
        id: 'sec-c3-q5',
        domainSlug: 'cybersecurity',
        chapterId: 'applied-cryptography',
        difficulty: 'Foundational',
        prompt: 'Which of the following is NOT a security/encryption mechanism?',
        options: [
          'AES-256-GCM',
          'Base64 encoding',
          'ChaCha20-Poly1305',
          'ECDSA digital signatures',
        ],
        correctIndex: 1,
        rationale: 'Base64 is purely a text-representation encoding requiring no key—anyone can reverse it instantly.',
      },
      {
        id: 'sec-c3-q6',
        domainSlug: 'cybersecurity',
        chapterId: 'applied-cryptography',
        difficulty: 'Applied',
        prompt: 'Why is AES-ECB mode considered broken for encrypting structured files or messages?',
        options: [
          'It is too slow on modern CPUs',
          'Identical plaintext blocks always encrypt to identical ciphertext blocks, revealing data patterns',
          'It cannot be decrypted',
          'It only works on 8-bit numbers',
        ],
        correctIndex: 1,
        rationale: 'Without an Initialization Vector/nonce chaining or counter mode (like AES-GCM), repeated patterns remain completely visible in the ciphertext.',
      },
      {
        id: 'sec-c3-q7',
        domainSlug: 'cybersecurity',
        chapterId: 'applied-cryptography',
        difficulty: 'Applied',
        prompt: 'Two users both pick the password "Summer2026!". Why do their stored Argon2id hashes look completely different in the database?',
        options: [
          'Because Argon2id uses a different secret encryption key per row',
          'Because a unique cryptographically random Salt is generated per user and mixed into the hash, defeating Rainbow Tables and hiding duplicate passwords',
          'Because the database truncates passwords randomly',
          'Because hashing is non-deterministic without a salt',
        ],
        correctIndex: 1,
        rationale: 'A unique per-user salt (stored openly alongside the hash) forces an attacker to crack every single user password individually instead of reusing precomputed lookup tables.',
      },
    ],
    extraViva: [
      {
        id: 'sec-c3-v3',
        question: 'Explain why we salt passwords and whether the salt needs to be kept secret.',
        modelAnswer:
          'A salt is a unique random string appended to each user’s password before hashing. It stops attackers from using precomputed Rainbow Tables and ensures two users with the exact same password have completely different hashes. The salt does NOT need to be secret—it is stored openly alongside the hash—it just needs to be globally unique per user.',
        likelyFollowUp: 'What is a "pepper" and how does it differ from a salt?',
      },
      {
        id: 'sec-c3-v4',
        question: 'What is Perfect Forward Secrecy (PFS) in HTTPS / TLS 1.3?',
        modelAnswer:
          'With ephemeral Diffie-Hellman (ECDHE), every single TLS connection creates a temporary session key that is thrown away when the session closes. Even if an attacker recorded all your encrypted traffic today and stole the server’s long-term private key two years later, they still cannot decrypt a single past session.',
        likelyFollowUp: 'Why did TLS 1.3 remove static RSA key exchange completely?',
      },
      {
        id: 'sec-c3-v5',
        question: 'What is an HMAC and where do backend developers use it?',
        modelAnswer:
          'HMAC (Hash-based Message Authentication Code) combines a secret key with a hash function like SHA-256 to prove both message integrity and authenticity. Payment gateways like Stripe sign webhook payloads with HMAC-SHA256 so your backend verifies the webhook genuinely came from Stripe before fulfilling an order.',
        likelyFollowUp: 'Why should you verify HMAC digests with crypto.timingSafeEqual instead of ===?',
      },
    ],
    flashcards: [
      { id: 'sec-c3-f1', front: 'Encoding vs. Hashing vs. Encryption?', back: 'Encoding = reversible without key (Base64). Hashing = one-way (Argon2id/SHA-256). Encryption = reversible with key (AES-GCM).', interviewTip: 'Most common fresher security warm-up question.' },
      { id: 'sec-c3-f2', front: 'Why NOT use SHA-256 for user passwords?', back: 'SHA-256 is way too fast (billions of guesses/sec on GPUs). Use slow memory-hard Argon2id or bcrypt.', interviewTip: 'SHA-256 is great for files/HMAC, bad for passwords.' },
      { id: 'sec-c3-f3', front: 'What does the "GCM" in AES-256-GCM give you?', back: 'Authenticated Encryption (AEAD): confidentiality + integrity tag that detects any flipped bit.', interviewTip: 'Never reuse the same nonce with the same AES-GCM key.' },
      { id: 'sec-c3-f4', front: 'Which key signs vs. verifies a Digital Signature?', back: 'Signer signs with Private Key; everyone verifies with Signer’s Public Key.', interviewTip: 'Opposite of asymmetric encryption (encrypt with recipient Public Key).' },
      { id: 'sec-c3-f5', front: 'What is Envelope Encryption?', back: 'Encrypt data with a fast DEK (Data Encryption Key), and encrypt the DEK using a KMS Master Key (KEK).', interviewTip: 'Standard AWS/GCP KMS architecture.' },
    ],
  },
};
