import Archive from '@/components/templates/archive'

import { useArchivePage } from './action'

export default function ArchivePage() {
  const { content, ...archivePage } = useArchivePage()

  if (!content) {
    return null
  }

  return <Archive content={content} {...archivePage} />
}
