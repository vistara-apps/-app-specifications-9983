import { Brain, Clock, Shield, Zap } from 'lucide-react'

export default function Hero() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div>
            <div className="inline-flex items-center space-x-2 bg-surface border border-primary/20 rounded-full px-4 py-2 mb-6">
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-gray-300">Powered by X Layer</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                3-minute problem-solving
              </span>
              <br />
              <span className="text-white">sessions to get insights</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Connect with verified experts for instant micro-consultations. 
              Get quick answers, pay only for what you need, powered by blockchain technology.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="cyberpunk-gradient text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 transform hover:scale-105">
                Start Exploring
              </button>
              <button className="border border-gray-600 text-gray-300 px-8 py-4 rounded-lg font-semibold hover:border-primary hover:text-white transition-all duration-300">
                Become an Expert
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center mx-auto mb-3 border border-primary/20">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-white mb-1">3-Min Sessions</h3>
                <p className="text-sm text-gray-400">Quick and focused</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center mx-auto mb-3 border border-primary/20">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-white mb-1">Verified Experts</h3>
                <p className="text-sm text-gray-400">Blockchain reputation</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center mx-auto mb-3 border border-primary/20">
                  <Brain className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-white mb-1">Instant Insights</h3>
                <p className="text-sm text-gray-400">Immediate solutions</p>
              </div>
            </div>
          </div>

          {/* Right side - Dashboard Preview */}
          <div className="lg:pl-8">
            <div className="relative">
              {/* Mock dashboard */}
              <div className="bg-surface rounded-xl border border-gray-700 p-6 shadow-card">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-white">Available Experts</h3>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-400">24 online</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center space-x-3 p-3 bg-bg rounded-lg border border-gray-700">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full"></div>
                      <div className="flex-1">
                        <div className="h-3 bg-gray-600 rounded w-24 mb-1"></div>
                        <div className="h-2 bg-gray-700 rounded w-16"></div>
                      </div>
                      <div className="text-right">
                        <div className="h-3 bg-accent/50 rounded w-12 mb-1"></div>
                        <div className="h-2 bg-gray-700 rounded w-8"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-accent/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}