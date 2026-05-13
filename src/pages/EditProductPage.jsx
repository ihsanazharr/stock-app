import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getProductById, updateProduct } from '../services/productService'
import ProductForm from '../components/ProductForm'

export default function EditProductPage() {
  const navigate    = useNavigate()
  const { id }      = useParams()
  const [loading,   setLoading]  = useState(true)
  const [saving,    setSaving]   = useState(false)
  const [error,     setError]    = useState(null)
  const [formData,  setFormData] = useState({
    name: '', category: '', stock: 0, min_stock: 0, price: 0, supplier: '',
  })

  useEffect(() => { fetchProduct() }, [id])

  const fetchProduct = async () => {
    try {
      setLoading(true); setError(null)
      const { data, error: err } = await getProductById(id)
      if (err) throw err
      if (data) setFormData({
        name:      data.name      || '',
        category:  data.category  || '',
        stock:     data.stock     || 0,
        min_stock: data.min_stock || 0,
        price:     data.price     || 0,
        supplier:  data.supplier  || '',
      })
    } catch (e) { setError(e.message) }
    finally     { setLoading(false) }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: ['name','category','supplier'].includes(name) ? value : Number(value) || 0,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.name.trim()) { setError('Nama produk tidak boleh kosong'); return }
    try {
      setSaving(true); setError(null)
      const { error: err } = await updateProduct(id, formData)
      if (err) throw err
      navigate('/products')
    } catch (e) { setError(e.message) }
    finally     { setSaving(false) }
  }

  if (loading) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '320px', gap: '14px' }}>
      <div style={{ width: '36px', height: '36px', border: '3px solid var(--accent-light)', borderTopColor: 'var(--accent)', borderRadius: '50%' }} className="animate-spin" />
      <p style={{ color: 'var(--text)', fontSize: '14px' }}>Memuat produk...</p>
    </div>
  )

  return (
    <ProductForm
      title="Edit Produk"
      subtitle="Perbarui Data"
      formData={formData}
      onChange={handleChange}
      onSubmit={handleSubmit}
      loading={saving}
      error={error}
    />
  )
}