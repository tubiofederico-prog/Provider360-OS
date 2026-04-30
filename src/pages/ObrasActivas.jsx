import { useState } from 'react'
import { ChevronRight, AlertCircle, Users, Calendar, DollarSign, TrendingUp } from 'lucide-react'

const ObrasActivas = () => {
  const [selectedObra, setSelectedObra] = useState(null)
  const [viewMode, setViewMode] = useState('kanban')

  const obras = [
    {
      id: 1,
      nombre: 'Centro Comercial Plaza Mayor',
      estado: 'in_progress',
      avance: 65,
      cliente: 'Constructora Premium',
      fechaEntrega: '2026-07-15',
      fechaInicio: '2026-01-10',
      responsable: 'Ing. Martínez',
      presupuesto: '$1,200,000',
      gastado: '$780,000',
      adicionales: '$45,000',
      area: '15,000 m²',
      desviaciones: [
        { fecha: '2026-04-15', dias: 5, motivo: 'Retraso en suministro de acero' },
      ],
      tareas: [
        { nombre: 'Estructura Metálica', completado: 100, responsable: 'Ing. Martínez' },
        { nombre: 'Mampostería', completado: 85, responsable: 'Maestro García' },
        { nombre: 'Instalaciones', completado: 45, responsable: 'Ing. López' },
        { nombre: 'Acabados', completado: 20, responsable: 'Arq. Torres' },
      ],
      costos: [
        { rubro: 'Estructura', monto: '$320,000', porcentaje: 26 },
        { rubro: 'Cerramientos', monto: '$280,000', porcentaje: 23 },
        { rubro: 'Instalaciones', monto: '$180,000', porcentaje: 15 },
        { rubro: 'Acabados', monto: '$150,000', porcentaje: 13 },
      ]
    },
    {
      id: 2,
      nombre: 'Edificio Corporativo Tech Hub',
      estado: 'in_progress',
      avance: 45,
      cliente: 'Desarrollos Corporativos',
      fechaEntrega: '2026-08-30',
      fechaInicio: '2026-02-15',
      responsable: 'Arq. García',
      presupuesto: '$980,000',
      gastado: '$441,000',
      adicionales: '$0',
      area: '12,000 m²',
      desviaciones: [],
      tareas: [
        { nombre: 'Cimentación', completado: 100, responsable: 'Ing. López' },
        { nombre: 'Estructura', completado: 75, responsable: 'Ing. Martínez' },
        { nombre: 'Cerramientos', completado: 40, responsable: 'Maestro García' },
        { nombre: 'Instalaciones MEP', completado: 15, responsable: 'Ing. López' },
      ],
      costos: [
        { rubro: 'Cimentación', monto: '$150,000', porcentaje: 15 },
        { rubro: 'Estructura', monto: '$280,000', porcentaje: 29 },
        { rubro: 'Cerramientos', monto: '$220,000', porcentaje: 22 },
      ]
    },
    {
      id: 3,
      nombre: 'Residencial Villa Premium',
      estado: 'in_progress',
      avance: 80,
      cliente: 'Constructora Premium',
      fechaEntrega: '2026-06-10',
      fechaInicio: '2025-12-01',
      responsable: 'Arq. Torres',
      presupuesto: '$2,150,000',
      gastado: '$1,720,000',
      adicionales: '$120,000',
      area: '25,000 m²',
      desviaciones: [
        { fecha: '2026-04-20', dias: 3, motivo: 'Cambio en especificaciones de acabados' },
      ],
      tareas: [
        { nombre: 'Estructura Completa', completado: 100, responsable: 'Ing. Martínez' },
        { nombre: 'Instalaciones', completado: 100, responsable: 'Ing. López' },
        { nombre: 'Acabados', completado: 65, responsable: 'Arq. Torres' },
        { nombre: 'Detalles Finales', completado: 30, responsable: 'Maestro García' },
      ],
      costos: [
        { rubro: 'Estructura y Cimentación', monto: '$850,000', porcentaje: 40 },
        { rubro: 'Acabados', monto: '$520,000', porcentaje: 24 },
        { rubro: 'Instalaciones', monto: '$420,000', porcentaje: 20 },
      ]
    },
    {
      id: 4,
      nombre: 'Oficinas Ejecutivas Downtown',
      estado: 'planning',
      avance: 0,
      cliente: 'Constructora Premium',
      fechaEntrega: '2026-09-20',
      fechaInicio: '2026-06-01',
      responsable: 'Arq. García',
      presupuesto: '$1,450,000',
      gastado: '$0',
      adicionales: '$0',
      area: '8,500 m²',
      desviaciones: [],
      tareas: [],
      costos: []
    },
  ]

  const getObrasByEstado = () => {
    const planning = obras.filter(o => o.estado === 'planning')
    const inProgress = obras.filter(o => o.estado === 'in_progress')
    const inReview = obras.filter(o => o.estado === 'in_review')
    const completed = obras.filter(o => o.estado === 'completed')
    return { planning, inProgress, inReview, completed }
  }

  const ObraCard = ({ obra }) => (
    <div
      onClick={() => setSelectedObra(obra)}
      className="card p-4 cursor-pointer hover:shadow-lg transition-all"
    >
      <h4 className="font-semibold text-slate-900 mb-2 line-clamp-2">{obra.nombre}</h4>
      <p className="text-xs text-slate-500 mb-3">{obra.cliente}</p>
      <div className="space-y-2 mb-3">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-slate-600">Avance</span>
            <span className="font-semibold text-slate-900">{obra.avance}%</span>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-600 rounded-full transition-all"
              style={{ width: `${obra.avance}%` }}
            />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-500">{obra.responsable}</span>
        <span className="text-primary-600 font-semibold">{obra.avance}%</span>
      </div>
    </div>
  )

  if (selectedObra) {
    return (
      <div className="p-8 bg-slate-50">
        <button
          onClick={() => setSelectedObra(null)}
          className="btn btn-secondary mb-6"
        >
          ← Volver a Obras
        </button>

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">{selectedObra.nombre}</h1>
          <p className="text-slate-500">{selectedObra.cliente} • {selectedObra.area}</p>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="card p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-slate-500 mb-1">Porcentaje Avance</p>
                <h3 className="text-2xl font-bold text-slate-900">{selectedObra.avance}%</h3>
              </div>
              <TrendingUp className="text-primary-600" size={20} />
            </div>
          </div>
          <div className="card p-4">
            <p className="text-xs text-slate-500 mb-1">Presupuesto</p>
            <h3 className="text-lg font-bold text-slate-900">{selectedObra.presupuesto}</h3>
            <p className="text-xs text-slate-500 mt-1">Gastado: {selectedObra.gastado}</p>
          </div>
          <div className="card p-4">
            <p className="text-xs text-slate-500 mb-1">Entrega Programada</p>
            <h3 className="text-sm font-bold text-slate-900">{selectedObra.fechaEntrega}</h3>
          </div>
          <div className="card p-4">
            <p className="text-xs text-slate-500 mb-1">Responsable</p>
            <h3 className="text-sm font-bold text-slate-900">{selectedObra.responsable}</h3>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Tareas */}
          <div className="lg:col-span-2 card p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Tareas de Ejecución</h3>
            <div className="space-y-3">
              {selectedObra.tareas.map((tarea, idx) => (
                <div key={idx} className="p-4 border border-slate-200 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-slate-900">{tarea.nombre}</h4>
                    <span className="text-sm font-bold text-primary-600">{tarea.completado}%</span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden mb-2">
                    <div
                      className="h-full bg-primary-600 rounded-full"
                      style={{ width: `${tarea.completado}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-500">{tarea.responsable}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Desviaciones y Adicionales */}
          <div className="space-y-6">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Desviaciones</h3>
              {selectedObra.desviaciones.length === 0 ? (
                <p className="text-sm text-slate-500">Sin desviaciones registradas</p>
              ) : (
                <div className="space-y-3">
                  {selectedObra.desviaciones.map((dev, idx) => (
                    <div key={idx} className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex gap-2">
                        <AlertCircle size={16} className="text-yellow-600 flex-shrink-0" />
                        <div className="text-sm">
                          <p className="font-medium text-slate-900">{dev.dias} días de desvío</p>
                          <p className="text-xs text-slate-600 mt-1">{dev.motivo}</p>
                          <p className="text-xs text-slate-500 mt-1">{dev.fecha}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Adicionales</h3>
              <p className="text-2xl font-bold text-primary-600">{selectedObra.adicionales}</p>
              <p className="text-xs text-slate-500 mt-2">Monto adicional sobre presupuesto</p>
            </div>
          </div>
        </div>

        {/* Costos */}
        {selectedObra.costos.length > 0 && (
          <div className="card p-6 mt-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Desglose de Costos</h3>
            <div className="space-y-3">
              {selectedObra.costos.map((costo, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-slate-900">{costo.rubro}</p>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden mt-2">
                      <div
                        className="h-full bg-primary-600 rounded-full"
                        style={{ width: `${costo.porcentaje}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <p className="font-semibold text-slate-900">{costo.monto}</p>
                    <p className="text-xs text-slate-500">{costo.porcentaje}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  const { planning, inProgress } = getObrasByEstado()

  return (
    <div className="p-8 bg-slate-50">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Obras Activas</h1>
        <p className="text-slate-500">Seguimiento en tiempo real del estado operativo</p>
      </div>

      {/* Kanban View */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Planificación */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <h3 className="font-semibold text-slate-900">En Planificación</h3>
            <span className="text-xs bg-slate-200 text-slate-700 px-2 py-1 rounded-full">{planning.length}</span>
          </div>
          <div className="space-y-3">
            {planning.map(obra => <ObraCard key={obra.id} obra={obra} />)}
          </div>
        </div>

        {/* En Ejecución */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <h3 className="font-semibold text-slate-900">En Ejecución</h3>
            <span className="text-xs bg-slate-200 text-slate-700 px-2 py-1 rounded-full">{inProgress.length}</span>
          </div>
          <div className="space-y-3">
            {inProgress.map(obra => <ObraCard key={obra.id} obra={obra} />)}
          </div>
        </div>

        {/* En Revisión */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-purple-500"></div>
            <h3 className="font-semibold text-slate-900">En Revisión</h3>
            <span className="text-xs bg-slate-200 text-slate-700 px-2 py-1 rounded-full">0</span>
          </div>
          <div className="space-y-3 text-slate-500 text-center py-8">
            Sin obras en revisión
          </div>
        </div>

        {/* Finalizado */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <h3 className="font-semibold text-slate-900">Finalizado</h3>
            <span className="text-xs bg-slate-200 text-slate-700 px-2 py-1 rounded-full">0</span>
          </div>
          <div className="space-y-3 text-slate-500 text-center py-8">
            Sin obras completadas
          </div>
        </div>
      </div>
    </div>
  )
}

export default ObrasActivas
