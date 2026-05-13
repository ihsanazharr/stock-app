import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducts, deleteProduct } from '../services/productService'
import { FiEdit2, FiTrash2, FiSearch, FiPlus, FiPackage } from 'react-icons/fi'

function StockBadge({ stock, minStock }) {
  if (stock <= minStock)       return <span className="badge badge-red">{stock}</span>
  if (stock <= minStock * 1.5) return <span className="badge badge-yellow">{stock}</span>
  return <span className="badge badge-green">{stock}</span>
}

export default function ProductsPage() {
  const [products,         setProducts]         = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [search,           setSearch]           = useState('')
  const [loading,          setLoading]          = useState(true)
  const [error,            setError]            = useState(null)
  const [deleteLoading,    setDeleteLoading]    = useState(null)

  useEffect(() => { fetchProducts() }, [])

  useEffect(() => {
    const q = search.toLowerCase()
    setFilteredProducts(
      products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        (p.category && p.category.toLowerCase().includes(q)) ||
        (p.supplier && p.supplier.toLowerCase().includes(q))
      )
    )
  }, [search, products])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const { data, error: err } = await getProducts()
      if (err) throw err
      if (data) setProducts(data)
    } catch (e) { setError(e.message) }
    finally     { setLoading(false) }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus produk ini?')) return
    try {
      setDeleteLoading(id)
      const { error: err } = await deleteProduct(id)
      if (err) throw err
      setProducts(products.filter(p => p.id !== id))
    } catch (e) { alert('Gagal menghapus: ' + e.message) }
    finally     { setDeleteLoading(null) }
  }

  if (loading) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '320px', gap: '14px' }}>
      <div style={{ width: '36px', height: '36px', border: '3px solid var(--accent-light)', borderTopColor: 'var(--accent)', borderRadius: '50%' }} className="animate-spin" />
      <p style={{ color: 'var(--text)', fontSize: '14px' }}>Memuat produk...</p>
    </div>
  )

  if (error) return (
    <div className="card" style={{ background: 'var(--red-bg)', borderColor: 'var(--red-border)' }}>
      <p style={{ color: 'var(--red)', fontWeight: 600 }}>⚠️ {error}</p>
    </div>
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <p className="section-label" style={{ marginBottom: '6px' }}>Inventaris</p>
          <h1 style={{ fontSize: '26px', fontWeight: 700, letterSpacing: '-0.4px' }}>Manajemen Produk</h1>
          <p style={{ color: 'var(--text)', fontSize: '13px', marginTop: '4px' }}>
            {products.length} produk terdaftar
          </p>
        </div>
        <Link to="/add" className="btn btn-primary" style={{ textDecoration: 'none' }}>
          <FiPlus size={15} /> Tambah Produk
        </Link>
      </div>

      {/* Search */}
      <div className="search-wrap">
        <FiSearch size={16} color="var(--text)" />
        <input
          type="text"
          placeholder="Cari nama, kategori, atau supplier..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text)', padding: '0', lineHeight: 1 }}
          >✕</button>
        )}
      </div>

      {/* Desktop table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }} id="desktop-table">
        {filteredProducts.length > 0 ? (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ background: 'var(--bg)' }}>
                  {['Nama Produk', 'Kategori', 'Stok', 'Min', 'Harga (Rp)', 'Supplier', ''].map((h, i) => (
                    <th key={i} style={{
                      padding: '12px 18px',
                      textAlign: i === 6 ? 'center' : 'left',
                      fontWeight: 600,
                      fontSize: '11px',
                      letterSpacing: '0.5px',
                      textTransform: 'uppercase',
                      color: 'var(--text)',
                      borderBottom: '1px solid var(--border)',
                      whiteSpace: 'nowrap',
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map(p => (
                  <tr key={p.id} className="table-row-hover" style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '13px 18px', fontWeight: 600, color: 'var(--text-h)' }}>{p.name}</td>
                    <td style={{ padding: '13px 18px', color: 'var(--text)' }}>
                      {p.category ? <span className="badge badge-purple">{p.category}</span> : '—'}
                    </td>
                    <td style={{ padding: '13px 18px' }}><StockBadge stock={p.stock} minStock={p.min_stock} /></td>
                    <td style={{ padding: '13px 18px', color: 'var(--text)' }}>{p.min_stock}</td>
                    <td style={{ padding: '13px 18px', color: 'var(--text-h)', fontWeight: 500 }}>
                      {p.price ? p.price.toLocaleString('id-ID') : '0'}
                    </td>
                    <td style={{ padding: '13px 18px', color: 'var(--text)' }}>{p.supplier || '—'}</td>
                    <td style={{ padding: '13px 18px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                        <Link
                          to={`/edit/${p.id}`}
                          className="btn btn-edit"
                          style={{ padding: '6px 10px', fontSize: '12px', textDecoration: 'none' }}
                          title="Edit"
                        >
                          <FiEdit2 size={13} />
                        </Link>
                        <button
                          onClick={() => handleDelete(p.id)}
                          disabled={deleteLoading === p.id}
                          className="btn btn-danger"
                          style={{ padding: '6px 10px', fontSize: '12px' }}
                          title="Hapus"
                        >
                          {deleteLoading === p.id
                            ? <div className="animate-spin" style={{ width: '13px', height: '13px', border: '2px solid var(--red-border)', borderTopColor: 'var(--red)', borderRadius: '50%' }} />
                            : <FiTrash2 size={13} />
                          }
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '56px 20px' }}>
            <FiPackage size={36} color="var(--border-md)" style={{ marginBottom: '12px' }} />
            <p style={{ fontWeight: 600, color: 'var(--text-h)', fontSize: '15px' }}>Tidak ada produk</p>
            <p style={{ color: 'var(--text)', fontSize: '13px', marginTop: '4px', marginBottom: '20px' }}>
              {search ? 'Coba kata kunci lain' : 'Mulai tambah produk pertama Anda'}
            </p>
            {!search && (
              <Link to="/add" className="btn btn-primary" style={{ textDecoration: 'none' }}>
                <FiPlus size={14} /> Tambah Produk
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Mobile cards */}
      <div id="mobile-cards" style={{ display: 'none', flexDirection: 'column', gap: '10px' }}>
        {filteredProducts.map(p => (
          <div key={p.id} className="card" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '10px' }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontWeight: 700, color: 'var(--text-h)', fontSize: '14px', marginBottom: '2px' }}>{p.name}</p>
                {p.category && <span className="badge badge-purple" style={{ fontSize: '10px' }}>{p.category}</span>}
              </div>
              <StockBadge stock={p.stock} minStock={p.min_stock} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '12px' }}>
              {[
                ['Min Stok', p.min_stock],
                ['Harga', `Rp ${p.price ? p.price.toLocaleString('id-ID') : '0'}`],
                p.supplier && ['Supplier', p.supplier],
              ].filter(Boolean).map(([label, val]) => (
                <div key={label}>
                  <p className="section-label" style={{ marginBottom: '2px' }}>{label}</p>
                  <p style={{ fontWeight: 600, color: 'var(--text-h)', fontSize: '13px' }}>{val}</p>
                </div>
              ))}
            </div>

            <hr className="divider" style={{ marginBottom: '10px' }} />
            <div style={{ display: 'flex', gap: '8px' }}>
              <Link to={`/edit/${p.id}`} className="btn btn-edit" style={{ flex: 1, justifyContent: 'center', textDecoration: 'none', fontSize: '12px' }}>
                <FiEdit2 size={13} /> Edit
              </Link>
              <button
                onClick={() => handleDelete(p.id)}
                disabled={deleteLoading === p.id}
                className="btn btn-danger"
                style={{ flex: 1, justifyContent: 'center', fontSize: '12px' }}
              >
                {deleteLoading === p.id ? '...' : <><FiTrash2 size={13} /> Hapus</>}
              </button>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 767px) {
          #desktop-table { display: none !important; }
          #mobile-cards  { display: flex !important; }
        }
      `}</style>
    </div>
  )
}