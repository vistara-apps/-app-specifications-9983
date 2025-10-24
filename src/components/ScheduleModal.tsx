import { useState } from 'react'
import { X, Calendar, Clock, DollarSign, Video } from 'lucide-react'
import { Consultant } from '../types'
import { usePaymentContext } from '../hooks/usePaymentContext'

interface ScheduleModalProps {
  consultant: Consultant
  onClose: () => void
}

export default function ScheduleModal({ consultant, onClose }: ScheduleModalProps) {
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [topic, setTopic] = useState('')
  const [duration, setDuration] = useState(3)
  const [isBooking, setIsBooking] = useState(false)
  const [bookingComplete, setBookingComplete] = useState(false)

  const { createSession } = usePaymentContext()

  const totalCost = consultant.pricePerMinute * duration

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
    '17:00', '17:30', '18:00', '18:30'
  ]

  const handleBooking = async () => {
    setIsBooking(true)
    try {
      await createSession()
      setBookingComplete(true)
      setTimeout(() => {
        setBookingComplete(false)
        onClose()
      }, 3000)
    } catch (error) {
      console.error('Booking failed:', error)
      alert('Booking failed. Please try again.')
    } finally {
      setIsBooking(false)
    }
  }

  if (bookingComplete) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-surface border border-gray-700 rounded-xl p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Video className="w-8 h-8 text-green-400" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Session Booked!</h3>
          <p className="text-gray-300 mb-4">
            Your session with {consultant.name} has been confirmed. You'll receive a call link shortly.
          </p>
          <div className="bg-bg rounded-lg p-4 border border-gray-700">
            <p className="text-sm text-gray-400">Session Details:</p>
            <p className="text-white font-medium">{selectedDate} at {selectedTime}</p>
            <p className="text-primary">{duration} minutes • ${totalCost}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-surface border border-gray-700 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-xl font-bold text-white">Book Session</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="p-6">
          {/* Consultant Info */}
          <div className="flex items-center space-x-4 mb-6 p-4 bg-bg rounded-lg border border-gray-700">
            <img
              src={consultant.avatar}
              alt={consultant.name}
              className="w-16 h-16 rounded-xl object-cover"
            />
            <div>
              <h3 className="text-lg font-semibold text-white">{consultant.name}</h3>
              <p className="text-gray-300">${consultant.pricePerMinute}/minute</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {consultant.expertise.slice(0, 3).map((skill, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-primary/20 text-primary text-xs rounded"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Session Details Form */}
          <div className="space-y-6">
            {/* Topic */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                What would you like to discuss?
              </label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Briefly describe your question or challenge..."
                className="w-full p-3 bg-bg border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-primary focus:outline-none resize-none"
                rows={3}
              />
            </div>

            {/* Duration */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Session Duration
              </label>
              <div className="flex space-x-2">
                {[3, 5, 10].map((mins) => (
                  <button
                    key={mins}
                    onClick={() => setDuration(mins)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      duration === mins
                        ? 'bg-primary text-white'
                        : 'bg-bg border border-gray-700 text-gray-300 hover:border-gray-600'
                    }`}
                  >
                    {mins} min
                  </button>
                ))}
              </div>
            </div>

            {/* Date Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                <Calendar className="w-4 h-4 inline mr-1" />
                Select Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full p-3 bg-bg border border-gray-700 rounded-lg text-white focus:border-primary focus:outline-none"
              />
            </div>

            {/* Time Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                <Clock className="w-4 h-4 inline mr-1" />
                Available Times
              </label>
              <div className="grid grid-cols-4 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`p-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedTime === time
                        ? 'bg-primary text-white'
                        : 'bg-bg border border-gray-700 text-gray-300 hover:border-gray-600'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Cost Summary */}
            <div className="bg-bg rounded-lg p-4 border border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-300">Duration:</span>
                <span className="text-white">{duration} minutes</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-300">Rate:</span>
                <span className="text-white">${consultant.pricePerMinute}/min</span>
              </div>
              <div className="border-t border-gray-700 pt-2 mt-2">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-white">Total:</span>
                  <span className="text-lg font-bold text-accent">${totalCost}</span>
                </div>
              </div>
            </div>

            {/* Book Button */}
            <button
              onClick={handleBooking}
              disabled={!selectedDate || !selectedTime || !topic.trim() || isBooking}
              className="w-full bg-primary hover:bg-primary/80 disabled:bg-gray-700 disabled:text-gray-500 text-white py-4 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
            >
              <DollarSign className="w-5 h-5" />
              <span>
                {isBooking ? 'Processing Payment...' : `Pay $${totalCost} & Book Session`}
              </span>
            </button>

            <p className="text-xs text-gray-400 text-center">
              Payment will be held in escrow and released to the consultant upon session completion.
              Powered by X Layer blockchain technology.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}