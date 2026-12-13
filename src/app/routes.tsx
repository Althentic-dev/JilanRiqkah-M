import { Route, Routes } from 'react-router-dom'
import { EvaluationPage } from '@/features/evaluation/EvaluationPage'
import { GlossaryPage } from '@/features/glossary/GlossaryPage'
import { HomePage } from '@/features/home/HomePage'
import { LearnPage } from '@/features/learn/LearnPage'
import { LkpdPage } from '@/features/lkpd/LkpdPage'
import { NotFoundPage } from '@/features/NotFoundPage'
import { ReflectionPage } from '@/features/reflection/ReflectionPage'
import { SettingsPage } from '@/features/settings/SettingsPage'
import { TeacherPage } from '@/features/teacher/TeacherPage'
import { MainLayout } from './layouts/MainLayout'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="materi" element={<LearnPage />} />
        <Route path="lkpd" element={<LkpdPage />} />
        <Route path="evaluasi" element={<EvaluationPage />} />
        <Route path="refleksi" element={<ReflectionPage />} />
        <Route path="glosarium" element={<GlossaryPage />} />
        <Route path="guru" element={<TeacherPage />} />
        <Route path="pengaturan" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
