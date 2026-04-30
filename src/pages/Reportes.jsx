import { Download, Eye, Share2 } from 'lucide-react'

const Reportes = () => {
  const reportes = [
    {
      id: 'REP-001',
      nombre: 'Reporte Semanal de Avances',
      descripcion: 'Resumen de ejecución semanal de todas las obras',
      ultima_generacion: '2026-04-27',
      formato: 'PDF',
      disponible: true,
    },
    {
      id: 'REP-002',
      nombre: 'Reporte para Cliente - Plaza Mayor',
      descripcion: 'Reporte comercial con avance, costos y fotografías',
      ultima_generacion: '2026-04-26',
      formato: 'PDF',
      disponible: true,
    },
    {
      id: 'REP-003',
      nombre: 'Análisis de Rentabilidad Mensual',
      descripcion: 'Desglose de márgenes y rentabilidad por obra',
      ultima_generacion: '2026-04-25',
      formato: 'Excel',
      disponible: true,
    },
    {
      id: 'REP-004',
      nombre: 'Reporte de Eficiencia Operativa',
      descripcion: 'Métricas de productividad y desempeño del equipo',
      ultima_generacion: '2026-04-20',
      formato: 'PDF',
      disponible: true,
    },
    {
      id: 'REP-005',
      nombre: 'Análisis de Variaciones (Budget vs Real)',
      descripcion: 'Comparativa presupuesto versus costos reales',
      ultima_generacion: '2026-04-15',
      formato: 'Excel',
      disponible: true,
    },
    {
      id: 'REP-006',
      nombre: 'Reporte de Desviaciones y Riesgos',
      descripcion: 'Identificación de desviaciones cronológicas y mitigación',
      ultima_generacion: '2026-04-22',
      formato: 'PDF',
      disponible: true,
    },
  ]

  const reportesPeriodicidad = [
    {
      nombre: 'Reporte Diario de Avances',
      periodicidad: 'Diaria',
      horario: '18:00',
      destinatarios: 'Gerencia, Responsables de Obra',
      estado: 'active',
    },
    {
      nombre: 'Reporte Semanal Ejecutivo',
      periodicidad: 'Semanal',
      horario: 'Viernes 17:00',
      destinatarios: 'Junta Directiva, Clientes Principales',
      estado: 'active',
    },
    {
      nombre: 'Reporte Mensual Financiero',
      periodicidad: 'Mensual',
      horario: 'Último día del mes 14:00',
      destinatarios: 'Finanzas, Administración',
      estado: 'active',
    },
  ]

  return (
    <div className="p-8 bg-slate-50">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Reportes</h1>
        <p className="text-slate-500">Centro de descarga y generación de reportes</p>
      </div>

      {/* Reportes Disponibles */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Reportes Disponibles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reportes.map((reporte) => (
            <div key={reporte.id} className="card p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-slate-900">{reporte.nombre}</h3>
                  <p className="text-xs text-slate-500 mt-1">{reporte.descripcion}</p>
                </div>
                <span className="badge badge-primary">{reporte.formato}</span>
              </div>

              <p className="text-xs text-slate-600 mb-4">
                Última generación: {reporte.ultima_generacion}
              </p>

              <div className="flex gap-2">
                <button className="flex-1 btn btn-primary btn-sm">
                  <Download size={16} />
                  Descargar
                </button>
                <button className="flex-1 btn btn-secondary btn-sm">
                  <Eye size={16} />
                  Previsualizar
                </button>
                <button className="btn btn-ghost btn-sm">
                  <Share2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reportes Automáticos */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Reportes Automáticos Programados</h2>
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Reporte</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Periodicidad</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Horario</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Destinatarios</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Estado</th>
                </tr>
              </thead>
              <tbody>
                {reportesPeriodicidad.map((reporte, idx) => (
                  <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <p className="text-sm font-semibold text-slate-900">{reporte.nombre}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-slate-600">{reporte.periodicidad}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-slate-600">{reporte.horario}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-slate-600">{reporte.destinatarios}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="badge badge-success">{reporte.estado === 'active' ? 'Activo' : 'Inactivo'}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Generador Personalizado */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Generar Reporte Personalizado</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-2">Tipo de Reporte</label>
            <select className="input">
              <option>Avance General</option>
              <option>Análisis Financiero</option>
              <option>Reporte Cliente</option>
              <option>Eficiencia Operativa</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-2">Período</label>
            <select className="input">
              <option>Último mes</option>
              <option>Últimas 2 semanas</option>
              <option>Últimos 7 días</option>
              <option>Custom</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-2">Obras a Incluir</label>
            <select className="input" multiple>
              <option>Centro Comercial Plaza Mayor</option>
              <option>Edificio Tech Hub</option>
              <option>Residencial Villa Premium</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-2">Formato de Salida</label>
            <select className="input">
              <option>PDF</option>
              <option>Excel</option>
              <option>HTML</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-900 mb-2">Incluir Secciones</label>
          <div className="space-y-2 mb-4">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4" defaultChecked />
              <span className="text-sm text-slate-700">Resumen Ejecutivo</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4" defaultChecked />
              <span className="text-sm text-slate-700">Avances y Desviaciones</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4" />
              <span className="text-sm text-slate-700">Análisis Financiero</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4" />
              <span className="text-sm text-slate-700">Fotografías de Avance</span>
            </label>
          </div>
        </div>
        <button className="btn btn-primary w-full">
          <Download size={18} />
          Generar Reporte
        </button>
      </div>
    </div>
  )
}

export default Reportes
