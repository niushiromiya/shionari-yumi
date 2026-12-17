import Scanner from '@/components/templates/scanner'

import { useScanPage } from './action'

export default function ScanPage() {
  const scanPage = useScanPage()

  return <Scanner {...scanPage} />
}
