import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs'
import { MeetingPlan } from '@/components/learning/MeetingPlan'
import { meetings } from '@/data/moduleInfo'

export function MeetingExplorer() {
  const [active, setActive] = useState('1')

  return (
    <Tabs value={active} onValueChange={setActive}>
      <TabsList>
        {meetings.map((meeting) => (
          <TabsTrigger key={meeting.id} value={String(meeting.id)}>
            {meeting.title}
          </TabsTrigger>
        ))}
      </TabsList>
      {meetings.map((meeting) => (
        <TabsContent key={meeting.id} value={String(meeting.id)}>
          <MeetingPlan meeting={meeting} />
        </TabsContent>
      ))}
    </Tabs>
  )
}
