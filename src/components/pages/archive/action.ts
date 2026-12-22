import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'

import type { ArchiveMenuId } from '@/common/constants/archive-menu-id'
import { ArchiveStep } from '@/common/constants/archive-step'
import type { ActiveSheet, Archive } from '@/common/models/archive'
import { getArchive } from '@/services/archive'
import { findSheetMenu, resolveStep } from '@/utils/archive-menu'

function useArchiveContent() {
  const [content, setContent] = useState<Archive | null>(null)

  useEffect(() => {
    getArchive().then(setContent)
  }, [])

  return content
}

export function useArchivePage() {
  const content = useArchiveContent()
  const location = useLocation()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [sheet, setSheet] = useState<ActiveSheet | null>(null)
  const activeMenu = findSheetMenu(content?.menus ?? [], params.get('menu'))
  const sheetOpen = activeMenu !== null
  const openedId = useRef<ArchiveMenuId | null>(null)
  const pushed = Boolean((location.state as { pushed?: boolean } | null)?.pushed)

  if (activeMenu && (sheet?.menu !== activeMenu || sheet.key !== location.key)) {
    setSheet({ menu: activeMenu, key: location.key })
  }

  useEffect(() => {
    if (activeMenu) {
      openedId.current = activeMenu.id
      return
    }

    if (openedId.current) {
      document.getElementById(`menu-${openedId.current}`)?.focus({ preventScroll: true })
      openedId.current = null
    }
  }, [activeMenu])

  const onStep = (step: ArchiveStep) => {
    navigate({ search: '' }, { replace: true, state: { step } })
  }

  const onOpen = (id: ArchiveMenuId) => {
    navigate({ search: `?menu=${id}` }, { state: { step: ArchiveStep.MENU, pushed: true } })
  }

  const onClose = useCallback(() => {
    if (pushed) {
      navigate(-1)
      return
    }

    navigate({ search: '' }, { replace: true, state: { step: ArchiveStep.MENU } })
  }, [pushed, navigate])

  return {
    content,
    step: resolveStep(sheetOpen, location.state),
    sheet,
    sheetOpen,
    onStep,
    onOpen,
    onClose,
  }
}
