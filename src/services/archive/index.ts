import type { Archive } from '@/common/models/archive'
import { archive } from '@/data/archive'

export function getArchive(): Promise<Archive> {
  return Promise.resolve(archive)
}
