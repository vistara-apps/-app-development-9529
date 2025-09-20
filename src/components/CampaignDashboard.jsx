import React, { useState } from 'react'
import { BarChart3, TrendingUp, Eye, Edit, Trash2, Plus } from 'lucide-react'

const CampaignDashboard = ({ campaigns, setCampaigns }) => {
  const [selectedCampaign, setSelectedCampaign] = useState(null)
  const [showInsightForm, setShowInsightForm] = useState(false)
  const [performanceData, setPerformanceData] = useState({
    impressions: '',
    clicks: '',
    conversions: '',
    spend: '',
    revenue: ''
  })

  const handleAddInsight = (campaignId) => {
    setSelectedCampaign(campaignId)
    setShowInsightForm(true)
  }

  const submitPerformanceData = () => {
    const mockInsights = {
      ctr: ((parseInt(performanceData.clicks) || 0) / (parseInt(performanceData.impressions) || 1) * 100).toFixed(2),
      conversionRate: ((parseInt(performanceData.conversions) || 0) / (parseInt(performanceData.clicks) || 1) * 100).toFixed(2),
      roas: ((parseInt(performanceData.revenue) || 0) / (parseInt(performanceData.spend) || 1)).toFixed(2),
      recommendations: [
        'Consider A/B testing different headlines to improve CTR',
        'Optimize landing page for better conversion rates',
        'Expand budget for high-performing ad sets',
        'Test different audience segments for broader reach'
      ]
    }

    setCampaigns(prev => prev.map(campaign => 
      campaign.id === selectedCampaign 
        ? { ...campaign, performanceData, insights: mockInsights }
        : campaign
    ))

    setShowInsightForm(false)
    setPerformanceData({ impressions: '', clicks: '', conversions: '', spend: '', revenue: '' })
    setSelectedCampaign(null)
  }

  const deleteCampaign = (campaignId) => {
    setCampaigns(prev => prev.filter(campaign => campaign.id !== campaignId))
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">Campaign Dashboard</h1>
        <p className="text-xl text-gray-200">
          Track and analyze your marketing campaigns performance
        </p>
      </div>

      {campaigns.length === 0 ? (
        <div className="glass-effect rounded-2xl p-12 text-center">
          <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-6" />
          <h2 className="text-2xl font-semibold text-white mb-4">No Campaigns Yet</h2>
          <p className="text-gray-300 mb-6">
            Create your first AI-generated marketing campaign to get started.
          </p>
          <button className="bg-gradient-accent text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
            Create Campaign
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {campaigns.map((campaign) => (
            <div key={campaign.id} className="glass-effect rounded-2xl p-6">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">{campaign.goal}</h3>
                  <p className="text-gray-300 text-sm">
                    Target: {campaign.targetAudience} • 
                    Type: {campaign.type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} • 
                    Created: {campaign.createdAt.toLocaleDateString()}
                  </p>
                </div>
                
                <div className="flex space-x-3 mt-4 lg:mt-0">
                  <button
                    onClick={() => handleAddInsight(campaign.id)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Performance Data</span>
                  </button>
                  
                  <button className="bg-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                  
                  <button className="bg-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors">
                    <Edit className="w-4 h-4" />
                  </button>
                  
                  <button
                    onClick={() => deleteCampaign(campaign.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {campaign.performanceData && (
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Performance Metrics */}
                  <div className="bg-white/10 rounded-lg p-4">
                    <h4 className="font-semibold text-white mb-4 flex items-center">
                      <BarChart3 className="w-5 h-5 mr-2" />
                      Performance Metrics
                    </h4>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-blue-500/20 rounded-lg p-3">
                        <div className="text-2xl font-bold text-blue-300">{campaign.insights.ctr}%</div>
                        <div className="text-sm text-gray-300">CTR</div>
                      </div>
                      
                      <div className="bg-green-500/20 rounded-lg p-3">
                        <div className="text-2xl font-bold text-green-300">{campaign.insights.conversionRate}%</div>
                        <div className="text-sm text-gray-300">Conversion Rate</div>
                      </div>
                      
                      <div className="bg-purple-500/20 rounded-lg p-3">
                        <div className="text-2xl font-bold text-purple-300">{campaign.insights.roas}x</div>
                        <div className="text-sm text-gray-300">ROAS</div>
                      </div>
                      
                      <div className="bg-yellow-500/20 rounded-lg p-3">
                        <div className="text-2xl font-bold text-yellow-300">{campaign.performanceData.conversions}</div>
                        <div className="text-sm text-gray-300">Conversions</div>
                      </div>
                    </div>
                  </div>

                  {/* AI Recommendations */}
                  <div className="bg-white/10 rounded-lg p-4">
                    <h4 className="font-semibold text-white mb-4 flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2" />
                      AI Recommendations
                    </h4>
                    
                    <ul className="space-y-2">
                      {campaign.insights.recommendations.map((rec, index) => (
                        <li key={index} className="text-sm text-gray-300 flex items-start">
                          <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Performance Data Form Modal */}
      {showInsightForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-modal">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Add Performance Data</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Impressions</label>
                <input
                  type="number"
                  value={performanceData.impressions}
                  onChange={(e) => setPerformanceData(prev => ({ ...prev, impressions: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="10000"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Clicks</label>
                <input
                  type="number"
                  value={performanceData.clicks}
                  onChange={(e) => setPerformanceData(prev => ({ ...prev, clicks: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Conversions</label>
                <input
                  type="number"
                  value={performanceData.conversions}
                  onChange={(e) => setPerformanceData(prev => ({ ...prev, conversions: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="25"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Ad Spend ($)</label>
                <input
                  type="number"
                  value={performanceData.spend}
                  onChange={(e) => setPerformanceData(prev => ({ ...prev, spend: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="100"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Revenue ($)</label>
                <input
                  type="number"
                  value={performanceData.revenue}
                  onChange={(e) => setPerformanceData(prev => ({ ...prev, revenue: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="500"
                />
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowInsightForm(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              
              <button
                onClick={submitPerformanceData}
                className="flex-1 bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Generate Insights
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CampaignDashboard