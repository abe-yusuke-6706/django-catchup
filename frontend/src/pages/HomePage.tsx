import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

type Page = {
  id: string
  title: string
  body: string
  page_date: string
  created_at: string
  updated_at: string
}

function HomePage() {
  const [pages, setPages] = useState<Page[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/diary/')
      .then((res) => res.json())
      .then((data) => {
        setPages(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen bg-base-200 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">日記一覧</h1>
          <Link to="/diary" className="btn btn-primary">
            新規作成
          </Link>
        </div>

        {error && (
          <div className="alert alert-error mb-4">
            <span>{error}</span>
          </div>
        )}

        {loading && (
          <div className="flex justify-center">
            <span className="loading loading-spinner loading-md"></span>
          </div>
        )}

        {!loading && pages.length === 0 && (
          <div className="alert alert-info">
            <span>日記がまだありません</span>
          </div>
        )}

        <div className="flex flex-col gap-4">
          {pages.map((page) => (
            <Link
              key={page.id}
              to={`/diary/${page.id}`}
              className="card bg-base-100 shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="card-body">
                <h2 className="card-title">{page.title}</h2>
                <p className="text-sm text-gray-500">{page.page_date}</p>
                <p className="line-clamp-2">{page.body}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HomePage
