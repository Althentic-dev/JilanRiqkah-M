export interface ModuleIdentity {
  author: string
  npm: string
  institution: string
  school: string
  academicYear: string
  subject: string
  phase: string
  grade: string
  semester: string
  topic: string
  timeAllocation: string
  model: string
  mode: string
  targetStudents: string
}

export const moduleIdentity: ModuleIdentity = {
  author: 'Jilan Riqkah',
  npm: '248620610083',
  institution: 'Pendidikan Guru Sekolah Dasar (PGSD)',
  school: 'SD',
  academicYear: '2026 (2026/2027)',
  subject: 'IPAS (Ilmu Pengetahuan Alam dan Sosial)',
  phase: 'Fase B',
  grade: 'Kelas IV (Empat)',
  semester: 'Semester 1 (Ganjil)',
  topic: 'Mengenal Sumber Daya Alam dan Pemanfaatannya dalam Kehidupan Sehari-hari',
  timeAllocation: '2 Pertemuan x 2 JP (4 x 35 Menit = 140 Menit)',
  model: 'Discovery Learning',
  mode: 'Tatap Muka (Luring)',
  targetStudents: 'Peserta didik reguler/tipikal (28–32 siswa), terbagi dalam kelompok kecil (4–5 siswa)',
}

export const learningOutcome =
  'Pada akhir Fase B, peserta didik mengidentifikasi sumber daya alam yang ada di lingkungan sekitarnya, mengelompokkan jenis sumber daya alam berdasarkan asal (hayati dan non-hayati) serta ketersediaannya (dapat diperbarui dan tidak dapat diperbarui), menganalisis pemanfaatannya dalam kehidupan sehari-hari, serta menjelaskan pentingnya upaya pelestarian sumber daya alam secara bijak.'

export const priorKnowledge = [
  'Peserta didik mengenal benda-benda alam di sekitar lingkungan rumah dan sekolah (air, tanah, tumbuhan, hewan, dan batu).',
  'Peserta didik dapat menyebutkan barang-barang olahan hasil alam yang digunakan dalam kehidupan sehari-hari (pakaian, meja kayu, nasi, bensin).',
  'Peserta didik memiliki pemahaman dasar bahwa alam menyediakan berbagai kebutuhan untuk kelangsungan hidup manusia.',
]

export interface PancasilaDimension {
  dimension: string
  manifestation: string
}

export const pancasilaProfile: PancasilaDimension[] = [
  {
    dimension: 'Beriman & Berakhlak Mulia',
    manifestation:
      'Bersyukur atas kelimpahan sumber daya alam ciptaan Tuhan YME serta peduli terhadap pelestarian lingkungan.',
  },
  {
    dimension: 'Gotong Royong',
    manifestation:
      'Bekerja sama secara aktif dalam kelompok untuk memetakan pemanfaatan SDA dalam kehidupan sehari-hari.',
  },
  {
    dimension: 'Bernalar Kritis',
    manifestation:
      'Menganalisis, mengklasifikasikan jenis SDA berdasarkan ketersediaannya, serta dampak pemanfaatan berlebihan.',
  },
  {
    dimension: 'Kreatif',
    manifestation:
      'Menyusun gagasan atau karya sederhana dalam menghemat dan melestarikan sumber daya alam di lingkungan sekitar.',
  },
]

export const facilities = [
  {
    category: 'Media Pembelajaran',
    details:
      'Flashcards Kartu Benda Alam, Poster Persebaran Sumber Daya Alam Indonesia, Infografis Jenis SDA, Video Pembelajaran Interaktif IPAS SD tentang Pelestarian Alam.',
  },
  {
    category: 'Alat dan Bahan',
    details:
      'Kertas karton A3, spidol warna, gunting, lem kertas, Lembar Kerja Peserta Didik (LKPD), serta spesimen nyata (daun, air, batu, tanah, wadah minyak/gambar barang tambang).',
  },
]

