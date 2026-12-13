export type SdaOrigin = 'hayati' | 'non-hayati'
export type SdaRenewability = 'dapat-diperbarui' | 'tidak-dapat-diperbarui'
export type UsageCategory = 'Pangan' | 'Sandang' | 'Papan' | 'Energi & Transportasi'
export type GameKey = 'wheel' | 'detective' | 'matching' | 'quiz'

export const originLabels: Record<SdaOrigin, string> = {
  hayati: 'SDA Hayati (Biotik)',
  'non-hayati': 'SDA Non-Hayati (Abiotik)',
}

export const renewabilityLabels: Record<SdaRenewability, string> = {
  'dapat-diperbarui': 'Dapat Diperbarui',
  'tidak-dapat-diperbarui': 'Tidak Dapat Diperbarui',
}

export const usageCategoryIcons: Record<UsageCategory, string> = {
  Pangan: 'UtensilsCrossed',
  Sandang: 'Shirt',
  Papan: 'House',
  'Energi & Transportasi': 'Zap',
}
