import { NextRequest, NextResponse } from 'next/server'

// Simple similarity calculation using different approaches based on model
function calculateSimpleEmbedding(text: string, modelType: string = 'universal-sentence-encoder'): number[] {
  const words = text.toLowerCase().match(/\b\w+\b/g) || []
  const uniqueWords = Array.from(new Set(words))
  
  // Adjust embedding strategy based on model type
  let dimensions = 512
  let strategy = 'tfidf'
  
  switch (modelType) {
    case 'minilm-l6-v2':
      dimensions = 384
      strategy = 'ngram'
      break
    case 'gemma-embeddings':
      dimensions = 768
      strategy = 'contextual'
      break
    case 'jina-embeddings-v2':
      dimensions = 512
      strategy = 'semantic'
      break
    default:
      dimensions = 512
      strategy = 'tfidf'
  }
  
  const embedding = new Array(dimensions).fill(0)
  
  switch (strategy) {
    case 'ngram':
      // N-gram based approach for MiniLM
      for (let i = 0; i < words.length - 1; i++) {
        const bigram = words[i] + words[i + 1]
        const hash = hashString(bigram)
        const position = Math.abs(hash) % dimensions
        embedding[position] += 1 / (i + 1)
      }
      break
      
    case 'contextual':
      // Context-aware approach for Gemma
      words.forEach((word, index) => {
        const context = words.slice(Math.max(0, index - 2), index + 3).join('')
        const contextHash = hashString(context)
        const position = Math.abs(contextHash) % dimensions
        embedding[position] += (1 + Math.log(words.length - index)) / words.length
      })
      break
      
    case 'semantic':
      // Semantic clustering approach for Jina
      const clusters = Math.floor(dimensions / 16)
      words.forEach((word, index) => {
        const semanticHash = hashString(word + text.substring(0, 10))
        const cluster = Math.abs(semanticHash) % clusters
        for (let i = 0; i < 16; i++) {
          embedding[cluster * 16 + i] += Math.sin(index + i) / words.length
        }
      })
      break
      
    default:
      // TF-IDF approach for Universal Sentence Encoder
      words.forEach((word, index) => {
        const wordHash = hashString(word)
        const position = Math.abs(wordHash) % dimensions
        embedding[position] += 1 / (index + 1)
      })
  }
  
  // Normalize the vector
  const magnitude = Math.sqrt(embedding.reduce((sum, val) => sum + val * val, 0))
  return magnitude > 0 ? embedding.map(val => val / magnitude) : embedding
}

function hashString(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // Convert to 32-bit integer
  }
  return hash
}

export async function POST(request: NextRequest) {
  try {
    console.log('Simple embeddings API called')
    const { sentences, model }: { sentences: string[]; model?: string } = await request.json()

    if (!sentences || !Array.isArray(sentences) || sentences.length === 0) {
      return NextResponse.json(
        { error: 'Invalid input: sentences array is required' },
        { status: 400 }
      )
    }

    if (sentences.length > 50) {
      return NextResponse.json(
        { error: 'Too many sentences: maximum 50 allowed' },
        { status: 400 }
      )
    }

    const selectedModel = model || 'universal-sentence-encoder'
    console.log(`Processing ${sentences.length} sentences with ${selectedModel} (fallback implementation)`)

    // Generate embeddings using model-specific strategy
    const embeddings = sentences.map(sentence => calculateSimpleEmbedding(sentence, selectedModel))
    
    // Get dimensions based on model
    const modelDimensions = {
      'minilm-l6-v2': 384,
      'gemma-embeddings': 768,
      'jina-embeddings-v2': 512,
      'universal-sentence-encoder': 512
    }
    
    const dimensions = modelDimensions[selectedModel as keyof typeof modelDimensions] || 512

    console.log('Simple embeddings generated successfully')

    return NextResponse.json({
      embeddings,
      dimensions,
      count: embeddings.length,
      timestamp: new Date().toISOString(),
      method: `fallback_${selectedModel}`,
      model: selectedModel
    })

  } catch (error) {
    console.error('Error generating embeddings:', error)
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    
    return NextResponse.json(
      { 
        error: 'Failed to generate embeddings',
        details: errorMessage,
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Simple Embeddings API is running',
    model: 'Simple TF-IDF based embeddings',
    maxSentences: 50,
    embeddingDimensions: 512
  })
}