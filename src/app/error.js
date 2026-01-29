'use client'

export default function Error({ error, reset }) {
  return (
    <main className="p-8 text-center">
      <h1 className="text-2xl font-bold text-red-600 mb-4">
        Something went wrong
      </h1>

      <p className="mb-6 text-gray-600">
        {error.message}
      </p>

      <button
        onClick={() => reset()}
        className="px-6 py-3 bg-black text-white rounded-lg"
      >
        Try again
      </button>
    </main>
  )
}
