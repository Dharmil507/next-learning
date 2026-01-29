'use client'

import { useState, useTransition } from 'react'
import { submitContact } from './actions'

export default function ContactPage() {
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)
  const [isPending, startTransition] = useTransition()

  function handleSubmit(formData) {
    setError(null)

    startTransition(async () => {
      const result = await submitContact(formData)

      if (result?.error) {
        setError(result.error)
        return
      }

      setSuccess(true)
    })
  }

  if (success) {
    return (
      <main className="p-8 max-w-xl mx-auto">
        <div className="bg-green-100 p-6 rounded-lg text-center">
          <h2 className="text-2xl font-bold mb-2">
            Message Sent 🎉
          </h2>
          <p>We’ll get back to you soon.</p>
        </div>
      </main>
    )
  }

  return (
    <main className="p-8 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Contact Us
      </h1>

      <form action={handleSubmit} className="space-y-4">
        {error && (
          <p className="text-red-600 font-medium">
            {error}
          </p>
        )}

        <input
          name="name"
          type="text"
          placeholder="Your name"
          className="w-full border p-3 rounded"
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Your email"
          className="w-full border p-3 rounded"
          required
        />

        <textarea
          name="message"
          placeholder="Your message"
          className="w-full border p-3 rounded"
          rows={4}
          required
        />

        <button
          type="submit"
          disabled={isPending}
          className="bg-black text-white px-6 py-3 rounded-lg disabled:opacity-50"
        >
          {isPending ? 'Sending...' : 'Submit'}
        </button>
      </form>
    </main>
  )
}
