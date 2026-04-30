import { Save, Bell, Lock, Users, Palette } from 'lucide-react'

const Configuracion = () => {
  return (
    <div className="p-8 bg-slate-50">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Configuración</h1>
        <p className="text-slate-500">Administración del sistema y preferencias de usuario</p>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar de Configuración */}
        <div className="card p-4 h-fit">
          <nav className="space-y-2">
            <button className="w-full flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-50 text-primary-700 text-left text-sm font-medium">
              <Users size={18} />
              Perfil
            </button>
            <button className="w-full flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-slate-100 text-left text-sm font-medium text-slate-600">
              <Lock size={18} />
              Seguridad
            </button>
            <button className="w-full flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-slate-100 text-left text-sm font-medium text-slate-600">
              <Bell size={18} />
              Notificaciones
            </button>
            <button className="w-full flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-slate-100 text-left text-sm font-medium text-slate-600">
              <Palette size={18} />
              Apariencia
            </button>
          </nav>
        </div>

        {/* Contenido Principal */}
        <div className="lg:col-span-3 space-y-6">
          {/* Perfil de Usuario */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-6">Información de Perfil</h3>

            <div className="flex items-start gap-6 mb-6 pb-6 border-b border-slate-200">
              <div className="w-24 h-24 rounded-lg bg-slate-200 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl font-bold text-slate-700">AR</span>
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-slate-900">Arq. Rodríguez</h4>
                <p className="text-slate-600">admin@provider360.com</p>
                <button className="mt-3 btn btn-secondary btn-sm">Cambiar Foto</button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">Nombre Completo</label>
                <input type="text" className="input" value="Arquitecto Rodríguez García" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">Email</label>
                <input type="email" className="input" value="admin@provider360.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">Teléfono</label>
                <input type="tel" className="input" value="+34 91 234 5678" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">Cargo</label>
                <input type="text" className="input" value="Gerente de Proyectos" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-900 mb-2">Departamento</label>
                <select className="input">
                  <option>Gerencia Ejecutiva</option>
                  <option>Operaciones</option>
                  <option>Finanzas</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="btn btn-primary">
                <Save size={18} />
                Guardar Cambios
              </button>
              <button className="btn btn-secondary">Cancelar</button>
            </div>
          </div>

          {/* Preferencias de Notificaciones */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-6">Preferencias de Notificaciones</h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                <div>
                  <p className="font-medium text-slate-900">Alertas de Desviaciones</p>
                  <p className="text-xs text-slate-500">Notificaciones sobre desvíos en cronograma</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                <div>
                  <p className="font-medium text-slate-900">Reportes Automáticos</p>
                  <p className="text-xs text-slate-500">Recibir reportes programados por email</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                <div>
                  <p className="font-medium text-slate-900">Cambios de Estado de Obras</p>
                  <p className="text-xs text-slate-500">Notificaciones cuando cambia estado de obras</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                <div>
                  <p className="font-medium text-slate-900">Nuevas Cotizaciones Aprobadas</p>
                  <p className="text-xs text-slate-500">Avisos cuando se aprueban cotizaciones</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>
            </div>

            <div className="mt-4">
              <button className="btn btn-primary">
                <Save size={18} />
                Guardar Preferencias
              </button>
            </div>
          </div>

          {/* Seguridad */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-6">Seguridad y Privacidad</h3>

            <div className="space-y-4">
              <div className="p-4 border border-slate-200 rounded-lg">
                <p className="font-medium text-slate-900 mb-2">Contraseña</p>
                <p className="text-sm text-slate-600 mb-3">Última actualización: 45 días atrás</p>
                <button className="btn btn-secondary btn-sm">Cambiar Contraseña</button>
              </div>

              <div className="p-4 border border-slate-200 rounded-lg">
                <p className="font-medium text-slate-900 mb-2">Autenticación de Dos Factores</p>
                <p className="text-sm text-slate-600 mb-3">Añade una capa extra de seguridad a tu cuenta</p>
                <button className="btn btn-secondary btn-sm">Configurar 2FA</button>
              </div>

              <div className="p-4 border border-slate-200 rounded-lg">
                <p className="font-medium text-slate-900 mb-2">Sesiones Activas</p>
                <p className="text-sm text-slate-600 mb-3">2 sesiones activas</p>
                <button className="btn btn-secondary btn-sm">Cerrar Otras Sesiones</button>
              </div>
            </div>
          </div>

          {/* Gestión del Sistema */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-6">Gestión del Sistema</h3>

            <div className="space-y-3">
              <div className="p-4 border border-slate-200 rounded-lg flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-900">Versión del Sistema</p>
                  <p className="text-sm text-slate-600">Provider360 OS v2.4.1</p>
                </div>
                <button className="btn btn-ghost btn-sm">Actualizar</button>
              </div>

              <div className="p-4 border border-slate-200 rounded-lg flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-900">Almacenamiento</p>
                  <p className="text-sm text-slate-600">1.8 GB / 2 GB (90% utilizado)</p>
                </div>
                <button className="btn btn-ghost btn-sm">Limpiar</button>
              </div>

              <div className="p-4 border border-slate-200 rounded-lg flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-900">Exportar Datos</p>
                  <p className="text-sm text-slate-600">Descargar copia de seguridad completa</p>
                </div>
                <button className="btn btn-secondary btn-sm">Descargar</button>
              </div>
            </div>
          </div>

          {/* Zona de Riesgo */}
          <div className="card p-6 border-red-200 bg-red-50">
            <h3 className="text-lg font-semibold text-red-900 mb-4">Zona de Riesgo</h3>
            <p className="text-sm text-red-800 mb-4">Acciones permanentes que no se pueden deshacer</p>
            <button className="btn bg-red-600 text-white hover:bg-red-700">
              Eliminar Cuenta
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Configuracion
