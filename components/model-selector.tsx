'use client'

import { useState } from 'react'
import { ChevronDown, Check, Zap, Target, MemoryStick, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { AVAILABLE_MODELS, EmbeddingModel, ModelCategory } from '@/types/models'

interface ModelSelectorProps {
  selectedModel: string
  onModelChange: (modelId: string) => void
  className?: string
  showDetails?: boolean
}

export function ModelSelector({ 
  selectedModel, 
  onModelChange, 
  className = '',
  showDetails = false 
}: ModelSelectorProps) {
  const [showModelDetails, setShowModelDetails] = useState(false)
  
  const currentModel = AVAILABLE_MODELS.find(model => model.id === selectedModel) || AVAILABLE_MODELS[0]

  const getCategoryColor = (category: ModelCategory) => {
    switch (category) {
      case 'mini': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'standard': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'large': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
    }
  }

  const getPerformanceIcon = (metric: 'speed' | 'accuracy' | 'memoryUsage') => {
    switch (metric) {
      case 'speed': return <Zap className="w-3 h-3" />
      case 'accuracy': return <Target className="w-3 h-3" />
      case 'memoryUsage': return <MemoryStick className="w-3 h-3" />
    }
  }

  const renderPerformanceBar = (value: number, max: number = 5) => {
    return (
      <div className="flex space-x-1">
        {Array.from({ length: max }, (_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full ${
              i < value ? 'bg-green-500' : 'bg-gray-200 dark:bg-gray-700'
            }`}
          />
        ))}
      </div>
    )
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Model Selector Dropdown */}
      <div className="flex items-center space-x-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="w-full max-w-md justify-between bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm"
            >
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="font-medium">{currentModel.name}</span>
                <Badge variant="secondary" className={getCategoryColor(currentModel.category)}>
                  {currentModel.category}
                </Badge>
              </div>
              <ChevronDown className="w-4 h-4 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-96 max-h-96 overflow-y-auto bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border shadow-xl">
            <DropdownMenuLabel className="text-sm font-semibold">
              Select Embedding Model
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            
            {(['mini', 'standard', 'large'] as ModelCategory[]).map(category => {
                const models = AVAILABLE_MODELS.filter(model => model.category === category)
                if (models.length === 0) return null
                
                return (
                  <div key={category}>
                    <DropdownMenuLabel className="text-xs text-gray-500 uppercase tracking-wide">
                      {category} Models
                    </DropdownMenuLabel>
                    {models.map((model) => (
                      <DropdownMenuItem
                        key={model.id}
                        onClick={() => onModelChange(model.id)}
                        className="flex flex-col items-start py-4 space-y-2"
                      >
                        <div className="w-full flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">{model.name}</span>
                            {selectedModel === model.id && (
                              <Check className="w-4 h-4 text-green-600" />
                            )}
                            <Badge variant="secondary" className={getCategoryColor(model.category)}>
                              {model.category}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="w-full space-y-2">
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            {model.description}
                          </p>
                          
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-gray-500">
                              {model.provider} • {model.dimensions} dimensions
                            </span>
                          </div>
                          
                          {/* Performance indicators */}
                          <div className="grid grid-cols-3 gap-3 text-xs">
                            <div className="flex items-center space-x-1">
                              <Zap className="w-3 h-3 text-yellow-600" />
                              <span>Speed</span>
                              {renderPerformanceBar(model.performance.speed)}
                            </div>
                            <div className="flex items-center space-x-1">
                              <Target className="w-3 h-3 text-blue-600" />
                              <span>Accuracy</span>
                              {renderPerformanceBar(model.performance.accuracy)}
                            </div>
                            <div className="flex items-center space-x-1">
                              <MemoryStick className="w-3 h-3 text-purple-600" />
                              <span>Memory</span>
                              {renderPerformanceBar(model.performance.memoryUsage)}
                            </div>
                          </div>
                          
                          {/* Capabilities */}
                          <div className="flex flex-wrap gap-1">
                            {model.capabilities.slice(0, 3).map((capability, idx) => (
                              <span 
                                key={idx}
                                className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded text-xs"
                              >
                                {capability}
                              </span>
                            ))}
                            {model.capabilities.length > 3 && (
                              <span className="text-gray-500 text-xs">
                                +{model.capabilities.length - 3} more
                              </span>
                            )}
                          </div>
                        </div>
                      </DropdownMenuItem>
                    ))}
                    <DropdownMenuSeparator />
                  </div>
                )
              })
            }
          </DropdownMenuContent>
        </DropdownMenu>

        {showDetails && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowModelDetails(!showModelDetails)}
            className="text-gray-600 hover:text-blue-600"
          >
            <Info className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Model Details Card */}
      {showDetails && showModelDetails && (
        <Card className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-blue-200 dark:border-blue-800">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{currentModel.name}</CardTitle>
              <Badge className={getCategoryColor(currentModel.category)}>
                {currentModel.category}
              </Badge>
            </div>
            <CardDescription>{currentModel.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Technical Specs */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Provider</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{currentModel.provider}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Dimensions</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{currentModel.dimensions}D</p>
              </div>
            </div>

            {/* Performance Metrics */}
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Performance</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {getPerformanceIcon('speed')}
                    <span className="text-sm">Speed</span>
                  </div>
                  {renderPerformanceBar(currentModel.performance.speed)}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {getPerformanceIcon('accuracy')}
                    <span className="text-sm">Accuracy</span>
                  </div>
                  {renderPerformanceBar(currentModel.performance.accuracy)}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {getPerformanceIcon('memoryUsage')}
                    <span className="text-sm">Memory</span>
                  </div>
                  {renderPerformanceBar(6 - currentModel.performance.memoryUsage)}
                </div>
              </div>
            </div>

            {/* Capabilities */}
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Capabilities</p>
              <div className="flex flex-wrap gap-1">
                {currentModel.capabilities.map((capability, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {capability}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Limitations */}
            {currentModel.limitations && currentModel.limitations.length > 0 && (
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Limitations</p>
                <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
                  {currentModel.limitations.map((limitation, index) => (
                    <li key={index} className="flex items-start space-x-1">
                      <span>•</span>
                      <span>{limitation}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
