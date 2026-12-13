import { db } from '@/db/database'
import { setAppMode } from '@/hooks/useAppMode'

export async function resetTestDatabase(): Promise<void> {
  await db.transaction('rw', db.tables, async () => {
    await Promise.all(db.tables.map((table) => table.clear()))
  })
  window.localStorage.clear()
  setAppMode('student')
}
