import { SimilarityMetrics, ComparisonResult, EmbeddingData } from '@/types/embeddings'

/**
 * Calculate cosine similarity between two vectors
 */
export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length) {
    throw new Error('Vectors must have the same length')
  }

  const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0)
  const magnitudeA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0))
  const magnitudeB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0))

  if (magnitudeA === 0 || magnitudeB === 0) {
    return 0
  }

  return dotProduct / (magnitudeA * magnitudeB)
}

/**
 * Calculate Euclidean distance between two vectors
 */
export function euclideanDistance(a: number[], b: number[]): number {
  if (a.length !== b.length) {
    throw new Error('Vectors must have the same length')
  }

  const sumSquares = a.reduce((sum, val, i) => {
    const diff = val - b[i]
    return sum + diff * diff
  }, 0)

  return Math.sqrt(sumSquares)
}

/**
 * Calculate Manhattan distance between two vectors
 */
export function manhattanDistance(a: number[], b: number[]): number {
  if (a.length !== b.length) {
    throw new Error('Vectors must have the same length')
  }

  return a.reduce((sum, val, i) => sum + Math.abs(val - b[i]), 0)
}

/**
 * Calculate dot product between two vectors
 */
export function dotProduct(a: number[], b: number[]): number {
  if (a.length !== b.length) {
    throw new Error('Vectors must have the same length')
  }

  return a.reduce((sum, val, i) => sum + val * b[i], 0)
}

/**
 * Calculate all similarity metrics between two embeddings
 */
export function calculateSimilarityMetrics(
  embedding1: number[],
  embedding2: number[]
): SimilarityMetrics {
  return {
    cosineSimilarity: cosineSimilarity(embedding1, embedding2),
    euclideanDistance: euclideanDistance(embedding1, embedding2),
    manhattanDistance: manhattanDistance(embedding1, embedding2),
    dotProduct: dotProduct(embedding1, embedding2),
  }
}

/**
 * Get human-readable interpretation of similarity scores
 */
export function interpretSimilarity(cosineSim: number): {
  interpretation: string
  confidenceLevel: 'high' | 'medium' | 'low'
} {
  if (cosineSim >= 0.9) {
    return {
      interpretation: 'Extremely similar - nearly identical meaning',
      confidenceLevel: 'high'
    }
  } else if (cosineSim >= 0.8) {
    return {
      interpretation: 'Very similar - closely related concepts',
      confidenceLevel: 'high'
    }
  } else if (cosineSim >= 0.7) {
    return {
      interpretation: 'Similar - related themes or topics',
      confidenceLevel: 'medium'
    }
  } else if (cosineSim >= 0.5) {
    return {
      interpretation: 'Somewhat similar - some shared concepts',
      confidenceLevel: 'medium'
    }
  } else if (cosineSim >= 0.3) {
    return {
      interpretation: 'Slightly similar - few shared elements',
      confidenceLevel: 'low'
    }
  } else {
    return {
      interpretation: 'Different - distinct meanings or topics',
      confidenceLevel: 'low'
    }
  }
}

/**
 * Analyze semantic relationship between two sentences
 */
export function analyzeSemanticRelationship(
  sentence1: string,
  sentence2: string,
  cosineSim: number,
  euclideanDist: number
): {
  relationshipType: string;
  semanticInsights: string[];
  strengthIndicators: string[];
} {
  const insights: string[] = []
  const indicators: string[] = []
  let relationshipType = ''

  // Analyze sentence structure and content
  const words1 = sentence1.toLowerCase().split(/\s+/)
  const words2 = sentence2.toLowerCase().split(/\s+/)
  const commonWords = words1.filter(word => words2.includes(word))
  const uniqueWords1 = words1.filter(word => !words2.includes(word))
  const uniqueWords2 = words2.filter(word => !words1.includes(word))

  // Determine relationship type based on similarity
  if (cosineSim >= 0.8) {
    relationshipType = 'Highly Similar'
    insights.push('These sentences express very similar concepts or ideas')
    insights.push('Likely discussing the same topic with similar vocabulary')
  } else if (cosineSim >= 0.6) {
    relationshipType = 'Moderately Similar'
    insights.push('Sentences share common themes but may have different perspectives')
    insights.push('Similar semantic field with some conceptual overlap')
  } else if (cosineSim >= 0.4) {
    relationshipType = 'Somewhat Related'
    insights.push('Some conceptual connection but distinct meanings')
    insights.push('May share domain knowledge or context')
  } else if (cosineSim >= 0.2) {
    relationshipType = 'Loosely Related'
    insights.push('Minimal semantic overlap between concepts')
    insights.push('Different topics with possible tangential connections')
  } else {
    relationshipType = 'Semantically Distinct'
    insights.push('Sentences discuss different topics or domains')
    insights.push('No significant semantic relationship detected')
  }

  // Add word-level analysis
  if (commonWords.length > 0) {
    indicators.push(`${commonWords.length} shared words: ${commonWords.slice(0, 3).join(', ')}${commonWords.length > 3 ? '...' : ''}`)
  }
  
  if (uniqueWords1.length > 0) {
    indicators.push(`Unique to sentence 1: ${uniqueWords1.slice(0, 3).join(', ')}${uniqueWords1.length > 3 ? '...' : ''}`)
  }
  
  if (uniqueWords2.length > 0) {
    indicators.push(`Unique to sentence 2: ${uniqueWords2.slice(0, 3).join(', ')}${uniqueWords2.length > 3 ? '...' : ''}`)
  }

  // Distance-based insights
  if (euclideanDist < 1.0) {
    indicators.push('Very close in embedding space (high semantic similarity)')
  } else if (euclideanDist < 2.0) {
    indicators.push('Moderately close in embedding space')
  } else {
    indicators.push('Distant in embedding space (different semantic regions)')
  }

  return {
    relationshipType,
    semanticInsights: insights,
    strengthIndicators: indicators
  }
}