export const learningObjectives = [
  'Peserta didik dapat mengidentifikasi sumber daya alam hayati dan non-hayati di lingkungan sekitar dengan tepat.',
  'Peserta didik dapat membedakan sumber daya alam yang dapat diperbarui dan tidak dapat diperbarui berdasarkan sifat ketersediaannya.',
  'Peserta didik mampu menganalisis berbagai pemanfaatan sumber daya alam dalam memenuhi kebutuhan pangan, sandang, papan, serta energi sehari-hari.',
  'Peserta didik mampu merumuskan tindakan nyata pelestarian sumber daya alam di lingkungan rumah dan sekolah secara bijak.',
]

export const meaningfulUnderstanding =
  'Sumber Daya Alam (SDA) adalah segala sesuatu dari alam yang dimanfaatkan manusia untuk memenuhi kebutuhan hidup. SDA dapat diperbarui tidak akan habis jika dikelola dengan baik, sedangkan SDA tidak dapat diperbarui jumlahnya terbatas. Oleh karena itu, pemanfaatan SDA harus disertai upaya pelestarian yang bijak.'

export const guidingQuestions = [
  'Coba perhatikan pensil kayu, air minum, dan pakaian seragam yang kamu pakai! Dari manakah bahan dasar semua benda itu berasal?',
  'Apa yang akan terjadi pada kehidupan manusia jika minyak bumi habis dan hutan ditebang secara sembarangan?',
]

export interface LessonStep {
  stage: string
  duration: string
  activities: string[]
}

export interface Meeting {
  id: 1 | 2
  title: string
  subtitle: string
  duration: string
  steps: LessonStep[]
}

export const meetings: Meeting[] = [
  {
    id: 1,
    title: 'Pertemuan 1',
    subtitle: 'Jenis dan Sifat Sumber Daya Alam',
    duration: '2 JP / 70 Menit',
    steps: [
      {
        stage: 'Pendahuluan',
        duration: '10 Menit',
        activities: [
          'Guru membuka kelas dengan salam, doa bersama, dan mengecek kehadiran siswa.',
          'Apersepsi: Guru memperlihatkan sebotol air bersih dan gambar batu bara, lalu bertanya: "Mana hasil alam yang tidak pernah habis jika kita jaga?"',
          'Menyampaikan tujuan pembelajaran dan membagi kelompok kecil (4-5 siswa).',
        ],
      },
      {
        stage: 'Inti — Stimulasi',
        duration: '5 Menit',
        activities: [
          'Peserta didik mengamati poster dan media gambar ragam SDA (pohon, sapi, air, emas, bensin, batu bara).',
        ],
      },
      {
        stage: 'Inti — Problem Statement',
        duration: '3 Menit',
        activities: [
          'Guru mengajukan pertanyaan: "Mengapa ada barang dari alam yang bisa diperbarui cepat dan ada yang butuh waktu jutaan tahun?"',
        ],
      },
      {
        stage: 'Inti — Data Collection',
        duration: '17 Menit',
        activities: [
          'Setiap kelompok menerima kartu gambar SDA dan berdiskusi mengelompokkannya (Hayati vs Non-Hayati, Dapat vs Tidak Dapat Diperbarui).',
        ],
      },
      {
        stage: 'Inti — Data Processing',
        duration: '12 Menit',
        activities: [
          'Kelompok mengisikan tabel pengelompokan jenis dan sifat SDA pada LKPD 1 (Kegiatan A, B, dan C).',
        ],
      },
      {
        stage: 'Inti — Verification',
        duration: '10 Menit',
        activities: [
          'Perwakilan kelompok mempresentasikan hasil diskusi di depan kelas, kelompok lain menanggapi dan guru mengonfirmasi.',
        ],
      },
      {
        stage: 'Inti — Generalization',
        duration: '3 Menit',
        activities: [
          'Guru bersama peserta didik menyimpulkan pengertian serta sifat ketersediaan SDA di bumi.',
        ],
      },
      {
        stage: 'Penutup',
        duration: '10 Menit',
        activities: [
          'Guru dan peserta didik merangkum poin penting materi Pertemuan 1.',
          'Penugasan: mencatat 3 benda hasil olahan alam di rumah.',
          'Doa dan salam penutup.',
        ],
      },
    ],
  },
  {
    id: 2,
    title: 'Pertemuan 2',
    subtitle: 'Pemanfaatan & Pelestarian SDA',
    duration: '2 JP / 70 Menit',
    steps: [
      {
        stage: 'Pendahuluan',
        duration: '8 Menit',
        activities: [
          'Salam, doa bersama, dan mengecek kesiapan belajar kelas.',
          'Review materi Pertemuan 1 dan pembahasan singkat tugas rumah.',
          'Guru menginformasikan agenda: diskusi studi kasus LKPD 2, gallery walk, dan tes evaluasi sumatif.',
        ],
      },
      {
        stage: 'Inti — Stimulasi',
        duration: '4 Menit',
        activities: [
          'Guru memperlihatkan gambar perbandingan lingkungan hutan asri dan lingkungan hutan gundul/tercemar.',
        ],
      },
      {
        stage: 'Inti — Problem Statement',
        duration: '2 Menit',
        activities: [
          'Guru bertanya: "Bagaimana cara memanfaatkan hasil alam untuk kebutuhan sehari-hari tanpa merusak lingkungan?"',
        ],
      },
      {
        stage: 'Inti — Data Collection',
        duration: '6 Menit',
        activities: [
          'Peserta didik membaca teks Bahan Ajar tentang pemanfaatan dan upaya pelestarian SDA (Lampiran A).',
        ],
      },
      {
        stage: 'Inti — Data Processing',
        duration: '10 Menit',
        activities: [
          'Kelompok berdiskusi menganalisis studi kasus kerusakan alam dan mengisi tabel pemanfaatan pada LKPD 2.',
        ],
      },
      {
        stage: 'Inti — Verification',
        duration: '12 Menit',
        activities: [
          'Masing-masing kelompok memamerkan hasil diskusi dalam kegiatan Gallery Walk dan saling memberikan masukan.',
        ],
      },
      {
        stage: 'Inti — Generalization',
        duration: '3 Menit',
        activities: [
          'Menyimpulkan pentingnya tindakan hemat energi, reboisasi, serta penerapan prinsip 3R dalam menjaga alam.',
        ],
      },
      {
        stage: 'Evaluasi Sumatif',
        duration: '20 Menit',
        activities: ['Peserta didik mengerjakan Tes Evaluasi Sumatif mandiri (10 pilihan ganda & 2 uraian).'],
      },
      {
        stage: 'Penutup',
        duration: '5 Menit',
        activities: ['Umpan balik dan refleksi akhir pembelajaran.', 'Doa dan salam penutup.'],
      },
    ],
  },
]

