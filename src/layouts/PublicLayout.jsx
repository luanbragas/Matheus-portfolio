import { Outlet } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { ScrollToTop } from '../components/layout/ScrollToTop'

export function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0a0a0a', color: '#f5f5f5' }}>
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
