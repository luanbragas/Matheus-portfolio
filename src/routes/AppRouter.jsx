import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { PublicLayout } from '../layouts/PublicLayout'
import { AdminLayout } from '../layouts/AdminLayout'

const HomePage = lazy(() => import('../pages/public/HomePage'))
const AboutPage = lazy(() => import('../pages/public/AboutPage'))
const ProjectsPage = lazy(() => import('../pages/public/ProjectsPage'))
const ProjectDetailPage = lazy(() => import('../pages/public/ProjectDetailPage'))
const ContactPage = lazy(() => import('../pages/public/ContactPage'))

const LoginPage = lazy(() => import('../pages/admin/LoginPage'))
const DashboardPage = lazy(() => import('../pages/admin/DashboardPage'))
const ProjectsAdminPage = lazy(() => import('../pages/admin/ProjectsAdminPage'))
const ProjectFormPage = lazy(() => import('../pages/admin/ProjectFormPage'))
const MessagesPage = lazy(() => import('../pages/admin/MessagesPage'))
const ProfileAdminPage = lazy(() => import('../pages/admin/ProfileAdminPage'))
const CategoriesPage = lazy(() => import('../pages/admin/CategoriesPage'))
const SettingsPage = lazy(() => import('../pages/admin/SettingsPage'))

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/sobre" element={<AboutPage />} />
            <Route path="/projetos" element={<ProjectsPage />} />
            <Route path="/projetos/:slug" element={<ProjectDetailPage />} />
            <Route path="/contato" element={<ContactPage />} />
          </Route>

          {/* Admin login (no layout) */}
          <Route path="/admin/login" element={<LoginPage />} />

          {/* Admin protected routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="projetos" element={<ProjectsAdminPage />} />
            <Route path="projetos/:id" element={<ProjectFormPage />} />
            <Route path="mensagens" element={<MessagesPage />} />
            <Route path="perfil" element={<ProfileAdminPage />} />
            <Route path="categorias" element={<CategoriesPage />} />
            <Route path="configuracoes" element={<SettingsPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
