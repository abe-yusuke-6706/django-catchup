import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

type Page = {
  id: string
  title: string
  body: string
  page_date: string
  created_at: string
  updated_at: string
}

function DiaryDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [page, setPage] = useState<Page | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(`/api/diary/${id}/`)
      .then((res) => {
        if (!res.ok) throw new Error('日記が見つかりません')
        return res.json()
      })
      .then((data) => setPage(data))
      .catch((err) => setError(err.message))
  }, [id])

  const handleDelete = async () => {
    if (!confirm('この日記を削除しますか？')) return
    const res = await fetch(`/api/diary/${id}/`, { method: 'DELETE' })
    if (res.ok) {
      navigate('/')
    }
  }

  if (error) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <div className="alert alert-error max-w-md">
          <span>{error}</span>
        </div>
      </div>
    )
  }

  if (!page) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <span className="loading loading-spinner loading-md"></span>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-base-200 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-2xl">{page.title}</h2>
            <p className="text-sm text-gray-500">{page.page_date}</p>
            <div className="divider"></div>
            <p className="whitespace-pre-wrap">{page.body}</p>
            <div className="divider"></div>
            <div className="flex gap-2">
              <button onClick={() => navigate('/')} className="btn btn-ghost">
                一覧に戻る
              </button>
              <button onClick={handleDelete} className="btn btn-error">
                削除
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DiaryDetailPage
