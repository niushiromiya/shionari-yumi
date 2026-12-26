import { ArchiveMenuId } from '@/common/constants/archive-menu-id'
import { CardKind } from '@/common/constants/card-kind'
import { MoonPhase } from '@/common/constants/moon-phase'
import type { Archive } from '@/common/models/archive'

export const archive: Archive = {
  brand: {
    kanji: '汐鳴り弓',
    title: 'shionari yumi',
    caption:
      'Di antara debur ombak yang tak pernah tenang, bulan tenggelam bagai busur yang terentang',
    dedication: 'Teruntuk yang terkasih, Narumi Gen',
    shortTitle: ['shionari', 'yumi'],
  },
  menus: [
    {
      id: ArchiveMenuId.AKSARA,
      label: 'Aksara',
      title: 'Aksara',
      phase: MoonPhase.NEW,
      decks: [
        {
          id: 'aksara',
          label: 'Aksara',
          cards: [
            {
              id: 'kanji-naru',
              kind: CardKind.KANJI,
              character: '鳴',
              onyomi: [{ kana: 'メイ', romaji: 'mei' }],
              kunyomi: [
                { kana: 'なく', romaji: 'naku' },
                { kana: 'なる', romaji: 'naru' },
                { kana: 'ならす', romaji: 'narasu' },
              ],
              meanings: [
                'bersuara; bergema; berkicau; meraung.',
                'umumnya dipakai untuk suara dari hewan, benda, atau fenomena alam.',
              ],
            },
            {
              id: 'kanji-umi',
              kind: CardKind.KANJI,
              character: '海',
              onyomi: [{ kana: 'カイ', romaji: 'kai' }],
              kunyomi: [{ kana: 'うみ', romaji: 'umi' }],
              meanings: [
                'laut; samudra; perairan.',
                'sering dipakai secara metaforis untuk menggambarkan sesuatu yang terkumpul dalam jumlah sangat besar hingga menyerupai lautan.',
                'populer digunakan sebagai nama karena memberikan kesan luas, bebas, dan alami.',
              ],
            },
            {
              id: 'kanji-gen',
              kind: CardKind.KANJI,
              character: '弦',
              onyomi: [{ kana: 'ゲン', romaji: 'gen' }],
              kunyomi: [{ kana: 'つる', romaji: 'tsuru' }],
              meanings: [
                'tali busur; senar.',
                'sebutan untuk tali pada busur panah (弓弦 — yumizuru / yuzuru).',
                'sebutan untuk senar pada instrumen seperti gitar, biola, harpa, atau koto.',
                'di buku matematika Jepang, dipakai secara teknis untuk tali busur (chord) pada lingkaran.',
              ],
            },
          ],
        },
      ],
    },
    {
      id: ArchiveMenuId.TRIVIA,
      label: 'Trivia',
      title: 'Trivia nama',
      phase: MoonPhase.CRESCENT,
      decks: [
        {
          id: 'trivia',
          label: 'Trivia',
          cards: [
            {
              id: 'trivia-first',
              kind: CardKind.NOTE,
              body: 'Trivia nama Narumi, satu gagasan per kartu. Isi menyusul.',
            },
            { id: 'trivia-second', kind: CardKind.NOTE, body: 'Trivia berikutnya. Isi menyusul.' },
            {
              id: 'moon-vocabulary',
              kind: CardKind.VOCABULARY,
              eyebrow: 'Kosakata bulan',
              entries: [
                { term: '弦月', definition: 'definisi menyusul' },
                { term: '上弦', definition: 'definisi menyusul' },
                { term: '下弦', definition: 'definisi menyusul' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: ArchiveMenuId.ABOUT,
      label: 'Tentang',
      title: 'Tentang',
      phase: MoonPhase.FIRST_QUARTER,
      decks: [
        {
          id: 'tentang',
          label: 'Tentang',
          cards: [
            {
              id: 'waka',
              kind: CardKind.WAKA,
              lines: ['照る月を', '弓張としも', 'いふことは', '山の端さして', '入ればなりけり'],
              poet: '凡河内躬恒',
              romaji: [
                'teru tsuki o yumihari to shi mo iu\u00a0koto\u00a0wa',
                'yama no ha sashite ireba narikeri',
              ],
              translation:
                'Bulan yang bersinar itu disebut busur yang terentang, karena ia terbenam seakan membidik tepian gunung.',
              source: 'Ōshikōchi no Mitsune, Yamato Monogatari 132',
            },
            {
              id: 'why-this-poem',
              kind: CardKind.DIALOGUE,
              exchanges: [
                {
                  speech: '“Mengapa bulan dipanggil busur?”',
                  speaker: 'Kaisar Daigo, suatu malam terang bulan',
                },
                {
                  speech: '“Karena sambil terbenam, ia *membidik* gunung.”',
                  speaker: 'Mitsune, lewat waka tadi',
                },
              ],
              paragraphs: [
                'Dalam bahasa Jepang klasik, terbenam (入\u2060る) dan memanah (射\u2060る) terdengar sama. Jadi dalam satu kata, bulan tenggelam sekaligus melepaskan panahnya.',
                'Narumi menyimpan busur itu di namanya, lengkap dengan talinya: Gen (弦). Dan seperti bulan itu, bidikannya tak pernah meleset.',
              ],
            },
            {
              id: 'site-name',
              kind: CardKind.DISGUISE,
              alias: {
                kanji: [
                  { text: '汐', splitAt: 0.33 },
                  { text: '鳴', accent: true },
                  { text: 'り' },
                  { text: '弓', accent: true },
                ],
                reading: 'Shionari Yumi',
                note: 'gemuruh laut saat pasang, dan sebuah busur',
              },
              between:
                'Laut yang bergemuruh itu Narumi, tali busur adalah Gen. Tapi di dalam 弦, busurnya (弓) sudah ada sejak awal.',
              real: {
                kanji: [
                  { text: '鳴', accent: true },
                  { text: '海', splitAt: 0.32 },
                  { text: '弦', splitAt: 0.41 },
                ],
                reading: 'Narumi Gen',
              },
              pieces:
                'Riak airnya, bunyinya, busurnya. Shionari Yumi adalah kepingan namanya sendiri, yang sedang menyamar.',
              closing:
                'Gemuruh itu hanya terdengar selama lautnya menolak tenang. Persis orangnya.',
            },
          ],
        },
      ],
    },
    {
      id: ArchiveMenuId.SYMBOL,
      label: 'Simbol',
      title: 'Simbol',
      phase: MoonPhase.GIBBOUS,
      decks: [
        {
          id: 'flower',
          label: 'Bunga',
          cards: [
            {
              id: 'birth-flower',
              kind: CardKind.BIRTH_SYMBOL,
              eyebrow: 'Bunga lahir',
              name: 'Nama bunga',
              body: 'Bahasa bunga menyusul, setelah diverifikasi.',
            },
          ],
        },
        {
          id: 'star',
          label: 'Bintang',
          cards: [
            {
              id: 'birth-star',
              kind: CardKind.BIRTH_SYMBOL,
              eyebrow: 'Bintang lahir',
              name: 'Nama bintang',
              body: 'Bahasa bintang menyusul, setelah diverifikasi.',
            },
          ],
        },
        {
          id: 'color',
          label: 'Warna',
          cards: [
            {
              id: 'birth-color',
              kind: CardKind.BIRTH_SYMBOL,
              eyebrow: 'Warna',
              name: 'Warna citra',
              body: 'Kode warna menyusul.',
            },
          ],
        },
      ],
    },
    {
      id: ArchiveMenuId.ORDER,
      label: 'Pesananmu',
      title: 'Pesananmu',
      phase: MoonPhase.FULL,
      to: '/order',
    },
  ],
}
