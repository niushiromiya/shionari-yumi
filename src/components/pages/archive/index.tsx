import BoxReveal from '@/components/organisms/box-reveal'

import { renderArchive, useArchivePage } from './action'

export default function ArchivePage() {
  const archivePage = useArchivePage()

  return (
    <>
      {renderArchive(archivePage)}
      <BoxReveal
        active={archivePage.revealing}
        ready={archivePage.content !== null}
        onDone={archivePage.onRevealed}
      />
    </>
  )
}
