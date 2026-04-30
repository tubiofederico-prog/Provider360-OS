import { useState } from 'react'
import { PlusCircle, Trash2, Download, Send } from 'lucide-react'

const CotizacionesSistema = () => {
  const [activeTab, setActiveTab] = useState('new')
  const [items, setItems] = useState([])
  const [clientData, setClientData] = useState({ nombre: '', contacto: '' })
  const [utilityMargin, setUtilityMargin] = useState(25)

  const rubros = [
    { id: 1, nombre: 'Excavación y Cimentación', categoria: 'Estructural' },
    { id: 2, nombre: 'Estructura Metálica', categoria: 'Estructural' },
    { id: 3, nombre: 'Mampostería', categoria: 'Cerramientos' },
    { id: 4, nombre: 'Revestimientos', categoria: 'Acabados' },
    { id: 5, nombre: 'Pisos', categoria: 'Acabados' },
    { id: 6, nombre: 'Pinturas', categoria: 'Acabados' },
    { id: 7, nombre: 'Instalaciones Eléctricas', categoria: 'MEP' },
    { id: 8, nombre: 'Instalaciones Sanitarias', categoria: 'MEP' },
    { id: 9, nombre: 'Calefacción y Aire', categoria: 'MEP' },
    { id: 10, nombre: 'Carpintería', categoria: 'Acabados' },
  ]

  const materiales = [
    { id: 1, nombre: 'Acero A36', unidad: 'ton' },
    { id: 2, nombre: 'Cemento Portland', unidad: 'saco' },
    { id: 3, nombre: 'Ladrillo Común', unidad: 'mil' },
    { id: 4, nombre: 'Pintura Industrial', unidad: 'gal' },
    { id: 5, nombre: 'Tuberías PVC', unidad: 'm' },
    { id: 6, nombre: 'Cable Eléctrico', unidad: 'km' },
    { id: 7, nombre: 'Baldosas Cerámica', unidad: 'm²' },
    { id: 8, nombre: 'Cristales Templados', unidad: 'm²' },
  ]

  const addItem = () => {
    setItems([...items, {
      id: Date.now(),
      rubro: '',
      material: '',
      cantidad: 0,
      precioUnitario: 0,
      utilidad: utilityMargin,
    }])
  }

  const updateItem = (id, field, value) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id))
  }

  const calculateTotal = (item) => {
    const subtotal = item.cantidad * item.precioUnitario
    const utilidadMonto = subtotal * (item.utilidad / 100)
    return subtotal + utilidadMonto
  }

  const calculateSubtotal = () => {
    return items.reduce((sum, item) => sum + (item.cantidad * item.precioUnitario), 0)
  }

  const calculateUtility = () => {
    return items.reduce((sum, item) => {
      const subtotal = item.cantidad * item.precioUnitario
      return sum + (subtotal * (item.utilidad / 100))
    }, 0)
  }

  const calculateFinal = () => {
    return calculateSubtotal() + calculateUtility()
  }

  const cotizacionesPendientes = [
    {
      id: 'COT-2026-001',
      cliente: 'Centro Comercial Plaza Mayor',
      contacto: 'Constructora Premium',
      fecha: '2026-04-25',
      monto: '$245,000',
      estado: 'pending',
    },
    {
      id: 'COT-2026-002',
      cliente: 'Edificio Tech Hub',
      contacto: 'Desarrollos Corporativos',
      fecha: '2026-04-22',
      monto: '$180,500',
      estado: 'sent',
    },
    {
      id: 'COT-2026-003',
      cliente: 'Villa Premium',
      contacto: 'Constructora Premium',
      fecha: '2026-04-18',
      monto: '$320,000',
      estado: 'approved',
    },
  ]

  return (
    <div className="p-8 bg-slate-50">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Sistema de Cotizaciones</h1>
        <p className="text-slate-500">Constructor inteligente de presupuestos y cotizaciones comerciales</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-6 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('new')}
          className={`px-4 py-3 font-medium border-b-2 transition-colors ${
            activeTab === 'new'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          Nueva Cotización
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-4 py-3 font-medium border-b-2 transition-colors ${
            activeTab === 'history'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          Historial
        </button>
      </div>

      {activeTab === 'new' ? (
        // Constructor de Cotización
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Formulario */}
          <div className="lg:col-span-2 space-y-6">
            {/* Cliente */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Información del Cliente</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">Cliente</label>
                  <input
                    type="text"
                    placeholder="Nombre del cliente"
                    value={clientData.nombre}
                    onChange={(e) => setClientData({ ...clientData, nombre: e.target.value })}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">Contacto</label>
                  <input
                    type="text"
                    placeholder="Nombre del contacto"
                    value={clientData.contacto}
                    onChange={(e) => setClientData({ ...clientData, contacto: e.target.value })}
                    className="input"
                  />
                </div>
              </div>
            </div>

            {/* Items */}
            <div className="card p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-slate-900">Ítems de Cotización</h3>
                <button onClick={addItem} className="btn btn-primary btn-sm">
                  <PlusCircle size={18} />
                  Agregar Ítem
                </button>
              </div>

              <div className="space-y-4">
                {items.length === 0 ? (
                  <div className="text-center py-8 border-2 border-dashed border-slate-200 rounded-lg">
                    <p className="text-slate-500">No hay ítems. Haz clic en "Agregar Ítem" para comenzar</p>
                  </div>
                ) : (
                  items.map((item) => (
                    <div key={item.id} className="p-4 border border-slate-200 rounded-lg bg-white hover:shadow-md transition-shadow">
                      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1">Rubro</label>
                          <select
                            value={item.rubro}
                            onChange={(e) => updateItem(item.id, 'rubro', e.target.value)}
                            className="input text-sm"
                          >
                            <option value="">Seleccionar rubro</option>
                            {rubros.map(r => (
                              <option key={r.id} value={r.id}>{r.nombre}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1">Material</label>
                          <select
                            value={item.material}
                            onChange={(e) => updateItem(item.id, 'material', e.target.value)}
                            className="input text-sm"
                          >
                            <option value="">Seleccionar material</option>
                            {materiales.map(m => (
                              <option key={m.id} value={m.id}>{m.nombre}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1">Cantidad</label>
                          <input
                            type="number"
                            value={item.cantidad}
                            onChange={(e) => updateItem(item.id, 'cantidad', parseFloat(e.target.value) || 0)}
                            className="input text-sm"
                            placeholder="0"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1">P. Unitario</label>
                          <input
                            type="number"
                            value={item.precioUnitario}
                            onChange={(e) => updateItem(item.id, 'precioUnitario', parseFloat(e.target.value) || 0)}
                            className="input text-sm"
                            placeholder="0"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1">Utilidad %</label>
                          <input
                            type="number"
                            value={item.utilidad}
                            onChange={(e) => updateItem(item.id, 'utilidad', parseFloat(e.target.value) || 0)}
                            className="input text-sm"
                            placeholder="0"
                          />
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="text-right">
                          <p className="text-xs text-slate-500">Total ítem</p>
                          <p className="text-lg font-bold text-primary-600">
                            ${calculateTotal(item).toFixed(2)}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="btn btn-ghost text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Resumen */}
          <div className="card p-6 h-fit sticky top-8">
            <h3 className="text-lg font-semibold text-slate-900 mb-6">Resumen de Cotización</h3>

            <div className="space-y-4 pb-6 border-b border-slate-200">
              <div>
                <p className="text-sm text-slate-600 mb-1">Subtotal (Costo Proveedor)</p>
                <p className="text-2xl font-bold text-slate-900">
                  ${calculateSubtotal().toLocaleString('es-ES', { minimumFractionDigits: 2 })}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-600 mb-1">Utilidad Aplicada ({utilityMargin}%)</p>
                <p className="text-2xl font-bold text-green-600">
                  ${calculateUtility().toLocaleString('es-ES', { minimumFractionDigits: 2 })}
                </p>
              </div>
            </div>

            <div className="py-6 border-b border-slate-200">
              <p className="text-sm font-semibold text-slate-600 mb-2 uppercase">Precio Final Comercial</p>
              <p className="text-3xl font-bold text-primary-600">
                ${calculateFinal().toLocaleString('es-ES', { minimumFractionDigits: 2 })}
              </p>
            </div>

            <div className="pt-6 space-y-3">
              <button className="w-full btn btn-primary">
                <Download size={18} />
                Generar PDF
              </button>
              <button className="w-full btn btn-secondary">
                <Send size={18} />
                Enviar al Cliente
              </button>
              <button className="w-full btn btn-ghost">
                Guardar Borrador
              </button>
            </div>
          </div>
        </div>
      ) : (
        // Historial de Cotizaciones
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Cotización</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Cliente</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Monto</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Fecha</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Estado</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody>
                {cotizacionesPendientes.map((cot) => (
                  <tr key={cot.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-sm font-semibold text-slate-900">{cot.id}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{cot.cliente}</p>
                        <p className="text-xs text-slate-500">{cot.contacto}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-semibold text-primary-600">{cot.monto}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-600">{cot.fecha}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`badge ${
                        cot.estado === 'approved' ? 'badge-success' :
                        cot.estado === 'sent' ? 'badge-warning' : 'badge'
                      }`}>
                        {cot.estado === 'pending' ? 'Pendiente' :
                         cot.estado === 'sent' ? 'Enviada' : 'Aprobada'}
                      </span>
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
      )}
    </div>
  )
}

export default CotizacionesSistema
