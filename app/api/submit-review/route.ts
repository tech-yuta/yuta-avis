import { NextRequest, NextResponse } from 'next/server'
import { appendReviewToSheet } from '@/lib/googleSheets'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, rating, review, phone, email } = body

    // Validate
    if (!rating || typeof rating !== 'number' || rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'Note invalide.' }, { status: 400 })
    }
    if (!review || typeof review !== 'string' || review.trim().length < 5) {
      return NextResponse.json({ error: 'Veuillez saisir un commentaire (au moins 5 caractères).' }, { status: 400 })
    }

    await appendReviewToSheet({
      name: name?.toString().trim() ?? '',
      rating,
      review: review.trim(),
      phone: phone?.toString().trim() ?? '',
      email: email?.toString().trim() ?? '',
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[submit-review]', error)
    return NextResponse.json(
      { error: 'Une erreur est survenue. Veuillez réessayer.' },
      { status: 500 }
    )
  }
}
