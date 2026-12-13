import * as ToastPrimitive from '@radix-ui/react-toast'
import { CircleCheck, CircleX, Info, X } from 'lucide-react'
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { cn } from '@/utils/cn'

type ToastVariant = 'default' | 'success' | 'error' | 'info'

interface ToastInput {
  title: string
  description?: string
  variant?: ToastVariant
}

interface ToastItem extends ToastInput {
  id: number
}

interface ToastContextValue {
  toast: (input: ToastInput) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

const variantStyles: Record<ToastVariant, string> = {
  default: 'border-line bg-surface text-ink',
  success: 'border-[rgba(5,150,105,0.3)] bg-success-soft text-ink',
  error: 'border-[rgba(220,38,38,0.3)] bg-danger-soft text-ink',
  info: 'border-primary-100 bg-primary-50 text-ink',
}

const variantIcons: Record<ToastVariant, ReactNode> = {
  default: <Info className="h-5 w-5 shrink-0 text-primary-600" aria-hidden="true" />,
  success: <CircleCheck className="h-5 w-5 shrink-0 text-success" aria-hidden="true" />,
  error: <CircleX className="h-5 w-5 shrink-0 text-danger" aria-hidden="true" />,
  info: <Info className="h-5 w-5 shrink-0 text-primary-600" aria-hidden="true" />,
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])

  const toast = useCallback((input: ToastInput) => {
    setItems((prev) => [...prev, { ...input, id: Date.now() + Math.random() }])
  }, [])

  const remove = useCallback((id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const value = useMemo(() => ({ toast }), [toast])

  return (
    <ToastContext.Provider value={value}>
      <ToastPrimitive.Provider swipeDirection="right" duration={4500}>
        {children}
        {items.map((item) => {
          const variant = item.variant ?? 'default'
          return (
            <ToastPrimitive.Root
              key={item.id}
              onOpenChange={(open) => {
                if (!open) remove(item.id)
              }}
              className={cn(
                'flex w-full items-start gap-3 rounded-md border p-4 shadow-elevated',
                'data-[state=open]:animate-toast-in',
                variantStyles[variant],
              )}
            >
              {variantIcons[variant]}
              <div className="min-w-0 flex-1">
                <ToastPrimitive.Title className="text-sm font-bold leading-snug">
                  {item.title}
                </ToastPrimitive.Title>
                {item.description ? (
                  <ToastPrimitive.Description className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    {item.description}
                  </ToastPrimitive.Description>
                ) : null}
              </div>
              <ToastPrimitive.Close
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-ink-secondary hover:bg-black/5 hover:text-ink"
                aria-label="Tutup notifikasi"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </ToastPrimitive.Close>
            </ToastPrimitive.Root>
          )
        })}
        <ToastPrimitive.Viewport className="pointer-events-none fixed inset-x-3 top-3 z-[100] flex max-h-screen flex-col gap-2 sm:inset-x-auto sm:right-4 sm:w-[380px]" />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  )
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast harus dipakai di dalam ToastProvider')
  return context
}
