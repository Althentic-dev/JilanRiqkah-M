import { useLiveQuery } from 'dexie-react-hooks'
import { getActiveProfileRecord } from '@/db/repositories/profileRepository'

export function useActiveProfile() {
  return useLiveQuery(() => getActiveProfileRecord(), [], undefined)
}
