import { useEffect, useState } from 'react'
import { getProducts, getCategories, createProduct, deleteProduct } from '../services/api'
import { Plus, Search, Trash2, Package } from 'lucide-react'

const EMPTY = { name: '', sku: '', unit: 'un', cost_price: '', sale_price: '', min_quantity: '', category_id: '', description: '' }

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)

  const load = (q) => getProducts({ search: q || undefined }).then(setProducts)

  useEffect(() => { load(); getCategories().then(setCategories) }, [])

  const handleSearch = (e) => { setSearch(e.target.value); load(e.target.value) }

  const handleSubmit = async () => {
    setSaving(true)
    try {
      await createProduct({
        ...form,
        cost_price: Number(form.cost_price),
        sale_price: Number(form.sale_price),
        min_quantity: Number(form.min_quantity),
        category_id: form.category_id ? Number(form.category_id) : null,
      })
      setShowForm(false)
      setForm(EMPTY)
      load()
    } catch (e) {
      alert(e.response?.data?.detail || 'Erro ao salvar')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Excluir produto?')) return
    await deleteProduct(id)
    load()
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Produtos</h1>
        <button onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-medium">
          <Plus className="w-4 h-4" /> Novo Produto
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
        <input value={search} onChange={handleSearch} placeholder="Buscar por nome ou SKU..."
          className="w-full pl-9 pr-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Produto</th>
              <th className="px-4 py-3 font-medium">SKU</th>
              <th className="px-4 py-3 font-medium">Categoria</th>
              <th className="px-4 py-3 font-medium">Estoque</th>
              <th className="px-4 py-3 font-medium">Preço</th>
              <th className="px-4 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400">
                <Package className="w-8 h-8 mx-auto mb-2 opacity-40" />
                Nenhum produto cadastrado
              </td></tr>
            )}
            {products.map(p => (
              <tr key={p.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td className="px-4 py-3 text-gray-500">{p.sku}</td>
                <td className="px-4 py-3 text-gray-500">{p.category?.name || '—'}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${p.quantity <= p.min_quantity ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                    {p.quantity} {p.unit}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-700">
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(p.sale_price)}
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => handleDelete(p.id)} className="text-red-400 hover:text-red-600 p-1">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-lg">
            <h2 className="text-lg font-semibold mb-4">Novo Produto</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { key: 'name', label: 'Nome', col: '2' },
                { key: 'sku', label: 'SKU' },
                { key: 'unit', label: 'Unidade' },
                { key: 'cost_price', label: 'Custo (R$)', type: 'number' },
                { key: 'sale_price', label: 'Venda (R$)', type: 'number' },
                { key: 'min_quantity', label: 'Estoque mínimo', type: 'number' },
              ].map(f => (
                <div key={f.key} className={f.col === '2' ? 'col-span-2' : ''}>
                  <label className="block text-xs text-gray-500 mb-1">{f.label}</label>
                  <input type={f.type || 'text'} value={form[f.key]}
                    onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              ))}
              <div className="col-span-2">
                <label className="block text-xs text-gray-500 mb-1">Categoria</label>
                <select value={form.category_id} onChange={e => setForm(prev => ({ ...prev, category_id: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Sem categoria</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button onClick={() => setShowForm(false)} className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900">Cancelar</button>
              <button onClick={handleSubmit} disabled={saving}
                className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50">
                {saving ? 'Salvando...' : 'Salvar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
