'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Brain, 
  Sparkles, 
  MessageSquare, 
  Image, 
  Music, 
  Video, 
  Code,
  ExternalLink,
  BookOpen,
  Youtube,
  FileText
} from 'lucide-react'

export default function GenAIPage() {
  const genAITechnologies = [
    {
      name: "Large Language Models (LLMs)",
      category: "Text Generation",
      description: "Advanced neural networks trained on vast text data to understand and generate human-like text",
      examples: ["GPT-4", "Claude", "Gemini", "LLaMA"],
      useCase: "Content writing, code generation, question answering",
      complexity: "Advanced",
      icon: <MessageSquare className="w-5 h-5" />
    },
    {
      name: "Diffusion Models",
      category: "Image Generation", 
      description: "Generate high-quality images from text descriptions using iterative denoising process",
      examples: ["DALL-E", "Midjourney", "Stable Diffusion"],
      useCase: "Art creation, design, visual content",
      complexity: "Advanced",
      icon: <Image className="w-5 h-5" />
    },
    {
      name: "Transformer Architecture",
      category: "Foundation",
      description: "Attention-based neural network architecture that revolutionized AI",
      examples: ["BERT", "GPT", "T5", "Vision Transformer"],
      useCase: "Language understanding, computer vision",
      complexity: "Expert",
      icon: <Brain className="w-5 h-5" />
    },
    {
      name: "Multimodal AI",
      category: "Cross-Modal",
      description: "AI systems that can process and understand multiple types of data simultaneously",
      examples: ["GPT-4V", "CLIP", "DALL-E", "Flamingo"],
      useCase: "Image captioning, visual Q&A, content creation",
      complexity: "Advanced",
      icon: <Sparkles className="w-5 h-5" />
    },
    {
      name: "Audio Generation",
      category: "Audio/Music",
      description: "AI models that can generate music, speech, and other audio content",
      examples: ["MusicLM", "Jukebox", "WaveNet", "Tacotron"],
      useCase: "Music composition, voice synthesis, audio effects",
      complexity: "Intermediate",
      icon: <Music className="w-5 h-5" />
    },
    {
      name: "Video Generation",
      category: "Video",
      description: "AI systems capable of generating and editing video content from text or other inputs",
      examples: ["Sora", "RunwayML", "Pika Labs", "Stable Video"],
      useCase: "Video creation, animation, film production",
      complexity: "Advanced",
      icon: <Video className="w-5 h-5" />
    }
  ]

  const resources = [
    {
      title: "Hugging Face Transformers",
      description: "State-of-the-art pre-trained models for NLP, computer vision, and audio",
      url: "https://huggingface.co/transformers/",
      type: "Library",
      icon: <Code className="w-4 h-4" />
    },
    {
      title: "OpenAI API Documentation",
      description: "Official documentation for GPT models and APIs",
      url: "https://platform.openai.com/docs",
      type: "Documentation",
      icon: <FileText className="w-4 h-4" />
    },
    {
      title: "Anthropic Claude",
      description: "Constitutional AI and Claude model documentation",
      url: "https://docs.anthropic.com/",
      type: "Documentation",
      icon: <FileText className="w-4 h-4" />
    },
    {
      title: "Attention Is All You Need",
      description: "The original Transformer paper that revolutionized AI",
      url: "https://arxiv.org/abs/1706.03762",
      type: "Research Paper",
      icon: <BookOpen className="w-4 h-4" />
    },
    {
      title: "LangChain",
      description: "Framework for developing applications powered by language models",
      url: "https://python.langchain.com/",
      type: "Framework",
      icon: <Code className="w-4 h-4" />
    },
    {
      title: "Stable Diffusion",
      description: "Open-source text-to-image model and community",
      url: "https://stability.ai/stable-diffusion",
      type: "Model",
      icon: <Image className="w-4 h-4" />
    }
  ]

  const videoResources = [
    {
      title: "Neural Networks Explained by 3Blue1Brown",
      description: "Visual explanation of how neural networks work",
      url: "https://www.youtube.com/watch?v=aircAruvnKk",
      channel: "3Blue1Brown"
    },
    {
      title: "Attention in transformers, visually explained",
      description: "Understanding the attention mechanism in transformers",
      url: "https://www.youtube.com/watch?v=eMlx5fFNoYc",
      channel: "3Blue1Brown"
    },
    {
      title: "GPT, GPT-2, GPT-3, GPT-4 Explained",
      description: "Evolution of GPT models and their capabilities",
      url: "https://www.youtube.com/watch?v=kCc8FmEb1nY",
      channel: "CodeEmporium"
    },
    {
      title: "How Stable Diffusion Works",
      description: "Deep dive into diffusion models for image generation",
      url: "https://www.youtube.com/watch?v=1CIpzeNxIhU",
      channel: "Computerphile"
    }
  ]

  const getCategoryColor = (category: string) => {
    const colors = {
      "Text Generation": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      "Image Generation": "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
      "Foundation": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      "Cross-Modal": "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
      "Audio/Music": "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200",
      "Video": "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200"
    }
    return colors[category as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const getComplexityColor = (complexity: string) => {
    const colors = {
      "Intermediate": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      "Advanced": "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
      "Expert": "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
    }
    return colors[complexity as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-purple-900/20 dark:via-gray-900 dark:to-blue-900/20">
      <div className="container mx-auto px-6 py-8 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-purple-600 mr-3" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Generative AI & LLMs
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Explore the cutting-edge world of generative artificial intelligence, from large language models 
            to multimodal AI systems that are transforming how we create and interact with content.
          </p>
        </motion.div>

        {/* Technologies Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8 text-center">
            Core Technologies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {genAITechnologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.02 }}
                className="h-full"
              >
                <Card className="h-full shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-purple-500">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {tech.icon}
                        <CardTitle className="text-lg">{tech.name}</CardTitle>
                      </div>
                      <Badge className={getComplexityColor(tech.complexity)}>
                        {tech.complexity}
                      </Badge>
                    </div>
                    <Badge className={getCategoryColor(tech.category)} variant="secondary">
                      {tech.category}
                    </Badge>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="text-sm">
                      {tech.description}
                    </CardDescription>
                    
                    <div>
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Examples:
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {tech.examples.map((example, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {example}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Use Case:
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {tech.useCase}
                      </p>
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
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8 text-center">
            Resources & Documentation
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
          transition={{ delay: 0.6 }}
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
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <Card className="bg-gradient-to-r from-purple-500 to-blue-600 text-white shadow-xl">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Ready to Explore Generative AI?</h3>
              <p className="text-lg mb-6 opacity-90">
                Start experimenting with embeddings and see how these technologies work in practice.
              </p>
              <Button 
                asChild 
                size="lg" 
                className="bg-white text-purple-600 hover:bg-gray-100"
              >
                <a href="/">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Try the Embeddings Visualizer
                </a>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}