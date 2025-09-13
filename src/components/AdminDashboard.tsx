"use client"

import type React from "react"
import { useState } from "react"
import {
  X,
  Users,
  Package,
  ShoppingCart,
  BarChart3,
  Settings,
  Search,
  Filter,
  TrendingUp,
  DollarSign,
  Eye,
  Edit,
  Trash2,
} from "lucide-react"
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { products, categories } from "../data/products" // Importamos datos de products.tsx

interface AdminDashboardProps {
  onClose: () => void
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState("overview")

  const stats = {
    totalUsers: 1247,
    totalProducts: products.length, // Usamos la longitud de products
    totalOrders: 342,
    revenue: 45670,
    monthlyGrowth: 12.5,
    conversionRate: 3.2,
  }

  const salesData = [
    { month: "Ene", ventas: 4000, pedidos: 45 },
    { month: "Feb", ventas: 3000, pedidos: 38 },
    { month: "Mar", ventas: 5000, pedidos: 62 },
    { month: "Abr", ventas: 4500, pedidos: 55 },
    { month: "May", ventas: 6000, pedidos: 71 },
    { month: "Jun", ventas: 5500, pedidos: 68 },
  ]

  // Generamos datos de categorías basados en products.tsx
  const categoryData = categories.map((cat, index) => ({
    name: cat.name,
    value: products.filter((p) => p.category === cat.id).length,
    color: `hsl(var(--chart-${(index % 5) + 1}))`, // Mantenemos colores dinámicos para gráficos
  }))

