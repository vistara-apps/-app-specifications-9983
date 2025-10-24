import { Star, Clock, Video, MessageCircle } from 'lucide-react'
import { Consultant } from '../types'

interface ConsultantCardProps {
  consultant: Consultant
  variant?: 'default' | 'highlighted'
  onBook: (consultant: Consultant) => void
}

export default function ConsultantCard({ consultant, variant = 'default', onBook }: ConsultantCardProps) {
  const cardClasses = variant === 'highlighted' 
    ? 'bg-surface border-2 border-primary shadow-card shadow-primary/20'
    : 'bg-surface border border-gray-700 hover:border-primary/50'

  return (
    <div className={`${cardClasses} rounded-xl p-6 transition-all duration-300 hover:shadow-card group`}>
      {/* Header */}
      <div className="flex items-start space-x-4 mb-4">
        <div className="relative">
          <img
            src={consultant.avatar}
            alt={consultant.name}
            className="w-16 h-16 rounded-xl object-cover border border-gray-600"
          />
          {consultant.isOnline && (
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-surface"></div>
          )}
        </div>
        
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-1">{consultant.name}</h3>
          <div className="flex items-center space-x-2 mb-2">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium text-white">{consultant.rating}</span>
            </div>
            <span className="text-gray-400">•</span>
            <span className="text-sm text-gray-400">{consultant.totalConsultations} sessions</span>
          </div>
          
          <div className="flex flex-wrap gap-1">
            {consultant.expertise.slice(0, 3).map((skill, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-primary/20 text-primary text-xs font-medium rounded-md"
              >
                {skill}
              </span>
            ))}
            {consultant.expertise.length > 3 && (
              <span className="px-2 py-1 bg-gray-700 text-gray-300 text-xs font-medium rounded-md">
                +{consultant.expertise.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Bio */}
      <p className="text-gray-300 text-sm mb-4 line-clamp-2">
        {consultant.bio}
      </p>

      {/* Pricing & Status */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-accent" />
          <span className="text-accent font-semibold">${consultant.pricePerMinute}/min</span>
        </div>
        
        {consultant.isOnline ? (
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span className="text-sm text-green-400">Available now</span>
          </div>
        ) : (
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
            <span className="text-sm text-yellow-400">Next: {consultant.nextAvailable}</span>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <button
          onClick={() => onBook(consultant)}
          className="flex-1 bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          <Video className="w-4 h-4" />
          <span>Book Session</span>
        </button>
        <button className="px-4 py-2 border border-gray-600 hover:border-gray-500 text-gray-300 rounded-lg transition-colors duration-200">
          <MessageCircle className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}