'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import StarRating from './StarRating'

export default function ReviewForm() {
  const router = useRouter()

  const [form, setForm] = useState({
    name: '',
    rating: 0,
    review: '',
    phone: '',
    email: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (form.rating === 0) {
      setError('Veuillez sélectionner une note.')
      return
    }
    if (form.review.trim().length < 5) {
      setError('Veuillez saisir un commentaire (au moins 5 caractères).')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/submit-review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error ?? 'Une erreur est survenue.')
        return
      }

      const params = new URLSearchParams({
        rating: String(form.rating),
        review: form.review.trim(),
      })
      router.push(`/thank-you?${params.toString()}`)
    } catch {
      setError('Impossible de se connecter. Veuillez réessayer.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Star rating */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2 text-center">
          Comment évaluez-vous notre restaurant ? <span className="text-red-500">*</span>
        </label>
        <StarRating value={form.rating} onChange={(r) => setForm((p) => ({ ...p, rating: r }))} />
      </div>

      {/* Review */}
      <div>
        <label htmlFor="review" className="block text-sm font-semibold text-gray-700 mb-1">
          Votre commentaire <span className="text-red-500">*</span>
        </label>
        <textarea
          id="review"
          name="review"
          rows={4}
          value={form.review}
          onChange={handleChange}
          placeholder="Partagez votre expérience sur la cuisine, le service, l'ambiance..."
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
        />
      </div>

      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">
          Nom <span className="text-gray-400 font-normal">(facultatif)</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Jean Dupont"
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
      </div>

      {/* Phone & Email in a row */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1">
            Téléphone <span className="text-gray-400 font-normal">(facultatif)</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="06 12 34 56 78"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
            E-mail <span className="text-gray-400 font-normal">(facultatif)</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="email@example.com"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>
      </div>

      {/* Error */}
      {error && (
        <p className="text-red-500 text-sm text-center bg-red-50 rounded-lg py-2 px-3">{error}</p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors"
      >
        {loading ? 'Envoi en cours...' : 'Envoyer mon avis'}
      </button>
    </form>
  )
}