/**
 * Enhanced sentence comparison with semantic analysis
 */
export function compareSemanticSentences(
  sentence1: string,
  sentence2: string,
  embedding1: number[],
  embedding2: number[]
): ComparisonResult & {
  semanticAnalysis: ReturnType<typeof analyzeSemanticRelationship>;
  differenceHighlights: string[];
} {
  const metrics = calculateSimilarityMetrics(embedding1, embedding2)
  const { interpretation, confidenceLevel } = interpretSimilarity(metrics.cosineSimilarity)
  const semanticAnalysis = analyzeSemanticRelationship(
    sentence1, 
    sentence2, 
    metrics.cosineSimilarity, 
    metrics.euclideanDistance
  )

  // Generate difference highlights
  const differenceHighlights: string[] = []
  
  if (metrics.cosineSimilarity < 0.3) {
    differenceHighlights.push('Strong semantic divergence detected')
  }
  
  if (metrics.euclideanDistance > 2.0) {
    differenceHighlights.push('Large distance in conceptual space')
  }
  
  const lengthDiff = Math.abs(sentence1.length - sentence2.length)
  if (lengthDiff > 50) {
    differenceHighlights.push('Significant difference in sentence length')
  }

  return {
    sentence1,
    sentence2,
    metrics,
    interpretation,
    confidenceLevel,
    semanticAnalysis,
    differenceHighlights
  }
}

/**
 * Compare two sentences and return detailed analysis
 */
export function compareSentences(
  sentence1: string,
  sentence2: string,
  embedding1: number[],
  embedding2: number[]
): ComparisonResult {
  const metrics = calculateSimilarityMetrics(embedding1, embedding2)
  const { interpretation, confidenceLevel } = interpretSimilarity(metrics.cosineSimilarity)

  return {
    sentence1,
    sentence2,
    metrics,
    interpretation,
    confidenceLevel,
  }
}

/**
 * Find the most similar sentence to a given sentence
 */
export function findMostSimilar(
  targetSentence: string,
  targetEmbedding: number[],
  candidates: EmbeddingData[]
): { sentence: string; similarity: number } | null {
  if (candidates.length === 0) return null

  let maxSimilarity = -1
  let mostSimilar = ''

  candidates.forEach(candidate => {
    if (candidate.sentence !== targetSentence) {
      const similarity = cosineSimilarity(targetEmbedding, candidate.embedding)
      if (similarity > maxSimilarity) {
        maxSimilarity = similarity
        mostSimilar = candidate.sentence
      }
    }
  })

  return maxSimilarity > -1 ? { sentence: mostSimilar, similarity: maxSimilarity } : null
}

/**
 * Calculate average similarity within a group of embeddings
 */
export function calculateGroupSimilarity(embeddings: number[][]): number {
  if (embeddings.length < 2) return 1

  let totalSimilarity = 0
  let comparisons = 0

  for (let i = 0; i < embeddings.length; i++) {
    for (let j = i + 1; j < embeddings.length; j++) {
      totalSimilarity += cosineSimilarity(embeddings[i], embeddings[j])
      comparisons++
    }
  }

  return comparisons > 0 ? totalSimilarity / comparisons : 0
}