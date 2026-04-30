import {
  LayoutDashboard,
  Users,
  FileText,
  Hammer,
  Calendar,
  Truck,
  Plus,
  BarChart3,
  Building2,
  Clock,
  Settings,
  LogOut
} from 'lucide-react'

const Sidebar = ({ activeSection, setActiveSection }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard Ejecutivo', icon: LayoutDashboard },
    { id: 'clientes', label: 'Clientes y Proyectos', icon: Users },
    { id: 'cotizaciones', label: 'Cotizaciones', icon: FileText },
    { id: 'obras-activas', label: 'Obras Activas', icon: Hammer },
    { id: 'gantt', label: 'Cronograma Gantt', icon: Calendar },
    { id: 'compras', label: 'Compras y Logística', icon: Truck },
    { id: 'adicionales', label: 'Adicionales', icon: Plus },
    { id: 'finanzas', label: 'Finanzas', icon: BarChart3 },
    { id: 'tercerizadas', label: 'Obras Tercerizadas', icon: Building2 },
    { id: 'reportes', label: 'Reportes', icon: Clock },
  ]

  return (
    <div className="w-72 bg-white border-r border-slate-100 flex flex-col">
      {/* Logo */}
      <div className="px-6 py-8 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900">Provider360</h1>
            <p className="text-xs text-slate-500">OS</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-3 py-6 overflow-y-auto">
        <p className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
          Menú Principal
        </p>
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id

          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-all duration-200 ${
                isActive
                  ? 'bg-primary-50 text-primary-700 border border-primary-100'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Icon size={20} />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Bottom Menu */}
      <div className="border-t border-slate-100 p-3">
        <button
          onClick={() => setActiveSection('configuracion')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
            activeSection === 'configuracion'
              ? 'bg-primary-50 text-primary-700 border border-primary-100'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Settings size={20} />
          <span className="text-sm font-medium">Configuración</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 hover:bg-slate-50 transition-all duration-200 mt-1">
          <LogOut size={20} />
          <span className="text-sm font-medium">Cerrar sesión</span>
        </button>
      </div>

      {/* User Info */}
      <div className="border-t border-slate-100 p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-slate-200 flex items-center justify-center">
            <span className="text-sm font-semibold text-slate-700">AR</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900">Arq. Rodríguez</p>
            <p className="text-xs text-slate-500 truncate">admin@provider360.com</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
