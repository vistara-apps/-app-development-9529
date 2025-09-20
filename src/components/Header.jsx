import React, { useState } from 'react'
import { Sparkles, Menu, X, User, LogOut } from 'lucide-react'

const Header = ({ user, onLogin, activeTab, setActiveTab }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)

  const handleLogin = () => {
    // Mock login - in real app this would be proper auth
    onLogin({
      id: 1,
      email: 'user@example.com',
      subscriptionTier: 'basic',
      name: 'John Doe'
    })
  }

  const navigation = [
    { name: 'Home', id: 'home' },
    { name: 'Generate', id: 'generate' },
    { name: 'Templates', id: 'templates' },
    { name: 'Pricing', id: 'pricing' },
  ]

  if (user) {
    navigation.splice(1, 0, { name: 'Dashboard', id: 'dashboard' })
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-8 h-8 bg-gradient-accent rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">GrowthSpark AI</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`text-sm font-medium transition-colors hover:text-white ${
                  activeTab === item.id ? 'text-white' : 'text-gray-200'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* User Menu / Login */}
          <div className="hidden md:flex items-center">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 text-white hover:text-gray-200 transition-colors"
                >
                  <User className="w-5 h-5" />
                  <span className="text-sm">{user.name}</span>
                </button>
                
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-modal py-2">
                    <div className="px-4 py-2 text-sm text-gray-600 border-b">
                      {user.email}
                      <div className="text-xs text-muted capitalize">{user.subscriptionTier} Plan</div>
                    </div>
                    <button 
                      onClick={() => {
                        onLogin(null)
                        setShowUserMenu(false)
                        setActiveTab('home')
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={handleLogin}
                className="bg-gradient-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Sign In
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white hover:text-gray-200 transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/20">
            <nav className="flex flex-col space-y-3">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id)
                    setIsMenuOpen(false)
                  }}
                  className={`text-left text-base font-medium transition-colors hover:text-white ${
                    activeTab === item.id ? 'text-white' : 'text-gray-200'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              
              {!user && (
                <button
                  onClick={() => {
                    handleLogin()
                    setIsMenuOpen(false)
                  }}
                  className="text-left bg-gradient-accent text-white px-4 py-2 rounded-lg text-base font-medium hover:opacity-90 transition-opacity mt-4"
                >
                  Sign In
                </button>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header