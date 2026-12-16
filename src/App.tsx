import { Navigate, Route, Routes } from 'react-router-dom'

import ArchivePage from '@/components/pages/archive'
import ScanPage from '@/components/pages/scan'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/scan" replace />} />
      <Route path="/scan" element={<ScanPage />} />
      <Route path="/archive" element={<ArchivePage />} />
      <Route path="*" element={<Navigate to="/scan" replace />} />
    </Routes>
  )
}
