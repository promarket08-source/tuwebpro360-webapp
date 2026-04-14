'use client';

import { useState, useEffect } from 'react';
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  Activity,
  ShoppingCart,
  FileText,
  Settings,
  Plus,
  Search,
  MoreVertical
} from 'lucide-react';

const mockData = {
  clientes: [
    { id: 1, nombre: 'Carlos Mendoza', email: 'carlos@restaurant.cl', telefono: '+56912345678', negocio: 'Restaurante Café Artesanal', sector: 'restaurantes', estado: 'cliente', fecha: '2024-01-15' },
    { id: 2, nombre: 'María Fernández', email: 'maria@boutique.cl', telefono: '+56923456789', negocio: 'Boutique Chic', sector: 'retail', estado: 'cliente', fecha: '2024-02-20' },
    { id: 3, nombre: 'Andrés Vega', email: 'andres@constructora.cl', telefono: '+56934567890', negocio: 'Constructora Vega', sector: 'construccion', estado: 'prospecto', fecha: '2024-03-10' },
    { id: 4, nombre: 'Pedro Sánchez', email: 'pedro@gym.cl', telefono: '+56945678901', negocio: 'Titan Gym', sector: 'fitness', estado: 'prospecto', fecha: '2024-03-12' },
    { id: 5, nombre: 'Laura Torres', email: 'laura@spa.cl', telefono: '+56956789012', negocio: 'Spa Cielo', sector: 'salud', estado: 'ganado', fecha: '2024-01-25' },
  ],
  ventas: [
    { id: 1, cliente: 'Carlos Mendoza', plantilla: 'Restaurante Gourmet', plan: 'ADAPTAR', precio: 349000, estado: 'entregado', fecha: '2024-01-20' },
    { id: 2, cliente: 'María Fernández', plantilla: 'Boutique Chic', plan: 'REPLICAR', precio: 149000, estado: 'pagado', fecha: '2024-02-25' },
    { id: 3, cliente: 'Laura Torres', plantilla: 'Spa Cielo', plan: 'PERSONALIZAR', precio: 699000, estado: 'entregado', fecha: '2024-02-10' },
    { id: 4, cliente: 'Andrés Vega', plantilla: 'Constructora', plan: 'ADAPTAR', precio: 399000, estado: 'pendiente', fecha: '2024-03-10' },
  ],
  metricas: {
    clientesTotal: 156,
    clientesMes: 12,
    ventasMes: 8,
    ingresosMes: 2450000,
    conversion: 65,
    plantillasVendidas: {
      restaurantes: 45,
      construccion: 38,
      retail: 28,
      fitness: 22,
    }
  }
};

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [data, setData] = useState(mockData);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'clientes', label: 'Clientes', icon: Users },
    { id: 'ventas', label: 'Ventas', icon: ShoppingCart },
    { id: 'plantillas', label: 'Plantillas', icon: FileText },
    { id: 'configuracion', label: 'Configuración', icon: Settings },
  ];

  return (
    <div className='min-h-screen bg-gray-50 flex'>
      <aside className='w-64 bg-white border-r border-gray-200 fixed h-full'>
        <div className='p-6 border-b border-gray-200'>
          <h1 className='text-xl font-bold text-gray-900'>TuWeb<span className='text-amber-600'>Pro</span>360</h1>
          <p className='text-xs text-gray-500'>Panel de Control</p>
        </div>
        <nav className='p-4'>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition ${
                activeTab === tab.id 
                  ? 'bg-amber-50 text-amber-700' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <tab.icon className='w-5 h-5' />
              <span className='font-medium'>{tab.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <main className='ml-64 flex-1 p-8'>
        {activeTab === 'dashboard' && (
          <div>
            <div className='mb-8'>
              <h2 className='text-2xl font-bold text-gray-900'>Dashboard</h2>
              <p className='text-gray-500'>Resumen de tu negocio</p>
            </div>

            <div className='grid grid-cols-4 gap-6 mb-8'>
              <div className='bg-white rounded-xl p-6 shadow-sm'>
                <div className='flex items-center justify-between mb-4'>
                  <span className='text-gray-500 text-sm'>Clientes Totales</span>
                  <Users className='w-5 h-5 text-amber-600' />
                </div>
                <p className='text-3xl font-bold text-gray-900'>{data.metricas.clientesTotal}</p>
                <p className='text-sm text-green-600 mt-2'>+{data.metricas.clientesMes} este mes</p>
              </div>

              <div className='bg-white rounded-xl p-6 shadow-sm'>
                <div className='flex items-center justify-between mb-4'>
                  <span className='text-gray-500 text-sm'>Ventas del Mes</span>
                  <DollarSign className='w-5 h-5 text-amber-600' />
                </div>
                <p className='text-3xl font-bold text-gray-900'>${data.metricas.ventasMes}</p>
                <p className='text-sm text-gray-500 mt-2'>8 transacciones</p>
              </div>

              <div className='bg-white rounded-xl p-6 shadow-sm'>
                <div className='flex items-center justify-between mb-4'>
                  <span className='text-gray-500 text-sm'>Ingresos del Mes</span>
                  <TrendingUp className='w-5 h-5 text-amber-600' />
                </div>
                <p className='text-3xl font-bold text-gray-900'>${data.metricas.ingresosMes.toLocaleString()}</p>
                <p className='text-sm text-green-600 mt-2'>+12% vs mes anterior</p>
              </div>

              <div className='bg-white rounded-xl p-6 shadow-sm'>
                <div className='flex items-center justify-between mb-4'>
                  <span className='text-gray-500 text-sm'>Tasa de Conversión</span>
                  <Activity className='w-5 h-5 text-amber-600' />
                </div>
                <p className='text-3xl font-bold text-gray-900'>{data.metricas.conversion}%</p>
                <p className='text-sm text-gray-500 mt-2'>Promedio industria: 45%</p>
              </div>
            </div>

            <div className='grid grid-cols-2 gap-6'>
              <div className='bg-white rounded-xl p-6 shadow-sm'>
                <h3 className='font-bold text-gray-900 mb-4'>Últimas Ventas</h3>
                <div className='space-y-4'>
                  {data.ventas.slice(0, 4).map((venta) => (
                    <div key={venta.id} className='flex items-center justify-between pb-3 border-b border-gray-100 last:border-0'>
                      <div>
                        <p className='font-medium text-gray-900'>{venta.cliente}</p>
                        <p className='text-sm text-gray-500'>{venta.plantilla}</p>
                      </div>
                      <div className='text-right'>
                        <p className='font-bold text-gray-900'>${venta.precio.toLocaleString()}</p>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          venta.estado === 'entregado' ? 'bg-green-100 text-green-700' :
                          venta.estado === 'pagado' ? 'bg-blue-100 text-blue-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {venta.estado}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className='bg-white rounded-xl p-6 shadow-sm'>
                <h3 className='font-bold text-gray-900 mb-4'>Sectores con Más Demandas</h3>
                <div className='space-y-3'>
                  {Object.entries(data.metricas.plantillasVendidas).map(([sector, count]) => (
                    <div key={sector} className='flex items-center justify-between'>
                      <span className='text-gray-600 capitalize'>{sector}</span>
                      <div className='flex items-center gap-2'>
                        <div className='w-32 h-2 bg-gray-200 rounded-full overflow-hidden'>
                          <div 
                            className='h-full bg-amber-600 rounded-full' 
                            style={{ width: `${(count / 45) * 100}%` }}
                          />
                        </div>
                        <span className='text-sm font-medium text-gray-900'>{count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'clientes' && (
          <div>
            <div className='flex items-center justify-between mb-8'>
              <div>
                <h2 className='text-2xl font-bold text-gray-900'>Clientes</h2>
                <p className='text-gray-500'>Gestión de clientes y prospectos</p>
              </div>
              <button className='bg-amber-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-amber-700'>
                <Plus className='w-5 h-5' />
                Nuevo Cliente
              </button>
            </div>

            <div className='bg-white rounded-xl shadow-sm overflow-hidden'>
              <div className='p-4 border-b border-gray-200'>
                <div className='flex items-center gap-4'>
                  <div className='relative flex-1'>
                    <Search className='w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' />
                    <input 
                      type='text' 
                      placeholder='Buscar clientes...' 
                      className='w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg'
                    />
                  </div>
                </div>
              </div>
              <table className='w-full'>
                <thead className='bg-gray-50'>
                  <tr>
                    <th className='text-left px-6 py-3 text-sm font-medium text-gray-500'>Cliente</th>
                    <th className='text-left px-6 py-3 text-sm font-medium text-gray-500'>Negocio</th>
                    <th className='text-left px-6 py-3 text-sm font-medium text-gray-500'>Sector</th>
                    <th className='text-left px-6 py-3 text-sm font-medium text-gray-500'>Estado</th>
                    <th className='text-left px-6 py-3 text-sm font-medium text-gray-500'>Fecha</th>
                    <th className='text-left px-6 py-3 text-sm font-medium text-gray-500'></th>
                  </tr>
                </thead>
                <tbody className='divide-y divide-gray-200'>
                  {data.clientes.map((cliente) => (
                    <tr key={cliente.id} className='hover:bg-gray-50'>
                      <td className='px-6 py-4'>
                        <div>
                          <p className='font-medium text-gray-900'>{cliente.nombre}</p>
                          <p className='text-sm text-gray-500'>{cliente.email}</p>
                        </div>
                      </td>
                      <td className='px-6 py-4 text-gray-600'>{cliente.negocio}</td>
                      <td className='px-6 py-4'>
                        <span className='capitalize text-gray-600'>{cliente.sector}</span>
                      </td>
                      <td className='px-6 py-4'>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          cliente.estado === 'cliente' ? 'bg-green-100 text-green-700' :
                          cliente.estado === 'prospecto' ? 'bg-blue-100 text-blue-700' :
                          'bg-purple-100 text-purple-700'
                        }`}>
                          {cliente.estado}
                        </span>
                      </td>
                      <td className='px-6 py-4 text-gray-500 text-sm'>{cliente.fecha}</td>
                      <td className='px-6 py-4'>
                        <button className='text-gray-400 hover:text-gray-600'>
                          <MoreVertical className='w-5 h-5' />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'ventas' && (
          <div>
            <div className='flex items-center justify-between mb-8'>
              <div>
                <h2 className='text-2xl font-bold text-gray-900'>Ventas</h2>
                <p className='text-gray-500'>Seguimiento de presupuestos y proyectos</p>
              </div>
              <button className='bg-amber-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-amber-700'>
                <Plus className='w-5 h-5' />
                Nueva Venta
              </button>
            </div>

            <div className='bg-white rounded-xl shadow-sm overflow-hidden'>
              <table className='w-full'>
                <thead className='bg-gray-50'>
                  <tr>
                    <th className='text-left px-6 py-3 text-sm font-medium text-gray-500'>Cliente</th>
                    <th className='text-left px-6 py-3 text-sm font-medium text-gray-500'>Plantilla</th>
                    <th className='text-left px-6 py-3 text-sm font-medium text-gray-500'>Plan</th>
                    <th className='text-left px-6 py-3 text-sm font-medium text-gray-500'>Precio</th>
                    <th className='text-left px-6 py-3 text-sm font-medium text-gray-500'>Estado</th>
                    <th className='text-left px-6 py-3 text-sm font-medium text-gray-500'>Fecha</th>
                  </tr>
                </thead>
                <tbody className='divide-y divide-gray-200'>
                  {data.ventas.map((venta) => (
                    <tr key={venta.id} className='hover:bg-gray-50'>
                      <td className='px-6 py-4 font-medium text-gray-900'>{venta.cliente}</td>
                      <td className='px-6 py-4 text-gray-600'>{venta.plantilla}</td>
                      <td className='px-6 py-4'>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          venta.plan === 'PERSONALIZAR' ? 'bg-purple-100 text-purple-700' :
                          venta.plan === 'ADAPTAR' ? 'bg-amber-100 text-amber-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {venta.plan}
                        </span>
                      </td>
                      <td className='px-6 py-4 font-bold text-gray-900'>${venta.precio.toLocaleString()}</td>
                      <td className='px-6 py-4'>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          venta.estado === 'entregado' ? 'bg-green-100 text-green-700' :
                          venta.estado === 'pagado' ? 'bg-blue-100 text-blue-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {venta.estado}
                        </span>
                      </td>
                      <td className='px-6 py-4 text-gray-500 text-sm'>{venta.fecha}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}