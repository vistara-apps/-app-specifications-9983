import { useState } from 'react'
import { Search, Filter } from 'lucide-react'
import ConsultantCard from './ConsultantCard'
import { Consultant } from '../types'

interface ConsultantGridProps {
  onBookConsultant: (consultant: Consultant) => void
}

// Mock data
const mockConsultants: Consultant[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    expertise: ['Product Strategy', 'UX Design', 'Startup Growth'],
    bio: 'Former VP of Product at tech unicorn. Helped 100+ startups validate and scale their products.',
    rating: 4.9,
    totalConsultations: 247,
    pricePerMinute: 8,
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    isOnline: true,
  },
  {
    id: '2',
    name: 'Marcus Rodriguez',
    expertise: ['Blockchain', 'Smart Contracts', 'DeFi'],
    bio: 'Lead developer with 5+ years in blockchain. Built protocols handling $100M+ in TVL.',
    rating: 4.8,
    totalConsultations: 189,
    pricePerMinute: 12,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    isOnline: true,
  },
  {
    id: '3',
    name: 'Emily Watson',
    expertise: ['Marketing', 'Growth Hacking', 'Social Media'],
    bio: 'Growth expert who scaled multiple startups from 0 to million-dollar revenue.',
    rating: 4.7,
    totalConsultations: 156,
    pricePerMinute: 6,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    isOnline: false,
    nextAvailable: '2:30 PM'
  },
  {
    id: '4',
    name: 'Alex Kim',
    expertise: ['Data Science', 'AI/ML', 'Analytics'],
    bio: 'Senior data scientist with expertise in ML models and predictive analytics.',
    rating: 4.9,
    totalConsultations: 203,
    pricePerMinute: 10,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    isOnline: true,
  },
  {
    id: '5',
    name: 'Lisa Park',
    expertise: ['Business Strategy', 'Operations', 'Leadership'],
    bio: 'Former McKinsey consultant and startup founder. Expert in scaling operations.',
    rating: 4.8,
    totalConsultations: 178,
    pricePerMinute: 15,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
    isOnline: true,
  },
  {
    id: '6',
    name: 'David Thompson',
    expertise: ['Sales', 'B2B', 'Enterprise'],
    bio: 'VP of Sales with track record of building high-performing sales teams.',
    rating: 4.6,
    totalConsultations: 134,
    pricePerMinute: 9,
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
    isOnline: false,
    nextAvailable: '4:15 PM'
  }
]

export default function ConsultantGrid({ onBookConsultant }: ConsultantGridProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')

  const filteredConsultants = mockConsultants.filter(consultant => {
    const matchesSearch = consultant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      consultant.expertise.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesFilter = selectedFilter === 'all' || 
      (selectedFilter === 'online' && consultant.isOnline) ||
      (selectedFilter === 'affordable' && consultant.pricePerMinute <= 10)
    
    return matchesSearch && matchesFilter
  })

  return (
    <section className="py-16 px-6 bg-surface/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Find Your Perfect Expert
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Browse our verified consultants and book instant 3-minute sessions
          </p>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by name or expertise..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-surface border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-primary focus:outline-none"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="text-gray-400 w-5 h-5" />
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="bg-surface border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none"
            >
              <option value="all">All Experts</option>
              <option value="online">Available Now</option>
              <option value="affordable">Under $10/min</option>
            </select>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-6">
          <p className="text-gray-400">
            Showing {filteredConsultants.length} of {mockConsultants.length} experts
          </p>
        </div>

        {/* Consultant Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredConsultants.map((consultant, index) => (
            <ConsultantCard
              key={consultant.id}
              consultant={consultant}
              variant={index === 0 ? 'highlighted' : 'default'}
              onBook={onBookConsultant}
            />
          ))}
        </div>

        {/* No results */}
        {filteredConsultants.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No experts found</h3>
            <p className="text-gray-400">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </section>
  )
}