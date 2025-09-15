'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  MessageCircle, 
  Lightbulb, 
  Code, 
  Target, 
  Zap, 
  BookOpen,
  ExternalLink,
  Youtube,
  FileText,
  Brain,
  Sparkles
} from 'lucide-react'

export default function PromptingPage() {
  const promptingTechniques = [
    {
      name: "Zero-Shot Prompting",
      category: "Basic",
      description: "Asking the AI to perform a task without providing any examples",
      example: "Translate this text to French: 'Hello, how are you?'",
      effectiveness: "Good",
      complexity: "Beginner",
      icon: <Target className="w-5 h-5" />
    },
    {
      name: "Few-Shot Prompting",
      category: "Intermediate",
      description: "Providing a few examples to help the AI understand the desired output format",
      example: "Sentiment: Positive\nText: I love this!\n\nSentiment: Negative\nText: This is terrible.\n\nSentiment: ?\nText: It's okay.",
      effectiveness: "Very Good",
      complexity: "Beginner",
      icon: <Lightbulb className="w-5 h-5" />
    },
    {
      name: "Chain-of-Thought (CoT)",
      category: "Advanced",
      description: "Encouraging the AI to show its reasoning process step by step",
      example: "Let's think step by step: To solve 15 × 23...",
      effectiveness: "Excellent",
      complexity: "Intermediate",
      icon: <Brain className="w-5 h-5" />
    },
    {
      name: "Tree of Thoughts",
      category: "Advanced",
      description: "Exploring multiple reasoning paths simultaneously",
      example: "Consider these three approaches: 1) Mathematical, 2) Logical, 3) Creative...",
      effectiveness: "Excellent",
      complexity: "Advanced",
      icon: <Sparkles className="w-5 h-5" />
    },
    {
      name: "Role-Based Prompting",
      category: "Intermediate",
      description: "Asking the AI to adopt a specific role or persona",
      example: "You are a Python expert. Explain this code:",
      effectiveness: "Very Good",
      complexity: "Beginner",
      icon: <MessageCircle className="w-5 h-5" />
    },
    {
      name: "Prompt Chaining",
      category: "Advanced",
      description: "Breaking complex tasks into smaller, connected prompts",
      example: "First, analyze this data. Then, using that analysis, suggest improvements.",
      effectiveness: "Excellent",
      complexity: "Advanced",
      icon: <Code className="w-5 h-5" />
    }
  ]

  const promptFrameworks = [
    {
      name: "STAR Framework",
      description: "Situation, Task, Action, Result - structured approach for clear prompts",
      example: "Situation: E-commerce website\nTask: Improve conversion rate\nAction: Analyze user behavior\nResult: Specific recommendations"
    },
    {
      name: "CLEAR Framework", 
      description: "Context, Length, Examples, Audience, Role - comprehensive prompt structure",
      example: "Context: Marketing campaign\nLength: 2 paragraphs\nExamples: Include metrics\nAudience: Executives\nRole: Marketing analyst"
    },
    {
      name: "CREATE Framework",
      description: "Character, Request, Examples, Adjustments, Type, Extras - detailed prompt engineering",
      example: "Character: Senior developer\nRequest: Code review\nExamples: Previous reviews\nAdjustments: Focus on security\nType: Detailed analysis\nExtras: Include best practices"
    }
  ]

  const resources = [
    {
      title: "OpenAI Prompt Engineering Guide",
      description: "Official guide from OpenAI on effective prompting techniques",
      url: "https://platform.openai.com/docs/guides/prompt-engineering",
      type: "Documentation",
      icon: <FileText className="w-4 h-4" />
    },
    {
      title: "Anthropic Prompt Library",
      description: "Collection of prompts for various use cases with Claude",
      url: "https://docs.anthropic.com/claude/prompt-library",
      type: "Library",
      icon: <BookOpen className="w-4 h-4" />
    },
    {
      title: "LangChain Prompt Templates",
      description: "Reusable prompt templates for building AI applications",
      url: "https://python.langchain.com/docs/modules/model_io/prompts/",
      type: "Framework",
      icon: <Code className="w-4 h-4" />
    },
    {
      title: "PromptBase",
      description: "Marketplace for buying and selling quality prompts",
      url: "https://promptbase.com/",
      type: "Marketplace",
      icon: <Sparkles className="w-4 h-4" />
    },
    {
      title: "Awesome Prompts",
      description: "Curated list of ChatGPT and other AI prompts",
      url: "https://github.com/f/awesome-chatgpt-prompts",
      type: "Repository",
      icon: <Code className="w-4 h-4" />
    },
    {
      title: "Prompt Engineering Institute", 
      description: "Courses and certifications in prompt engineering",
      url: "https://www.promptengineering.org/",
      type: "Education",
      icon: <BookOpen className="w-4 h-4" />
    }
  ]

  const videoResources = [
    {
      title: "Prompt Engineering Tutorial by Andrew Ng",
      description: "Complete course on prompt engineering from DeepLearning.AI",
      url: "https://www.youtube.com/watch?v=H4YK_7MAckk",
      channel: "DeepLearning.AI"
    },
    {
      title: "Advanced Prompt Engineering Techniques",
      description: "Deep dive into chain-of-thought and other advanced methods",
      url: "https://www.youtube.com/watch?v=dOxUroR57xs",
      channel: "AI Explained"
    },
    {
      title: "ChatGPT Prompt Engineering for Developers",
      description: "Practical guide for developers using GPT models",
      url: "https://www.youtube.com/watch?v=dOxUroR57xs",
      channel: "freeCodeCamp"
    },
    {
      title: "The Art of Prompt Engineering",
      description: "Creative approaches to getting better AI outputs",
      url: "https://www.youtube.com/watch?v=dOxUroR57xs",
      channel: "Two Minute Papers"
    }
  ]

  const getCategoryColor = (category: string) => {
    const colors = {
      "Basic": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      "Intermediate": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      "Advanced": "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
    }
    return colors[category as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getEffectivenessColor = (effectiveness: string) => {
    const colors = {
      "Good": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      "Very Good": "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
      "Excellent": "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200"
    }
    return colors[effectiveness as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-emerald-900/20 dark:via-gray-900 dark:to-teal-900/20">
      <div className="container mx-auto px-6 py-8 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <MessageCircle className="w-8 h-8 text-emerald-600 mr-3" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Prompt Engineering
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Master the art and science of communicating with AI models effectively. Learn techniques 
            to get better, more accurate, and more useful responses from language models.
          </p>
        </motion.div>

        {/* Techniques Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8 text-center">
            Prompting Techniques
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {promptingTechniques.map((technique, index) => (
              <motion.div
                key={technique.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.02 }}
                className="h-full"
              >
                <Card className="h-full shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-emerald-500">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {technique.icon}
                        <CardTitle className="text-lg">{technique.name}</CardTitle>
                      </div>
                      <Badge className={getEffectivenessColor(technique.effectiveness)}>
                        {technique.effectiveness}
                      </Badge>
                    </div>
                    <Badge className={getCategoryColor(technique.category)} variant="secondary">
                      {technique.category}
                    </Badge>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="text-sm">
                      {technique.description}
                    </CardDescription>
                    
                    <div>
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Example:
                      </p>
                      <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg text-sm text-gray-600 dark:text-gray-400">
                        {technique.example}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Complexity:</span>
                      <Badge variant="outline">{technique.complexity}</Badge>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Frameworks Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8 text-center">
            Prompt Frameworks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {promptFrameworks.map((framework, index) => (
              <motion.div
                key={framework.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="h-full shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-xl text-emerald-700 dark:text-emerald-300">
                      {framework.name}
                    </CardTitle>
                    <CardDescription>{framework.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-lg">
                      <p className="text-sm font-medium text-emerald-800 dark:text-emerald-200 mb-2">
                        Example Structure:
                      </p>
                      <div className="text-sm text-emerald-700 dark:text-emerald-300 whitespace-pre-line">
                        {framework.example}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Resources Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8 text-center">
            Resources & Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource, index) => (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="h-full shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {resource.icon}
                        <CardTitle className="text-lg">{resource.title}</CardTitle>
                      </div>
                      <Badge variant="outline">{resource.type}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription>{resource.description}</CardDescription>
                    <Button 
                      asChild 
                      className="w-full"
                      variant="outline"
                    >
                      <a href={resource.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Visit Resource
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Video Resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8 text-center">
            Educational Videos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {videoResources.map((video, index) => (
              <motion.div
                key={video.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-red-500">
                  <CardHeader className="pb-3">
                    <div className="flex items-center space-x-2">
                      <Youtube className="w-5 h-5 text-red-600" />
                      <CardTitle className="text-lg">{video.title}</CardTitle>
                    </div>
                    <CardDescription className="text-sm text-gray-600">
                      by {video.channel}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {video.description}
                    </p>
                    <Button 
                      asChild 
                      className="w-full bg-red-600 hover:bg-red-700"
                    >
                      <a href={video.url} target="_blank" rel="noopener noreferrer">
                        <Youtube className="w-4 h-4 mr-2" />
                        Watch on YouTube
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="text-center"
        >
          <Card className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-xl">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Ready to Practice Prompting?</h3>
              <p className="text-lg mb-6 opacity-90">
                Apply these techniques with our embeddings visualizer and see the difference 
                good prompting makes.
              </p>
              <Button 
                asChild 
                size="lg" 
                className="bg-white text-emerald-600 hover:bg-gray-100"
              >
                <a href="/">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Try Prompt Engineering
                </a>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}