export interface Consultant {
  id: string
  name: string
  expertise: string[]
  bio: string
  rating: number
  totalConsultations: number
  pricePerMinute: number
  avatar: string
  isOnline: boolean
  nextAvailable?: string
}

export interface Consultation {
  id: string
  consultantId: string
  clientId: string
  topic: string
  status: 'scheduled' | 'active' | 'completed' | 'cancelled'
  startTime: string
  endTime?: string
  agreedFee: number
  paymentStatus: 'pending' | 'completed' | 'refunded'
}

export interface Review {
  id: string
  consultationId: string
  reviewerId: string
  consultantId: string
  rating: number
  comment: string
  timestamp: string
}

export interface CreditToken {
  id: string
  brandId: string
  value: number
  expiresAt: string
}