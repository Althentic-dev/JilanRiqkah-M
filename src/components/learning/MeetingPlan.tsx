import { Clock } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/Accordion'
import { Badge } from '@/components/ui/Badge'
import type { Meeting } from '@/data/moduleInfo'

export function MeetingPlan({ meeting }: { meeting: Meeting }) {
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <h3 className="text-base font-bold text-ink">{meeting.subtitle}</h3>
        <Badge variant="primary">
          <Clock className="h-3 w-3" aria-hidden="true" />
          {meeting.duration}
        </Badge>
      </div>
      <Accordion type="multiple" className="flex flex-col gap-2">
        {meeting.steps.map((step) => (
          <AccordionItem key={step.stage} value={step.stage}>
            <AccordionTrigger>
              <span className="flex min-w-0 flex-wrap items-center gap-2">
                <span className="break-words">{step.stage}</span>
                <span className="shrink-0 rounded-pill bg-primary-50 px-2 py-0.5 text-[11px] font-semibold text-primary-700">
                  {step.duration}
                </span>
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="list-decimal space-y-1.5 pl-5">
                {step.activities.map((activity) => (
                  <li key={activity}>{activity}</li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </>
  )
}
