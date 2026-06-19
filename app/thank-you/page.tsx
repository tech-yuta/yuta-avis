'use client'

import { useSearchParams } from 'next/navigation'
import { useState, Suspense } from 'react'
import Link from 'next/link'

const GOOGLE_PLACE_ID = process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID ?? ''
const FACEBOOK_PAGE = process.env.NEXT_PUBLIC_FACEBOOK_PAGE ?? ''
const INSTAGRAM_PAGE = process.env.NEXT_PUBLIC_INSTAGRAM_PAGE ?? ''
const HIGH_RATING_THRESHOLD = Number(process.env.NEXT_PUBLIC_HIGH_RATING_THRESHOLD ?? 5)

export default function ThankYouPage() {
  return (
    <Suspense fallback={<div className="text-center text-gray-400 py-10">Chargement...</div>}>
      <ThankYouContent />
    </Suspense>
  )
}

function ThankYouContent() {
  const params = useSearchParams()
  const rating = Number(params.get('rating') ?? 0)
  const reviewText = params.get('review') ?? ''

  const isHighRating = rating >= HIGH_RATING_THRESHOLD
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(reviewText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // fallback cho trình duyệt cũ
      const el = document.createElement('textarea')
      el.value = reviewText
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  const googleUrl = `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE_ID}`
  const facebookUrl = `https://www.facebook.com/${FACEBOOK_PAGE}/reviews`
  const instagramUrl = `https://www.instagram.com/${INSTAGRAM_PAGE}/`

  return (
    <main className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-stone-100 px-6 py-10 text-center">
      <img className='mx-auto' fetchPriority="high" decoding="async" width="100" height="100" src="https://luna-restaurant.fr/wp-content/uploads/2026/01/Logo-luna.png" alt="Logo de Luna Street Food Viet"></img>
      <h1 className="text-2xl font-bold text-gray-800 mb-2">
        ❤️ Merci pour votre retour !
      </h1>
      <p className="text-gray-500 text-sm mb-3">
        Votre message a bien été reçu et sera lu avec attention par notre équipe.
      </p>
      <p className="text-gray-500 text-sm mb-3">
        LUNA est un jeune restaurant vietnamien ouvert depuis février 2026. Chaque avis nous aide à améliorer et à faire découvrir notre cuisine à de nouveaux clients.
      </p>
      <p className="text-gray-500 text-sm mb-3 font-bold">
        Si vous souhaitez nous donner un petit coup de pouce, nous serions très reconnaissants si vous pouviez partager votre expérience sur Google.
      </p>

      {/* Stars display */}
      <div className="flex justify-center gap-1 mb-6">
        {[1, 2, 3, 4, 5].map((s) => (
          <span key={s} className={`text-2xl ${s <= rating ? 'text-yellow-400' : 'text-gray-200'}`}>
            ★
          </span>
        ))}
      </div>

      {/* High rating: show copy + redirect buttons */}
      {isHighRating && reviewText && (
        <div className="flex flex-col gap-3">
          {/* Preview review text */}
          <div className="bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm text-gray-600 text-left italic">
            "{reviewText}"
          </div>

          {/* Copy button */}
          <button
            onClick={handleCopy}
            className="w-full flex items-center justify-center gap-2 border-2 border-orange-400 text-orange-500 font-semibold py-3 rounded-xl hover:bg-orange-50 transition-colors"
          >
            {copied ? (
              <>✅ Copié !</>
            ) : (
              <>📋 Copier mon avis</>
            )}
          </button>

          <p className="text-xs text-gray-400">Collez-le (Ctrl+V) sur Google, Facebook ou Instagram ci-dessous</p>
        </div>
      )}

      <div className="flex flex-col gap-3 mt-6">
          {/* Google Maps */}
          {GOOGLE_PLACE_ID && (
            <a
              href={googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <GoogleIcon />
              Laisser un avis sur Google
            </a>
          )}

          {/* Facebook */}
          {FACEBOOK_PAGE && (
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#1877F2] text-white font-semibold py-3 rounded-xl hover:bg-[#1560cc] transition-colors"
            >
              <FacebookIcon />
              Laisser un avis sur Facebook
            </a>
          )}

          {/* Instagram */}
          {INSTAGRAM_PAGE && (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity"
            >
              <InstagramIcon />
              Nous suivre sur Instagram
            </a>
          )}
        </div>

      {/* Back link */}
      <Link
        href="/"
        className="block mt-6 text-sm text-gray-400 hover:text-orange-500 transition-colors"
      >
        ← Retour à l'accueil
      </Link>
    </main>
  )
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="white" aria-hidden="true">
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.269h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="white" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  )
}
