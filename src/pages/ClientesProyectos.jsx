import { useState } from 'react'
import { Search, Filter, ChevronRight, MapPin, Phone, Mail, FileText } from 'lucide-react'

const ClientesProyectos = () => {
  const [selectedClient, setSelectedClient] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const clientes = [
    {
      id: 1,
      nombre: 'Constructora Premium S.A.',
      contacto: 'Carlos Mendoza',
      email: 'carlos@constructorapremium.com',
      telefono: '+34 91 234 5678',
      ubicacion: 'Madrid, España',
      estado: 'active',
      proyectos: 4,
      monto_contratado: '$1,240,000',
      servicios: ['Diseño Arquitectónico', 'Supervisión de Obras', 'Presupuestos'],
      archivos: ['Contrato_2026.pdf', 'Especificaciones_Tecnicas.pdf'],
      historial: [
        { fecha: '2026-04-15', evento: 'Aprobación de adicional', monto: '+$50,000' },
        { fecha: '2026-04-10', evento: 'Pago recibido', monto: '$310,000' },
        { fecha: '2026-04-01', evento: 'Obra iniciada', monto: '-' },
      ]
    },
    {
      id: 2,
      nombre: 'Desarrollos Corporativos Ltd.',
      contacto: 'Patricia García',
      email: 'patricia@devcorp.com',
      telefono: '+34 93 456 7890',
      ubicacion: 'Barcelona, España',
      estado: 'active',
      proyectos: 3,
      monto_contratado: '$980,000',
      servicios: ['Diseño Moderno', 'Gestión de Proyectos'],
      archivos: ['Propuesta_2026.pdf'],
      historial: [
        { fecha: '2026-04-12', evento: 'Cotización enviada', monto: '-' },
        { fecha: '2026-03-28', evento: 'Reunión inicial', monto: '-' },
      ]
    },
    {
      id: 3,
      nombre: 'Inversiones Metropolitanas',
      contacto: 'Diego Rodríguez',
      email: 'diego@inversiones.com',
      telefono: '+34 94 678 9012',
      ubicacion: 'Bilbao, España',
      estado: 'active',
      proyectos: 2,
      monto_contratado: '$2,150,000',
      servicios: ['Diseño Premium', 'Supervisión Integral', 'Reportes'],
      archivos: ['Contrato_Principal.pdf', 'Anexos.pdf'],
      historial: [
        { fecha: '2026-04-20', evento: 'Fase final iniciada', monto: '-' },
        { fecha: '2026-04-08', evento: 'Pago parcial', monto: '$500,000' },
      ]
    },
    {
      id: 4,
      nombre: 'Grupo Habitacional Vista',
      contacto: 'María López',
      email: 'maria@vistahab.com',
      telefono: '+34 95 890 1234',
      ubicacion: 'Valencia, España',
      estado: 'inactive',
      proyectos: 1,
      monto_contratado: '$420,000',
      servicios: ['Supervisión', 'Reportes Mensuales'],
      archivos: ['Cierre_Proyecto.pdf'],
      historial: [
        { fecha: '2026-03-15', evento: 'Proyecto finalizado', monto: '-' },
      ]
    },
  ]

  const proyectosAsociados = {
    1: [
      { id: 101, nombre: 'Centro Comercial Plaza Mayor', estado: 'in_progress', avance: 65, fecha_entrega: '2026-07-15' },
      { id: 102, nombre: 'Edificio Corporativo Tech Hub', estado: 'in_progress', avance: 45, fecha_entrega: '2026-08-30' },
      { id: 103, nombre: 'Residencial Villa Premium', estado: 'in_progress', avance: 80, fecha_entrega: '2026-06-10' },
      { id: 104, nombre: 'Oficinas Downtown', estado: 'planning', avance: 0, fecha_entrega: '2026-09-20' },
    ],
    2: [
      { id: 201, nombre: 'Complejo Empresarial Zona Norte', estado: 'in_progress', avance: 35, fecha_entrega: '2026-09-10' },
      { id: 202, nombre: 'Reforma Interior Corporativo', estado: 'planning', avance: 5, fecha_entrega: '2026-08-15' },
      { id: 203, nombre: 'Auditoría Estructural', estado: 'completed', avance: 100, fecha_entrega: '2026-03-20' },
    ],
    3: [
      { id: 301, nombre: 'Proyecto Inversión Metropolitana', estado: 'in_progress', avance: 55, fecha_entrega: '2026-10-01' },
      { id: 302, nombre: 'Torre Comercial Centro', estado: 'in_progress', avance: 40, fecha_entrega: '2026-11-15' },
    ],
    4: [
      { id: 401, nombre: 'Conjunto Habitacional Valle Vista', estado: 'completed', avance: 100, fecha_entrega: '2026-03-10' },
    ]
  }

  const filtered = clientes.filter(c => {
    const matchSearch = c.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       c.contacto.toLowerCase().includes(searchTerm.toLowerCase())
    const matchFilter = filterStatus === 'all' || c.estado === filterStatus
    return matchSearch && matchFilter
  })

  const getStatusBadge = (status) => {
    return status === 'active' ? 'badge-success' : 'badge-warning'
  }

  const getStatusLabel = (status) => {
    return status === 'active' ? 'Activo' : 'Inactivo'
  }

  const getProjectStatusLabel = (status) => {
    switch(status) {
      case 'planning': return 'Planificación'
      case 'in_progress': return 'En Ejecución'
      case 'completed': return 'Finalizado'
      default: return status
    }
  }

  const getProjectStatusColor = (status) => {
    switch(status) {
      case 'planning': return 'bg-blue-50'
      case 'in_progress': return 'bg-yellow-50'
      case 'completed': return 'bg-green-50'
      default: return 'bg-slate-50'
    }
  }

  return (
    <div className="p-8 bg-slate-50">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Clientes y Proyectos</h1>
        <p className="text-slate-500">Gestión integral de relaciones y portafolio comercial</p>
      </div>

      {selectedClient ? (
        // Cliente Detallado
        <div className="space-y-6">
          <button
            onClick={() => setSelectedClient(null)}
            className="btn btn-secondary mb-6"
          >
            ← Volver a Clientes
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Datos del Cliente */}
            <div className="lg:col-span-1 card p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-6">{selectedClient.nombre}</h2>

              <div className="space-y-4 pb-6 border-b border-slate-200">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Contacto Principal</p>
                  <p className="text-sm font-medium text-slate-900">{selectedClient.contacto}</p>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Mail size={16} />
                  <a href={`mailto:${selectedClient.email}`} className="text-sm hover:text-primary-600">
                    {selectedClient.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Phone size={16} />
                  <a href={`tel:${selectedClient.telefono}`} className="text-sm hover:text-primary-600">
                    {selectedClient.telefono}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <MapPin size={16} />
                  <span className="text-sm">{selectedClient.ubicacion}</span>
                </div>
              </div>

              <div className="py-6 space-y-4 border-b border-slate-200">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Estado</p>
                  <span className={`badge ${getStatusBadge(selectedClient.estado)}`}>
                    {getStatusLabel(selectedClient.estado)}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Monto Contratado</p>
                  <p className="text-lg font-bold text-primary-600">{selectedClient.monto_contratado}</p>
                </div>
              </div>

              <div className="py-6">
                <p className="text-xs font-semibold text-slate-500 uppercase mb-3">Servicios</p>
                <div className="space-y-2">
                  {selectedClient.servicios.map((servicio, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <div className="w-2 h-2 bg-primary-600 rounded-full" />
                      <span className="text-slate-700">{servicio}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Proyectos */}
            <div className="lg:col-span-2 card p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                Proyectos Asociados ({selectedClient.proyectos})
              </h3>
              <div className="space-y-3">
                {proyectosAsociados[selectedClient.id]?.map((proyecto) => (
                  <div key={proyecto.id} className={`p-4 rounded-lg border border-slate-200 ${getProjectStatusColor(proyecto.estado)}`}>
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-semibold text-slate-900">{proyecto.nombre}</h4>
                      <span className={`text-xs px-2 py-1 rounded font-medium ${
                        proyecto.estado === 'completed' ? 'badge-success' :
                        proyecto.estado === 'in_progress' ? 'badge-warning' : 'badge'
                      }`}>
                        {getProjectStatusLabel(proyecto.estado)}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-600">Avance</span>
                          <span className="font-semibold text-slate-900">{proyecto.avance}%</span>
                        </div>
                        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary-600 rounded-full"
                            style={{ width: `${proyecto.avance}%` }}
                          />
                        </div>
                      </div>
                      <p className="text-xs text-slate-600">Entrega: {proyecto.fecha_entrega}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Documentos y Historial */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Documentos</h3>
              <div className="space-y-2">
                {selectedClient.archivos.map((archivo, idx) => (
                  <button
                    key={idx}
                    className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 border border-slate-200 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <FileText size={18} className="text-primary-600" />
                      <span className="text-sm font-medium text-slate-900 group-hover:text-primary-600">{archivo}</span>
                    </div>
                    <ChevronRight size={16} className="text-slate-400" />
                  </button>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Historial Comercial</h3>
              <div className="space-y-3">
                {selectedClient.historial.map((item, idx) => (
                  <div key={idx} className="p-3 border-l-2 border-primary-600 bg-primary-50 rounded-r-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{item.evento}</p>
                        <p className="text-xs text-slate-500 mt-1">{item.fecha}</p>
                      </div>
                      {item.monto !== '-' && <p className="text-sm font-semibold text-primary-600">{item.monto}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        // Lista de Clientes
        <>
          {/* Filtros */}
          <div className="mb-6 flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Buscar cliente..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input"
            >
              <option value="all">Todos los estados</option>
              <option value="active">Activos</option>
              <option value="inactive">Inactivos</option>
            </select>
          </div>

          {/* Tabla de Clientes */}
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Cliente</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Contacto</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Proyectos</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Monto</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Estado</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((cliente) => (
                    <tr
                      key={cliente.id}
                      className="border-b border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer"
                      onClick={() => setSelectedClient(cliente)}
                    >
                      <td className="px-6 py-4">
                        <p className="text-sm font-semibold text-slate-900">{cliente.nombre}</p>
                        <p className="text-xs text-slate-500 mt-1">{cliente.ubicacion}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm text-slate-900">{cliente.contacto}</p>
                          <p className="text-xs text-slate-500">{cliente.email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-semibold text-slate-900">{cliente.proyectos}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-semibold text-primary-600">{cliente.monto_contratado}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`badge ${getStatusBadge(cliente.estado)}`}>
                          {getStatusLabel(cliente.estado)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <ChevronRight className="text-slate-400" size={18} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default ClientesProyectos
