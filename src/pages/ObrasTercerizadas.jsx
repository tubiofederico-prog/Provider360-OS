import { AlertCircle, CheckCircle, Clock } from 'lucide-react'

const ObrasTercerizadas = () => {
  const obrasTercerizadas = [
    {
      id: 'TER-001',
      nombre: 'Supervisión Especializada - Centro Comercial',
      proveedor: 'Ingeniería & Supervisión S.A.',
      contacto: 'Ing. Fernando López',
      obra: 'Centro Comercial Plaza Mayor',
      margen: '$35,000',
      porcentaje_margen: 8.5,
      fecha_compromiso: '2026-07-15',
      avance_reportado: 65,
      estado: 'on_track',
      monto_contratado: '$410,000',
    },
    {
      id: 'TER-002',
      nombre: 'Instalaciones MEP - Tech Hub',
      proveedor: 'Sistemas Inteligentes Ltd.',
      contacto: 'Ing. Carlos Menéndez',
      obra: 'Edificio Corporativo Tech Hub',
      margen: '$42,500',
      porcentaje_margen: 9.2,
      fecha_compromiso: '2026-08-30',
      avance_reportado: 45,
      estado: 'on_track',
      monto_contratado: '$462,000',
    },
    {
      id: 'TER-003',
      nombre: 'Acabados Premium - Villa',
      proveedor: 'Diseño de Interiores Lujo',
      contacto: 'Arq. Marcela Ruiz',
      obra: 'Residencial Villa Premium',
      margen: '$58,200',
      porcentaje_margen: 10.1,
      fecha_compromiso: '2026-06-10',
      avance_reportado: 80,
      estado: 'on_track',
      monto_contratado: '$576,000',
    },
    {
      id: 'TER-004',
      nombre: 'Auditoría Estructural - Tech',
      proveedor: 'Consultoría Estructural Avanzada',
      contacto: 'Dr. Javier Sánchez',
      obra: 'Edificio Corporativo Tech Hub',
      margen: '$18,000',
      porcentaje_margen: 6.0,
      fecha_compromiso: '2026-05-25',
      avance_reportado: 95,
      estado: 'at_risk',
      monto_contratado: '$300,000',
    },
  ]

  const getEstadoBadge = (estado) => {
    switch(estado) {
      case 'on_track': return 'badge-success'
      case 'at_risk': return 'badge-warning'
      case 'delayed': return 'badge-danger'
      default: return 'badge'
    }
  }

  const getEstadoLabel = (estado) => {
    switch(estado) {
      case 'on_track': return 'En Tiempo'
      case 'at_risk': return 'En Riesgo'
      case 'delayed': return 'Retrasado'
      default: return estado
    }
  }

  const getEstadoIcon = (estado) => {
    switch(estado) {
      case 'on_track': return <CheckCircle size={18} className="text-green-600" />
      case 'at_risk': return <AlertCircle size={18} className="text-yellow-600" />
      case 'delayed': return <AlertCircle size={18} className="text-red-600" />
      default: return null
    }
  }

  const totalMargen = obrasTercerizadas.reduce((sum, o) => sum + parseInt(o.margen.replace(/[$,]/g, '')) || 0, 0)

  return (
    <div className="p-8 bg-slate-50">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Obras Tercerizadas</h1>
        <p className="text-slate-500">Gestión de obras derivadas a estudios aliados</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="card p-6">
          <p className="text-sm font-medium text-slate-500 mb-1">Obras Tercerizadas</p>
          <h3 className="text-2xl font-bold text-slate-900">{obrasTercerizadas.length}</h3>
        </div>
        <div className="card p-6">
          <p className="text-sm font-medium text-slate-500 mb-1">Margen Total</p>
          <h3 className="text-2xl font-bold text-primary-600">
            ${totalMargen.toLocaleString('es-ES')}
          </h3>
        </div>
        <div className="card p-6">
          <p className="text-sm font-medium text-slate-500 mb-1">Promedio Margen</p>
          <h3 className="text-2xl font-bold text-slate-900">8.45%</h3>
        </div>
      </div>

      {/* Tabla de Obras Tercerizadas */}
      <div className="card overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Obra</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Proveedor</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Monto Contratado</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Margen</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Avance</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Compromiso</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Estado</th>
              </tr>
            </thead>
            <tbody>
              {obrasTercerizadas.map((obra) => (
                <tr key={obra.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{obra.nombre}</p>
                      <p className="text-xs text-slate-500 mt-1">{obra.obra}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{obra.proveedor}</p>
                      <p className="text-xs text-slate-500">{obra.contacto}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-slate-900">{obra.monto_contratado}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-semibold text-primary-600">{obra.margen}</p>
                      <p className="text-xs text-slate-500">{obra.porcentaje_margen}%</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden w-20">
                          <div
                            className="h-full bg-primary-600 rounded-full"
                            style={{ width: `${obra.avance_reportado}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-slate-700">{obra.avance_reportado}%</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-600">{obra.fecha_compromiso}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getEstadoIcon(obra.estado)}
                      <span className={`badge ${getEstadoBadge(obra.estado)}`}>
                        {getEstadoLabel(obra.estado)}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detalle de Obras */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {obrasTercerizadas.map((obra) => (
          <div key={obra.id} className="card p-6">
            <div className="flex justify-between items-start mb-4 pb-4 border-b border-slate-200">
              <div>
                <h3 className="font-semibold text-slate-900">{obra.nombre}</h3>
                <p className="text-xs text-slate-500 mt-1">{obra.obra}</p>
              </div>
              <span className={`badge ${getEstadoBadge(obra.estado)}`}>
                {getEstadoLabel(obra.estado)}
              </span>
            </div>

            <div className="space-y-4 mb-4 pb-4 border-b border-slate-200">
              <div className="flex justify-between">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Proveedor</p>
                  <p className="text-sm font-medium text-slate-900">{obra.proveedor}</p>
                  <p className="text-xs text-slate-600">{obra.contacto}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500 mb-1">Margen Provider360</p>
                  <p className="text-sm font-bold text-primary-600">{obra.margen}</p>
                  <p className="text-xs text-slate-500">{obra.porcentaje_margen}% del contrato</p>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-600">Avance</span>
                  <span className="font-semibold text-slate-900">{obra.avance_reportado}%</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary-600 rounded-full"
                    style={{ width: `${obra.avance_reportado}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div>
                <p className="text-xs text-slate-500">Fecha Compromiso</p>
                <p className="text-sm font-semibold text-slate-900">{obra.fecha_compromiso}</p>
              </div>
              <button className="btn btn-ghost btn-sm">Ver Detalles</button>
            </div>
          </div>
        ))}
      </div>

      {/* Alertas */}
      <div className="mt-6 space-y-3">
        {obrasTercerizadas.filter(o => o.estado === 'at_risk').map((obra) => (
          <div key={obra.id} className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex gap-3">
            <AlertCircle className="text-yellow-600 flex-shrink-0" size={18} />
            <div>
              <p className="text-sm font-semibold text-slate-900">{obra.nombre}</p>
              <p className="text-xs text-slate-600 mt-1">Avance actual {obra.avance_reportado}%. Requiere seguimiento cercano para mantener fecha de compromiso ({obra.fecha_compromiso})</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ObrasTercerizadas
