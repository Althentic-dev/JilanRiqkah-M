import {
  Check,
  CircleCheck,
  Droplets,
  Factory,
  House,
  Leaf,
  Recycle,
  Shirt,
  TreePine,
  UtensilsCrossed,
  Zap,
  Axe,
} from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { useToast } from '@/components/ui/Toast'
import {
  conservationActions,
  conservationIntro,
  materialSections,
  originClassifications,
  renewabilityClassifications,
  sdaDefinition,
  usageAreas,
  wiseMessage,
} from '@/data/learningMaterials'
import { markMaterialCompleted } from '@/db/repositories/progressRepository'

const usageIcons = {
  Pangan: UtensilsCrossed,
  Sandang: Shirt,
  Papan: House,
  'Energi & Transportasi': Zap,
} as const

const conservationIcons = {
  reboisasi: TreePine,
  hemat: Droplets,
  recycle: Recycle,
  tebang: Axe,
  limbah: Factory,
} as const

function SectionBody({ sectionId }: { sectionId: string }) {
  switch (sectionId) {
    case 'materi-1':
      return (
        <Card variant="highlight">
          <CardContent className="text-sm leading-relaxed text-ink">{sdaDefinition}</CardContent>
        </Card>
      )
    case 'materi-2':
      return (
        <div className="space-y-4">
          <div>
            <h4 className="mb-2 text-sm font-bold text-ink">A. Berdasarkan Asal / Bahannya</h4>
            <div className="grid gap-3 sm:grid-cols-2">
              {originClassifications.map((item) => (
                <div key={item.type} className="rounded-md border border-line bg-canvas p-3.5">
                  <Badge variant={item.type}>{item.title}</Badge>
                  <p className="mt-2 text-xs font-bold uppercase tracking-wide text-ink-muted">
                    {item.subtitle}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">{item.explanation}</p>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                    <span className="font-semibold text-ink">Contoh: </span>
                    {item.examples}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="mb-2 text-sm font-bold text-ink">B. Berdasarkan Sifat Ketersediaannya</h4>
            <div className="grid gap-3 sm:grid-cols-2">
              {renewabilityClassifications.map((item) => (
                <div key={item.type} className="rounded-md border border-line bg-canvas p-3.5">
                  <Badge variant={item.type === 'dapat-diperbarui' ? 'renewable' : 'non-renewable'}>
                    {item.title}
                  </Badge>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{item.characteristics}</p>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                    <span className="font-semibold text-ink">Contoh: </span>
                    {item.examples}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    case 'materi-3':
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {usageAreas.map((area) => {
            const Icon = usageIcons[area.field]
            return (
              <div key={area.field} className="rounded-md border border-line bg-canvas p-3.5">
                <p className="flex items-center gap-2 text-sm font-bold text-ink">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary-50 text-primary-700">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {area.title}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  <span className="font-semibold text-ink">SDA: </span>
                  {area.sda}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  <span className="font-semibold text-ink">Pemanfaatan: </span>
                  {area.forms}
                </p>
              </div>
            )
          })}
        </div>
      )
    case 'materi-4':
      return (
        <div className="space-y-3">
          <p className="text-sm leading-relaxed text-ink-secondary">{conservationIntro}</p>
          <ul className="space-y-2">
            {conservationActions.map((action) => {
              const Icon = conservationIcons[action.icon]
              return (
                <li key={action.id} className="flex gap-2.5 rounded-md border border-line bg-canvas p-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-hayati-soft text-hayati">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-ink">{action.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">{action.description}</p>
                  </div>
                </li>
              )
            })}
          </ul>
          <Card variant="highlight">
            <CardContent className="flex gap-2 text-sm font-medium leading-relaxed text-ink">
              <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />
              {wiseMessage}
            </CardContent>
          </Card>
        </div>
      )
    default:
      return null
  }
}

export function MaterialExplorer({ completedIds }: { completedIds: string[] }) {
  const { toast } = useToast()

  const toggle = async (id: string, completed: boolean) => {
    await markMaterialCompleted(id, !completed)
    toast({
      title: completed ? 'Tanda selesai dibatalkan' : 'Materi ditandai selesai',
      description: completed ? 'Bagian ini kembali ke daftar belum dipelajari.' : 'Progres belajarmu bertambah!',
      variant: completed ? 'info' : 'success',
    })
  }

  return (
    <div className="flex flex-col gap-4">
      {materialSections.map((section) => {
        const completed = completedIds.includes(section.id)
        return (
          <Card key={section.id} id={section.id} className="scroll-mt-24">
            <CardHeader className="flex-row flex-wrap items-start justify-between gap-2">
              <div className="flex min-w-0 items-start gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-600 text-sm font-bold text-white">
                  {section.number}
                </span>
                <div className="min-w-0">
                  <CardTitle className="break-words">{section.title}</CardTitle>
                  <p className="mt-0.5 text-xs text-ink-secondary">{section.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {completed ? (
                  <Badge variant="success">
                    <CircleCheck className="h-3 w-3" aria-hidden="true" />
                    Selesai
                  </Badge>
                ) : null}
                <Button
                  variant={completed ? 'ghost' : 'secondary'}
                  size="sm"
                  onClick={() => void toggle(section.id, completed)}
                  aria-pressed={completed}
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  {completed ? 'Batal tandai' : 'Tandai sudah dipelajari'}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <SectionBody sectionId={section.id} />
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
