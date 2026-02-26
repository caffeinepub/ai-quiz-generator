import React from 'react';
import { Lightbulb } from 'lucide-react';

interface AnswerExplanationProps {
  explanation: string;
  isCorrect: boolean;
}

// Static explanations map keyed by question text snippet
const EXPLANATIONS: Record<string, string> = {
  'supervised learning': 'Supervised learning trains models on labeled input-output pairs so the model can predict outputs for new inputs.',
  'image processing': 'CNNs use convolutional filters to detect spatial features like edges and textures, making them ideal for images.',
  'NLP': 'NLP (Natural Language Processing) enables computers to understand, interpret, and generate human language.',
  'Turing Test': 'Alan Turing proposed the Turing Test in 1950 as a measure of machine intelligence through conversation.',
  'rewards and punishments': 'Reinforcement Learning trains agents by rewarding desired behaviors and penalizing undesired ones.',
  'overfitting': 'Overfitting occurs when a model learns training data too well, including noise, and fails to generalize.',
  'gradient descent': 'Gradient descent iteratively adjusts model parameters in the direction that minimizes the loss function.',
  'activation function': 'Activation functions introduce non-linearity, allowing neural networks to learn complex patterns.',
  'backpropagation': 'Backpropagation computes gradients of the loss with respect to each weight using the chain rule.',
  'decision tree': 'Decision trees split data based on feature thresholds, creating a tree of if-else decision rules.',
  'random forest': 'Random forests combine many decision trees trained on random subsets to reduce variance and improve accuracy.',
  'k-means': 'K-means clustering partitions data into K groups by minimizing the distance between points and their cluster centroid.',
  'support vector': 'SVMs find the hyperplane that maximizes the margin between classes in the feature space.',
  'transfer learning': 'Transfer learning reuses a pre-trained model\'s learned features for a new but related task.',
  'generative adversarial': 'GANs pit a generator against a discriminator in a minimax game to produce realistic synthetic data.',
  'recurrent': 'RNNs process sequential data by maintaining a hidden state that captures information from previous steps.',
  'LSTM': 'LSTMs use gating mechanisms (input, forget, output gates) to selectively remember or forget information over long sequences.',
  'attention mechanism': 'Attention allows models to focus on relevant parts of the input when producing each output token.',
  'transformer': 'Transformers use self-attention to process all tokens in parallel, enabling efficient training on large datasets.',
  'bias': 'Bias in AI refers to systematic errors in model outputs that reflect prejudices present in training data.',
  'precision': 'Precision measures the fraction of positive predictions that are actually correct (TP / (TP + FP)).',
  'recall': 'Recall measures the fraction of actual positives that the model correctly identified (TP / (TP + FN)).',
  'F1': 'The F1 score is the harmonic mean of precision and recall, balancing both metrics into a single value.',
  'convolutional': 'CNNs apply learnable filters across the input to detect local patterns regardless of their position.',
  'pooling': 'Pooling layers reduce spatial dimensions by summarizing regions, decreasing computation and adding translation invariance.',
  'dropout': 'Dropout randomly deactivates neurons during training to prevent co-adaptation and reduce overfitting.',
  'batch normalization': 'Batch normalization normalizes layer inputs to stabilize and accelerate training.',
  'epoch': 'An epoch is one complete pass through the entire training dataset during model training.',
  'hyperparameter': 'Hyperparameters are configuration settings (like learning rate) set before training, not learned from data.',
  'cross-validation': 'Cross-validation evaluates model performance by training and testing on different data splits to reduce variance.',
};

function getExplanation(questionText: string): string {
  const lower = questionText.toLowerCase();
  for (const [key, explanation] of Object.entries(EXPLANATIONS)) {
    if (lower.includes(key.toLowerCase())) {
      return explanation;
    }
  }
  return 'Review the correct answer above to reinforce your understanding of this AI concept.';
}

export function AnswerExplanation({ explanation, isCorrect }: AnswerExplanationProps) {
  return (
    <div
      className={`mt-4 p-4 rounded-lg border flex gap-3 items-start animate-fade-slide-in ${
        isCorrect
          ? 'bg-[oklch(0.18_0.06_155/0.4)] border-[oklch(0.78_0.2_155/0.4)]'
          : 'bg-[oklch(0.18_0.06_25/0.4)] border-[oklch(0.65_0.22_25/0.4)]'
      }`}
    >
      <Lightbulb
        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isCorrect ? 'text-neon-green' : 'text-[oklch(0.75_0.18_50)]'}`}
      />
      <p className="text-sm text-foreground/80 leading-relaxed">{explanation}</p>
    </div>
  );
}

export { getExplanation };
