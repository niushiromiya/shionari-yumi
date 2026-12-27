import { useEffect, useState } from 'react'

import { Processing } from '@/common/constants/processing'

export function useProcessing() {
  const [processing, setProcessing] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setProcessing(false), Processing.DURATION_MS)
    return () => window.clearTimeout(timer)
  }, [])

  return processing
}
