import {
  db,
  type ClippingWorkRecord,
  type Lkpd1SubmissionRecord,
  type Lkpd2SubmissionRecord,
} from '../database'

export type Lkpd1Draft = Omit<Lkpd1SubmissionRecord, 'id' | 'updatedAt'>
export type Lkpd2Draft = Omit<Lkpd2SubmissionRecord, 'id' | 'updatedAt'>
export type ClippingDraft = Omit<ClippingWorkRecord, 'id' | 'updatedAt'>

export async function getLkpd1(): Promise<Lkpd1SubmissionRecord | undefined> {
  return db.lkpd1Submissions.get('lkpd-1')
}

export async function saveLkpd1(draft: Lkpd1Draft): Promise<Lkpd1SubmissionRecord> {
  const record: Lkpd1SubmissionRecord = {
    ...draft,
    id: 'lkpd-1',
    updatedAt: new Date().toISOString(),
  }
  await db.lkpd1Submissions.put(record)
  return record
}

export async function getLkpd2(): Promise<Lkpd2SubmissionRecord | undefined> {
  return db.lkpd2Submissions.get('lkpd-2')
}

export async function saveLkpd2(draft: Lkpd2Draft): Promise<Lkpd2SubmissionRecord> {
  const record: Lkpd2SubmissionRecord = {
    ...draft,
    id: 'lkpd-2',
    updatedAt: new Date().toISOString(),
  }
  await db.lkpd2Submissions.put(record)
  return record
}

export async function getClipping(): Promise<ClippingWorkRecord | undefined> {
  return db.clippingWorks.get('lkpd-3')
}

export async function saveClipping(draft: ClippingDraft): Promise<ClippingWorkRecord> {
  const record: ClippingWorkRecord = {
    ...draft,
    id: 'lkpd-3',
    updatedAt: new Date().toISOString(),
  }
  await db.clippingWorks.put(record)
  return record
}

export async function deleteClippingImage(slot: 'hayati' | 'non-hayati'): Promise<void> {
  if (slot === 'hayati') {
    await db.clippingWorks.update('lkpd-3', { hayatiImageDataUrl: '' })
  } else {
    await db.clippingWorks.update('lkpd-3', { nonHayatiImageDataUrl: '' })
  }
}
