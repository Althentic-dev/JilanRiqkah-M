import { useEffect } from 'react'
import { HashRouter } from 'react-router-dom'
import { ToastProvider } from '@/components/ui/Toast'
import { TooltipProvider } from '@/components/ui/Tooltip'
import { ensureDefaultProfile } from '@/db/database'
import { AppRoutes } from './routes'

export function App() {
  useEffect(() => {
    void ensureDefaultProfile()
  }, [])

  return (
    <HashRouter>
      <TooltipProvider delayDuration={250}>
        <ToastProvider>
          <AppRoutes />
        </ToastProvider>
      </TooltipProvider>
    </HashRouter>
  )
}
