'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { 
  Brain, 
  Github, 
  HelpCircle, 
  Settings, 
  Download, 
  Share2, 
  BookOpen,
  ChevronDown,
  Home
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export function Header() {
  const [showHelp, setShowHelp] = useState(false)
  const [showEducationMenu, setShowEducationMenu] = useState(false)

  const educationLinks = [
    { href: '/traditional-ml', label: 'Traditional ML', description: 'Classic machine learning algorithms' },
    { href: '/ai', label: 'Artificial Intelligence', description: 'AI concepts and applications' },
    { href: '/gen-ai', label: 'Generative AI', description: 'Large language models and generation' },
    { href: '/prompting', label: 'Prompt Engineering', description: 'Effective AI communication techniques' }
  ]

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 px-6 py-4"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <Brain className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold gradient-text">
                Embeddings Visualizer
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Understand sentence similarities through AI embeddings
              </p>
            </div>
          </Link>
        </div>

        <div className="flex items-center space-x-2">
          {/* Navigation Links */}
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="text-gray-600 hover:text-blue-600"
          >
            <Link href="/">
              <Home className="w-4 h-4 mr-2" />
              Home
            </Link>
          </Button>

          {/* Education Dropdown */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowEducationMenu(!showEducationMenu)}
              className="text-gray-600 hover:text-blue-600"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Learn
              <ChevronDown className="w-3 h-3 ml-1" />
            </Button>
            
            <AnimatePresence>
              {showEducationMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute top-full right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-50"
                  onMouseLeave={() => setShowEducationMenu(false)}
                >
                  <div className="p-2">
                    <div className="px-3 py-2 text-sm font-semibold text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-gray-700">
                      Educational Resources
                    </div>
                    {educationLinks.map((link) => (
                      <Link key={link.href} href={link.href}>
                        <div className="px-3 py-3 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                          <div className="font-medium text-gray-900 dark:text-gray-100 text-sm">
                            {link.label}
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {link.description}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowHelp(!showHelp)}
            className="text-gray-600 hover:text-blue-600"
          >
            <HelpCircle className="w-4 h-4 mr-2" />
            Help
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-600 hover:text-blue-600"
          >
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-600 hover:text-blue-600"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-600 hover:text-blue-600"
          >
            <Settings className="w-4 h-4" />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-600 hover:text-blue-600"
            onClick={() => window.open('https://github.com', '_blank')}
          >
            <Github className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {showHelp && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800"
        >
          <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
            How to use Embeddings Visualizer
          </h3>
          <div className="text-sm text-blue-800 dark:text-blue-200 space-y-2">
            <p>• <strong>Add sentences:</strong> Enter sentences in the input area to generate embeddings</p>
            <p>• <strong>Compare similarities:</strong> View cosine similarity, distance metrics, and interpretations</p>
            <p>• <strong>Visualize:</strong> Use PCA or t-SNE to see sentences in 2D/3D space</p>
            <p>• <strong>Model comparison:</strong> Compare how different models understand sentence relationships</p>
            <p>• <strong>Educational resources:</strong> Click "Learn" to access guides on ML, AI, and prompt engineering</p>
            <p>• <strong>History:</strong> All your analyses are automatically saved and can be revisited</p>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}