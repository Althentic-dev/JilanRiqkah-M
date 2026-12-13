import * as CheckboxPrimitive from '@radix-ui/react-checkbox'
import { Check, CircleAlert } from 'lucide-react'
import {
  forwardRef,
  useId,
  type ComponentPropsWithoutRef,
  type ElementRef,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from 'react'
import { cn } from '@/utils/cn'

export interface FieldProps {
  label: string
  htmlFor?: string
  hint?: string
  error?: string
  required?: boolean
  children: ReactNode
  className?: string
}

export function Field({ label, htmlFor, hint, error, required, children, className }: FieldProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={htmlFor} className="text-sm font-semibold text-ink">
        {label}
        {required ? (
          <span className="ml-0.5 text-danger" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p
          id={htmlFor ? `${htmlFor}-error` : undefined}
          className="flex items-center gap-1 text-xs font-medium text-danger"
          role="alert"
        >
          <CircleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs leading-relaxed text-ink-muted">{hint}</p>
      ) : null}
    </div>
  )
}

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className, ...props }, ref) {
    return (
      <input
        ref={ref}
        className={cn(
          'min-h-[44px] w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink',
          'placeholder:text-ink-muted hover:border-line-strong',
          'focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/30',
          'disabled:cursor-not-allowed disabled:bg-subtle disabled:text-ink-muted',
          'aria-[invalid=true]:border-danger aria-[invalid=true]:ring-danger/20',
          className,
        )}
        {...props}
      />
    )
  },
)

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  function Textarea({ className, ...props }, ref) {
    return (
      <textarea
        ref={ref}
        className={cn(
          'min-h-[96px] w-full resize-y rounded-md border border-line bg-surface px-3 py-2 text-sm leading-relaxed text-ink',
          'placeholder:text-ink-muted hover:border-line-strong',
          'focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/30',
          'aria-[invalid=true]:border-danger aria-[invalid=true]:ring-danger/20',
          className,
        )}
        {...props}
      />
    )
  },
)

export const Checkbox = forwardRef<
  ElementRef<typeof CheckboxPrimitive.Root>,
  ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(function Checkbox({ className, ...props }, ref) {
  return (
    <CheckboxPrimitive.Root
      ref={ref}
      className={cn(
        'peer flex h-11 w-11 shrink-0 items-center justify-center rounded-md border-2 border-line-strong bg-surface',
        'data-[state=checked]:border-primary-600 data-[state=checked]:bg-primary-600 data-[state=checked]:text-white',
        'focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="flex items-center justify-center">
        <Check className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
})

export interface RadioCardProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
  description?: string
  tone?: 'default' | 'hayati' | 'non-hayati' | 'renewable' | 'non-renewable'
}

const radioTone: Record<NonNullable<RadioCardProps['tone']>, string> = {
  default: 'has-[:checked]:border-primary-600 has-[:checked]:bg-primary-50',
  hayati: 'has-[:checked]:border-hayati has-[:checked]:bg-hayati-soft',
  'non-hayati': 'has-[:checked]:border-nonhayati has-[:checked]:bg-nonhayati-soft',
  renewable: 'has-[:checked]:border-renewable has-[:checked]:bg-renewable-soft',
  'non-renewable': 'has-[:checked]:border-nonrenewable has-[:checked]:bg-nonrenewable-soft',
}

export function RadioCard({ label, description, tone = 'default', className, ...props }: RadioCardProps) {
  const generatedId = useId()
  const inputId = props.id ?? generatedId
  return (
    <label
      htmlFor={inputId}
      className={cn(
        'flex min-h-[44px] cursor-pointer items-center gap-3 rounded-md border-2 border-line bg-surface px-3 py-2.5 transition-colors',
        'hover:border-line-strong',
        'has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary-600 has-[:focus-visible]:ring-offset-2',
        radioTone[tone],
        className,
      )}
    >
      <input id={inputId} type="radio" className="peer sr-only" {...props} />
      <span
        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-line-strong bg-surface text-primary-600 peer-checked:border-current"
        aria-hidden="true"
      >
        <span className="h-2.5 w-2.5 scale-0 rounded-full bg-current transition-transform peer-checked:scale-100" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold leading-snug text-ink">{label}</span>
        {description ? (
          <span className="mt-0.5 block text-xs leading-snug text-ink-secondary">{description}</span>
        ) : null}
      </span>
    </label>
  )
}
