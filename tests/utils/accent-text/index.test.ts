import { splitAccent } from '@/utils/accent-text'

describe('splitAccent', () => {
  it('marks the words between asterisks', () => {
    expect(splitAccent('ia *iru* ke gunung').map(({ text, accent }) => [text, accent])).toEqual([
      ['ia ', false],
      ['iru', true],
      [' ke gunung', false],
    ])
  })

  it('drops the empty part before a leading accent', () => {
    expect(splitAccent('*鳴*海弦').map(({ text }) => text)).toEqual(['鳴', '海弦'])
  })
})
