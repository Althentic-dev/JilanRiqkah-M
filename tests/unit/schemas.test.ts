import { describe, expect, it } from 'vitest'
import { evaluationSubmitSchema, lkpd1Schema, lkpd2Schema, profileSchema } from '@/db/schemas'

describe('profileSchema', () => {
  it('menerima profil valid', () => {
    expect(
      profileSchema.safeParse({
        studentName: 'Jilan',
        absentNumber: '1',
        groupName: 'Kelompok 1',
        className: 'IV',
        members: ['A', 'B', 'C', 'D'],
      }).success,
    ).toBe(true)
  })

  it('menolak nama kosong dan anggota bukan tepat 4', () => {
    expect(
      profileSchema.safeParse({
        studentName: '',
        absentNumber: '',
        groupName: 'Kelompok',
        className: 'IV',
        members: ['A', 'B', 'C', 'D'],
      }).success,
    ).toBe(false)

    expect(
      profileSchema.safeParse({
        studentName: 'Jilan',
        absentNumber: '',
        groupName: 'Kelompok',
        className: 'IV',
        members: ['A', 'B'],
      }).success,
    ).toBe(false)
  })
})

describe('lkpd1Schema & lkpd2Schema', () => {
  it('menolak teks melebihi 1000 karakter', () => {
    const result = lkpd1Schema.safeParse({
      groupName: '1',
      classDate: 'IV',
      members: ['', '', '', ''],
      activityA: {},
      activityB: [
        { no: 1, item: '', source: '', nature: '' },
        { no: 2, item: '', source: '', nature: '' },
        { no: 3, item: '', source: '', nature: '' },
      ],
      activityC: { q1: 'x'.repeat(1001), q2: '' },
    })
    expect(result.success).toBe(false)
  })

  it('menolak nilai enum pilihan yang tidak valid', () => {
    const result = lkpd2Schema.safeParse({
      groupName: '',
      classDate: '',
      activityA: { q1: '', q2: '' },
      activityB: { '1': 'z' },
      activityC: ['', '', ''],
    })
    expect(result.success).toBe(false)
  })
})

describe('evaluationSubmitSchema', () => {
  it('menerima payload valid dan menolak nama kosong', () => {
    const valid = {
      studentName: 'Jilan',
      absentNumber: '',
      dateLabel: '13 Desember 2026',
      mcqAnswers: { '1': 'A', '2': 'B' },
      essayAnswers: { '1': 'Jawaban' },
    }
    expect(evaluationSubmitSchema.safeParse(valid).success).toBe(true)
    expect(evaluationSubmitSchema.safeParse({ ...valid, studentName: '   ' }).success).toBe(false)
  })
})
