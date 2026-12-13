import { ArrowLeft, ArrowRight, Check, CircleCheck } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { useToast } from '@/components/ui/Toast'
import { markMaterialCompleted } from '@/db/repositories/progressRepository'

interface LessonFooterProps {
  contentKey: string
  completed: boolean
  nextTo: string
  nextLabel: string
  prevTo?: string
  prevLabel?: string
}

export function LessonFooter({
  contentKey,
  completed,
  nextTo,
  nextLabel,
  prevTo,
  prevLabel,
}: LessonFooterProps) {
  const { toast } = useToast()
  const [saving, setSaving] = useState(false)

  const toggle = async () => {
    setSaving(true)
    try {
      await markMaterialCompleted(contentKey, !completed)
      toast({
        title: completed ? 'Tanda selesai dibatalkan' : 'Halaman ditandai selesai',
        variant: completed ? 'info' : 'success',
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <Card className="mt-4">
      <CardContent className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <Button variant={completed ? 'secondary' : 'primary'} onClick={() => void toggle()} isLoading={saving}>
          {completed ? (
            <>
              <CircleCheck className="h-4 w-4" aria-hidden="true" />
              Sudah dipelajari
            </>
          ) : (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              Tandai halaman selesai
            </>
          )}
        </Button>
        <div className="flex flex-wrap gap-2">
          {prevTo ? (
            <Button asChild variant="ghost">
              <Link to={prevTo}>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {prevLabel ?? 'Sebelumnya'}
              </Link>
            </Button>
          ) : null}
          <Button asChild variant="outline">
            <Link to={nextTo}>
              {nextLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
