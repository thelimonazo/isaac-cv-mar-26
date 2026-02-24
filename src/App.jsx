import { Routes, Route, Navigate } from 'react-router-dom'
import CVPage from './components/CVPage.jsx'

export default function App() {
  return (
    <Routes>
      {/* Default: redirect root to /en */}
      <Route path="/" element={<Navigate to="/en" replace />} />

      {/* Language-specific CV routes */}
      <Route path="/:lang" element={<CVPage />} />

      {/* Catch-all: redirect to /en */}
      <Route path="*" element={<Navigate to="/en" replace />} />
    </Routes>
  )
}
