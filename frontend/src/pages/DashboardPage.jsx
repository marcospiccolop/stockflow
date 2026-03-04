import { useEffect, useState } from 'react'
import { getDashboard, getLowStock } from '../services/api'
import { Package, TrendingUp, TrendingDown, AlertTriangle, DollarSign } from 'lucide-react'

function StatCard({ icon: Icon, label, value, color, sub }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 flex items-center gap-4">
      <div className={`p-3 rounded-full ${color}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        {sub && <p className="text-xs text-gray-400">{sub}</p>}
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const [stats, setStats] = useState(null)
  const [lowStock, setLowStock] = useState([])

  useEffect(() => {
    getDashboard().then(setStats)
    getLowStock().then(setLowStock)
  }, [])

  const fmt = (v) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v)

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <StatCard icon={Package} label="Total de Produtos" value={stats.total_products} color="bg-blue-500" />
          <StatCard icon={DollarSign} label="Valor do Estoque" value={fmt(stats.total_stock_value)} color="bg-green-500" />
          <StatCard icon={AlertTriangle} label="Estoque Baixo" value={stats.low_stock_count} color="bg-amber-500" sub="abaixo do mínimo" />
          <StatCard icon={TrendingUp} label="Entradas Hoje" value={stats.entries_today} color="bg-emerald-500" />
          <StatCard icon={TrendingDown} label="Saídas Hoje" value={stats.exits_today} color="bg-red-500" />
          <StatCard icon={Package} label="Movimentações Hoje" value={stats.movements_today} color="bg-purple-500" />
        </div>
      )}

      {lowStock.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            Produtos com Estoque Baixo
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="pb-2 font-medium">Produto</th>
                  <th className="pb-2 font-medium">SKU</th>
                  <th className="pb-2 font-medium">Atual</th>
                  <th className="pb-2 font-medium">Mínimo</th>
                </tr>
              </thead>
              <tbody>
                {lowStock.map(p => (
                  <tr key={p.id} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="py-2 font-medium text-gray-900">{p.name}</td>
                    <td className="py-2 text-gray-500">{p.sku}</td>
                    <td className="py-2">
                      <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
                        {p.quantity} {p.unit}
                      </span>
                    </td>
                    <td className="py-2 text-gray-500">{p.min_quantity} {p.unit}</td>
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
