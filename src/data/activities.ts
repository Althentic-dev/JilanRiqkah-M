import { flashcards } from './flashcardsData'

function pickCards(ids: string[]) {
  return ids.map((id) => {
    const card = flashcards.find((entry) => entry.id === id)
    if (!card) throw new Error(`Flashcard ${id} tidak ditemukan`)
    return card
  })
}

export const classificationCards = pickCards([
  'pohon-jati',
  'minyak-bumi',
  'air-bersih',
  'sapi',
  'batu-bara',
  'emas',
  'padi',
  'gas-alam',
]).map((card) => ({
  id: card.id,
  text: `${card.emoji} ${card.name}`,
  origin: card.origin,
  renewability: card.renewability,
}))

export const usageClassificationItems = pickCards([
  'padi',
  'sapi',
  'kapas',
  'pohon-jati',
  'minyak-bumi',
  'besi',
]).map((card) => ({
  id: card.id,
  text: `${card.emoji} ${card.name}`,
  usage: card.usageCategory,
}))

export const originCategories = [
  { value: 'hayati', label: 'Hayati' },
  { value: 'non-hayati', label: 'Non-Hayati' },
]

export const renewabilityCategories = [
  { value: 'dapat-diperbarui', label: 'Dapat Diperbarui' },
  { value: 'tidak-dapat-diperbarui', label: 'Tidak Dapat Diperbarui' },
]

export const usageCategories = [
  { value: 'Pangan', label: 'Pangan' },
  { value: 'Sandang', label: 'Sandang' },
  { value: 'Papan', label: 'Papan' },
  { value: 'Energi & Transportasi', label: 'Energi & Transportasi' },
]

export const riceFlow = [
  { title: 'Sawah', description: 'Petani menanam dan merawat padi.' },
  { title: 'Panen', description: 'Gabah dipanen lalu dikeringkan.' },
  { title: 'Penggilingan', description: 'Gabah diolah menjadi beras.' },
  { title: 'Pasar', description: 'Beras dan hasil tani dijual ke kota.' },
  { title: 'Dapur', description: 'Nasi dimasak untuk kebutuhan keluarga.' },
]

export const galleryChecklist = [
  'Diagram menunjukkan SDA yang dimanfaatkan beserta hasil pemanfaatannya.',
  'Setiap anggota kelompok mendapat peran saat presentasi.',
  'Tanggapan dari kelompok lain dicatat.',
  'Rencana tindakan pelestarian dijelaskan dengan contoh nyata.',
]

export const activityConclusions = {
  meeting1:
    'SDA hayati berasal dari makhluk hidup, sedangkan SDA non-hayati berasal dari benda mati. SDA dapat diperbarui pulih kembali dalam waktu singkat, sedangkan SDA tidak dapat diperbarui jumlahnya terbatas dan bisa habis.',
  meeting2:
    'Pemanfaatan SDA harus disertai tindakan pelestarian: menghemat energi dan air, reboisasi, menerapkan prinsip 3R, tebang pilih, dan mengolah limbah dengan bijak.',
}
