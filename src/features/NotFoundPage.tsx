import { Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EmptyState } from '@/components/common/EmptyState'
import { Button } from '@/components/ui/Button'

export function NotFoundPage() {
  return (
    <EmptyState
      title="Halaman tidak ditemukan"
      description="Rute yang kamu buka tidak tersedia. Mari kembali ke beranda petualangan."
      icon={<Compass className="h-6 w-6" aria-hidden="true" />}
      action={
        <Button asChild>
          <Link to="/">Kembali ke Beranda</Link>
        </Button>
      }
      className="mt-8"
    />
  )
}
