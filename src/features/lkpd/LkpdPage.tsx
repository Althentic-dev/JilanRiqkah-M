import { useLiveQuery } from 'dexie-react-hooks'
import { CircleCheck, ClipboardCheck, Image, ListChecks } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs'
import { db } from '@/db/database'
import { Lkpd1Form } from './Lkpd1Form'
import { Lkpd2Form } from './Lkpd2Form'
import { Lkpd3Clipping } from './Lkpd3Clipping'

export function LkpdPage() {
  const completed = useLiveQuery(
    async () => ({
      lkpd1: Boolean(await db.lkpd1Submissions.get('lkpd-1')),
      lkpd2: Boolean(await db.lkpd2Submissions.get('lkpd-2')),
      lkpd3: Boolean(await db.clippingWorks.get('lkpd-3')),
    }),
    [],
    { lkpd1: false, lkpd2: false, lkpd3: false },
  )

  const items = [
    { value: 'lkpd-1', label: 'LKPD 1', icon: ListChecks, done: completed.lkpd1 },
    { value: 'lkpd-2', label: 'LKPD 2', icon: ClipboardCheck, done: completed.lkpd2 },
    { value: 'lkpd-3', label: 'LKPD 3', icon: Image, done: completed.lkpd3 },
  ]

  return (
    <>
      <PageHeader
        eyebrow="Lembar Kerja"
        title="LKPD Interaktif"
        description="Kerjakan LKPD 1, LKPD 2, dan LKPD 3 (Pengayaan). Semua jawaban tersimpan otomatis di perangkatmu."
        actions={
          <Badge variant="primary">
            <ClipboardCheck className="h-3 w-3" aria-hidden="true" />
            {items.filter((item) => item.done).length}/3 LKPD tersimpan
          </Badge>
        }
      />

      <Tabs defaultValue="lkpd-1">
        <TabsList>
          {items.map((item) => (
            <TabsTrigger key={item.value} value={item.value} className="gap-1.5">
              <item.icon className="hidden h-4 w-4 sm:block" aria-hidden="true" />
              {item.label}
              {item.done ? (
                <CircleCheck className="h-3.5 w-3.5 text-success" aria-label="Sudah tersimpan" />
              ) : null}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="lkpd-1">
          <Lkpd1Form />
        </TabsContent>
        <TabsContent value="lkpd-2">
          <Lkpd2Form />
        </TabsContent>
        <TabsContent value="lkpd-3">
          <Lkpd3Clipping />
        </TabsContent>
      </Tabs>
    </>
  )
}
