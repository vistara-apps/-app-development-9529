import React from 'react'
import { Check, Sparkles, Zap, TrendingUp } from 'lucide-react'

const PricingSection = ({ onSelectPlan }) => {
  const plans = [
    {
      name: 'Basic',
      price: 29,
      description: 'Perfect for small businesses getting started',
      features: [
        '5 AI-generated campaigns per month',
        'Basic performance insights',
        'Email support',
        'Campaign templates library',
        'Social media content generation'
      ],
      limitations: [
        'Limited to 5 campaigns/month',
        'Basic analytics only'
      ],
      icon: Sparkles,
      buttonText: 'Start Basic',
      popular: false
    },
    {
      name: 'Pro',
      price: 79,
      description: 'Best for growing businesses and agencies',
      features: [
        '20 AI-generated campaigns per month',
        'Advanced performance insights & optimization',
        'Priority support & phone consultations',
        'Full campaign templates library',
        'Multi-channel content generation',
        'Custom audience targeting',
        'A/B testing recommendations',
        'ROI tracking & reporting'
      ],
      limitations: [],
      icon: TrendingUp,
      buttonText: 'Start Pro',
      popular: true
    }
  ]

  const handlePlanSelect = (plan) => {
    if (onSelectPlan) {
      onSelectPlan({
        id: Date.now(),
        email: 'user@example.com',
        subscriptionTier: plan.name.toLowerCase(),
        name: 'John Doe'
      })
    }
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Choose Your Growth Plan
          </h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Start with our Basic plan or unlock advanced features with Pro. Both plans include our AI-powered campaign generation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan) => {
            const Icon = plan.icon
            return (
              <div
                key={plan.name}
                className={`relative glass-effect rounded-2xl p-8 transition-all hover:scale-105 ${
                  plan.popular ? 'ring-2 ring-accent' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-accent text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-accent rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-300 text-sm mb-4">{plan.description}</p>
                  
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-white">${plan.price}</span>
                    <span className="text-gray-300 ml-2">/month</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start text-gray-200">
                      <Check className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {plan.limitations.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-yellow-300 mb-2">Limitations:</h4>
                    <ul className="space-y-1">
                      {plan.limitations.map((limitation, index) => (
                        <li key={index} className="text-xs text-gray-400">
                          • {limitation}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <button
                  onClick={() => handlePlanSelect(plan)}
                  className={`w-full py-4 rounded-xl font-semibold transition-all ${
                    plan.popular
                      ? 'bg-gradient-accent text-white hover:opacity-90 shadow-lg'
                      : 'bg-white/20 text-white hover:bg-white/30 border border-white/30'
                  }`}
                >
                  {plan.buttonText}
                </button>

                <p className="text-xs text-gray-400 text-center mt-4">
                  No long-term contracts • Cancel anytime
                </p>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-300 mb-6">
            Not sure which plan is right for you?
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white/20 text-white px-6 py-3 rounded-lg hover:bg-white/30 transition-colors">
              Start Free Trial
            </button>
            
            <button className="border border-white/30 text-white px-6 py-3 rounded-lg hover:bg-white/10 transition-colors">
              Schedule Demo
            </button>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Frequently Asked Questions
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="glass-effect rounded-lg p-6">
              <h4 className="font-semibold text-white mb-2">Can I change plans anytime?</h4>
              <p className="text-gray-300 text-sm">
                Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately and we'll prorate your billing.
              </p>
            </div>
            
            <div className="glass-effect rounded-lg p-6">
              <h4 className="font-semibold text-white mb-2">What if I exceed my campaign limit?</h4>
              <p className="text-gray-300 text-sm">
                You'll be notified when approaching your limit. You can upgrade your plan or additional campaigns are available for $5 each.
              </p>
            </div>
            
            <div className="glass-effect rounded-lg p-6">
              <h4 className="font-semibold text-white mb-2">Is there a free trial?</h4>
              <p className="text-gray-300 text-sm">
                Yes! New users get a 7-day free trial with full access to all Pro features. No credit card required.
              </p>
            </div>
            
            <div className="glass-effect rounded-lg p-6">
              <h4 className="font-semibold text-white mb-2">How accurate are the AI insights?</h4>
              <p className="text-gray-300 text-sm">
                Our AI is trained on millions of successful campaigns and provides recommendations with 85%+ accuracy based on your specific data.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PricingSection