  const recentOrders = [
    {
      id: "001",
      customer: "Juan Pérez",
      email: "juan@email.com",
      product: products[0]?.name || "Auriculares Gaming Pro",
      amount: products[0]?.price || 299,
      status: "Completado",
      date: "2024-01-15",
    },
    {
      id: "002",
      customer: "María García",
      email: "maria@email.com",
      product: products[1]?.name || "Teclado RGB Mecánico",
      amount: products[1]?.price || 159,
      status: "Pendiente",
      date: "2024-01-14",
    },
    {
      id: "003",
      customer: "Carlos López",
      email: "carlos@email.com",
      product: products[2]?.name || 'Monitor 4K 27"',
      amount: products[2]?.price || 899,
      status: "Enviado",
      date: "2024-01-14",
    },
    {
      id: "004",
      customer: "Ana Martín",
      email: "ana@email.com",
      product: products[3]?.name || "Funda Premium iPhone",
      amount: products[3]?.price || 49,
      status: "Completado",
      date: "2024-01-13",
    },
    {
      id: "005",
      customer: "Luis Rodríguez",
      email: "luis@email.com",
      product: products[4]?.name || "Cargador Inalámbrico",
      amount: products[4]?.price || 79,
      status: "Procesando",
      date: "2024-01-13",
    },
    {
      id: "006",
      customer: "Carmen Jiménez",
      email: "carmen@email.com",
      product: products[5]?.name || "Altavoces Bluetooth",
      amount: products[5]?.price || 189,
      status: "Completado",
      date: "2024-01-12",
    },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Administrativo</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Gestiona tu negocio desde un solo lugar</p>
        </div>
        <button
          onClick={onClose}
          className="p-2 text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex min-h-[calc(100vh-100px)]">
        {/* Sidebar */}
        <div className="w-64 bg-gray-900 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
          <nav className="p-4 space-y-2">
            <button
              onClick={() => setActiveTab("overview")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                activeTab === "overview"
                  ? "bg-red-500 text-white"
                  : "text-white dark:text-gray-200 hover:bg-red-500/50 hover:text-white"
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              Resumen General
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                activeTab === "orders"
                  ? "bg-red-500 text-white"
                  : "text-white dark:text-gray-200 hover:bg-red-500/50 hover:text-white"
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              Pedidos
            </button>
            <button
              onClick={() => setActiveTab("products")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                activeTab === "products"
                  ? "bg-red-500 text-white"
                  : "text-white dark:text-gray-200 hover:bg-red-500/50 hover:text-white"
              }`}
            >
              <Package className="w-5 h-5" />
              Productos
            </button>
            <button
              onClick={() => setActiveTab("users")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                activeTab === "users"
                  ? "bg-red-500 text-white"
                  : "text-white dark:text-gray-200 hover:bg-red-500/50 hover:text-white"
              }`}
            >
              <Users className="w-5 h-5" />
              Usuarios
            </button>
            <button
              onClick={() => setActiveTab("settings")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                activeTab === "settings"
                  ? "bg-red-500 text-white"
                  : "text-white dark:text-gray-200 hover:bg-red-500/50 hover:text-white"
              }`}
            >
              <Settings className="w-5 h-5" />
              Configuración
            </button>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto bg-white dark:bg-gray-900">
          <div className="p-6">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Resumen General</h3>
                  <p className="text-gray-500 dark:text-gray-400">Vista general de tu negocio</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Total Usuarios</p>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.totalUsers.toLocaleString()}</p>
                        <p className="text-xs text-red-500 dark:text-red-400 flex items-center gap-1 mt-1">
                          <TrendingUp className="w-3 h-3" />+{stats.monthlyGrowth}% este mes
                        </p>
                      </div>
                      <div className="p-3 bg-red-500/10 dark:bg-red-400/10 rounded-full">
                        <Users className="w-6 h-6 text-red-500 dark:text-red-400" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Total Productos</p>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.totalProducts}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">En inventario</p>
                      </div>
                      <div className="p-3 bg-red-500/10 dark:bg-red-400/10 rounded-full">
                        <Package className="w-6 h-6 text-red-500 dark:text-red-400" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Total Pedidos</p>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.totalOrders}</p>
                        <p className="text-xs text-red-500 dark:text-red-400 flex items-center gap-1 mt-1">
                          <TrendingUp className="w-3 h-3" />
                          {stats.conversionRate}% conversión
                        </p>
                      </div>
                      <div className="p-3 bg-red-500/10 dark:bg-red-400/10 rounded-full">
                        <ShoppingCart className="w-6 h-6 text-red-500 dark:text-red-400" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Ingresos</p>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white">S/ {stats.revenue.toLocaleString()}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Este mes</p>
                      </div>
                      <div className="p-3 bg-red-500/10 dark:bg-red-400/10 rounded-full">
                        <DollarSign className="w-6 h-6 text-red-500 dark:text-red-400" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Sales Chart */}
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div className="mb-4">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Ventas Mensuales</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Evolución de ventas en los últimos 6 meses</p>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={salesData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                        <YAxis stroke="hsl(var(--muted-foreground))" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="ventas"
                          stroke="hsl(var(--primary))"
                          fill="hsl(var(--primary))"
                          fillOpacity={0.1}
                          strokeWidth={2}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Category Distribution */}
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div className="mb-4">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Distribución por Categoría</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Ventas por categoría de producto</p>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={categoryData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={120}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {categoryData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Recent Orders Preview */}
                <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                  <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Pedidos Recientes</h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Últimas transacciones de clientes</p>
                      </div>
                      <button
                        onClick={() => setActiveTab("orders")}
                        className="text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-500 text-sm font-medium"
                      >
                        Ver todos
                      </button>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-100 dark:bg-gray-700">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Cliente
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Producto
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Monto
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Estado
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {recentOrders.slice(0, 4).map((order) => (
                          <tr key={order.id} className="hover:bg-gray-100 dark:hover:bg-gray-700">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div>
                                <div className="text-sm font-medium text-gray-900 dark:text-white">{order.customer}</div>
                                <div className="text-sm text-gray-500 dark:text-gray-400">{order.email}</div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{order.product}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                              S/ {order.amount}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                  order.status === "Completado"
                                    ? "bg-red-500/10 text-red-500 dark:bg-red-400/10 dark:text-red-400"
                                    : order.status === "Pendiente"
                                      ? "bg-yellow-500/10 text-yellow-500 dark:bg-yellow-400/10 dark:text-yellow-400"
                                      : order.status === "Enviado"
                                        ? "bg-green-500/10 text-green-500 dark:bg-green-400/10 dark:text-green-400"
                                        : "bg-blue-500/10 text-blue-500 dark:bg-blue-400/10 dark:text-blue-400"
                                }`}
                              >
                                {order.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "orders" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Gestión de Pedidos</h3>
                    <p className="text-gray-500 dark:text-gray-400">Administra todas las compras de tus clientes</p>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                  <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 w-5 h-5" />
                        <input
                          type="text"
                          placeholder="Buscar pedidos por cliente, producto o ID..."
                          className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        />
                      </div>
                      <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-900 dark:text-white">
                        <Filter className="w-4 h-4" />
                        Filtros
                      </button>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-100 dark:bg-gray-700">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            ID Pedido
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Cliente
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Producto
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Fecha
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Monto
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Estado
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Acciones
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {recentOrders.map((order) => (
                          <tr key={order.id} className="hover:bg-gray-100 dark:hover:bg-gray-700">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                              #{order.id}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div>
                                <div className="text-sm font-medium text-gray-900 dark:text-white">{order.customer}</div>
                                <div className="text-sm text-gray-500 dark:text-gray-400">{order.email}</div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{order.product}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{order.date}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                              S/ {order.amount}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                  order.status === "Completado"
                                    ? "bg-red-500/10 text-red-500 dark:bg-red-400/10 dark:text-red-400"
                                    : order.status === "Pendiente"
                                      ? "bg-yellow-500/10 text-yellow-500 dark:bg-yellow-400/10 dark:text-yellow-400"
                                      : order.status === "Enviado"
                                        ? "bg-green-500/10 text-green-500 dark:bg-green-400/10 dark:text-green-400"
                                        : "bg-blue-500/10 text-blue-500 dark:bg-blue-400/10 dark:text-blue-400"
                                }`}
                              >
                                {order.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <div className="flex items-center gap-2">
                                <button className="text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-500 p-1 rounded">
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button className="text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-500 p-1 rounded">
                                  <Edit className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "products" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Gestión de Productos</h3>
                    <p className="text-gray-500 dark:text-gray-400">Administra tu inventario y catálogo</p>
                  </div>
                  <button className="bg-red-500 hover:bg-red-600 dark:bg-red-400 dark:hover:bg-red-500 text-white px-4 py-2 rounded-lg transition-colors">
                    Agregar Producto
                  </button>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                  <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 w-5 h-5" />
                        <input
                          type="text"
                          placeholder="Buscar productos..."
                          className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        />
                      </div>
                      <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-900 dark:text-white">
                        <Filter className="w-4 h-4" />
                        Filtros
                      </button>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-100 dark:bg-gray-700">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Producto
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Precio
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Stock
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Categoría
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Ventas
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Acciones
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {products.map((product) => (
                          <tr key={product.id} className="hover:bg-gray-100 dark:hover:bg-gray-700">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                              {product.name}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">S/ {product.price}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                              <span className={`${product.stock < 20 ? "text-red-500 dark:text-red-400" : "text-gray-900 dark:text-white"}`}>
                                {product.stock}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                              {categories.find((cat) => cat.id === product.category)?.name || product.category}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{product.sales || 0}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <div className="flex items-center gap-2">
                                <button className="text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-500 p-1 rounded">
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button className="text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-500 p-1 rounded">
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button className="text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-500 p-1 rounded">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {(activeTab === "users" || activeTab === "settings") && (
              <div className="text-center py-12">
                <div className="text-gray-500 dark:text-gray-400 mb-4">
                  <Package className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Sección en Desarrollo</h3>
                <p className="text-gray-500 dark:text-gray-400">Esta funcionalidad estará disponible próximamente.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}