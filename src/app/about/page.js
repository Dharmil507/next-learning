import Hero from '../components/Hero'

export default function About() {
  return (
    <>
      <Hero
        title="About Us"
        subtitle="We build modern web experiences"
        cta="Contact Us"
      />

      <main className="p-8 max-w-3xl mx-auto">
        <p className="text-gray-700 text-lg">
          This is the About page. Built using Next.js App Router.
        </p>
      </main>
    </>
  )
}
