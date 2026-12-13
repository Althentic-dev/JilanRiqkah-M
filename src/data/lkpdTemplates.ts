import type { SdaOrigin, SdaRenewability } from './types'

export interface Lkpd1ItemA {
  id: string
  no: number
  name: string
  expectedOrigin: SdaOrigin
  expectedRenewability: SdaRenewability
}

export const lkpd1ItemsA: Lkpd1ItemA[] = [
  {
    id: 'item-1',
    no: 1,
    name: 'Pohon Kayu Jati',
    expectedOrigin: 'hayati',
    expectedRenewability: 'dapat-diperbarui',
  },
  {
    id: 'item-2',
    no: 2,
    name: 'Minyak Bumi / Bensin',
    expectedOrigin: 'non-hayati',
    expectedRenewability: 'tidak-dapat-diperbarui',
  },
  {
    id: 'item-3',
    no: 3,
    name: 'Air Sungai & Hujan',
    expectedOrigin: 'non-hayati',
    expectedRenewability: 'dapat-diperbarui',
  },
  {
    id: 'item-4',
    no: 4,
    name: 'Sapi Ternak',
    expectedOrigin: 'hayati',
    expectedRenewability: 'dapat-diperbarui',
  },
  {
    id: 'item-5',
    no: 5,
    name: 'Batu Bara',
    expectedOrigin: 'non-hayati',
    expectedRenewability: 'tidak-dapat-diperbarui',
  },
]

export const lkpd1ActivityBDefault = {
  no: 1,
  item: 'Meja dan Kursi Belajar',
  source: 'Batang pohon kayu jati / mahoni',
  nature: 'SDA Dapat Diperbarui',
}

export const lkpd1ReflectionQuestions = [
  'Mengapa padi, air bersih, dan hewan ternak dikategorikan sebagai sumber daya alam yang dapat diperbarui?',
  'Apa yang akan terjadi jika barang-barang tambang seperti bensin dan emas diambil secara terus-menerus tanpa batas?',
]

export const lkpd2CaseStudy = {
  title: 'Studi Kasus: Kerusakan Hutan dan Krisis Air Bersih',
  location: 'Desa Asri',
  text: 'Di Desa Asri, pepohonan di bukit ditebang secara liar oleh oknum tidak bertanggung jawab. Ketika musim hujan tiba, tanah di bukit mengalami longsor dan air sungai menjadi keruh berlumpur. Saat musim kemarau datang, sumur-sumur warga menjadi kering karena tidak ada lagi akar pohon yang menyimpan air.',
}

export const lkpd2AnalysisQuestions = [
  'Kegiatan berbahaya apa yang dilakukan manusia sehingga merusak sumber daya alam di Desa Asri?',
  'Bencana dan masalah apa saja yang dialami oleh warga akibat penebangan pohon tersebut?',
]

export interface PairLeftItem {
  id: '1' | '2' | '3'
  label: string
}

export interface PairRightOption {
  id: 'a' | 'b' | 'c'
  label: string
}

export const lkpd2LeftItems: PairLeftItem[] = [
  { id: '1', label: 'Tanaman Kapas & Bulu Domba' },
  { id: '2', label: 'Minyak Bumi Fosil' },
  { id: '3', label: 'Pohon Kayu & Tanah Liat' },
]

export const lkpd2RightOptions: PairRightOption[] = [
  { id: 'a', label: 'Bahan bakar bensin & solar kendaraan' },
  { id: 'b', label: 'Kain katun, pakaian, dan jaket hangat' },
  { id: 'c', label: 'Pintu rumah, batu bata, dan genteng' },
]

export const lkpd2ExpectedPairs: Record<PairLeftItem['id'], PairRightOption['id']> = {
  '1': 'b',
  '2': 'a',
  '3': 'c',
}

export const lkpd2ActionPlanPrompt =
  'Tuliskan 3 langkah sederhana yang dapat dilakukan kelompokmu minggu ini untuk menghemat SDA di sekolah!'

export interface ClippingSlotMeta {
  id: 'hayati' | 'non-hayati'
  title: string
  placeholder: string
  descriptionLabel: string
}

export const lkpd3Meta = {
  title: 'LKPD 3 (Pengayaan): Kliping Visual Peta Sumber Daya Alam',
  instructions:
    'Petunjuk Tugas Mandiri di Rumah: Cari gambar hasil SDA (Hayati dan Non-Hayati) dari majalah/koran bekas, tempelkan pada lembar kerja di halaman berikutnya, dan beri deskripsi singkat!',
  slots: [
    {
      id: 'hayati',
      title: 'SDA Hayati (Tumbuhan / Hewan)',
      placeholder: 'Tempel Gambar SDA Hayati di Sini',
      descriptionLabel: 'Keterangan / Pemanfaatan',
    },
    {
      id: 'non-hayati',
      title: 'SDA Non-Hayati (Hasil Tambang/Benda Mati)',
      placeholder: 'Tempel Gambar SDA Non-Hayati di Sini',
      descriptionLabel: 'Keterangan / Pemanfaatan',
    },
  ] satisfies ClippingSlotMeta[],
}

export const lkpdIdentity = {
  nameLabel: 'Nama Kelompok',
  classDateLabel: 'Kelas / Tgl',
  membersLabel: 'Anggota',
  studentNameLabel: 'Nama Siswa',
}
