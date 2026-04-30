import { useState } from 'react'
import { Plus, CheckCircle, XCircle, Clock } from 'lucide-react'

const GestionAdicionales = () => {
  const [showNew, setShowNew] = useState(false)

  const adicionales = [
    {
      id: 'AD-001',
      obra: 'Centro Comercial Plaza Mayor',
      descripcion: 'Ampliación de área de estacionamiento',
      costoProveedor: '$35,000',
      utilidad: 40,
      costoTotal: '$49,000',
      cliente: 'Constructora Premium',
      estado: 'pending',
      fecha_solicitud: '2026-04-25',
      motivo: 'Solicitud cambio del cliente',
      impacto_cronograma: '+7 días'
    },
    {
      id: 'AD-002',
      obra: 'Residencial Villa Premium',
      descripcion: 'Instalación de sistema de seguridad avanzado',
      costoProveedor: '$18,500',
      utilidad: 35,
      costoTotal: '$24,975',
      cliente: 'Constructora Premium',
      estado: 'approved',
      fecha_solicitud: '2026-04-15',
      motivo: 'Mejora solicitada por cliente',
      impacto_cronograma: '+3 días'
    },
    {
      id: 'AD-003',
      obra: 'Edificio Tech Hub',
      descripcion: 'Cambio de especificación de pisos',
      costoProveedor: '$12,000',
      utilidad: 45,
      costoTotal: '$17,400',
      cliente: 'Desarrollos Corporativos',
      estado: 'rejected',
      fecha_solicitud: '2026-04-10',
      motivo: 'Cliente cambió especificaciones',
      impacto_cronograma: 'Sin impacto'
    },
    {
      id: 'AD-004',
      obra: 'Centro Comercial Plaza Mayor',
      descripcion: 'Refuerzo estructural adicional',
      costoProveedor: '$25,000',
      utilidad: 38,
      costoTotal: '$34,500',
      cliente: 'Constructora Premium',
      estado: 'pending',
      fecha_solicitud: '2026-04-20',
      motivo: 'Revisión normativa nueva',
      impacto_cronograma: '+4 días'
    },
  ]

  const getStatusBadge = (status) => {
    switch(status) {
      case 'approved': return 'badge-success'
      case 'pending': return 'badge-warning'
      case 'rejected': return 'badge-danger'
      default: return 'badge'
    }
  }

  const getStatusLabel = (status) => {
    switch(status) {
      case 'approved': return 'Aprobado'
      case 'pending': return 'Pendiente'
      case 'rejected': return 'Rechazado'
      default: return status
    }
  }

  const getStatusIcon = (status) => {
    switch(status) {
      case 'approved': return <CheckCircle size={18} className="text-green-600" />
      case 'pending': return <Clock size={18} className="text-yellow-600" />
      case 'rejected': return <XCircle size={18} className="text-red-600" />
      default: return null
    }
  }

  return (
    <div className="p-8 bg-slate-50">
      {/* Header */}
      <div className="mb-8 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Gestión de Adicionales</h1>
          <p className="text-slate-500">Control de cambios, ampliaciones y sobrecostos detectados</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowNew(!showNew)}>
          <Plus size={18} />
          Nuevo Adicional
        </button>
      </div>

      {/* Formulario Nuevo Adicional */}
      {showNew && (
        <div className="card p-6 mb-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Cargar Nuevo Adicional</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">Obra</label>
              <select className="input">
                <option>Centro Comercial Plaza Mayor</option>
                <option>Edificio Tech Hub</option>
                <option>Residencial Villa Premium</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">Cliente</label>
              <select className="input">
                <option>Constructora Premium</option>
                <option>Desarrollos Corporativos</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-900 mb-2">Descripción del Adicional</label>
              <textarea className="input" rows="3" placeholder="Describe el cambio o adicional..."></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">Costo Proveedor</label>
              <input type="number" className="input" placeholder="$0" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">Utilidad (%)</label>
              <input type="number" className="input" placeholder="35" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-900 mb-2">Motivo del Cambio</label>
              <textarea className="input" rows="2" placeholder="Razón del cambio..."></textarea>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="btn btn-primary">Guardar Adicional</button>
            <button className="btn btn-secondary" onClick={() => setShowNew(false)}>Cancelar</button>
          </div>
        </div>
      )}

      {/* Resumen de Adicionales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="card p-4">
          <p className="text-xs text-slate-500 mb-1">Total Adicionales</p>
          <p className="text-2xl font-bold text-slate-900">{adicionales.length}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-slate-500 mb-1">Aprobados</p>
          <p className="text-2xl font-bold text-green-600">
            {adicionales.filter(a => a.estado === 'approved').length}
          </p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-slate-500 mb-1">Pendientes</p>
          <p className="text-2xl font-bold text-yellow-600">
            {adicionales.filter(a => a.estado === 'pending').length}
          </p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-slate-500 mb-1">Impacto Financiero</p>
          <p className="text-2xl font-bold text-primary-600">
            ${adicionales.reduce((sum, a) => {
              const num = parseInt(a.costoTotal.replace(/[$,]/g, '')) || 0
              return sum + num
            }, 0).toLocaleString('es-ES')}
          </p>
        </div>
      </div>

      {/* Tabla de Adicionales */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Código</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Obra</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Descripción</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Costo Total</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Impacto</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Estado</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody>
              {adicionales.map((ad) => (
                <tr key={ad.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-slate-900">{ad.id}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-slate-900">{ad.obra}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-700">{ad.descripcion}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-primary-600">{ad.costoTotal}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-600">{ad.impacto_cronograma}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(ad.estado)}
                      <span className={`badge ${getStatusBadge(ad.estado)}`}>
                        {getStatusLabel(ad.estado)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button className="btn btn-ghost btn-sm">Ver</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detalles Pendientes de Aprobación */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {adicionales.filter(a => a.estado === 'pending').map((ad) => (
          <div key={ad.id} className="card p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-semibold text-slate-900">{ad.id} - {ad.obra}</h3>
              <Clock className="text-yellow-600" size={18} />
            </div>
            <p className="text-sm text-slate-700 mb-4">{ad.descripcion}</p>
            <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-slate-200">
              <div>
                <p className="text-xs text-slate-500 mb-1">Costo Proveedor</p>
                <p className="font-semibold text-slate-900">{ad.costoProveedor}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Costo Total</p>
                <p className="font-semibold text-primary-600">{ad.costoTotal}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 btn btn-primary btn-sm">Aprobar</button>
              <button className="flex-1 btn btn-secondary btn-sm">Rechazar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default GestionAdicionales
