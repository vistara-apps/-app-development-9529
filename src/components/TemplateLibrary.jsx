import React, { useState } from 'react'
import { Search, Filter, Eye, Copy, Star } from 'lucide-react'

const TemplateLibrary = ({ onSelectTemplate }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedTemplate, setSelectedTemplate] = useState(null)

  const categories = [
    { id: 'all', name: 'All Templates' },
    { id: 'social-media', name: 'Social Media' },
    { id: 'email', name: 'Email Marketing' },
    { id: 'ads', name: 'Ad Creative' },
    { id: 'content', name: 'Content Marketing' }
  ]

  const templates = [
    {
      id: 1,
      name: 'SaaS Product Launch',
      category: 'social-media',
      industry: 'Technology',
      description: 'Complete social media campaign template for launching a new SaaS product with audience engagement focus.',
      rating: 4.8,
      uses: 156,
      preview: {
        goal: 'Launch new SaaS product and generate leads',
        audience: 'B2B decision makers, tech professionals',
        content: 'LinkedIn thought leadership posts, Twitter product teasers, Instagram behind-the-scenes content'
      },
      popular: true
    },
    {
      id: 2,
      name: 'E-commerce Holiday Sale',
      category: 'email',
      industry: 'Retail',
      description: 'High-converting email sequence for holiday promotions with urgency and social proof.',
      rating: 4.9,
      uses: 203,
      preview: {
        goal: 'Maximize holiday sales revenue',
        audience: 'Previous customers and email subscribers',
        content: 'Pre-sale teasers, flash sale announcements, last-chance reminders'
      },
      popular: true
    },
    {
      id: 3,
      name: 'Local Business Awareness',
      category: 'ads',
      industry: 'Local Business',
      description: 'Facebook and Google ads template to increase local visibility and foot traffic.',
      rating: 4.6,
      uses: 89,
      preview: {
        goal: 'Increase local brand awareness and store visits',
        audience: 'Local residents within 10-mile radius',
        content: 'Location-based ads, community event promotions, customer testimonials'
      },
      popular: false
    },
    {
      id: 4,
      name: 'Thought Leadership Content',
      category: 'content',
      industry: 'Professional Services',
      description: 'Blog and LinkedIn content strategy to establish industry expertise and authority.',
      rating: 4.7,
      uses: 134,
      preview: {
        goal: 'Establish thought leadership and generate qualified leads',
        audience: 'Industry professionals and potential clients',
        content: 'Industry insights, case studies, opinion pieces, trend analysis'
      },
      popular: false
    },
    {
      id: 5,
      name: 'App User Onboarding',
      category: 'email',
      industry: 'Mobile Apps',
      description: 'Email sequence to improve app user engagement and reduce churn rates.',
      rating: 4.5,
      uses: 76,
      preview: {
        goal: 'Improve user activation and reduce churn',
        audience: 'New app users and trial members',
        content: 'Welcome series, feature tutorials, usage tips, upgrade prompts'
      },
      popular: false
    },
    {
      id: 6,
      name: 'Webinar Promotion',
      category: 'social-media',
      industry: 'Education',
      description: 'Multi-channel campaign to promote webinars and maximize registration rates.',
      rating: 4.8,
      uses: 167,
      preview: {
        goal: 'Maximize webinar registrations and attendance',
        audience: 'Industry professionals seeking education',
        content: 'Teaser posts, speaker spotlights, countdown content, replay promotions'
      },
      popular: true
    }
  ]

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.industry.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleTemplateSelect = (template) => {
    if (onSelectTemplate) {
      onSelectTemplate(template)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">
          Campaign Template Library
        </h1>
        <p className="text-xl text-gray-200 max-w-3xl mx-auto">
          Browse proven campaign templates from successful businesses. Use them as starting points for your AI-generated campaigns.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="glass-effect rounded-2xl p-6 mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search templates..."
              className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <div className="lg:w-64">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id} className="bg-gray-800">
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <div key={template.id} className="glass-effect rounded-2xl p-6 hover:scale-105 transition-transform">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">{template.name}</h3>
                <div className="flex items-center space-x-2">
                  <span className="text-xs bg-white/20 text-gray-200 px-2 py-1 rounded-full">
                    {template.industry}
                  </span>
                  {template.popular && (
                    <span className="text-xs bg-gradient-accent text-white px-2 py-1 rounded-full flex items-center">
                      <Star className="w-3 h-3 mr-1" />
                      Popular
                    </span>
                  )}
                </div>
              </div>
              
              <div className="text-right">
                <div className="flex items-center text-yellow-400 text-sm mb-1">
                  <Star className="w-4 h-4 mr-1" />
                  {template.rating}
                </div>
                <div className="text-xs text-gray-300">{template.uses} uses</div>
              </div>
            </div>

            <p className="text-gray-300 text-sm mb-4 line-clamp-3">{template.description}</p>

            <div className="bg-white/10 rounded-lg p-3 mb-4">
              <div className="text-xs text-gray-300 mb-1">Preview:</div>
              <div className="text-sm text-white">{template.preview.goal}</div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => setSelectedTemplate(template)}
                className="flex-1 bg-white/20 text-white py-2 px-3 rounded-lg hover:bg-white/30 transition-colors flex items-center justify-center space-x-2 text-sm"
              >
                <Eye className="w-4 h-4" />
                <span>Preview</span>
              </button>
              
              <button
                onClick={() => handleTemplateSelect(template)}
                className="flex-1 bg-gradient-accent text-white py-2 px-3 rounded-lg hover:opacity-90 transition-opacity text-sm font-medium"
              >
                Use Template
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <Filter className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No templates found</h3>
          <p className="text-gray-300">Try adjusting your search or filter criteria.</p>
        </div>
      )}

      {/* Template Preview Modal */}
      {selectedTemplate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl shadow-modal max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedTemplate.name}</h2>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span className="bg-gray-100 px-2 py-1 rounded">{selectedTemplate.industry}</span>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-500 mr-1" />
                    {selectedTemplate.rating}
                  </div>
                  <span>{selectedTemplate.uses} uses</span>
                </div>
              </div>
              
              <button
                onClick={() => setSelectedTemplate(null)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Description</h3>
                <p className="text-gray-600">{selectedTemplate.description}</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Campaign Goal</h3>
                <p className="text-gray-600">{selectedTemplate.preview.goal}</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Target Audience</h3>
                <p className="text-gray-600">{selectedTemplate.preview.audience}</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Content Strategy</h3>
                <p className="text-gray-600">{selectedTemplate.preview.content}</p>
              </div>
            </div>

            <div className="flex space-x-3 mt-8">
              <button
                onClick={() => setSelectedTemplate(null)}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              
              <button
                onClick={() => {
                  handleTemplateSelect(selectedTemplate)
                  setSelectedTemplate(null)
                }}
                className="flex-1 bg-primary text-white px-4 py-3 rounded-lg hover:bg-blue-600 transition-colors font-medium"
              >
                Use This Template
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TemplateLibrary