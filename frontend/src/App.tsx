import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import DiaryPage from './pages/DiaryPage'
import DiaryDetailPage from './pages/DiaryDetailPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/diary" element={<DiaryPage />} />
        <Route path="/diary/:id" element={<DiaryDetailPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
