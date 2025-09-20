import React from 'react'
import { ArrowRight, Zap, Target, BarChart3, Sparkles } from 'lucide-react'

const HeroSection = ({ onGetStarted }) => {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gradient-accent rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">
                AI-Powered Marketing
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Generate AI-powered 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">
                {' '}marketing campaigns
              </span>
              {' '}in minutes
            </h1>
            
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              An AI-powered web application that generates marketing campaigns and provides 
              performance insights for small businesses and founders. Stop wasting time on 
              campaign creation and focus on growing your business.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button
                onClick={onGetStarted}
                className="bg-gradient-accent text-white px-8 py-4 rounded-xl text-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center space-x-2 shadow-lg"
              >
                <span>Generate Campaign</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <button className="border-2 border-white/30 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/10 transition-colors">
                View Templates
              </button>
            </div>
            
            {/* Features Grid */}
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-blue-300" />
                </div>
                <div>
                  <div className="font-semibold">Instant Generation</div>
                  <div className="text-sm text-gray-300">AI-powered campaigns in seconds</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-green-300" />
                </div>
                <div>
                  <div className="font-semibold">Targeted Content</div>
                  <div className="text-sm text-gray-300">Audience-specific messaging</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-purple-300" />
                </div>
                <div>
                  <div className="font-semibold">Performance Insights</div>
                  <div className="text-sm text-gray-300">Data-driven optimization</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Content - Mock Dashboard */}
          <div className="relative">
            <div className="glass-effect rounded-2xl p-6 shadow-2xl">
              <div className="bg-white rounded-xl p-6 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">Campaign Overview</h3>
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-blue-600">156%</div>
                    <div className="text-sm text-gray-600">CTR Increase</div>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-green-600">$2.4k</div>
                    <div className="text-sm text-gray-600">Revenue</div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Email Campaign</span>
                    <div className="w-24 h-2 bg-gray-200 rounded-full">
                      <div className="w-3/4 h-2 bg-blue-500 rounded-full"></div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Social Media</span>
                    <div className="w-24 h-2 bg-gray-200 rounded-full">
                      <div className="w-2/3 h-2 bg-green-500 rounded-full"></div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Ad Creative</span>
                    <div className="w-24 h-2 bg-gray-200 rounded-full">
                      <div className="w-4/5 h-2 bg-purple-500 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-accent rounded-xl p-4 text-white">
                <div className="text-sm opacity-90 mb-2">✨ AI Recommendation</div>
                <div className="text-sm">
                  "Increase your email open rates by 23% with personalized subject lines"
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400/20 rounded-full flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-yellow-300" />
            </div>
            
            <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-purple-400/20 rounded-full flex items-center justify-center">
              <Target className="w-6 h-6 text-purple-300" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection