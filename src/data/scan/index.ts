import { ScannerError } from '@/common/constants/scanner-error'
import { ScannerStatus } from '@/common/constants/scanner-status'

type Message = {
  title: string
  message: string
}

export const scan: {
  status: Record<ScannerStatus, Message>
  errors: Record<ScannerError, Message>
  actions: {
    start: string
    retry: string
    archive: string
    fallback: string
  }
  hint: string
  privacy: string
} = {
  status: {
    [ScannerStatus.IDLE]: {
      title: 'Pindai kartu posmu',
      message: 'Arahkan kamera ke ilustrasi di depan kartu pos untuk membuka arsip.',
    },
    [ScannerStatus.INITIALIZING]: {
      title: 'Menyiapkan kamera',
      message: 'Tunggu sebentar, kamera sedang dinyalakan.',
    },
    [ScannerStatus.SEARCHING]: {
      title: 'Mencari ilustrasi',
      message: 'Arahkan kamera ke ilustrasi dan pastikan seluruh gambar terlihat.',
    },
    [ScannerStatus.DETECTED]: {
      title: 'Ketemu!',
      message: 'Ilustrasi terdeteksi. Arsip siap dibuka.',
    },
    [ScannerStatus.ERROR]: {
      title: 'Terjadi kendala',
      message: 'Pemindai tidak bisa dijalankan. Kamu tetap bisa membuka arsip langsung.',
    },
  },
  errors: {
    [ScannerError.UNSUPPORTED]: {
      title: 'Kamera tidak tersedia',
      message:
        'Browser ini tidak mendukung kamera. Coba buka lewat Chrome atau Safari terbaru, atau langsung buka arsipnya.',
    },
    [ScannerError.PERMISSION_DENIED]: {
      title: 'Izin kamera ditolak',
      message:
        'Izinkan akses kamera di pengaturan browser, lalu coba lagi. Atau langsung buka arsipnya.',
    },
    [ScannerError.FAILED]: {
      title: 'Pemindai gagal dimulai',
      message: 'Kamera atau data kartu gagal dimuat. Coba lagi, atau langsung buka arsipnya.',
    },
  },
  actions: {
    start: 'Mulai pindai',
    retry: 'Coba lagi',
    archive: 'OPEN THE ARCHIVE',
    fallback: 'Buka arsip tanpa memindai',
  },
  hint: 'Belum ketemu? Tambah cahaya atau miringkan kartunya sedikit.',
  privacy:
    'Pengenalan gambar berjalan di perangkatmu. Kamera tidak merekam dan tidak mengunggah apa pun.',
}
