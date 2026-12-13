export interface RubricRow {
  aspect: string
  excellent: string
  good: string
  needsGuidance: string
}

export interface Rubric {
  id: string
  title: string
  description?: string
  rows: RubricRow[]
}

export const rubricScoreHeaders = {
  excellent: 'Skor 4 (Sangat Baik)',
  good: 'Skor 3 (Baik)',
  needsGuidance: 'Skor 2/1 (Cukup/Perlu Bimbingan)',
}

export const clippingRubric: Rubric = {
  id: 'kliping',
  title: 'Rubrik Penilaian Karya Kliping SDA',
  description: 'Digunakan untuk menilai LKPD 3 (Pengayaan) Kliping Visual Peta Sumber Daya Alam.',
  rows: [
    {
      aspect: 'Ketepatan Kategori',
      excellent: 'Seluruh gambar tepat sesuai kategori Hayati dan Non-Hayati.',
      good: 'Sebagian besar gambar tepat sesuai kategori.',
      needsGuidance: 'Masih terdapat gambar yang tertukar kategori.',
    },
    {
      aspect: 'Kerapian & Keterangan',
      excellent: 'Guntingan sangat rapi, bersih, dan deskripsi sangat jelas.',
      good: 'Guntingan rapi dan terdapat keterangan deskripsi.',
      needsGuidance: 'Kurang rapi dan tidak diberi keterangan deskripsi.',
    },
  ],
}

export const attitudeRubric: Rubric = {
  id: 'sikap',
  title: 'Rubrik Penilaian Sikap (Profil Pelajar Pancasila)',
  rows: [
    {
      aspect: 'Bernalar Kritis',
      excellent:
        'Sangat mahir mengklasifikasikan jenis SDA dan menganalisis dampak pemanfaatannya.',
      good: 'Mampu mengelompokkan jenis SDA dengan tepat.',
      needsGuidance: 'Masih sering tertukar membedakan SDA dapat dan tidak dapat diperbarui.',
    },
    {
      aspect: 'Berakhlak pada Alam',
      excellent:
        'Menunjukkan kebiasaan hemat air dan energi serta menjaga kebersihan tanpa diingatkan.',
      good: 'Paham pentingnya melestarikan alam dan menjalankan tindakan hemat.',
      needsGuidance: 'Masih sering membiarkan air mengalir atau membuang sampah sembarangan.',
    },
    {
      aspect: 'Gotong Royong',
      excellent: 'Sangat aktif membantu kelompok dalam menyelesaikan tugas peta SDA.',
      good: 'Aktif bekerja sama dalam kelompok.',
      needsGuidance: 'Pasif atau enggan bekerja sama.',
    },
  ],
}

export const presentationRubric: Rubric = {
  id: 'presentasi',
  title: 'Rubrik Penilaian Kinerja Presentasi & Gallery Walk',
  rows: [
    {
      aspect: 'Penguasaan Materi',
      excellent: 'Menjelaskan pemanfaatan dan pelestarian SDA dengan sangat tepat.',
      good: 'Menjelaskan pemanfaatan SDA dengan tepat.',
      needsGuidance: 'Kurang menguasai pemanfaatan SDA.',
    },
    {
      aspect: 'Kerja Sama',
      excellent: 'Semua anggota kelompok berperan aktif.',
      good: 'Sebagian besar anggota berperan.',
      needsGuidance: 'Hanya 1 anggota yang dominan.',
    },
    {
      aspect: 'Penyampaian',
      excellent: 'Suara jelas, santun, dan sangat percaya diri.',
      good: 'Suara jelas dan santun.',
      needsGuidance: 'Suara kurang jelas atau malu-malu.',
    },
  ],
}

export const allRubrics: Rubric[] = [clippingRubric, attitudeRubric, presentationRubric]
