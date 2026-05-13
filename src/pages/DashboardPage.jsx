import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducts } from '../services/productService'
import { FiTrendingUp, FiAlertTriangle, FiDollarSign, FiPackage, FiArrowRight } from 'react-icons/fi'

function StatCard({ icon: Icon, label, value, color, bg, prefix = '' }) {
  return (
    <div className="stat-card animate-slide-in">
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p className="section-label" style={{ marginBottom: '10px' }}>{label}</p>
          <p style={{
            fontSize: '28px',
            fontWeight: 700,
            color: 'var(--text-h)',
            lineHeight: 1,
            letterSpacing: '-0.5px',
            fontFamily: 'var(--font)',
          }}>
            {prefix}{typeof value === 'number' ? value.toLocaleString('id-ID') : value}
          </p>
        </div>
        <div style={{
          width: '44px', height: '44px',
          background: bg,
          borderRadius: '12px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <Icon size={20} color={color} />
        </div>
      </div>
    </div>
  )
}

function StockBadge({ stock, minStock }) {
  if (stock <= minStock)
    return <span className="badge badge-red">{stock}</span>
  if (stock <= minStock * 1.5)
    return <span className="badge badge-yellow">{stock}</span>
  return <span className="badge badge-green">{stock}</span>
}

export default function DashboardPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState(null)

  useEffect(() => { fetchProducts() }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const { data, error: err } = await getProducts()
      if (err) throw err
      if (data) setProducts(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const totalProducts = products.length
  const lowStock      = products.filter(p => p.stock <= p.min_stock).length
  const totalValue    = products.reduce((s, p) => s + (p.price * p.stock || 0), 0)
  const totalStock    = products.reduce((s, p) => s + (p.stock || 0), 0)
  const lowStockItems = products.filter(p => p.stock <= p.min_stock)

  if (loading) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '320px', gap: '14px' }}>
      <div style={{ width: '36px', height: '36px', border: '3px solid var(--accent-light)', borderTopColor: 'var(--accent)', borderRadius: '50%' }} className="animate-spin" />
      <p style={{ color: 'var(--text)', fontSize: '14px' }}>Memuat data...</p>
    </div>
  )

  if (error) return (
    <div className="card" style={{ background: 'var(--red-bg)', borderColor: 'var(--red-border)' }}>
      <p style={{ color: 'var(--red)', fontWeight: 600 }}>⚠️ {error}</p>
    </div>
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* Header */}
      <div>
        <p className="section-label" style={{ marginBottom: '6px' }}>Ringkasan</p>
        <h1 style={{ fontSize: '26px', fontWeight: 700, letterSpacing: '-0.4px' }}>Dashboard</h1>
        <p style={{ color: 'var(--text)', fontSize: '14px', marginTop: '4px' }}>
          Pantau stok dan nilai inventaris Anda
        </p>
      </div>

      {/* Stat grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '14px' }} className="stat-grid">
        <StatCard icon={FiPackage}      label="Total Produk"  value={totalProducts} color="#7c3aed" bg="var(--accent-light)" />
        <StatCard icon={FiTrendingUp}   label="Total Stok"    value={totalStock}    color="#059669" bg="var(--green-bg)" />
        <StatCard icon={FiDollarSign}   label="Nilai Stok"    value={Math.round(totalValue)} prefix="Rp " color="#d97706" bg="var(--yellow-bg)" />
        <StatCard icon={FiAlertTriangle} label="Stok Menipis" value={lowStock}      color="#dc2626" bg="var(--red-bg)" />
      </div>

      {/* Low stock table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <p className="section-label">Peringatan</p>
            <h2 style={{ fontSize: '16px', fontWeight: 700, marginTop: '4px', color: 'var(--text-h)' }}>
              Produk Stok Menipis
              {lowStock > 0 && (
                <span className="badge badge-red" style={{ marginLeft: '10px', verticalAlign: 'middle' }}>{lowStock}</span>
              )}
            </h2>
          </div>
          <Link to="/products" className="btn btn-ghost" style={{ fontSize: '12px', padding: '7px 12px', textDecoration: 'none' }}>
            Lihat Semua <FiArrowRight size={13} />
          </Link>
        </div>

        <hr className="divider" />

        {lowStockItems.length > 0 ? (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ background: 'var(--bg)' }}>
                  {['Nama Produk', 'Kategori', 'Stok', 'Min Stok'].map(h => (
                    <th key={h} style={{
                      padding: '11px 20px', textAlign: 'left',
                      fontWeight: 600, fontSize: '11px', letterSpacing: '0.5px',
                      textTransform: 'uppercase', color: 'var(--text)',
                      borderBottom: '1px solid var(--border)',
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {lowStockItems.map(p => (
                  <tr key={p.id} className="table-row-hover" style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '13px 20px', fontWeight: 600, color: 'var(--text-h)' }}>{p.name}</td>
                    <td style={{ padding: '13px 20px', color: 'var(--text)' }}>{p.category || '—'}</td>
                    <td style={{ padding: '13px 20px' }}><StockBadge stock={p.stock} minStock={p.min_stock} /></td>
                    <td style={{ padding: '13px 20px', color: 'var(--text)' }}>{p.min_stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <div style={{ fontSize: '36px', marginBottom: '10px' }}>✅</div>
            <p style={{ fontWeight: 600, color: 'var(--text-h)', fontSize: '14px' }}>Semua stok aman</p>
            <p style={{ color: 'var(--text)', fontSize: '13px', marginTop: '4px' }}>Tidak ada produk dengan stok menipis</p>
          </div>
        )}
      </div>

      <style>{`
        @media (min-width: 640px) { .stat-grid { grid-template-columns: repeat(4, 1fr) !important; } }
      `}</style>
    </div>
  )
}