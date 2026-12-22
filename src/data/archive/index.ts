import { ArchiveMenuId } from '@/common/constants/archive-menu-id'
import { CardKind } from '@/common/constants/card-kind'
import { MoonPhase } from '@/common/constants/moon-phase'
import type { Archive } from '@/common/models/archive'

export const archive: Archive = {
  brand: {
    kanji: '汐鳴り弓',
    title: 'shionari yumi',
    temporaryCaption: 'Arsip kecil untuk Narumi Gen',
    shortTitle: ['shionari', 'yumi'],
    shortCaption: 'Arsip Narumi Gen',
  },
  menus: [
    {
      id: ArchiveMenuId.NAME,
      label: 'Nama',
      title: 'Nama',
      phase: MoonPhase.NEW,
      decks: [
        {
          id: 'nama',
          label: 'Nama',
          cards: [
            {
              id: 'kanji-naru',
              kind: CardKind.KANJI,
              eyebrow: 'Huruf 1 dari 3',
              character: '鳴',
              body: 'Bacaan dan arti menyusul.',
            },
            {
              id: 'kanji-umi',
              kind: CardKind.KANJI,
              eyebrow: 'Huruf 2 dari 3',
              character: '海',
              body: 'Bacaan dan arti menyusul.',
            },
            {
              id: 'kanji-gen',
              kind: CardKind.KANJI,
              eyebrow: 'Huruf 3 dari 3',
              character: '弦',
              body: 'Bacaan dan arti menyusul.',
            },
            {
              id: 'full-name',
              kind: CardKind.FULL_NAME,
              eyebrow: 'Nama utuh',
              name: '鳴海弦',
              romaji: 'Narumi Gen',
              body: 'Arti nama utuh menyusul.',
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
      id: ArchiveMenuId.MOON,
      label: 'Bulan',
      title: 'Bulan',
      phase: MoonPhase.FIRST_QUARTER,
      decks: [
        {
          id: 'bulan',
          label: 'Bulan',
          cards: [
            {
              id: 'waka',
              kind: CardKind.POEM,
              eyebrow: 'Waka',
              lines: ['照る月を', '弓張としも', 'いふことは', '山の端さして', '入ればなりけり'],
              body: 'Bacaan dan terjemahan menyusul.',
            },
            {
              id: 'interpretation',
              kind: CardKind.STORY,
              tag: 'Tafsir kreatif',
              heading: '入る · 射る',
              body: 'Isi menyusul. Permainan makna ini ditulis sebagai tafsir, bukan klaim isi puisi.',
            },
            {
              id: 'site-name',
              kind: CardKind.STORY,
              eyebrow: 'Nama situs',
              name: '汐鳴り弓',
              heading: 'shionari yumi',
              body: 'Alasan di balik nama ini menyusul.',
            },
          ],
        },
      ],
    },
    {
      id: ArchiveMenuId.BIRTH,
      label: 'Lahir',
      title: 'Kelahiran',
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
      label: 'Pesanan',
      title: 'Pesanan',
      phase: MoonPhase.FULL,
      to: '/order',
    },
  ],
}
