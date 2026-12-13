import { describe, expect, it } from 'vitest'
import { cn } from '@/utils/cn'

describe('cn', () => {
  it('menggabungkan kelas dan menyelesaikan konflik tailwind', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4')
  })

  it('mengabaikan nilai falsy', () => {
    const falsy: string | false | undefined | null = false
    expect(cn('text-sm', falsy, undefined, null)).toBe('text-sm')
  })
})
