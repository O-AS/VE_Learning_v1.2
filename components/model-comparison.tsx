'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import { AVAILABLE_MODELS, EmbeddingModel } from '@/types/models'
import { 
  BarChart3, 
  Zap, 
  Target, 
  MemoryStick, 
  Clock,
  TrendingUp,
  PlayCircle,
  ArrowLeftRight
} from 'lucide-react'

// Dynamically import Plotly to avoid SSR issues
const Plot = dynamic(() => import('react-plotly.js'), { 
  ssr: false,
  loading: () => <div className="w-full h-64 bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse" />
})

interface ModelComparisonResult {
  model: EmbeddingModel
  embeddings: number[][]
  processingTime: number
  similarities: number[][]
  averageSimilarity: number
  status: 'success' | 'error' | 'pending'
  error?: string
}

interface ModelComparisonProps {
  className?: string
}

export function ModelComparison({ className = '' }: ModelComparisonProps) {
  const [testSentences, setTestSentences] = useState([
    "The cat sits on the mat",
    "A feline rests on a carpet", 
    "Dogs are loyal animals",
    "Machine learning is revolutionizing technology"
  ])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [results, setResults] = useState<ModelComparisonResult[]>([])
  
  const { toast } = useToast()

  const runComparison = async () => {
    if (testSentences.filter(s => s.trim()).length < 2) {
      toast({
        title: "Need more sentences",
        description: "Please provide at least 2 sentences for comparison",
        variant: "destructive"
      })
      return
    }

    setIsAnalyzing(true)
    const filteredSentences = testSentences.filter(s => s.trim())
    
    // Initialize results with pending status
    const initialResults: ModelComparisonResult[] = AVAILABLE_MODELS.map(model => ({
      model,
      embeddings: [],
      processingTime: 0,
      similarities: [],
      averageSimilarity: 0,
      status: 'pending'
    }))
    setResults(initialResults)

    // Test each model
    for (let i = 0; i < AVAILABLE_MODELS.length; i++) {
      const model = AVAILABLE_MODELS[i]
      const startTime = Date.now()
      
      try {
        // For demo purposes, we'll simulate different results
        // In a real implementation, you'd call different model APIs
        const response = await fetch('/api/embeddings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            sentences: filteredSentences,
            model: model.id 
          })
        })

        if (!response.ok) {
          throw new Error(`API failed for ${model.name}`)
        }

        const data = await response.json()
        const processingTime = Date.now() - startTime

        // Calculate similarities between all sentence pairs
        const similarities: number[][] = []
        const embeddings = data.embeddings || []
        
        for (let j = 0; j < embeddings.length; j++) {
          similarities[j] = []
          for (let k = 0; k < embeddings.length; k++) {
            if (j === k) {
              similarities[j][k] = 1.0
            } else {
              // Calculate cosine similarity
              const a = embeddings[j]
              const b = embeddings[k]
              const dotProduct = a.reduce((sum: number, val: number, idx: number) => sum + val * b[idx], 0)
              const magnitudeA = Math.sqrt(a.reduce((sum: number, val: number) => sum + val * val, 0))
              const magnitudeB = Math.sqrt(b.reduce((sum: number, val: number) => sum + val * val, 0))
              similarities[j][k] = dotProduct / (magnitudeA * magnitudeB)
            }
          }
        }

        // Calculate average similarity (excluding diagonal)
        let totalSimilarity = 0
        let count = 0
        for (let j = 0; j < similarities.length; j++) {
          for (let k = j + 1; k < similarities[j].length; k++) {
            totalSimilarity += similarities[j][k]
            count++
          }
        }
        const averageSimilarity = count > 0 ? totalSimilarity / count : 0

        // Update results
        setResults(prev => prev.map((result, index) => 
          index === i ? {
            ...result,
            embeddings,
            processingTime,
            similarities,
            averageSimilarity,
            status: 'success'
          } : result
        ))

      } catch (error) {
        console.error(`Error with model ${model.name}:`, error)
        setResults(prev => prev.map((result, index) => 
          index === i ? {
            ...result,
            status: 'error',
            error: error instanceof Error ? error.message : 'Unknown error'
          } : result
        ))
      }
    }
    
    setIsAnalyzing(false)
    toast({
      title: "Comparison complete",
      description: "Model performance analysis finished"
    })
  }

  const getComparisonChart = () => {
    const successfulResults = results.filter(r => r.status === 'success')
    if (successfulResults.length === 0) return null

    const traces: any[] = [
      {
        x: successfulResults.map(r => r.model.name),
        y: successfulResults.map(r => r.processingTime),
        type: 'bar' as const,
        name: 'Processing Time (ms)',
        marker: { color: '#3B82F6' },
        yaxis: 'y'
      },
      {
        x: successfulResults.map(r => r.model.name),
        y: successfulResults.map(r => r.averageSimilarity),
        type: 'bar' as const,
        name: 'Avg Similarity Score',
        marker: { color: '#10B981' },
        yaxis: 'y2'
      }
    ]

    const layout: any = {
      title: 'Model Performance Comparison',
      xaxis: { title: 'Models' },
      yaxis: { 
        title: 'Processing Time (ms)',
        side: 'left' as const
      },
      yaxis2: {
        title: 'Average Similarity Score',
        side: 'right' as const,
        overlaying: 'y',
        range: [0, 1]
      },
      barmode: 'group',
      height: 400,
      margin: { l: 50, r: 50, t: 50, b: 50 }
    }

    return { data: traces, layout }
  }

  const updateTestSentence = (index: number, value: string) => {
    const newSentences = [...testSentences]
    newSentences[index] = value
    setTestSentences(newSentences)
  }

  const addTestSentence = () => {
    setTestSentences([...testSentences, ''])
  }

  const removeTestSentence = (index: number) => {
    if (testSentences.length > 2) {
      setTestSentences(testSentences.filter((_, i) => i !== index))
    }
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Test Sentences Input */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <ArrowLeftRight className="w-5 h-5 text-blue-600" />
            <span>Model Comparison</span>
          </CardTitle>
          <CardDescription>
            Compare how different embedding models perform on the same set of sentences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {testSentences.map((sentence, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Textarea
                  value={sentence}
                  onChange={(e) => updateTestSentence(index, e.target.value)}
                  placeholder={`Test sentence ${index + 1}...`}
                  className="min-h-[60px] resize-none flex-1"
                />
                {testSentences.length > 2 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeTestSentence(index)}
                    className="text-red-600 hover:text-red-700"
                  >
                    ×
                  </Button>
                )}
              </div>
            ))}
          </div>
          
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={addTestSentence}
              className="flex-1"
            >
              Add Sentence
            </Button>
            <Button
              onClick={runComparison}
              disabled={isAnalyzing}
              className="flex-1"
            >
              {isAnalyzing ? (
                <>
                  <div className="loading-dots mr-2" />
                  Comparing...
                </>
              ) : (
                <>
                  <PlayCircle className="w-4 h-4 mr-2" />
                  Compare Models
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {results.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Performance Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="w-5 h-5 text-green-600" />
                <span>Performance Metrics</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {getComparisonChart() ? (
                <Plot
                  data={getComparisonChart()!.data}
                  layout={getComparisonChart()!.layout}
                  config={{ responsive: true, displayModeBar: false }}
                  style={{ width: '100%', height: '400px' }}
                />
              ) : (
                <div className="h-64 flex items-center justify-center text-gray-500">
                  Run comparison to see performance metrics
                </div>
              )}
            </CardContent>
          </Card>

          {/* Model Results */}
          {results.map((result, index) => (
            <motion.div
              key={result.model.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`h-full ${
                result.status === 'success' ? 'border-green-200' :
                result.status === 'error' ? 'border-red-200' :
                'border-gray-200'
              }`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{result.model.name}</CardTitle>
                    <Badge variant={
                      result.status === 'success' ? 'default' :
                      result.status === 'error' ? 'destructive' :
                      'secondary'
                    }>
                      {result.status === 'pending' && isAnalyzing ? 'Testing...' : result.status}
                    </Badge>
                  </div>
                  <CardDescription>{result.model.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {result.status === 'success' && (
                    <>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-blue-500" />
                          <span>Time: {result.processingTime}ms</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Target className="w-4 h-4 text-green-500" />
                          <span>Similarity: {(result.averageSimilarity * 100).toFixed(1)}%</span>
                        </div>
                      </div>
                      
                      {/* Performance bars */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="flex items-center space-x-1">
                            <Zap className="w-3 h-3" />
                            <span>Speed</span>
                          </span>
                          <div className="flex space-x-1">
                            {Array.from({ length: 5 }, (_, i) => (
                              <div
                                key={i}
                                className={`w-2 h-2 rounded-full ${
                                  i < result.model.performance.speed ? 'bg-green-500' : 'bg-gray-200'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="flex items-center space-x-1">
                            <Target className="w-3 h-3" />
                            <span>Accuracy</span>
                          </span>
                          <div className="flex space-x-1">
                            {Array.from({ length: 5 }, (_, i) => (
                              <div
                                key={i}
                                className={`w-2 h-2 rounded-full ${
                                  i < result.model.performance.accuracy ? 'bg-blue-500' : 'bg-gray-200'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  
                  {result.status === 'error' && (
                    <div className="text-sm text-red-600 dark:text-red-400">
                      Error: {result.error}
                    </div>
                  )}
                  
                  {result.status === 'pending' && isAnalyzing && (
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Testing model performance...
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}