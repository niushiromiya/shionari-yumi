import { resolveFlap } from '@/utils/lid'

describe('resolveFlap', () => {
  it('lies flat on the box when closed', () => {
    expect(resolveFlap(0, 0).board).toBe('0.00,0.00 65.00,-25.00 130.00,-25.00 65.00,0.00')
    expect(resolveFlap(1, 0).board).toBe('130.00,0.00 195.00,-25.00 130.00,-25.00 65.00,0.00')
  })

  it('shows the inner side of the left flap once it is raised', () => {
    expect(resolveFlap(0, 118).inside).toBe(true)
    expect(resolveFlap(1, 118).inside).toBe(false)
  })
})
