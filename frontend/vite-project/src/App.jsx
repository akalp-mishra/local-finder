import { useState } from 'react'
import { AuthProvider } from './context/AuthContext'
import { usePageRouter } from './hooks/usePageRouter'
import Navigation from './components/layout/Navigation'
import Footer from './components/layout/Footer'
import AuthModal from './components/modals/AuthModal'
import HomePage from './pages/HomePage'
import FeaturesPage from './pages/FeaturesPage'
import FindStoresPage from './pages/FindStoresPage'
import RetailersPage from './pages/RetailersPage'
import VerifyProductPage from './pages/VerifyProductPage'
import DashboardPage from './pages/DashboardPage'
import './App.css'

function App() {
  const {
    currentPage,
    navigate,
    dashboardOpen,
    openDashboard,
    closeDashboard,
    dashboardPanel,
    switchDashboardPanel,
  } = usePageRouter()

  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authMode, setAuthMode] = useState('login')

  const handleOpenModal = (mode) => {
    setAuthMode(mode)
    setAuthModalOpen(true)
  }

  const handleCloseModal = () => {
    setAuthModalOpen(false)
  }

  return (
    <AuthProvider>
      <div className="min-h-screen bg-cream font-dm">
        <Navigation
          onNavigate={navigate}
          onOpenModal={handleOpenModal}
          onOpenDashboard={openDashboard}
          currentPage={currentPage}
        />

        {/* Main Content */}
        <main className="pt-17">
          {dashboardOpen ? (
            <DashboardPage
              isOpen={dashboardOpen}
              onClose={closeDashboard}
              activePanel={dashboardPanel}
              onSwitchPanel={switchDashboardPanel}
            />
          ) : currentPage === 'home' ? (
            <HomePage />
          ) : currentPage === 'features' ? (
            <FeaturesPage />
          ) : currentPage === 'find' ? (
            <FindStoresPage />
          ) : currentPage === 'retailers' ? (
            <RetailersPage />
          ) : currentPage === 'verify' ? (
            <VerifyProductPage />
          ) : (
            <HomePage />
          )}
        </main>

        {/* Footer */}
        {!dashboardOpen && <Footer />}

        {/* Auth Modal */}
        <AuthModal
          isOpen={authModalOpen}
          mode={authMode}
          onClose={handleCloseModal}
          onSuccess={() => {
            handleCloseModal()
            navigate('home')
          }}
        />
      </div>
    </AuthProvider>
  )
}

export default App
