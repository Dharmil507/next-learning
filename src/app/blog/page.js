import Link from 'next/link'

export default async function BlogPage() {
  const res = await fetch(
    'https://jsonplaceholder.typicode.com/posts'
  )

  if (!res.ok) {
    throw new Error('Failed to fetch posts')
  }

  const posts = await res.json()

  const makeSlug = (title) =>
    title.toLowerCase().replace(/\s+/g, '-')

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">
        Blog
      </h1>

      <ul className="space-y-6">
        {posts.slice(0, 10).map(post => (
          <li
            key={post.id}
            className="p-6 bg-gray-100 rounded-xl"
          >
            <h2 className="text-xl font-semibold mb-2">
              {post.title}
            </h2>

            <p className="text-gray-600 mb-4">
              {post.body.slice(0, 100)}...
            </p>

            <Link
              href={`/blog/${makeSlug(post.title)}`}
              className="text-blue-600 font-medium"
            >
              Read more →
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
