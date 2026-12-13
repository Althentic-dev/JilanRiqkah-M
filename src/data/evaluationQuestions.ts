export interface McqQuestion {
  id: number
  question: string
  options: Record<'A' | 'B' | 'C' | 'D', string>
  correctOption: 'A' | 'B' | 'C' | 'D'
  explanation: string
}

export interface EssayQuestion {
  id: number
  question: string
  expectedAnswer: string
  scoringBreakdown: string
  maxScore: number
}

export const mcqQuestions: McqQuestion[] = [
  {
    id: 1,
    question: 'Segala sesuatu dari alam yang dimanfaatkan manusia untuk memenuhi kebutuhan hidup disebut...',
    options: {
      A: 'Sumber Daya Alam',
      B: 'Harta Karun Bumi',
      C: 'Bahan Olahan Buatan',
      D: 'Lingkungan Buatan',
    },
    correctOption: 'A',
    explanation:
      'Sumber Daya Alam (SDA) adalah segala sesuatu dari alam yang dimanfaatkan manusia untuk memenuhi kebutuhan hidup.',
  },
  {
    id: 2,
    question: 'Contoh Sumber Daya Alam Hayati yang berasal dari tumbuh-tumbuhan adalah...',
    options: {
      A: 'Minyak tanah dan solar',
      B: 'Padi, jagung, dan pohon jati',
      C: 'Emas dan perak',
      D: 'Batu bara dan besi',
    },
    correctOption: 'B',
    explanation:
      'SDA hayati berasal dari makhluk hidup. Padi, jagung, dan pohon jati adalah tumbuhan, sedangkan minyak tanah, emas, batu bara, dan besi adalah non-hayati.',
  },
  {
    id: 3,
    question: 'Air bersih, udara segar, dan sinar matahari termasuk SDA yang dapat diperbarui karena...',
    options: {
      A: 'Harganya sangat mahal di pasar',
      B: 'Jumlahnya sangat terbatas di alam',
      C: 'Selalu tersedia dan dapat dipulihkan kembali oleh alam',
      D: 'Terbentuk dari fosil hewan jutaan tahun lalu',
    },
    correctOption: 'C',
    explanation:
      'SDA dapat diperbarui selalu tersedia dan dapat dipulihkan kembali oleh alam dalam waktu singkat jika dikelola dengan bijak.',
  },
  {
    id: 4,
    question: 'Bahan bakar bensin dan solar untuk kendaraan bermotor diperoleh dari pengolahan...',
    options: {
      A: 'Batu bara',
      B: 'Gas alam',
      C: 'Minyak bumi',
      D: 'Kelapa sawit',
    },
    correctOption: 'C',
    explanation: 'Bensin dan solar merupakan hasil pengolahan minyak bumi, salah satu SDA tidak dapat diperbarui.',
  },
  {
    id: 5,
    question: 'Hasil alam yang dimanfaatkan sebagai bahan dasar utama pembuatan meja dan kursi adalah...',
    options: {
      A: 'Batang kayu pohon',
      B: 'Batu kapur',
      C: 'Tanah liat',
      D: 'Biji besi',
    },
    correctOption: 'A',
    explanation: 'Meja dan kursi terbuat dari batang kayu pohon, misalnya kayu jati atau mahoni.',
  },
  {
    id: 6,
    question: 'Minyak bumi dan emas termasuk SDA tidak dapat diperbarui karena...',
    options: {
      A: 'Harganya sangat murah',
      B: 'Jumlahnya terbatas di bumi dan bisa habis',
      C: 'Berasal dari tumbuh-tumbuhan',
      D: 'Dapat diperbanyak dalam waktu singkat',
    },
    correctOption: 'B',
    explanation:
      'SDA tidak dapat diperbarui jumlahnya terbatas di bumi, membutuhkan waktu jutaan tahun untuk terbentuk kembali, dan bisa habis jika dikuras terus-menerus.',
  },
  {
    id: 7,
    question: 'Akibat buruk yang timbul dari penebangan pohon hutan secara liar adalah...',
    options: {
      A: 'Udara menjadi makin bersih',
      B: 'Terjadinya tanah longsor dan banjir',
      C: 'Sumber air bersih bertambah banyak',
      D: 'Sawah menjadi makin subur',
    },
    correctOption: 'B',
    explanation:
      'Tanpa akar pohon penahan air dan tanah, hutan gundul memicu tanah longsor, banjir, dan kekeringan seperti pada kasus Desa Asri.',
  },
  {
    id: 8,
    question: 'Salah satu contoh tindakan bijak dalam menghemat air di rumah adalah...',
    options: {
      A: 'Membiarkan keran air terus memancar saat gosok gigi',
      B: 'Mematikan keran air rapat-rapat setelah selesai digunakan',
      C: 'Membuang sampah plastik ke dalam saluran air',
      D: 'Menyiram halaman rumah menggunakan air minum bersih',
    },
    correctOption: 'B',
    explanation: 'Mematikan keran setelah digunakan adalah cara sederhana menghemat air bersih.',
  },
  {
    id: 9,
    question: 'Upaya reboisasi dilakukan untuk menjaga kelestarian alam yang berarti...',
    options: {
      A: 'Penebangan pohon liar',
      B: 'Penanaman kembali hutan gundul',
      C: 'Pembuangan limbah',
      D: 'Pembakaran lahan',
    },
    correctOption: 'B',
    explanation:
      'Reboisasi adalah penanaman kembali hutan gundul untuk mencegah erosi dan menjaga ketersediaan air tanah.',
  },
  {
    id: 10,
    question: 'Bahan baku alami yang digunakan untuk membuat pakaian kain katun adalah...',
    options: {
      A: 'Bulu domba',
      B: 'Serat kapas',
      C: 'Kepompong ulat sutra',
      D: 'Kayu mahoni',
    },
    correctOption: 'B',
    explanation: 'Kain katun dibuat dari serat kapas. Bulu domba menjadi wol, kepompong ulat sutra menjadi sutra.',
  },
]

