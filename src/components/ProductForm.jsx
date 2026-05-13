import { FiSave, FiArrowLeft, FiAlertCircle } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'

/**
 * Shared form UI for AddProductPage and EditProductPage.
 * Props: title, formData, onChange, onSubmit, loading, error, submitLabel
 */
function Field({ label, required, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-md)', letterSpacing: '0.3px' }}>
        {label} {required && <span style={{ color: 'var(--red)' }}>*</span>}
      </label>
      {children}
    </div>
  )
}

export default function ProductForm({ title, subtitle, formData, onChange, onSubmit, loading, error }) {
  const navigate = useNavigate()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '640px' }}>

      {/* Header */}
      <div>
        <button
          type="button"
          onClick={() => navigate('/products')}
          className="btn btn-ghost"
          style={{ padding: '7px 12px', fontSize: '12px', marginBottom: '16px' }}
        >
          <FiArrowLeft size={14} /> Kembali
        </button>
        <p className="section-label" style={{ marginBottom: '6px' }}>{subtitle}</p>
        <h1 style={{ fontSize: '24px', fontWeight: 700, letterSpacing: '-0.4px' }}>{title}</h1>
      </div>

      {/* Error */}
      {error && (
        <div style={{
          display: 'flex', alignItems: 'flex-start', gap: '10px',
          background: 'var(--red-bg)', border: '1px solid var(--red-border)',
          borderRadius: '10px', padding: '12px 14px',
        }}>
          <FiAlertCircle size={16} color="var(--red)" style={{ flexShrink: 0, marginTop: '1px' }} />
          <p style={{ color: 'var(--red)', fontSize: '13px', fontWeight: 500 }}>{error}</p>
        </div>
      )}

      {/* Form card */}
      <div className="card">
        <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

          <Field label="Nama Produk" required>
            <input
              type="text" name="name"
              value={formData.name}
              onChange={onChange}
              placeholder="cth: Kutek OPI No. 25 Nude Pink"
              className="form-input"
              required autoFocus
            />
          </Field>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }} className="form-grid">
            <Field label="Kategori">
              <input type="text" name="category" value={formData.category} onChange={onChange} placeholder="cth: Kutek, Gel, Nail Art" className="form-input" />
            </Field>
            <Field label="Supplier">
              <input type="text" name="supplier" value={formData.supplier} onChange={onChange} placeholder="cth: Beauty Supply Co." className="form-input" />
            </Field>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }} className="form-grid">
            <Field label="Stok" required>
              <input type="number" name="stock" value={formData.stock} onChange={onChange} placeholder="cth: 24 botol" className="form-input" min="0" required />
            </Field>
            <Field label="Minimum Stok">
              <input type="number" name="min_stock" value={formData.min_stock} onChange={onChange} placeholder="cth: 5" className="form-input" min="0" />
            </Field>
          </div>

          <Field label="Harga (Rp)">
            <input type="number" name="price" value={formData.price} onChange={onChange} placeholder="cth: 85000" className="form-input" min="0" step="1000" />
          </Field>

          <hr className="divider" style={{ margin: '2px 0' }} />

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              onClick={() => navigate('/products')}
              className="btn btn-ghost"
              style={{ flex: 1 }}
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{ flex: 2, justifyContent: 'center' }}
            >
              {loading
                ? <><div className="animate-spin" style={{ width: '14px', height: '14px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%' }} /> Menyimpan...</>
                : <><FiSave size={14} /> Simpan Produk</>
              }
            </button>
          </div>
        </form>
      </div>

      <style>{`
        @media (max-width: 480px) { .form-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  )
}