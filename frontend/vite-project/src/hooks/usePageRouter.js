import { useState, useCallback } from 'react'

export const usePageRouter = () => {
  const [currentPage, setCurrentPage] = useState('home')
  const [dashboardOpen, setDashboardOpen] = useState(false)
  const [dashboardPanel, setDashboardPanel] = useState('overview')

  const navigate = useCallback((page) => {
    setCurrentPage(page)
    setDashboardOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const openDashboard = useCallback((panel = 'overview') => {
    setDashboardOpen(true)
    setDashboardPanel(panel)
  }, [])

  const closeDashboard = useCallback(() => {
    setDashboardOpen(false)
  }, [])

  const switchDashboardPanel = useCallback((panel) => {
    setDashboardPanel(panel)
  }, [])

  return {
    currentPage,
    navigate,
    dashboardOpen,
    openDashboard,
    closeDashboard,
    dashboardPanel,
    switchDashboardPanel,
  }
}
