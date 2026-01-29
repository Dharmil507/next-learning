import { notFound } from 'next/navigation'

export default async function BlogPost({ params }) {
  const { slug } = await params

  const res = await fetch(
    'https://jsonplaceholder.typicode.com/posts'
  )

  if (!res.ok) {
    throw new Error('Failed to fetch posts')
  }

  const posts = await res.json()

  const post = posts.find(
    p => p.title.toLowerCase().replace(/\s+/g, '-') === slug
  )

  if (!post) {
    notFound()
  }

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">
        {post.title}
      </h1>

      <p className="text-gray-700 leading-relaxed">
        {post.body}
      </p>
    </main>
  )
}
