'use client'

import { useState } from 'react'

interface StarRatingProps {
  value: number
  onChange: (rating: number) => void
}

export default function StarRating({ value, onChange }: StarRatingProps) {
  const [hovered, setHovered] = useState(0)

  const labels: Record<number, string> = {
    1: 'Très mauvais',
    2: 'Mauvais',
    3: 'Correct',
    4: 'Bien',
    5: 'Excellent !',
  }

  const active = hovered || value

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            aria-label={`${star} étoile${star > 1 ? 's' : ''}`}
            className="text-4xl transition-transform duration-100 hover:scale-110 focus:outline-none"
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            onClick={() => onChange(star)}
          >
            <span className={star <= active ? 'text-yellow-400' : 'text-gray-300'}>★</span>
          </button>
        ))}
      </div>
      <span className="text-sm font-medium text-gray-500 h-5">
        {active > 0 ? labels[active] : ''}
      </span>
    </div>
  )
}
