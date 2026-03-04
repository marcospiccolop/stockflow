import { useEffect, useState } from 'react'
import { getMovements, getProducts } from '../services/api'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']

export default function ReportsPage() {
  const [movements, setMovements] = useState([])
  const [products, setProducts] = useState([])

  useEffect(() => {
    getMovements({ limit: 200 }).then(setMovements)
    getProducts().then(setProducts)
  }, [])

  // Movimentações por dia (últimos 7 dias)
  const byDay = (() => {
    const map = {}
    const days = [...Array(7)].map((_, i) => {
      const d = new Date()
      d.setDate(d.getDate() - (6 - i))
      return d.toISOString().split('T')[0]
    })
    days.forEach(d => { map[d] = { day: d.slice(5), entries: 0, exits: 0 } })
    movements.forEach(m => {
      const day = m.created_at.slice(0, 10)
      if (map[day]) {
        if (m.type === 'entry') map[day].entries += m.quantity
        else map[day].exits += m.quantity
      }
    })
    return Object.values(map)
  })()

  // Top 5 produtos por movimentação
  const topProducts = (() => {
    const map = {}
    movements.forEach(m => {
      const name = m.product?.name || `Produto ${m.product_id}`
      map[name] = (map[name] || 0) + m.quantity
    })
    return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, value]) => ({ name, value }))
  })()

  // Distribuição por categoria
  const byCategory = (() => {
    const map = {}
    products.forEach(p => {
      const cat = p.category?.name || 'Sem categoria'
      map[cat] = (map[cat] || 0) + 1
    })
    return Object.entries(map).map(([name, value]) => ({ name, value }))
  })()

  const fmt = (v) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v)
  const totalValue = products.reduce((s, p) => s + p.quantity * p.cost_price, 0)

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Relatórios</h1>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total de SKUs', value: products.length },
          { label: 'Valor total em estoque', value: fmt(totalValue) },
          { label: 'Movimentações registradas', value: movements.length },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl shadow-sm p-5">
            <p className="text-sm text-gray-500">{s.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Movimentações por dia */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Movimentações — Últimos 7 dias</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={byDay}>
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="entries" name="Entradas" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="exits" name="Saídas" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top produtos */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Top 5 Produtos Movimentados</h2>
          {topProducts.length === 0 ? (
            <p className="text-gray-400 text-sm mt-8 text-center">Sem dados ainda</p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={topProducts} layout="vertical">
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={100} />
                <Tooltip />
                <Bar dataKey="value" name="Qtd" fill="#3b82f6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Categoria */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-base font-semibold text-gray-800 mb-4">Produtos por Categoria</h2>
        {byCategory.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-8">Sem dados ainda</p>
        ) : (
          <div className="flex justify-center">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={byCategory} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                  {byCategory.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  )
}
