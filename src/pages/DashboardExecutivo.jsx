import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp, AlertCircle, Clock, DollarSign, Zap, Target } from 'lucide-react'

const DashboardExecutivo = () => {
  const kpis = [
    { label: 'Obras Activas', value: '12', change: '+2', icon: Zap, color: 'primary' },
    { label: 'Cotizaciones Pendientes', value: '8', change: '+1', icon: Target, color: 'yellow' },
    { label: 'Flujo Proyectado', value: '$2.4M', change: '+15%', icon: TrendingUp, color: 'green' },
    { label: 'Rentabilidad Mensual', value: '28.5%', change: '+3.2%', icon: DollarSign, color: 'blue' },
  ]

  const avanceObras = [
    { nombre: 'Centro Comercial Plaza Mayor', completado: 65, mes: 'Mar' },
    { nombre: 'Edificio Corporativo Tech Hub', completado: 45, mes: 'Mar' },
    { nombre: 'Residencial Villa Premium', completado: 80, mes: 'Mar' },
    { nombre: 'Oficinas Ejecutivas Downtown', completado: 30, mes: 'Mar' },
  ]

  const financiero = [
    { mes: 'Enero', ingresos: 320000, egresos: 240000 },
    { mes: 'Febrero', ingresos: 380000, egresos: 260000 },
    { mes: 'Marzo', ingresos: 420000, egresos: 280000 },
  ]

  const alertas = [
    { id: 1, tipo: 'critical', titulo: 'Retraso en Villa Premium', descripcion: 'Desvío de 5 días en cronograma', fecha: 'Hace 2 horas' },
    { id: 2, tipo: 'warning', titulo: 'Material faltante', descripcion: 'Acero estructural pendiente en Plaza Mayor', fecha: 'Hace 4 horas' },
    { id: 3, tipo: 'info', titulo: 'Cotización lista', descripcion: 'Presupuesto de Edificio Tech Hub generado', fecha: 'Hace 6 horas' },
  ]

  const tareas = [
    { responsable: 'Ing. Martínez', cantidad: 4, prioridad: 'high' },
    { responsable: 'Arq. García', cantidad: 3, prioridad: 'medium' },
    { responsable: 'Ing. López', cantidad: 2, prioridad: 'medium' },
    { responsable: 'Arq. Torres', cantidad: 5, prioridad: 'high' },
  ]

  const eventos = [
    { fecha: '2026-05-05', evento: 'Entrega parcial Villa Premium', tipo: 'deadline' },
    { fecha: '2026-05-10', evento: 'Revisión de especificaciones Tech Hub', tipo: 'meeting' },
    { fecha: '2026-05-15', evento: 'Inspección final Plaza Mayor', tipo: 'deadline' },
    { fecha: '2026-05-20', evento: 'Junta directiva', tipo: 'meeting' },
  ]

  const compras = [
    { material: 'Acero A36', cantidad: '50 ton', proveedor: 'Aceros Unidos', fecha: '2026-05-02', estado: 'confirmed' },
    { material: 'Cemento Portland', cantidad: '100 sacos', proveedor: 'Cementos Nacional', fecha: '2026-05-03', estado: 'pending' },
    { material: 'Tuberías PVC', cantidad: '500 m', proveedor: 'Plásticos Pro', fecha: '2026-05-04', estado: 'pending' },
  ]

  const getAlertColor = (tipo) => {
    switch (tipo) {
      case 'critical': return 'bg-red-50 border-red-200 text-red-700'
      case 'warning': return 'bg-yellow-50 border-yellow-200 text-yellow-700'
      case 'info': return 'bg-blue-50 border-blue-200 text-blue-700'
      default: return 'bg-slate-50'
    }
  }

  const getAlertIcon = (tipo) => {
    if (tipo === 'critical') return <AlertCircle size={18} className="text-red-600" />
    if (tipo === 'warning') return <AlertCircle size={18} className="text-yellow-600" />
    return <AlertCircle size={18} className="text-blue-600" />
  }

  return (
    <div className="p-8 bg-slate-50">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard Ejecutivo</h1>
        <p className="text-slate-500">Martes, 29 de Abril de 2026 • Resumen Operativo y Financiero</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon
          return (
            <div key={idx} className="card p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm font-medium text-slate-500 mb-1">{kpi.label}</p>
                  <h3 className="text-2xl font-bold text-slate-900">{kpi.value}</h3>
                </div>
                <div className={`p-3 rounded-lg ${kpi.color === 'primary' ? 'bg-primary-100' : 'bg-slate-100'}`}>
                  <Icon size={20} className={kpi.color === 'primary' ? 'text-primary-600' : 'text-slate-600'} />
                </div>
              </div>
              <p className="text-sm text-green-600 font-medium">{kpi.change}</p>
            </div>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Avance Obras */}
        <div className="lg:col-span-2 card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Avance de Obras</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={avanceObras}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="mes" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="completado" fill="#8b4be9" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Alertas */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Alertas Críticas</h3>
          <div className="space-y-3">
            {alertas.map((alerta) => (
              <div key={alerta.id} className={`p-3 rounded-lg border ${getAlertColor(alerta.tipo)}`}>
                <div className="flex gap-2">
                  {getAlertIcon(alerta.tipo)}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold">{alerta.titulo}</p>
                    <p className="text-xs opacity-75">{alerta.descripcion}</p>
                    <p className="text-xs opacity-60 mt-1">{alerta.fecha}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Financiero */}
        <div className="lg:col-span-2 card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Ingresos vs Egresos</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={financiero}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="mes" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="ingresos" stroke="#8b4be9" strokeWidth={2} dot={{ fill: '#8b4be9' }} />
              <Line type="monotone" dataKey="egresos" stroke="#94a3b8" strokeWidth={2} dot={{ fill: '#94a3b8' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Tareas por Responsable */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Tareas por Responsable</h3>
          <div className="space-y-3">
            {tareas.map((tarea, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium text-slate-900">{tarea.responsable}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          tarea.prioridad === 'high' ? 'bg-red-500' : 'bg-yellow-500'
                        }`}
                        style={{ width: `${(tarea.cantidad / 5) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-slate-600">{tarea.cantidad}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Third Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calendario de Vencimientos */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Próximos Vencimientos</h3>
          <div className="space-y-2">
            {eventos.map((evento, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                <Clock size={16} className="text-primary-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-slate-900">{evento.evento}</p>
                  <p className="text-xs text-slate-500">{evento.fecha}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Compras Programadas */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Compras Programadas</h3>
          <div className="space-y-2">
            {compras.map((compra, idx) => (
              <div key={idx} className="flex items-start justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors border-l-2 border-slate-200">
                <div>
                  <p className="text-sm font-medium text-slate-900">{compra.material}</p>
                  <p className="text-xs text-slate-500">{compra.cantidad} • {compra.proveedor}</p>
                  <p className="text-xs text-slate-400 mt-1">{compra.fecha}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded badge ${
                  compra.estado === 'confirmed' ? 'badge-success' : 'badge-warning'
                }`}>
                  {compra.estado === 'confirmed' ? 'Confirmado' : 'Pendiente'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardExecutivo
