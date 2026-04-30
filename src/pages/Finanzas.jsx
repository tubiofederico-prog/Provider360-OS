import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react'

const Finanzas = () => {
  const flujoMensual = [
    { mes: 'Enero', cobrado: 320000, pagado: 240000, neto: 80000 },
    { mes: 'Febrero', cobrado: 380000, pagado: 260000, neto: 120000 },
    { mes: 'Marzo', cobrado: 420000, pagado: 280000, neto: 140000 },
  ]

  const rentabilidadObras = [
    { obra: 'Plaza Mayor', rentabilidad: 32, margen_neto: 28.5 },
    { obra: 'Tech Hub', rentabilidad: 25, margen_neto: 22.3 },
    { obra: 'Villa Premium', rentabilidad: 38, margen_neto: 35.2 },
    { obra: 'Downtown', rentabilidad: 22, margen_neto: 18.5 },
  ]

  const cuentasCobrar = [
    { cliente: 'Constructora Premium', monto: '$180,000', vencimiento: '2026-05-10', dias: 11, estado: 'on_time' },
    { cliente: 'Desarrollos Corporativos', monto: '$95,000', vencimiento: '2026-05-02', dias: 3, estado: 'urgent' },
    { cliente: 'Inversiones Metropolitanas', monto: '$250,000', vencimiento: '2026-05-20', dias: 21, estado: 'on_time' },
    { cliente: 'Grupo Habitacional Vista', monto: '$0', vencimiento: '-', dias: 0, estado: 'paid' },
  ]

  const cuentasPagar = [
    { proveedor: 'Aceros Unidos', monto: '$85,000', vencimiento: '2026-05-08', dias: 9, estado: 'on_time' },
    { proveedor: 'Cementos Nacional', monto: '$32,000', vencimiento: '2026-05-15', dias: 16, estado: 'on_time' },
    { proveedor: 'Cerámicos Express', monto: '$47,500', vencimiento: '2026-05-12', dias: 13, estado: 'on_time' },
  ]

  const distribucion = [
    { nombre: 'Estructural', valor: 35, color: '#8b4be9' },
    { nombre: 'Cerramientos', valor: 28, color: '#a070ff' },
    { nombre: 'Instalaciones', valor: 22, color: '#c4a5ff' },
    { nombre: 'Acabados', valor: 15, color: '#dccbff' },
  ]

  const getEstadoBadge = (estado) => {
    switch(estado) {
      case 'on_time': return 'badge-success'
      case 'urgent': return 'badge-danger'
      case 'paid': return 'badge'
      default: return 'badge'
    }
  }

  const getEstadoLabel = (estado) => {
    switch(estado) {
      case 'on_time': return 'A tiempo'
      case 'urgent': return 'Urgente'
      case 'paid': return 'Pagado'
      default: return estado
    }
  }

  return (
    <div className="p-8 bg-slate-50">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Finanzas</h1>
        <p className="text-slate-500">Dashboard financiero integral y análisis de rentabilidad</p>
      </div>

      {/* KPIs Financieros */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Flujo Neto Mes</p>
              <h3 className="text-3xl font-bold text-slate-900">$140,000</h3>
            </div>
            <div className="p-3 rounded-lg bg-green-100">
              <TrendingUp size={20} className="text-green-600" />
            </div>
          </div>
          <p className="text-sm text-green-600 font-medium">+16.7% vs mes anterior</p>
        </div>

        <div className="card p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Cuentas por Cobrar</p>
              <h3 className="text-3xl font-bold text-slate-900">$525,000</h3>
            </div>
            <div className="p-3 rounded-lg bg-blue-100">
              <DollarSign size={20} className="text-blue-600" />
            </div>
          </div>
          <p className="text-sm text-blue-600 font-medium">+$95,000 este mes</p>
        </div>

        <div className="card p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Margen Promedio</p>
              <h3 className="text-3xl font-bold text-slate-900">28.6%</h3>
            </div>
            <div className="p-3 rounded-lg bg-primary-100">
              <TrendingUp size={20} className="text-primary-600" />
            </div>
          </div>
          <p className="text-sm text-primary-600 font-medium">+2.1% respecto a proyección</p>
        </div>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Flujo de Caja */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Flujo de Caja Mensual</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={flujoMensual}>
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
              <Line type="monotone" dataKey="cobrado" stroke="#8b4be9" strokeWidth={2} />
              <Line type="monotone" dataKey="pagado" stroke="#94a3b8" strokeWidth={2} />
              <Line type="monotone" dataKey="neto" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Distribución de Gastos */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Distribución de Costos</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={distribucion}
                cx="50%"
                cy="50%"
                labelLine={true}
                label={({ nombre, valor }) => `${nombre} ${valor}%`}
                outerRadius={80}
                fill="#8b4be9"
                dataKey="valor"
              >
                {distribucion.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Rentabilidad por Obra */}
      <div className="card p-6 mb-8">
        <h3 className="text-lg font-semibold text-slate-900 mb-6">Rentabilidad por Obra</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={rentabilidadObras}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="obra" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Bar dataKey="rentabilidad" fill="#8b4be9" radius={[8, 8, 0, 0]} />
            <Bar dataKey="margen_neto" fill="#94a3b8" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Cuentas por Cobrar y Pagar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cuentas por Cobrar */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Cuentas por Cobrar</h3>
          <div className="space-y-3">
            {cuentasCobrar.map((cuenta, idx) => (
              <div key={idx} className="p-4 border border-slate-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-medium text-slate-900">{cuenta.cliente}</p>
                    <p className="text-xs text-slate-500 mt-1">Vencimiento: {cuenta.vencimiento}</p>
                  </div>
                  <span className={`badge ${getEstadoBadge(cuenta.estado)}`}>
                    {getEstadoLabel(cuenta.estado)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-lg font-bold text-slate-900">{cuenta.monto}</p>
                  {cuenta.dias > 0 && (
                    <p className={`text-xs font-semibold ${
                      cuenta.dias <= 5 ? 'text-red-600' : 'text-green-600'
                    }`}>
                      En {cuenta.dias} días
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cuentas por Pagar */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Cuentas por Pagar</h3>
          <div className="space-y-3">
            {cuentasPagar.map((cuenta, idx) => (
              <div key={idx} className="p-4 border border-slate-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-medium text-slate-900">{cuenta.proveedor}</p>
                    <p className="text-xs text-slate-500 mt-1">Vencimiento: {cuenta.vencimiento}</p>
                  </div>
                  <span className={`badge ${getEstadoBadge(cuenta.estado)}`}>
                    {getEstadoLabel(cuenta.estado)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-lg font-bold text-slate-900">{cuenta.monto}</p>
                  <p className="text-xs font-semibold text-blue-600">
                    En {cuenta.dias} días
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Finanzas
