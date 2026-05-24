import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function DiaryPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    title: '',
    body: '',
    page_date: '',
  })
  const [errors, setErrors] = useState<Record<string, string[]>>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    const res = await fetch('/api/diary/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    if (res.ok) {
      navigate('/')
    } else {
      const data = await res.json()
      setErrors(data)
    }
  }

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center">
      <div className="card w-full max-w-lg bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-2xl">日記を書く</h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">タイトル</span>
              </label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                maxLength={100}
                className="input input-bordered w-full"
                required
              />
              {errors.title && (
                <p className="text-error text-sm mt-1">{errors.title[0]}</p>
              )}
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">本文</span>
              </label>
              <textarea
                name="body"
                value={form.body}
                onChange={handleChange}
                maxLength={2000}
                rows={8}
                className="textarea textarea-bordered w-full"
                required
              />
              {errors.body && (
                <p className="text-error text-sm mt-1">{errors.body[0]}</p>
              )}
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">日付</span>
              </label>
              <input
                type="date"
                name="page_date"
                value={form.page_date}
                onChange={handleChange}
                className="input input-bordered w-full"
                required
              />
              {errors.page_date && (
                <p className="text-error text-sm mt-1">{errors.page_date[0]}</p>
              )}
            </div>

            <div className="flex gap-2 mt-2">
              <button type="submit" className="btn btn-primary flex-1">
                保存
              </button>
              <button type="button" onClick={() => navigate('/')} className="btn btn-ghost">
                戻る
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default DiaryPage
