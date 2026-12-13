const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const dateTimeFormatter = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

export function formatDateId(date: Date = new Date()): string {
  return dateFormatter.format(date)
}

export function formatDateTimeId(iso: string): string {
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? '-' : dateTimeFormatter.format(date)
}

export function truncate(value: string, max = 80): string {
  return value.length > max ? `${value.slice(0, max - 1)}…` : value
}
