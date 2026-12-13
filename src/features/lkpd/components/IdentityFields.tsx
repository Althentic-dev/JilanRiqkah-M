import { Field, Input } from '@/components/ui/FormField'

interface IdentityFieldsProps {
  groupName: string
  classDate: string
  members: [string, string, string, string]
  onChange: (patch: {
    groupName?: string
    classDate?: string
    members?: [string, string, string, string]
  }) => void
}

export function IdentityFields({ groupName, classDate, members, onChange }: IdentityFieldsProps) {
  const updateMember = (index: number, value: string) => {
    const next = [...members] as [string, string, string, string]
    next[index] = value
    onChange({ members: next })
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Field label="Nama Kelompok" htmlFor="lkpd-group">
        <Input
          id="lkpd-group"
          value={groupName}
          onChange={(event) => onChange({ groupName: event.target.value })}
          placeholder="Contoh: Kelompok 1"
        />
      </Field>
      <Field label="Kelas / Tanggal" htmlFor="lkpd-date">
        <Input
          id="lkpd-date"
          value={classDate}
          onChange={(event) => onChange({ classDate: event.target.value })}
          placeholder="IV / 13 Desember 2026"
        />
      </Field>
      <div className="sm:col-span-2">
        <p className="mb-1.5 text-sm font-semibold text-ink">Anggota Kelompok</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {members.map((member, index) => (
            <Field key={index} label={`Anggota ${index + 1}`} htmlFor={`lkpd-member-${index}`}>
              <Input
                id={`lkpd-member-${index}`}
                value={member}
                onChange={(event) => updateMember(index, event.target.value)}
                placeholder={`Nama anggota ${index + 1}`}
              />
            </Field>
          ))}
        </div>
      </div>
    </div>
  )
}