export const assessmentPlan = [
  {
    type: 'Asesmen Diagnostik (Awal Pertemuan 1)',
    description:
      'Tanya jawab lisan awal bab untuk mengukur pengetahuan awal siswa mengenai benda-benda alam sekitar.',
  },
  {
    type: 'Asesmen Formatif',
    description:
      'Observasi keaktifan diskusi kelompok, ketepatan mengelompokkan kartu gambar SDA, serta pengerjaan LKPD 1 dan LKPD 2.',
  },
  {
    type: 'Asesmen Sumatif',
    description:
      'Tes tertulis pilihan ganda dan uraian pada akhir Pertemuan 2 untuk menilai pemahaman komprehensif (Lampiran C).',
  },
]

export const followUpPlan = {
  enrichment: 'Peserta didik yang telah tuntas membuat Kliping Visual Peta Sumber Daya Alam Nusantara (LKPD 3).',
  remedial:
    'Bimbingan khusus untuk peserta didik yang belum memahami perbedaan SDA hayati dan non-hayati menggunakan spesimen konkret.',
}

export const studentReflectionQuestions = [
  'Apakah kamu dapat membedakan SDA yang dapat diperbarui dan tidak?',
  'Sebutkan 2 contoh tindakan hemat air yang bisa dilakukan di rumah!',
  'Kegiatan pembelajaran mana yang paling kamu sukai hari ini?',
]

export const teacherReflectionQuestions = [
  'Apakah penggunaan media kartu gambar efektif meningkatkan pemahaman?',
  'Apakah seluruh siswa terlibat aktif dalam kegiatan diskusi?',
  'Apa perbaikan strategi yang perlu disiapkan untuk bab berikutnya?',
]
