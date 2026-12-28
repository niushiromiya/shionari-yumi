import { afterEach, describe, expect, it, vi } from 'vitest'

import { resolveAssetSrc } from '@/utils/asset'

describe('resolveAssetSrc', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('prefixes a public path with the base path', () => {
    vi.stubEnv('BASE_URL', '/shionari-yumi/')

    expect(resolveAssetSrc('/assets/simbol/delima.jpg')).toBe(
      '/shionari-yumi/assets/simbol/delima.jpg',
    )
  })
})
