export const sdaDefinition =
  'Sumber Daya Alam (SDA) adalah segala sesuatu yang ada di alam semesta yang dapat dimanfaatkan oleh manusia untuk memenuhi kebutuhan hidup sehari-hari, menjaga kelangsungan hidup, dan mencapai kesejahteraan. Tanpa adanya sumber daya alam, manusia tidak akan dapat bertahan hidup karena bahan makanan, air, udara, hingga tempat tinggal semuanya bersumber dari alam.'

export interface OriginClassification {
  type: 'hayati' | 'non-hayati'
  title: string
  subtitle: string
  explanation: string
  examples: string
}

export const originClassifications: OriginClassification[] = [
  {
    type: 'hayati',
    title: 'SDA Hayati (Biotik)',
    subtitle: 'Berasal dari makhluk hidup',
    explanation: 'Sumber daya alam yang berasal dari makhluk hidup (tumbuhan dan hewan).',
    examples: 'Padi, kayu pohon jati, sapi, ayam, ikan, tanaman kapas, ulat sutra.',
  },
  {
    type: 'non-hayati',
    title: 'SDA Non-Hayati (Abiotik)',
    subtitle: 'Berasal dari benda mati',
    explanation: 'Sumber daya alam yang berasal dari benda mati atau bukan makhluk hidup.',
    examples: 'Air, tanah, udara, sinar matahari, minyak bumi, batu bara, emas.',
  },
]

export interface RenewabilityClassification {
  type: 'dapat-diperbarui' | 'tidak-dapat-diperbarui'
  title: string
  characteristics: string
  examples: string
}

export const renewabilityClassifications: RenewabilityClassification[] = [
  {
    type: 'dapat-diperbarui',
    title: 'Dapat Diperbarui',
    characteristics:
      'Dapat diproduksi kembali, dikembangbiakkan, atau pulih secara alami dalam waktu singkat. Tidak akan habis jika dikelola dengan bijak.',
    examples: 'Tumbuhan, hewan, air bersih, tanah subur, udara segar, sinar matahari.',
  },
  {
    type: 'tidak-dapat-diperbarui',
    title: 'Tidak Dapat Diperbarui',
    characteristics:
      'Jumlahnya sangat terbatas di kerak bumi. Membutuhkan waktu ribuan hingga jutaan tahun untuk terbentuk kembali. Akan habis jika dikuras terus.',
    examples: 'Minyak bumi (bensin/solar), gas alam, batu bara, emas, perak, tembaga, besi.',
  },
]

export interface UsageArea {
  field: 'Pangan' | 'Sandang' | 'Papan' | 'Energi & Transportasi'
  title: string
  sda: string
  forms: string
}

export const usageAreas: UsageArea[] = [
  {
    field: 'Pangan',
    title: 'Pangan (Makanan & Minuman)',
    sda: 'Padi, jagung, gandum, sayur, buah, sapi, ayam, ikan, air bersih.',
    forms: 'Makanan pokok (nasi), lauk-pauk, susu, daging, serta air minum bersih.',
  },
  {
    field: 'Sandang',
    title: 'Sandang (Pakaian)',
    sda: 'Tanaman kapas, ulat sutra, bulu domba (wol), pohon karet.',
    forms: 'Kain katun seragam, pakaian sutra, jaket wol, dan sepatu karet.',
  },
  {
    field: 'Papan',
    title: 'Papan (Tempat Tinggal)',
    sda: 'Pohon jati/pinus, tanah liat, pasir, batu kapur, biji besi.',
    forms: 'Pintu/jendela kayu, batu bata, genteng rumah, dan struktur bangunan.',
  },
  {
    field: 'Energi & Transportasi',
    title: 'Energi & Transportasi',
    sda: 'Minyak bumi, gas alam, sinar matahari, angin, aliran air.',
    forms: 'BBM kendaraan (bensin/solar), gas LPG memasak, pembangkit listrik.',
  },
]

export interface ConservationAction {
  id: string
  title: string
  description: string
  icon: 'reboisasi' | 'hemat' | 'recycle' | 'tebang' | 'limbah'
}

export const conservationIntro =
  'Eksploitasi sumber daya alam secara berlebihan dapat menimbulkan kerusakan lingkungan, krisis energi, dan bencana alam. Berikut langkah nyata pelestariannya:'

export const conservationActions: ConservationAction[] = [
  {
    id: 'reboisasi',
    title: 'Reboisasi',
    description:
      'Penanaman kembali hutan gundul untuk mencegah erosi dan menjaga ketersediaan air tanah.',
    icon: 'reboisasi',
  },
  {
    id: 'hemat-energi-air',
    title: 'Menghemat Energi & Air',
    description:
      'Mematikan keran air setelah digunakan dan mematikan alat listrik saat tidak diperlukan.',
    icon: 'hemat',
  },
  {
    id: 'prinsip-3r',
    title: 'Penerapan Prinsip 3R (Reduce, Reuse, Recycle)',
    description:
      'Mengurangi sampah, menggunakan kembali barang layak pakai, dan mendaur ulang barang bekas.',
    icon: 'recycle',
  },
  {
    id: 'tebang-pilih',
    title: 'Sistem Tebang Pilih',
    description:
      'Menebang pohon yang sudah tua saja dan segera menanam kembali bibit pohon pengganti.',
    icon: 'tebang',
  },
  {
    id: 'pengolahan-limbah',
    title: 'Pengolahan Limbah',
    description:
      'Menyaring limbah industri agar tidak mencemari sungai dan sumber air warga.',
    icon: 'limbah',
  },
]

export const wiseMessage =
  'Bumi menyediakan cukup sumber daya untuk memenuhi kebutuhan setiap manusia, tetapi tidak cukup untuk menuruti keserakahan. Peliharalah alam agar alam menjaga kehidupan kita!'

export interface MaterialSectionMeta {
  id: string
  number: number
  title: string
  description: string
  slug: 'pengantar' | 'klasifikasi' | 'pemanfaatan' | 'pelestarian'
}

export const materialSections: MaterialSectionMeta[] = [
  {
    id: 'materi-1',
    number: 1,
    slug: 'pengantar',
    title: 'Pengertian Sumber Daya Alam (SDA)',
    description: 'Apa itu SDA dan mengapa manusia tidak dapat hidup tanpanya.',
  },
  {
    id: 'materi-2',
    number: 2,
    slug: 'klasifikasi',
    title: 'Pengelompokan Sumber Daya Alam',
    description: 'SDA hayati vs non-hayati, serta dapat vs tidak dapat diperbarui.',
  },
  {
    id: 'materi-3',
    number: 3,
    slug: 'pemanfaatan',
    title: 'Pemanfaatan SDA dalam Kehidupan Sehari-hari',
    description: 'Pangan, sandang, papan, serta energi & transportasi.',
  },
  {
    id: 'materi-4',
    number: 4,
    slug: 'pelestarian',
    title: 'Upaya Pelestarian Sumber Daya Alam',
    description: 'Reboisasi, hemat energi, 3R, tebang pilih, dan pengolahan limbah.',
  },
]

export function getMaterialBySlug(slug: string): MaterialSectionMeta | undefined {
  return materialSections.find((section) => section.slug === slug)
}
