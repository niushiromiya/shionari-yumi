import ComingSoon from '@/components/templates/coming-soon'
import OrderProcessing from '@/components/templates/order-processing'

import { useProcessing } from './action'

export default function ArchivePage() {
  const processing = useProcessing()

  if (processing) {
    return <OrderProcessing />
  }

  return <ComingSoon />
}
