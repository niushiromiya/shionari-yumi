import { ArchiveMenuId } from '@/common/constants/archive-menu-id'
import { CardKind } from '@/common/constants/card-kind'
import { LunarPhase } from '@/common/constants/lunar-phase'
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
              id: 'meigen',
              kind: CardKind.HOMOPHONE,
              kanji: [
                { text: '鳴', ruby: 'めい', accent: true },
                { text: '海', faded: true },
                { text: '弦', ruby: 'げん', accent: true },
              ],
              intro: 'Hilangkan laut (海) dari namanya, dan yang tersisa terbaca *meigen*.',
              meanings: [
                {
                  term: [
                    { text: '鳴', ruby: 'めい' },
                    { text: '弦', ruby: 'げん' },
                  ],
                  meaning: 'tali busur yang dipetik tanpa anak panah, untuk mengusir roh jahat',
                },
                {
                  term: [
                    { text: '名', ruby: 'めい' },
                    { text: '言', ruby: 'げん' },
                  ],
                  meaning: 'kata-kata bijak yang dikenang',
                },
                {
                  term: [
                    { text: '迷', ruby: 'めい' },
                    { text: '言', ruby: 'げん' },
                  ],
                  meaning: 'omongan ngawur yang terdengar bijak',
                },
              ],
              closing:
                'Satu bunyi, tiga arti. Narumi sanggup melakukan ketiganya sebelum makan siang.',
              sources: [
                { label: 'Kotobank 鳴弦', href: 'https://kotobank.jp/word/%E9%B3%B4%E5%BC%A6' },
                { label: '名言', href: 'https://kotobank.jp/word/%E5%90%8D%E8%A8%80' },
                { label: '迷言', href: 'https://kotobank.jp/word/%E8%BF%B7%E8%A8%80' },
              ],
            },
            {
              id: 'narumi',
              kind: CardKind.DEFINITION,
              kanji: [
                { text: '鳴', ruby: 'なる', accent: true },
                { text: '海', ruby: 'み', accent: true },
              ],
              caption: 'narumi, menurut kamus bahasa Jepang',
              quote: '“Gemuruh laut.”',
              paragraphs: [
                'Mirip dengan *shionari*. Nama ini sudah berisik, bahkan sebelum orangnya bicara.',
                'Narumi juga nama daerah di Nagoya yang dahulu menjadi persinggahan para pelancong. Sejak empat abad lalu, daerah ini dikenal lewat Narumi shibori, kain yang diikat simpul demi simpul sebelum dicelup.',
              ],
              sources: [
                { label: 'Kotobank', href: 'https://kotobank.jp/word/%E9%B3%B4%E6%B5%B7' },
                {
                  label: 'Prefektur Aichi',
                  href: 'https://www.pref.aichi.jp/soshiki/sangyoshinko/201.html',
                },
              ],
            },
            {
              id: 'gengetsu',
              kind: CardKind.PHASES,
              kanji: [
                { text: '弦', ruby: 'げん', accent: true },
                { text: '月', ruby: 'げつ' },
              ],
              intro:
                '*Gengetsu*, bulan separuh. Lengkungnya busur, sisi lurusnya tali. Sepanjang 2026, ia datang 25 kali.',
              phases: [
                {
                  phase: LunarPhase.FIRST_QUARTER,
                  term: [
                    { text: '上', ruby: 'じょう' },
                    { text: '弦', ruby: 'げん' },
                  ],
                  name: 'Jōgen',
                  description: 'Bulan sedang tumbuh menuju purnama. Sisi kanannya terang.',
                },
                {
                  phase: LunarPhase.LAST_QUARTER,
                  term: [
                    { text: '下', ruby: 'か' },
                    { text: '弦', ruby: 'げん' },
                  ],
                  name: 'Kagen',
                  description: 'Purnama sudah lewat, bulan menyusut. Sisi kirinya terang.',
                },
              ],
              note: 'Dilihat dari Jepang.',
              sources: [
                { label: 'Weblio', href: 'https://www.weblio.jp/content/%E4%B8%8B%E5%BC%A6' },
              ],
            },
            {
              id: 'gen-2026',
              kind: CardKind.CALENDAR,
              year: 2026,
              initialMonth: 12,
              months: [
                {
                  lastQuarter: [{ day: 11, time: '00.48' }],
                  firstQuarter: [{ day: 26, time: '13.47' }],
                },
                {
                  lastQuarter: [{ day: 9, time: '21.43' }],
                  firstQuarter: [{ day: 24, time: '21.28' }],
                },
                {
                  lastQuarter: [{ day: 11, time: '18.39' }],
                  firstQuarter: [{ day: 26, time: '04.18' }],
                },
                {
                  lastQuarter: [{ day: 10, time: '13.52' }],
                  firstQuarter: [{ day: 24, time: '11.32' }],
                },
                {
                  lastQuarter: [{ day: 10, time: '06.10' }],
                  firstQuarter: [{ day: 23, time: '20.11' }],
                },
                {
                  lastQuarter: [{ day: 8, time: '19.01' }],
                  firstQuarter: [{ day: 22, time: '06.55' }],
                },
                {
                  lastQuarter: [{ day: 8, time: '04.29' }],
                  firstQuarter: [{ day: 21, time: '20.06' }],
                },
                {
                  lastQuarter: [{ day: 6, time: '11.21' }],
                  firstQuarter: [{ day: 20, time: '11.46' }],
                },
                {
                  lastQuarter: [{ day: 4, time: '16.51' }],
                  firstQuarter: [{ day: 19, time: '05.44' }],
                },
                {
                  lastQuarter: [{ day: 3, time: '22.25' }],
                  firstQuarter: [{ day: 19, time: '01.13' }],
                },
                {
                  lastQuarter: [{ day: 2, time: '05.28' }],
                  firstQuarter: [{ day: 17, time: '20.48' }],
                },
                {
                  lastQuarter: [
                    { day: 1, time: '15.09' },
                    { day: 31, time: '03.59' },
                  ],
                  firstQuarter: [{ day: 17, time: '14.43' }],
                },
              ],
              highlight: {
                month: 12,
                day: 28,
                label: 'ulang tahun Narumi',
                story:
                  'Tanggal 28, di hari ulang tahunnya, bulan sedang menyusut menuju namanya. Ia tiba tiga hari kemudian.',
              },
              note: 'Waktu Jepang.',
              sources: [
                {
                  label: 'NAOJ',
                  href: 'https://eco.mtk.nao.ac.jp/koyomi/yoko/2026/rekiyou263.html',
                },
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
                'teru tsuki o yumihari to shi\u00a0mo iu\u00a0koto\u00a0wa',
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
              closing:
                'Riak airnya, bunyinya, busurnya. Shionari Yumi adalah kepingan namanya sendiri, yang sedang menyamar. Gemuruh itu hanya terdengar selama lautnya menolak tenang. Persis orangnya.',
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
