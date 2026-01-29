export default async function Home() {
  const res = await fetch(
    'https://jsonplaceholder.typicode.com/posts'
  )

  if (!res.ok) {
    throw new Error('Failed to fetch posts')
  }

  const posts = await res.json()

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">
        Posts (Server Fetched)
      </h1>

      <ul className="space-y-3">
        {posts.slice(0, 5).map(post => (
          <li
            key={post.id}
            className="p-4 bg-gray-500 rounded-lg"
          >
            {post.title}
          </li>
        ))}
      </ul>
    </main>
  )
}
