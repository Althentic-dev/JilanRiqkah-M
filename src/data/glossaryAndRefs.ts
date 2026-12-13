export interface GlossaryTerm {
  term: string
  definition: string
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: 'Sumber Daya Alam (SDA)',
    definition: 'Segala potensi kekayaan alam yang dapat dimanfaatkan manusia untuk memenuhi kebutuhan hidup.',
  },
  {
    term: 'SDA Hayati (Biotik)',
    definition: 'Sumber daya alam yang berasal dari benda hidup (tumbuhan dan hewan).',
  },
  {
    term: 'SDA Non-Hayati (Abiotik)',
    definition: 'Sumber daya alam yang berasal dari benda mati (air, tanah, udara, barang tambang).',
  },
  {
    term: 'SDA Dapat Diperbarui',
    definition:
      'Sumber daya alam yang jumlahnya melimpah dan dapat dipulihkan kembali secara alami dalam waktu singkat.',
  },
  {
    term: 'SDA Tidak Dapat Diperbarui',
    definition:
      'Sumber daya alam yang jumlahnya terbatas di bumi dan dapat habis jika dikuras terus-menerus.',
  },
  {
    term: 'Reboisasi',
    definition:
      'Kegiatan penanaman kembali hutan yang gundul untuk memulihkan fungsi ekosistem dan menyerap air.',
  },
  {
    term: 'Prinsip 3R',
    definition:
      'Upaya pelestarian melalui Reduce (mengurangi sampah), Reuse (menggunakan kembali), dan Recycle (mendaur ulang).',
  },
  {
    term: 'Sistem Tebang Pilih',
    definition: 'Metode menebang pohon yang sudah tua saja serta langsung menanam bibit pohon pengganti.',
  },
]

export interface BibliographyReference {
  id: number
  citation: string
}

export const bibliography: BibliographyReference[] = [
  {
    id: 1,
    citation:
      'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi. (2021). Buku Panduan Guru & Siswa Ilmu Pengetahuan Alam dan Sosial untuk SD Kelas IV (Kurikulum Merdeka). Jakarta: Pusat Perbukuan.',
  },
  {
    id: 2,
    citation:
      'Fitri, A., dkk. (2021). Ilmu Pengetahuan Alam dan Sosial untuk SD Kelas IV. Jakarta: Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi.',
  },
  {
    id: 3,
    citation:
      'Kementerian Pendidikan Dasar dan Menengah, Badan Standar, Kurikulum, dan Asesmen Pendidikan. (2024). Keputusan Kepala BSKAP Nomor 032/H/KR/2024 tentang Capaian Pembelajaran pada Kurikulum Merdeka. Jakarta.',
  },
]

export function searchGlossary(query: string): GlossaryTerm[] {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return glossaryTerms
  return glossaryTerms.filter(
    (item) =>
      item.term.toLowerCase().includes(normalized) || item.definition.toLowerCase().includes(normalized),
  )
}
