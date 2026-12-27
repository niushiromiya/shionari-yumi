import { Navigate, Route, Routes } from 'react-router-dom'

import ReleaseGate from '@/components/organisms/release-gate'

import ArchivePage from '@/components/pages/archive'
import OrderPage from '@/components/pages/order'
import ScanPage from '@/components/pages/scan'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/scan" replace />} />
      <Route
        path="/scan"
        element={
          <ReleaseGate deliver>
            <ScanPage />
          </ReleaseGate>
        }
      />
      <Route
        path="/archive"
        element={
          <ReleaseGate>
            <ArchivePage />
          </ReleaseGate>
        }
      />
      <Route
        path="/order"
        element={
          <ReleaseGate>
            <OrderPage />
          </ReleaseGate>
        }
      />
      <Route path="*" element={<Navigate to="/scan" replace />} />
    </Routes>
  )
}
