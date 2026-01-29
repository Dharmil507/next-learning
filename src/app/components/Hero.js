'use client'

export default function Hero({ title, subtitle, cta }) {
  return (
    <section className="bg-gradient-to-r from-black to-gray-800 text-white py-24 text-center">
      <h1 className="text-5xl font-extrabold mb-6 animate-fade-in">
        {title}
      </h1>
      <p className="text-lg text-gray-300 mb-8 animate-fade-in delay-200">
        {subtitle}
      </p>
      <button className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:scale-105 transition animate-fade-in delay-300">
        {cta}
      </button>
    </section>

  )
}
