import { useState } from 'react'
import Sidebar from './components/Sidebar'
import DashboardExecutivo from './pages/DashboardExecutivo'
import ClientesProyectos from './pages/ClientesProyectos'
import CotizacionesSistema from './pages/CotizacionesSistema'
import ObrasActivas from './pages/ObrasActivas'
import CronogramaGantt from './pages/CronogramaGantt'
import ComprasLogistica from './pages/ComprasLogistica'
import GestionAdicionales from './pages/GestionAdicionales'
import Finanzas from './pages/Finanzas'
import ObrasTercerizadas from './pages/ObrasTercerizadas'
import Reportes from './pages/Reportes'
import Configuracion from './pages/Configuracion'

function App() {
  const [activeSection, setActiveSection] = useState('dashboard')

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardExecutivo />
      case 'clientes':
        return <ClientesProyectos />
      case 'cotizaciones':
        return <CotizacionesSistema />
      case 'obras-activas':
        return <ObrasActivas />
      case 'gantt':
        return <CronogramaGantt />
      case 'compras':
        return <ComprasLogistica />
      case 'adicionales':
        return <GestionAdicionales />
      case 'finanzas':
        return <Finanzas />
      case 'tercerizadas':
        return <ObrasTercerizadas />
      case 'reportes':
        return <Reportes />
      case 'configuracion':
        return <Configuracion />
      default:
        return <DashboardExecutivo />
    }
  }

  return (
    <div className="flex h-screen bg-white">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="flex-1 overflow-auto">
        {renderContent()}
      </main>
    </div>
  )
}

export default App
