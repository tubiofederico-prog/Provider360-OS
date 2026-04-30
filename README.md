# Provider360 OS

Plataforma SaaS B2B ultra moderna para gestión integral operativa, financiera y de obras para estudios de arquitectura y construcción.

## 🎯 Características Principales

- **Dashboard Ejecutivo** - KPIs en tiempo real, gráficos de avance y alertas
- **CRM Clientes** - Gestión de clientes y proyectos asociados
- **Sistema de Cotizaciones** - Constructor inteligente de presupuestos parametrizados
- **Obras Activas** - Seguimiento tipo Kanban y detalles de ejecución
- **Cronograma Gantt** - Timeline visual con tareas y subtareas
- **Compras y Logística** - Gestión de proveedores y cronograma de compras
- **Gestión de Adicionales** - Control de cambios y sobrecostos
- **Dashboard Financiero** - Flujo de caja, cuentas por cobrar/pagar, rentabilidad
- **Obras Tercerizadas** - Seguimiento de obras derivadas a terceros
- **Reportes** - Centro de descarga y generación de reportes personalizados
- **Configuración** - Gestión de perfil, seguridad y preferencias

## 🚀 Instalación

```bash
# Clonar el proyecto
cd Provider360-OS

# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo
npm run dev
```

El proyecto estará disponible en `http://localhost:3000`

## 🛠️ Tecnologías

- **React 18** - UI moderna con hooks
- **Tailwind CSS** - Estilos ultra minimalistas
- **Vite** - Build tool rápido
- **Recharts** - Gráficos interactivos
- **Lucide React** - Iconografía premium

## 📁 Estructura del Proyecto

```
src/
├── components/
│   └── Sidebar.jsx          # Navegación lateral
├── pages/
│   ├── DashboardExecutivo.jsx
│   ├── ClientesProyectos.jsx
│   ├── CotizacionesSistema.jsx
│   ├── ObrasActivas.jsx
│   ├── CronogramaGantt.jsx
│   ├── ComprasLogistica.jsx
│   ├── GestionAdicionales.jsx
│   ├── Finanzas.jsx
│   ├── ObrasTercerizadas.jsx
│   ├── Reportes.jsx
│   └── Configuracion.jsx
├── App.jsx                  # Componente principal
├── main.jsx                 # Entrada
└── index.css               # Estilos globales
```

## 🎨 Paleta de Colores

- **Primario**: Violeta/Púrpura (#8b4be9)
- **Fondo**: Blanco (predominante)
- **Acentos**: Grises suaves
- **UI**: Bordes redondeados premium con sombras suaves

## 📊 Datos Mockup

Todos los datos son realistas y coherentes con una empresa de arquitectura/construcción:
- Proyectos con estados y avances
- Clientes con servicios contratados
- Presupuestos y cotizaciones
- Obras con cronogramas y desviaciones
- Flujo financiero detallado

## 📦 Build para Producción

```bash
npm run build
npm run preview
```

## 🎯 Próximas Mejoras

- [ ] Integración con base de datos real
- [ ] Autenticación y seguridad
- [ ] Exportación de reportes en PDF real
- [ ] Gráficos más interactivos
- [ ] Modo oscuro
- [ ] Responsivo mobile completo
- [ ] Notificaciones en tiempo real

## 📝 Notas

Este es un prototipo front-end navegable sin lógica backend real. Todos los datos son mockups realistas para demostración.

---

**Provider360 OS** - Gestión Empresarial Integral para Arquitectos y Constructores
