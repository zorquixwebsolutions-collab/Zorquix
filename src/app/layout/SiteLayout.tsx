import { Outlet } from 'react-router-dom'
import { Navbar } from '../../components/nav/Navbar'
import { Footer } from '../../components/footer/Footer'
import { ScrollProgress } from '../../components/ui/ScrollProgress'
import { WhatsappFab } from '../../components/ui/WhatsappFab'

export function SiteLayout() {
  return (
    <div className="min-h-dvh">
      <ScrollProgress />
      <Navbar />
      <main className="pt-16">
        <Outlet />
      </main>
      <Footer />
      <WhatsappFab />
    </div>
  )
}

