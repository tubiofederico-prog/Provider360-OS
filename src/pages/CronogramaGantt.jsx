import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'

const CronogramaGantt = () => {
  const [expandedTasks, setExpandedTasks] = useState({})

  const tasks = [
    {
      id: 1,
      nombre: 'Centro Comercial Plaza Mayor',
      inicio: 1,
      duracion: 26,
      completado: 65,
      responsable: 'Ing. Martínez',
      subtasks: [
        { id: 11, nombre: 'Excavación', inicio: 1, duracion: 4, completado: 100 },
        { id: 12, nombre: 'Cimentación', inicio: 5, duracion: 6, completado: 100 },
        { id: 13, nombre: 'Estructura', inicio: 11, duracion: 8, completado: 85 },
        { id: 14, nombre: 'Cerramientos', inicio: 15, duracion: 6, completado: 60 },
        { id: 15, nombre: 'Acabados', inicio: 19, duracion: 8, completado: 15 },
      ]
    },
    {
      id: 2,
      nombre: 'Edificio Tech Hub',
      inicio: 6,
      duracion: 28,
      completado: 45,
      responsable: 'Arq. García',
      subtasks: [
        { id: 21, nombre: 'Excavación', inicio: 6, duracion: 5, completado: 100 },
        { id: 22, nombre: 'Cimentación', inicio: 11, duracion: 7, completado: 100 },
        { id: 23, nombre: 'Estructura', inicio: 18, duracion: 9, completado: 50 },
        { id: 24, nombre: 'MEP', inicio: 20, duracion: 10, completado: 30 },
        { id: 25, nombre: 'Acabados', inicio: 25, duracion: 9, completado: 5 },
      ]
    },
    {
      id: 3,
      nombre: 'Residencial Villa Premium',
      inicio: 1,
      duracion: 22,
      completado: 80,
      responsable: 'Arq. Torres',
      subtasks: [
        { id: 31, nombre: 'Estructuras', inicio: 1, duracion: 8, completado: 100 },
        { id: 32, nombre: 'Instalaciones', inicio: 5, duracion: 10, completado: 100 },
        { id: 33, nombre: 'Acabados Estructura', inicio: 11, duracion: 6, completado: 80 },
        { id: 34, nombre: 'Detalles Finales', inicio: 16, duracion: 7, completado: 30 },
      ]
    },
  ]

  const semanas = Array.from({ length: 26 }, (_, i) => i + 1)
  const meses = ['Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre']

  const toggleTask = (id) => {
    setExpandedTasks(prev => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  const GanttBar = ({ inicio, duracion, completado, isSubtask = false }) => {
    const posicionInicio = ((inicio - 1) * 100) / 26
    const anchoBarra = (duracion * 100) / 26
    const anchoCompletado = (completado * anchoBarra) / 100

    return (
      <div className="relative h-8 bg-slate-100 rounded overflow-hidden">
        <div
          className="absolute h-full bg-primary-200 transition-all"
          style={{
            left: `${posicionInicio}%`,
            width: `${anchoBarra}%`,
          }}
        >
          <div
            className={`h-full ${isSubtask ? 'bg-primary-400' : 'bg-primary-600'} transition-all`}
            style={{ width: `${anchoCompletado}%` }}
          />
        </div>
        <div
          className="absolute h-full flex items-center px-2 text-xs font-bold text-slate-600 pointer-events-none"
          style={{
            left: `${posicionInicio}%`,
            width: `${anchoBarra}%`,
          }}
        >
          {completado}%
        </div>
      </div>
    )
  }

  return (
    <div className="p-8 bg-slate-50">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Cronograma Gantt</h1>
        <p className="text-slate-500">Timeline detallado de todas las obras en ejecución</p>
      </div>

      {/* Gantt Chart */}
      <div className="card overflow-hidden">
        {/* Header con semanas */}
        <div className="flex">
          {/* Columna de tareas */}
          <div className="w-80 flex-shrink-0 border-r border-slate-200 bg-slate-50 p-4">
            <h3 className="text-sm font-semibold text-slate-900">Tareas</h3>
          </div>

          {/* Semanas */}
          <div className="flex-1 overflow-x-auto">
            <div className="flex min-w-min">
              {/* Meses */}
              <div className="flex">
                {meses.map((mes, idx) => (
                  <div
                    key={idx}
                    className="border-r border-slate-200 bg-slate-50 p-2"
                    style={{ width: `${(26 / meses.length) * 100}px` }}
                  >
                    <p className="text-xs font-semibold text-slate-600">{mes}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Semanas números */}
        <div className="flex">
          <div className="w-80 flex-shrink-0 border-r border-slate-200" />
          <div className="flex-1 overflow-x-auto">
            <div className="flex min-w-min">
              {semanas.map((semana) => (
                <div
                  key={semana}
                  className="border-r border-slate-200 p-2 text-center text-xs font-medium text-slate-500"
                  style={{ width: '100px', minWidth: '100px' }}
                >
                  S{semana}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tareas y barras */}
        <div className="divide-y divide-slate-200">
          {tasks.map((task) => (
            <div key={task.id}>
              {/* Tarea principal */}
              <div className="flex">
                <div className="w-80 flex-shrink-0 border-r border-slate-200 p-4 flex items-center gap-2">
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="p-0 hover:bg-slate-100 rounded"
                  >
                    {expandedTasks[task.id] ? (
                      <ChevronDown size={18} className="text-slate-600" />
                    ) : (
                      <ChevronRight size={18} className="text-slate-600" />
                    )}
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">{task.nombre}</p>
                    <p className="text-xs text-slate-500">{task.responsable}</p>
                  </div>
                </div>
                <div className="flex-1 overflow-x-auto p-2">
                  <div className="flex min-w-min">
                    {semanas.map((semana) => (
                      <div
                        key={semana}
                        className="border-r border-slate-200"
                        style={{ width: '100px', minWidth: '100px' }}
                      >
                        {semana === task.inicio && (
                          <div className="px-2 h-12 flex items-center">
                            <GanttBar
                              inicio={task.inicio}
                              duracion={task.duracion}
                              completado={task.completado}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Subtareas expandidas */}
              {expandedTasks[task.id] && task.subtasks && (
                <>
                  {task.subtasks.map((subtask) => (
                    <div key={subtask.id} className="flex bg-slate-50">
                      <div className="w-80 flex-shrink-0 border-r border-slate-200 p-4 pl-16">
                        <p className="text-sm text-slate-700">{subtask.nombre}</p>
                      </div>
                      <div className="flex-1 overflow-x-auto p-2">
                        <div className="flex min-w-min">
                          {semanas.map((semana) => (
                            <div
                              key={semana}
                              className="border-r border-slate-200"
                              style={{ width: '100px', minWidth: '100px' }}
                            >
                              {semana === subtask.inicio && (
                                <div className="px-2 h-10 flex items-center">
                                  <GanttBar
                                    inicio={subtask.inicio}
                                    duracion={subtask.duracion}
                                    completado={subtask.completado}
                                    isSubtask={true}
                                  />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Leyenda */}
      <div className="mt-6 p-4 bg-white border border-slate-200 rounded-lg flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-primary-600 rounded" />
          <span className="text-sm text-slate-600">Tarea Principal</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-primary-400 rounded" />
          <span className="text-sm text-slate-600">Subtarea</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-primary-200 rounded" />
          <span className="text-sm text-slate-600">Pendiente</span>
        </div>
      </div>
    </div>
  )
}

export default CronogramaGantt