export const essayQuestions: EssayQuestion[] = [
  {
    id: 1,
    question:
      'Jelaskan perbedaan antara Sumber Daya Alam Hayati dan Sumber Daya Alam Non-Hayati beserta masing-masing 2 contohnya!',
    expectedAnswer:
      'SDA Hayati: Berasal dari makhluk hidup (padi, sapi). SDA Non-Hayati: Berasal dari benda mati (air, minyak bumi).',
    scoringBreakdown:
      'Pengertian hayati (3), non-hayati (3), contoh hayati (2), contoh non-hayati (2). Skor maksimal = 10.',
    maxScore: 10,
  },
  {
    id: 2,
    question: 'Tuliskan 3 cara sederhana yang dapat kamu lakukan sehari-hari untuk melestarikan sumber daya alam!',
    expectedAnswer:
      'Mematikan keran air setelah dipakai, mematikan lampu siang hari, membuang sampah pada tempatnya / mendaur ulang.',
    scoringBreakdown: 'Tiap tindakan tepat diberi skor 3.33 (3 tindakan = 10). Skor maksimal = 10.',
    maxScore: 10,
  },
]

export const scoringGuideline =
  'Pedoman Penskoran: Nilai Akhir = Skor Pilihan Ganda (10 x 8 = 80) + Skor Uraian (maks 20) = Maksimal 100.'

export const mcqAnswerKey = mcqQuestions.map((question) => ({
  id: question.id,
  answer: question.correctOption,
}))

export const lkpdAnswerKeys = [
  {
    worksheet: 'LKPD 1 Kegiatan A',
    key: '1. Hayati, Dapat; 2. Non-Hayati, Tidak Dapat; 3. Non-Hayati, Dapat; 4. Hayati, Dapat; 5. Non-Hayati, Tidak Dapat.',
  },
  {
    worksheet: 'LKPD 1 Kegiatan B',
    key: 'Jawaban bervariasi (Pagar besi -> biji besi -> tidak dapat; Buku tulis -> serat kayu -> dapat).',
  },
  {
    worksheet: 'LKPD 1 Kegiatan C',
    key: '(1) Karena dapat dikembangbiakkan/dipulihkan kembali oleh alam. (2) Hasil tambang akan habis dan terjadi krisis energi.',
  },
  {
    worksheet: 'LKPD 2 Kegiatan A & B',
    key: 'A: Penebangan hutan liar; Bencana longsor & krisis air. B: 1-b, 2-a, 3-c.',
  },
]
