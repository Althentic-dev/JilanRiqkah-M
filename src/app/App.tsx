import { HashRouter } from 'react-router-dom'
import { ToastProvider } from '@/components/ui/Toast'
import { TooltipProvider } from '@/components/ui/Tooltip'
import { AppRoutes } from './routes'

export function App() {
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
