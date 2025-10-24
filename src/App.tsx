import { useState } from 'react'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import AppShell from './components/AppShell'
import Hero from './components/Hero'
import ConsultantGrid from './components/ConsultantGrid'
import ScheduleModal from './components/ScheduleModal'
import { Consultant } from './types'

function App() {
  const [selectedConsultant, setSelectedConsultant] = useState<Consultant | null>(null)
  const [showScheduleModal, setShowScheduleModal] = useState(false)

  const handleBookConsultant = (consultant: Consultant) => {
    setSelectedConsultant(consultant)
    setShowScheduleModal(true)
  }

  const handleCloseModal = () => {
    setShowScheduleModal(false)
    setSelectedConsultant(null)
  }

  return (
    <AppShell>
      <div className="min-h-screen bg-bg">
        {/* Header */}
        <header className="border-b border-gray-800">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                  <span className="text-white font-bold text-sm">B</span>
                </div>
                <span className="text-xl font-semibold text-white">BrainBurst</span>
              </div>
              
              <nav className="hidden md:flex items-center space-x-8">
                <a href="#" className="text-gray-300 hover:text-white transition-colors">Find Experts</a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">Become Expert</a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">Pricing</a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">How it Works</a>
              </nav>

              <div className="flex items-center space-x-4">
                <ConnectButton />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main>
          <Hero />
          <ConsultantGrid onBookConsultant={handleBookConsultant} />
        </main>

        {/* Schedule Modal */}
        {showScheduleModal && selectedConsultant && (
          <ScheduleModal
            consultant={selectedConsultant}
            onClose={handleCloseModal}
          />
        )}
      </div>
    </AppShell>
  )
}

export default App