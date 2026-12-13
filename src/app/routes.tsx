import { lazy, Suspense, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { LoadingState } from '@/components/common/LoadingState'
import { MainLayout } from './layouts/MainLayout'

const LandingPage = lazy(() =>
  import('@/features/home/LandingPage').then((module) => ({ default: module.LandingPage })),
)
const HomePage = lazy(() =>
  import('@/features/home/HomePage').then((module) => ({ default: module.HomePage })),
)
const MaterialsHubPage = lazy(() =>
  import('@/features/learn/MaterialsHubPage').then((module) => ({ default: module.MaterialsHubPage })),
)
const MaterialDetailPage = lazy(() =>
  import('@/features/learn/MaterialDetailPage').then((module) => ({ default: module.MaterialDetailPage })),
)
const ModuleOverviewPage = lazy(() =>
  import('@/features/module/ModuleOverviewPage').then((module) => ({
    default: module.ModuleOverviewPage,
  })),
)
const ActivityMeeting1Page = lazy(() =>
  import('@/features/activities/ActivityMeeting1Page').then((module) => ({
    default: module.ActivityMeeting1Page,
  })),
)
const ActivityMeeting2Page = lazy(() =>
  import('@/features/activities/ActivityMeeting2Page').then((module) => ({
    default: module.ActivityMeeting2Page,
  })),
)
const EvaluationPage = lazy(() =>
  import('@/features/evaluation/EvaluationPage').then((module) => ({ default: module.EvaluationPage })),
)
const ReflectionPage = lazy(() =>
  import('@/features/reflection/ReflectionPage').then((module) => ({ default: module.ReflectionPage })),
)
const GlossaryPage = lazy(() =>
  import('@/features/glossary/GlossaryPage').then((module) => ({ default: module.GlossaryPage })),
)
const TeacherPage = lazy(() =>
  import('@/features/teacher/TeacherPage').then((module) => ({ default: module.TeacherPage })),
)
const SettingsPage = lazy(() =>
  import('@/features/settings/SettingsPage').then((module) => ({ default: module.SettingsPage })),
)
const NotFoundPage = lazy(() =>
  import('@/features/NotFoundPage').then((module) => ({ default: module.NotFoundPage })),
)

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])
  return null
}

function RouteFallback() {
  return (
    <div className="flex min-h-[50dvh] items-center justify-center">
      <LoadingState label="Memuat halaman…" />
    </div>
  )
}

export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route element={<MainLayout />}>
            <Route path="belajar" element={<HomePage />} />
            <Route path="materi" element={<MaterialsHubPage />} />
            <Route path="materi/:slug" element={<MaterialDetailPage />} />
            <Route path="modul" element={<ModuleOverviewPage />} />
            <Route path="aktivitas" element={<Navigate to="/aktivitas/pertemuan-1" replace />} />
            <Route path="aktivitas/pertemuan-1" element={<ActivityMeeting1Page />} />
            <Route path="aktivitas/pertemuan-2" element={<ActivityMeeting2Page />} />
            <Route path="evaluasi" element={<EvaluationPage />} />
            <Route path="refleksi" element={<ReflectionPage />} />
            <Route path="glosarium" element={<GlossaryPage />} />
            <Route path="guru" element={<TeacherPage />} />
            <Route path="pengaturan" element={<SettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  )
}
