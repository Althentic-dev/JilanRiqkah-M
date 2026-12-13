import { BookMarked, Library, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { EmptyState } from '@/components/common/EmptyState'
import { PageHeader } from '@/components/common/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/FormField'
import { bibliography, searchGlossary } from '@/data/glossaryAndRefs'

export function GlossaryPage() {
  const [query, setQuery] = useState('')
  const results = useMemo(() => searchGlossary(query), [query])

  return (
    <>
      <PageHeader
        eyebrow="Kamus Belajar"
        title="Glosarium & Daftar Pustaka"
        description="8 istilah penting sumber daya alam dan 3 referensi resmi modul."
        actions={<Badge variant="primary">{results.length}/8 istilah</Badge>}
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookMarked className="h-4 w-4 text-primary-600" aria-hidden="true" />
              Glosarium
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari istilah, mis. reboisasi atau hayati…"
                aria-label="Cari istilah glosarium"
                className="pl-9"
              />
            </div>

            {results.length > 0 ? (
              <dl className="divide-y divide-line">
                {results.map((item) => (
                  <div key={item.term} className="py-3 first:pt-0 last:pb-0">
                    <dt className="text-sm font-bold text-ink">{item.term}</dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-ink-secondary">{item.definition}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <EmptyState
                title="Istilah tidak ditemukan"
                description={`Tidak ada istilah yang cocok dengan “${query}”. Coba kata kunci lain.`}
                action={
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="min-h-[44px] rounded-md bg-primary-600 px-4 text-sm font-semibold text-white"
                  >
                    Tampilkan semua istilah
                  </button>
                }
              />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Library className="h-4 w-4 text-accent-600" aria-hidden="true" />
              Daftar Pustaka
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3">
              {bibliography.map((reference) => (
                <li key={reference.id} className="flex gap-2 text-xs leading-relaxed text-ink-secondary">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-50 text-[10px] font-bold text-accent-700">
                    {reference.id}
                  </span>
                  <span>{reference.citation}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
