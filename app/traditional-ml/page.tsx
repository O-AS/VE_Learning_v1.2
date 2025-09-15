'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Brain, 
  TrendingUp, 
  Target, 
  BookOpen, 
  ExternalLink,
  Play,
  Code2,
  Database,
  BarChart3,
  GitBranch,
  Lightbulb,
  Clock
} from 'lucide-react'

export default function TraditionalMLPage() {
  const mlAlgorithms = [
    {
      name: "Linear Regression",
      category: "Supervised",
      description: "Predicts continuous values by finding the best linear relationship between variables",
      useCase: "House price prediction, stock analysis",
      complexity: "Beginner",
      icon: <TrendingUp className="w-5 h-5" />
    },
    {
      name: "Decision Trees",
      category: "Supervised",
      description: "Creates a tree-like model of decisions for classification or regression",
      useCase: "Medical diagnosis, credit approval",
      complexity: "Beginner",
      icon: <GitBranch className="w-5 h-5" />
    },
    {
      name: "Random Forest",
      category: "Ensemble",
      description: "Combines multiple decision trees to improve accuracy and reduce overfitting",
      useCase: "Feature importance, robust predictions",
      complexity: "Intermediate",
      icon: <Database className="w-5 h-5" />
    },
    {
      name: "Support Vector Machines",
      category: "Supervised",
      description: "Finds the optimal boundary to separate different classes of data",
      useCase: "Text classification, image recognition",
      complexity: "Advanced",
      icon: <Target className="w-5 h-5" />
    },
    {
      name: "K-Means Clustering",
      category: "Unsupervised",
      description: "Groups data into k clusters based on similarity",
      useCase: "Customer segmentation, data exploration",
      complexity: "Intermediate",
      icon: <BarChart3 className="w-5 h-5" />
    }
  ]

  const resources = [
    {
      title: "Scikit-learn Documentation",
      description: "The most comprehensive Python library for machine learning. Contains algorithms for classification, regression, clustering, and dimensionality reduction with excellent examples.",
      url: "https://scikit-learn.org/stable/",
      type: "Documentation",
      readTime: "30 min",
      difficulty: "Beginner"
    },
    {
      title: "Machine Learning Course by Andrew Ng",
      description: "Stanford's legendary ML course that launched thousands of careers. Covers fundamentals of supervised learning, unsupervised learning, and neural networks.",
      url: "https://www.coursera.org/learn/machine-learning",
      type: "Course",
      readTime: "11 weeks",
      difficulty: "Intermediate"
    },
    {
      title: "Hands-On Machine Learning",
      description: "The practical developer's guide to ML by Aurélien Géron. Learn by building real systems with scikit-learn and TensorFlow.",
      url: "https://www.oreilly.com/library/view/hands-on-machine-learning/9781492032632/",
      type: "Book",
      readTime: "20 hours",
      difficulty: "Intermediate"
    },
    {
      title: "Kaggle Learn",
      description: "Free, hands-on micro-courses covering Python, ML, data visualization, and feature engineering. Run code directly in your browser.",
      url: "https://www.kaggle.com/learn",
      type: "Tutorial",
      readTime: "2-4 hours each",
      difficulty: "Beginner"
    }
  ]

  const videos = [
    {
      title: "Machine Learning Explained",
      channel: "3Blue1Brown",
      description: "Visual explanation of neural networks and backpropagation",
      url: "https://www.youtube.com/watch?v=aircAruvnKk",
      duration: "19 min"
    },
    {
      title: "StatQuest Machine Learning",
      channel: "StatQuest with Josh Starmer",
      description: "Clear explanations of ML concepts with great visualizations",
      url: "https://www.youtube.com/c/joshstarmer",
      duration: "Playlist"
    },
    {
      title: "ML from Scratch",
      channel: "Sentdex",
      description: "Building ML algorithms from scratch in Python",
      url: "https://www.youtube.com/c/sentdex",
      duration: "Series"
    }
  ]

  const codingBenefits = [
    {
      title: "Data-Driven Decisions",
      description: "Make informed choices based on patterns in your data rather than gut feelings",
      icon: <BarChart3 className="w-6 h-6 text-blue-600" />
    },
    {
      title: "Automation & Efficiency",
      description: "Automate repetitive tasks and optimize processes using predictive models",
      icon: <Target className="w-6 h-6 text-green-600" />
    },
    {
      title: "Better User Experiences",
      description: "Create personalized recommendations and intelligent features in your applications",
      icon: <Brain className="w-6 h-6 text-purple-600" />
    },
    {
      title: "Career Advancement",
      description: "ML skills are highly valued across industries - from healthcare to finance to tech",
      icon: <TrendingUp className="w-6 h-6 text-orange-600" />
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <div className="flex items-center justify-center space-x-3">
            <Brain className="w-12 h-12 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              Traditional Machine Learning
            </h1>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Explore the foundational algorithms that power data science and AI. Learn how traditional ML 
            techniques solve real-world problems and enhance your coding projects.
          </p>
        </motion.div>

        {/* Quick Concepts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Lightbulb className="w-6 h-6 text-blue-600" />
                <span>Quick Start Concepts</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <h4 className="font-semibold text-blue-800 dark:text-blue-200">Supervised Learning</h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    Learn from labeled examples to predict outcomes. Like teaching a child with flashcards - show input/output pairs until they learn the pattern.
                  </p>
                  <div className="text-xs text-blue-600 dark:text-blue-400">Examples: Email spam detection, house price prediction</div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-green-800 dark:text-green-200">Unsupervised Learning</h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    Find hidden patterns in data without labels. Like sorting books by topic when you don't know the categories in advance.
                  </p>
                  <div className="text-xs text-green-600 dark:text-green-400">Examples: Customer segmentation, data compression</div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-purple-800 dark:text-purple-200">Classification</h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    Put things into categories. Is this email spam or not? Will a customer buy this product? Each item gets a label.
                  </p>
                  <div className="text-xs text-purple-600 dark:text-purple-400">Output: Categories (spam/not spam, cat/dog)</div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-orange-800 dark:text-orange-200">Regression</h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    Predict numerical values. How much will this house sell for? What will the temperature be tomorrow?
                  </p>
                  <div className="text-xs text-orange-600 dark:text-orange-400">Output: Numbers ($250,000, 23°C)</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* ML Algorithms */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Code2 className="w-6 h-6 text-indigo-600" />
                <span>Core Algorithms</span>
              </CardTitle>
              <CardDescription>
                Essential machine learning algorithms every developer should know
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mlAlgorithms.map((algorithm, index) => (
                  <motion.div
                    key={algorithm.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="text-blue-600">
                        {algorithm.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {algorithm.name}
                          </h3>
                          <Badge variant="secondary" className="text-xs">
                            {algorithm.complexity}
                          </Badge>
                        </div>
                        <Badge variant="outline" className="mb-2 text-xs">
                          {algorithm.category}
                        </Badge>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                          {algorithm.description}
                        </p>
                        <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                          Use case: {algorithm.useCase}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Benefits for Coding */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="w-6 h-6 text-green-600" />
                <span>Benefits for Developers</span>
              </CardTitle>
              <CardDescription>
                How machine learning skills enhance your coding career and projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {codingBenefits.map((benefit, index) => (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="flex items-start space-x-4"
                  >
                    {benefit.icon}
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        {benefit.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Learning Resources */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Documentation & Courses */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BookOpen className="w-6 h-6 text-purple-600" />
                  <span>Learning Resources</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {resources.map((resource, index) => (
                    <motion.div
                      key={resource.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * index }}
                      whileHover={{ scale: 1.02 }}
                      className="group p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-md transition-all duration-300 cursor-pointer"
                      onClick={() => window.open(resource.url, '_blank', 'noopener,noreferrer')}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                              {resource.title}
                            </h3>
                            <Badge variant="outline" className="text-xs">
                              {resource.type}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                            {resource.description}
                          </p>
                          <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                            <span className="flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span>{resource.readTime}</span>
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              resource.difficulty === 'Beginner' 
                                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                                : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
                            }`}>
                              {resource.difficulty}
                            </span>
                          </div>
                        </div>
                        <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors ml-3" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Video Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Play className="w-6 h-6 text-red-600" />
                  <span>Video Learning</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {videos.map((video, index) => (
                    <div
                      key={video.title}
                      className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg"
                    >
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-medium text-gray-900 dark:text-white">
                            {video.title}
                          </h3>
                          <Badge variant="outline" className="text-xs">
                            {video.duration}
                          </Badge>
                        </div>
                        <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-1">
                          {video.channel}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          {video.description}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => window.open(video.url, '_blank')}
                        className="ml-3"
                      >
                        <Play className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <Card className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Ready to Start Your ML Journey?</h2>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                Begin with our interactive embeddings visualizer to understand how machines 
                interpret and compare text data - a fundamental concept in modern AI.
              </p>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => window.location.href = '/'}
                className="font-semibold"
              >
                Try Embeddings Visualizer
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}