import React, { useState } from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import CampaignGenerator from './components/CampaignGenerator'
import CampaignDashboard from './components/CampaignDashboard'
import PricingSection from './components/PricingSection'
import TemplateLibrary from './components/TemplateLibrary'

function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [user, setUser] = useState(null)
  const [campaigns, setCampaigns] = useState([])

  const handleLogin = (userData) => {
    setUser(userData)
    setActiveTab('dashboard')
  }

  const handleCampaignCreate = (campaign) => {
    setCampaigns(prev => [...prev, { ...campaign, id: Date.now(), createdAt: new Date() }])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-800">
      <Header 
        user={user} 
        onLogin={handleLogin} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />
      
      <main className="min-h-screen">
        {activeTab === 'home' && (
          <>
            <HeroSection onGetStarted={() => setActiveTab('generate')} />
            <div id="features" className="py-16">
              <PricingSection />
            </div>
          </>
        )}
        
        {activeTab === 'generate' && (
          <div className="pt-20 pb-12">
            <CampaignGenerator 
              onCampaignCreate={handleCampaignCreate}
              user={user}
              onLogin={() => setActiveTab('pricing')}
            />
          </div>
        )}
        
        {activeTab === 'dashboard' && user && (
          <div className="pt-20 pb-12">
            <CampaignDashboard campaigns={campaigns} setCampaigns={setCampaigns} />
          </div>
        )}
        
        {activeTab === 'templates' && (
          <div className="pt-20 pb-12">
            <TemplateLibrary onSelectTemplate={(template) => {
              setActiveTab('generate')
              // You could pass template data to CampaignGenerator here
            }} />
          </div>
        )}
        
        {activeTab === 'pricing' && (
          <div className="pt-20 pb-12">
            <PricingSection onSelectPlan={handleLogin} />
          </div>
        )}
      </main>
    </div>
  )
}

export default App