import { useState } from 'react'
import { AlertCircle, CheckCircle, Truck, FileText } from 'lucide-react'

const ComprasLogistica = () => {
  const [selectedCompra, setSelectedCompra] = useState(null)

  const compras = [
    {
      id: 'CMP-001',
      material: 'Acero A36 Estructural',
      cantidad: '50 toneladas',
      proveedor: 'Aceros Unidos S.A.',
      fechaNecesaria: '2026-05-02',
      estado: 'confirmed',
      proveedor_contacto: 'Juan Ruiz',
      proveedor_telefono: '+34 91 234 5678',
      proveedor_email: 'juan@acerosunidos.com',
      costo: '$8,500',
      obra: 'Centro Comercial Plaza Mayor',
      observaciones: 'Entrega en dos lotes: mitad el 02/05, mitad el 05/05',
    },
    {
      id: 'CMP-002',
      material: 'Cemento Portland',
      cantidad: '100 sacos',
      proveedor: 'Cementos Nacional',
      fechaNecesaria: '2026-05-03',
      estado: 'pending',
      proveedor_contacto: 'María García',
      proveedor_telefono: '+34 93 456 7890',
      proveedor_email: 'maria@cementosnacional.com',
      costo: '$3,200',
      obra: 'Edificio Tech Hub',
      observaciones: 'Pendiente confirmación de disponibilidad',
    },
    {
      id: 'CMP-003',
      material: 'Tuberías PVC Sanitarias',
      cantidad: '500 metros',
      proveedor: 'Plásticos Pro',
      fechaNecesaria: '2026-05-04',
      estado: 'pending',
      proveedor_contacto: 'Carlos López',
      proveedor_telefono: '+34 94 678 9012',
      proveedor_email: 'carlos@plasticospro.com',
      costo: '$2,100',
      obra: 'Residencial Villa Premium',
      observaciones: 'Requiere cotización adicional para especificaciones',
    },
    {
      id: 'CMP-004',
      material: 'Baldosas Cerámica',
      cantidad: '3,500 m²',
      proveedor: 'Cerámicos Express',
      fechaNecesaria: '2026-05-10',
      estado: 'confirmed',
      proveedor_contacto: 'Patricia Díaz',
      proveedor_telefono: '+34 95 890 1234',
      proveedor_email: 'patricia@ceramicosexpress.com',
      costo: '$15,750',
      obra: 'Centro Comercial Plaza Mayor',
      observaciones: 'Colores especiales, requiere stock anticipado',
    },
    {
      id: 'CMP-005',
      material: 'Pintura Acrílica Industrial',
      cantidad: '250 galones',
      proveedor: 'Pinturas del Sur',
      fechaNecesaria: '2026-05-12',
      estado: 'delayed',
      proveedor_contacto: 'Roberto Sánchez',
      proveedor_telefono: '+34 96 012 3456',
      proveedor_email: 'roberto@pinturasdelsu.com',
      costo: '$4,500',
      obra: 'Edificio Tech Hub',
      observaciones: 'Retraso en fabricación - nueva fecha 15/05',
    },
  ]

  const getStatusBadge = (status) => {
    switch(status) {
      case 'confirmed': return 'badge-success'
      case 'pending': return 'badge-warning'
      case 'delayed': return 'badge-danger'
      default: return 'badge'
    }
  }

  const getStatusLabel = (status) => {
    switch(status) {
      case 'confirmed': return 'Confirmado'
      case 'pending': return 'Pendiente'
      case 'delayed': return 'Retrasado'
      default: return status
    }
  }

  const getStatusIcon = (status) => {
    switch(status) {
      case 'confirmed': return <CheckCircle size={18} className="text-green-600" />
      case 'pending': return <AlertCircle size={18} className="text-yellow-600" />
      case 'delayed': return <AlertCircle size={18} className="text-red-600" />
      default: return null
    }
  }

  if (selectedCompra) {
    return (
      <div className="p-8 bg-slate-50">
        <button
          onClick={() => setSelectedCompra(null)}
          className="btn btn-secondary mb-6"
        >
          ← Volver a Compras
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Detalle de Compra */}
          <div className="lg:col-span-2 card p-6">
            <div className="mb-6 pb-6 border-b border-slate-200">
              <div className="flex justify-between items-start mb-3">
                <h2 className="text-2xl font-bold text-slate-900">{selectedCompra.material}</h2>
                <span className={`badge ${getStatusBadge(selectedCompra.estado)}`}>
                  {getStatusLabel(selectedCompra.estado)}
                </span>
              </div>
              <p className="text-slate-600">Código: {selectedCompra.id}</p>
            </div>

            {/* Información de Compra */}
            <div className="grid grid-cols-2 gap-6 mb-6 pb-6 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Cantidad</p>
                <p className="text-lg font-bold text-slate-900">{selectedCompra.cantidad}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Costo</p>
                <p className="text-lg font-bold text-primary-600">{selectedCompra.costo}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Fecha Necesaria</p>
                <p className="text-sm font-semibold text-slate-900">{selectedCompra.fechaNecesaria}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Obra</p>
                <p className="text-sm font-semibold text-slate-900">{selectedCompra.obra}</p>
              </div>
            </div>

            {/* Observaciones */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-xs font-semibold text-blue-900 uppercase mb-2">Observaciones</p>
              <p className="text-sm text-blue-800">{selectedCompra.observaciones}</p>
            </div>
          </div>

          {/* Información del Proveedor */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-6">Proveedor</h3>

            <div className="mb-6 pb-6 border-b border-slate-200">
              <p className="text-sm font-bold text-slate-900 mb-3">{selectedCompra.proveedor}</p>
              <p className="text-sm text-slate-600 mb-2">{selectedCompra.proveedor_contacto}</p>
              <p className="text-xs text-slate-500">{selectedCompra.proveedor_telefono}</p>
              <p className="text-xs text-slate-500">{selectedCompra.proveedor_email}</p>
            </div>

            <div className="space-y-3">
              <button className="w-full btn btn-primary">
                <Truck size={18} />
                Generar Orden de Compra
              </button>
              <button className="w-full btn btn-secondary">
                <FileText size={18} />
                Ver Histórico
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8 bg-slate-50">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Compras y Logística</h1>
        <p className="text-slate-500">Cronograma de compras y gestión de proveedores</p>
      </div>

      {/* Resumen */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="card p-4">
          <p className="text-xs text-slate-500 mb-1">Confirmadas</p>
          <p className="text-2xl font-bold text-slate-900">
            {compras.filter(c => c.estado === 'confirmed').length}
          </p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-slate-500 mb-1">Pendientes</p>
          <p className="text-2xl font-bold text-slate-900">
            {compras.filter(c => c.estado === 'pending').length}
          </p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-slate-500 mb-1">Retrasadas</p>
          <p className="text-2xl font-bold text-red-600">
            {compras.filter(c => c.estado === 'delayed').length}
          </p>
        </div>
      </div>

      {/* Tabla de Compras */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Material</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Cantidad</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Proveedor</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Necesario</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Costo</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Estado</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody>
              {compras.map((compra) => (
                <tr
                  key={compra.id}
                  className="border-b border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer"
                  onClick={() => setSelectedCompra(compra)}
                >
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-slate-900">{compra.material}</p>
                    <p className="text-xs text-slate-500 mt-1">{compra.obra}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-900">{compra.cantidad}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{compra.proveedor}</p>
                      <p className="text-xs text-slate-500">{compra.proveedor_contacto}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-600">{compra.fechaNecesaria}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-primary-600">{compra.costo}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(compra.estado)}
                      <span className={`badge ${getStatusBadge(compra.estado)}`}>
                        {getStatusLabel(compra.estado)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-slate-400">→</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Alertas */}
      <div className="mt-6 card p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Alertas de Compras</h3>
        <div className="space-y-3">
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
            <AlertCircle className="text-red-600 flex-shrink-0" size={18} />
            <div>
              <p className="text-sm font-semibold text-slate-900">Pintura - Retraso en entrega</p>
              <p className="text-xs text-slate-600 mt-1">Nueva fecha confirmada: 15 de mayo</p>
            </div>
          </div>
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex gap-3">
            <AlertCircle className="text-yellow-600 flex-shrink-0" size={18} />
            <div>
              <p className="text-sm font-semibold text-slate-900">Tuberías PVC - Pendiente confirmación</p>
              <p className="text-xs text-slate-600 mt-1">Requiere cotización adicional para especificaciones técnicas</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ComprasLogistica
