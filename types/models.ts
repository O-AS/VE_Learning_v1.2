export interface EmbeddingModel {
  id: string
  name: string
  description: string
  dimensions: number
  provider: string
  category: 'mini' | 'standard' | 'large'
  performance: {
    speed: number // 1-5 scale
    accuracy: number // 1-5 scale
    memoryUsage: number // 1-5 scale
  }
  capabilities: string[]
  limitations?: string[]
  modelUrl?: string
  apiEndpoint?: string
}

export const AVAILABLE_MODELS: EmbeddingModel[] = [
  {
    id: 'universal-sentence-encoder',
    name: 'Universal Sentence Encoder',
    description: 'Google\'s Universal Sentence Encoder for high-quality sentence embeddings',
    dimensions: 512,
    provider: 'Google',
    category: 'standard',
    performance: {
      speed: 4,
      accuracy: 5,
      memoryUsage: 3
    },
    capabilities: [
      'Multilingual support',
      'Semantic similarity',
      'Question answering',
      'Text classification'
    ],
    modelUrl: 'https://tfhub.dev/google/universal-sentence-encoder/4'
  },
  {
    id: 'minilm-l6-v2',
    name: 'MiniLM-L6-v2',
    description: 'Lightweight sentence transformer optimized for speed and efficiency',
    dimensions: 384,
    provider: 'Microsoft',
    category: 'mini',
    performance: {
      speed: 5,
      accuracy: 4,
      memoryUsage: 2
    },
    capabilities: [
      'Fast inference',
      'Low memory usage',
      'Semantic similarity',
      'Text clustering'
    ],
    limitations: [
      'Smaller model size may reduce accuracy for complex tasks'
    ]
  },
  {
    id: 'gemma-embeddings',
    name: 'Gemma Embeddings',
    description: 'Google\'s Gemma model adapted for embedding generation',
    dimensions: 768,
    provider: 'Google',
    category: 'large',
    performance: {
      speed: 3,
      accuracy: 5,
      memoryUsage: 4
    },
    capabilities: [
      'State-of-the-art accuracy',
      'Complex reasoning',
      'Multi-domain understanding',
      'Fine-tuned performance'
    ],
    limitations: [
      'Higher computational requirements',
      'Slower inference time'
    ]
  },
  {
    id: 'jina-embeddings-v2',
    name: 'Jina Embeddings v2',
    description: 'Jina AI\'s latest embedding model for diverse text understanding',
    dimensions: 512,
    provider: 'Jina AI',
    category: 'standard',
    performance: {
      speed: 4,
      accuracy: 4,
      memoryUsage: 3
    },
    capabilities: [
      'Multi-domain training',
      'Code understanding',
      'Technical documentation',
      'Cross-lingual support'
    ]
  }
]

export type ModelCategory = 'mini' | 'standard' | 'large'
export type ModelProvider = 'Google' | 'Microsoft' | 'Jina AI'
