import React, { useState } from 'react'
import { Sparkles, Target, Mail, MessageSquare, Image, Copy, Download, RefreshCw } from 'lucide-react'

const CampaignGenerator = ({ onCampaignCreate, user, onLogin }) => {
  const [formData, setFormData] = useState({
    goal: '',
    targetAudience: '',
    industry: '',
    campaignType: 'social-media',
    tone: 'professional',
    budget: '',
    duration: ''
  })
  
  const [generatedCampaign, setGeneratedCampaign] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const campaignTypes = [
    { id: 'social-media', name: 'Social Media', icon: MessageSquare },
    { id: 'email', name: 'Email Campaign', icon: Mail },
    { id: 'ad-creative', name: 'Ad Creative', icon: Image },
    { id: 'content', name: 'Content Marketing', icon: Target }
  ]

  const tones = [
    'Professional', 'Friendly', 'Casual', 'Authoritative', 'Playful', 'Urgent'
  ]

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const generateCampaign = async () => {
    if (!user) {
      onLogin()
      return
    }

    setIsGenerating(true)
    
    // Simulate AI generation
    setTimeout(() => {
      const mockCampaign = {
        goal: formData.goal,
        targetAudience: formData.targetAudience,
        type: formData.campaignType,
        content: generateMockContent(formData),
        generatedAt: new Date(),
        status: 'generated'
      }
      
      setGeneratedCampaign(mockCampaign)
      onCampaignCreate(mockCampaign)
      setIsGenerating(false)
    }, 2000)
  }

  const generateMockContent = (data) => {
    const socialMediaContent = {
      posts: [
        {
          platform: 'LinkedIn',
          content: `🚀 Transform your business with ${data.industry} solutions!\n\nTargeting ${data.targetAudience}? We understand your challenges and have the perfect solution.\n\n✅ Proven results\n✅ Expert support\n✅ Tailored approach\n\nReady to ${data.goal}? Let's connect! 💼\n\n#${data.industry} #GrowthHacking #BusinessSuccess`
        },
        {
          platform: 'Twitter',
          content: `${data.targetAudience} struggling to ${data.goal}? 🤔\n\nWe've helped 500+ businesses just like yours achieve amazing results! ✨\n\nDM us for a free consultation 📩\n\n#Growth #${data.industry}`
        },
        {
          platform: 'Instagram',
          content: `💡 Success Story Alert!\n\nHow we helped a ${data.industry} business ${data.goal} in just 30 days 📈\n\nSwipe to see the incredible transformation ➡️\n\nTag a friend who needs to see this! 👥\n\n#SuccessStory #${data.industry} #Results`
        }
      ],
      hashtags: [`#${data.industry}`, '#Growth', '#Marketing', '#Success', '#Business'],
      postingSchedule: 'Daily at 9 AM, 1 PM, and 5 PM for optimal engagement'
    }

    const emailContent = {
      subject: `How [Company] Can Help You ${data.goal} - Proven Results`,
      preview: `Exclusive insights for ${data.targetAudience}`,
      body: `Hi [First Name],

I hope this email finds you well! 

As someone in the ${data.industry} industry, I know you're focused on ${data.goal}. That's exactly why I wanted to reach out.

We've recently helped similar businesses achieve:
• 150% increase in lead generation
• 75% improvement in conversion rates  
• 200% ROI improvement within 90 days

Here's what makes us different:
✅ Tailored solutions for ${data.targetAudience}
✅ Proven track record in ${data.industry}
✅ No long-term contracts required

Ready to see how we can help your business ${data.goal}?

Book a free 15-minute consultation: [Calendar Link]

Best regards,
[Your Name]

P.S. This week only - mention this email for a complimentary strategy audit!`,
      cta: 'Book Free Consultation',
      followUpSequence: [
        'Follow-up 1: Case study (Day 3)',
        'Follow-up 2: Social proof (Day 7)', 
        'Follow-up 3: Limited-time offer (Day 14)'
      ]
    }

    const adCreativeContent = {
      headlines: [
        `${data.goal} Made Simple for ${data.targetAudience}`,
        `The #1 Solution ${data.targetAudience} Trust`,
        `Ready to ${data.goal}? Start Here.`
      ],
      descriptions: [
        `Join thousands of ${data.targetAudience} who've transformed their business with our proven ${data.industry} solutions.`,
        `Stop struggling to ${data.goal}. Our expert team delivers results in 30 days or less.`
      ],
      callsToAction: ['Get Started Free', 'Claim Your Spot', 'Book Consultation', 'Download Guide'],
      visualConcepts: [
        'Before/after transformation graphics',
        'Customer testimonial videos',
        'Process infographic',
        'Results dashboard screenshot'
      ],
      targetingTips: `Focus on ${data.targetAudience} aged 25-55, interests: ${data.industry}, business growth, marketing`
    }

    const contentMarketingContent = {
      blogTopics: [
        `How ${data.targetAudience} Can ${data.goal} in 2024`,
        `The Ultimate Guide to ${data.industry} Success`,
        `5 Common Mistakes ${data.targetAudience} Make (And How to Avoid Them)`,
        `Case Study: How We Helped [Client] ${data.goal}`
      ],
      videoIdeas: [
        `"Day in the Life" of successful ${data.targetAudience}`,
        'Behind-the-scenes of your process',
        'Client success story interviews',
        'Quick tips and tutorials'
      ],
      podcastOutreach: `Pitch to ${data.industry} podcasts with topics around "${data.goal}"`,
      contentCalendar: 'Weekly blog posts, bi-weekly videos, daily social media updates'
    }

    switch (data.campaignType) {
      case 'social-media':
        return socialMediaContent
      case 'email':
        return emailContent
      case 'ad-creative':
        return adCreativeContent
      case 'content':
        return contentMarketingContent
      default:
        return socialMediaContent
    }
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    // You could add a toast notification here
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">
          Generate Your Marketing Campaign
        </h1>
        <p className="text-xl text-gray-200 max-w-3xl mx-auto">
          Tell us about your goals and target audience, and our AI will create a complete marketing campaign tailored to your needs.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Form Section */}
        <div className="glass-effect rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
            <Target className="w-6 h-6 mr-2" />
            Campaign Details
          </h2>

          <div className="space-y-6">
            {/* Goal */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Marketing Goal *
              </label>
              <input
                type="text"
                value={formData.goal}
                onChange={(e) => handleInputChange('goal', e.target.value)}
                placeholder="e.g., increase website traffic, generate more leads, boost sales"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              />
            </div>

            {/* Target Audience */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Target Audience *
              </label>
              <input
                type="text"
                value={formData.targetAudience}
                onChange={(e) => handleInputChange('targetAudience', e.target.value)}
                placeholder="e.g., small business owners, tech startups, e-commerce managers"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              />
            </div>

            {/* Industry */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Industry
              </label>
              <input
                type="text"
                value={formData.industry}
                onChange={(e) => handleInputChange('industry', e.target.value)}
                placeholder="e.g., SaaS, E-commerce, Consulting, Healthcare"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              />
            </div>

            {/* Campaign Type */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Campaign Type *
              </label>
              <div className="grid grid-cols-2 gap-3">
                {campaignTypes.map((type) => {
                  const Icon = type.icon
                  return (
                    <button
                      key={type.id}
                      onClick={() => handleInputChange('campaignType', type.id)}
                      className={`p-3 rounded-lg border transition-all flex items-center space-x-2 ${
                        formData.campaignType === type.id
                          ? 'bg-accent border-accent text-white'
                          : 'bg-white/10 border-white/20 text-gray-200 hover:bg-white/20'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{type.name}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Tone */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Tone of Voice
              </label>
              <select
                value={formData.tone}
                onChange={(e) => handleInputChange('tone', e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              >
                {tones.map((tone) => (
                  <option key={tone} value={tone.toLowerCase()} className="bg-gray-800">
                    {tone}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={generateCampaign}
              disabled={!formData.goal || !formData.targetAudience || isGenerating}
              className="w-full bg-gradient-accent text-white py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>Generating Campaign...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Generate Campaign</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results Section */}
        <div className="glass-effect rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-white mb-6">
            Generated Campaign
          </h2>

          {!generatedCampaign ? (
            <div className="text-center py-12">
              <Sparkles className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-300">
                Fill out the form and click "Generate Campaign" to see your AI-powered marketing content.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-white/10 rounded-lg p-4 border border-white/20">
                <h3 className="font-semibold text-white mb-2">Campaign Overview</h3>
                <p className="text-gray-200 text-sm">
                  Goal: {generatedCampaign.goal}
                </p>
                <p className="text-gray-200 text-sm">
                  Audience: {generatedCampaign.targetAudience}
                </p>
                <p className="text-gray-200 text-sm capitalize">
                  Type: {generatedCampaign.type.replace('-', ' ')}
                </p>
              </div>

              {/* Content Display */}
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {formData.campaignType === 'social-media' && (
                  <div className="space-y-4">
                    {generatedCampaign.content.posts.map((post, index) => (
                      <div key={index} className="bg-white/10 rounded-lg p-4 border border-white/20">
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="font-medium text-white">{post.platform} Post</h4>
                          <button
                            onClick={() => copyToClipboard(post.content)}
                            className="text-gray-300 hover:text-white transition-colors"
                          >
                            <Copy className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-gray-200 text-sm whitespace-pre-line">{post.content}</p>
                      </div>
                    ))}
                    
                    <div className="bg-white/10 rounded-lg p-4 border border-white/20">
                      <h4 className="font-medium text-white mb-2">Hashtags</h4>
                      <p className="text-gray-200 text-sm">{generatedCampaign.content.hashtags.join(' ')}</p>
                    </div>
                    
                    <div className="bg-white/10 rounded-lg p-4 border border-white/20">
                      <h4 className="font-medium text-white mb-2">Posting Schedule</h4>
                      <p className="text-gray-200 text-sm">{generatedCampaign.content.postingSchedule}</p>
                    </div>
                  </div>
                )}

                {formData.campaignType === 'email' && (
                  <div className="space-y-4">
                    <div className="bg-white/10 rounded-lg p-4 border border-white/20">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-medium text-white">Email Subject</h4>
                        <button
                          onClick={() => copyToClipboard(generatedCampaign.content.subject)}
                          className="text-gray-300 hover:text-white transition-colors"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-gray-200 text-sm">{generatedCampaign.content.subject}</p>
                    </div>
                    
                    <div className="bg-white/10 rounded-lg p-4 border border-white/20">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-medium text-white">Email Body</h4>
                        <button
                          onClick={() => copyToClipboard(generatedCampaign.content.body)}
                          className="text-gray-300 hover:text-white transition-colors"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-gray-200 text-sm whitespace-pre-line">{generatedCampaign.content.body}</p>
                    </div>
                    
                    <div className="bg-white/10 rounded-lg p-4 border border-white/20">
                      <h4 className="font-medium text-white mb-2">Follow-up Sequence</h4>
                      <ul className="text-gray-200 text-sm space-y-1">
                        {generatedCampaign.content.followUpSequence.map((item, index) => (
                          <li key={index}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {formData.campaignType === 'ad-creative' && (
                  <div className="space-y-4">
                    <div className="bg-white/10 rounded-lg p-4 border border-white/20">
                      <h4 className="font-medium text-white mb-2">Headlines</h4>
                      <ul className="text-gray-200 text-sm space-y-1">
                        {generatedCampaign.content.headlines.map((headline, index) => (
                          <li key={index} className="flex justify-between items-center">
                            <span>• {headline}</span>
                            <button
                              onClick={() => copyToClipboard(headline)}
                              className="text-gray-300 hover:text-white transition-colors ml-2"
                            >
                              <Copy className="w-3 h-3" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="bg-white/10 rounded-lg p-4 border border-white/20">
                      <h4 className="font-medium text-white mb-2">Descriptions</h4>
                      <ul className="text-gray-200 text-sm space-y-2">
                        {generatedCampaign.content.descriptions.map((desc, index) => (
                          <li key={index} className="flex justify-between items-start">
                            <span>• {desc}</span>
                            <button
                              onClick={() => copyToClipboard(desc)}
                              className="text-gray-300 hover:text-white transition-colors ml-2 mt-1"
                            >
                              <Copy className="w-3 h-3" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="bg-white/10 rounded-lg p-4 border border-white/20">
                      <h4 className="font-medium text-white mb-2">Visual Concepts</h4>
                      <ul className="text-gray-200 text-sm space-y-1">
                        {generatedCampaign.content.visualConcepts.map((concept, index) => (
                          <li key={index}>• {concept}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {formData.campaignType === 'content' && (
                  <div className="space-y-4">
                    <div className="bg-white/10 rounded-lg p-4 border border-white/20">
                      <h4 className="font-medium text-white mb-2">Blog Topics</h4>
                      <ul className="text-gray-200 text-sm space-y-1">
                        {generatedCampaign.content.blogTopics.map((topic, index) => (
                          <li key={index} className="flex justify-between items-center">
                            <span>• {topic}</span>
                            <button
                              onClick={() => copyToClipboard(topic)}
                              className="text-gray-300 hover:text-white transition-colors ml-2"
                            >
                              <Copy className="w-3 h-3" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="bg-white/10 rounded-lg p-4 border border-white/20">
                      <h4 className="font-medium text-white mb-2">Video Ideas</h4>
                      <ul className="text-gray-200 text-sm space-y-1">
                        {generatedCampaign.content.videoIdeas.map((idea, index) => (
                          <li key={index}>• {idea}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    const content = JSON.stringify(generatedCampaign, null, 2)
                    copyToClipboard(content)
                  }}
                  className="flex-1 bg-white/20 text-white py-2 px-4 rounded-lg hover:bg-white/30 transition-colors flex items-center justify-center space-x-2"
                >
                  <Copy className="w-4 h-4" />
                  <span>Copy All</span>
                </button>
                
                <button
                  onClick={() => {
                    const content = JSON.stringify(generatedCampaign, null, 2)
                    const blob = new Blob([content], { type: 'application/json' })
                    const url = URL.createObjectURL(blob)
                    const a = document.createElement('a')
                    a.href = url
                    a.download = `campaign-${Date.now()}.json`
                    a.click()
                  }}
                  className="flex-1 bg-white/20 text-white py-2 px-4 rounded-lg hover:bg-white/30 transition-colors flex items-center justify-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CampaignGenerator