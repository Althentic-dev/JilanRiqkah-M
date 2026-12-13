import { zodResolver } from '@hookform/resolvers/zod'
import { Save, UserRound } from 'lucide-react'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Field, Input } from '@/components/ui/FormField'
import { useToast } from '@/components/ui/Toast'
import { profileSchema, type ProfileFormValues } from '@/db/schemas'
import { saveProfile } from '@/db/repositories/profileRepository'
import { useActiveProfile } from '@/hooks/useActiveProfile'

const emptyValues: ProfileFormValues = {
  studentName: '',
  absentNumber: '',
  groupName: '',
  className: 'IV',
  members: ['', '', '', ''],
}

const memberFields = ['members.0', 'members.1', 'members.2', 'members.3'] as const

export function ProfileForm() {
  const profile = useActiveProfile()
  const { toast } = useToast()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: emptyValues,
  })

  useEffect(() => {
    if (!profile) return
    reset({
      studentName: profile.studentName,
      absentNumber: profile.absentNumber,
      groupName: profile.groupName,
      className: profile.className,
      members: profile.members,
    })
  }, [profile, reset])

  const onSubmit = handleSubmit(async (values) => {
    await saveProfile(values, profile?.id)
    toast({
      title: 'Profil tersimpan',
      description: 'Identitas belajar lokalmu sudah diperbarui.',
      variant: 'success',
    })
  })

  return (
    <Card>
      <CardHeader className="flex-row flex-wrap items-center justify-between gap-2">
        <CardTitle className="flex items-center gap-2">
          <UserRound className="h-4 w-4 text-primary-600" aria-hidden="true" />
          Profil Belajar Lokal
        </CardTitle>
        <Badge variant="neutral">Tersimpan di perangkat ini</Badge>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-3" noValidate>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Nama Siswa" htmlFor="profile-name" required error={errors.studentName?.message}>
              <Input
                id="profile-name"
                {...register('studentName')}
                aria-invalid={Boolean(errors.studentName)}
                placeholder="Nama lengkap"
              />
            </Field>
            <Field label="No. Absen" htmlFor="profile-absent" error={errors.absentNumber?.message}>
              <Input id="profile-absent" {...register('absentNumber')} placeholder="Contoh: 12" />
            </Field>
            <Field label="Nama Kelompok" htmlFor="profile-group" required error={errors.groupName?.message}>
              <Input
                id="profile-group"
                {...register('groupName')}
                aria-invalid={Boolean(errors.groupName)}
                placeholder="Contoh: Kelompok 1"
              />
            </Field>
            <Field label="Kelas" htmlFor="profile-class" required error={errors.className?.message}>
              <Input id="profile-class" {...register('className')} aria-invalid={Boolean(errors.className)} />
            </Field>
          </div>

          <div>
            <p className="mb-1.5 text-sm font-semibold text-ink">Anggota Kelompok (1–4)</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {[0, 1, 2, 3].map((index) => (
                <Field key={index} label={`Anggota ${index + 1}`} htmlFor={`profile-member-${index}`}>
                  <Input
                    id={`profile-member-${index}`}
                    {...register(memberFields[index])}
                    placeholder={`Nama anggota ${index + 1}`}
                  />
                </Field>
              ))}
            </div>
          </div>

          <Button type="submit" isLoading={isSubmitting}>
            <Save className="h-4 w-4" aria-hidden="true" />
            Simpan Profil
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
