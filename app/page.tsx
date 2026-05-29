import ReviewForm from '@/components/ReviewForm'

const restaurantName = process.env.NEXT_PUBLIC_RESTAURANT_NAME ?? 'Notre Restaurant'

export default function HomePage() {
  return (
    <main className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-stone-100 px-6 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="text-4xl mb-3">
          <img className='mx-auto' fetchPriority="high" decoding="async" width="100" height="100" src="https://luna-restaurant.fr/wp-content/uploads/2026/01/Logo-luna.png" alt="Logo de Luna Street Food Viet"></img>
        </div>
        <p className="text-gray-500 text-sm mt-2">
          Votre avis nous aide à nous améliorer chaque jour
        </p>
      </div>

      <ReviewForm />
    </main>
  )
}
