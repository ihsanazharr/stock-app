import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addProduct } from '../services/productService'
import ProductForm from '../components/ProductForm'

export default function AddProductPage() {
  const navigate  = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)
  const [formData, setFormData] = useState({
    name: '', category: '', stock: '', min_stock: '', price: '', supplier: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  // Normalize before submit: convert numeric fields
  const getNormalizedData = () => ({
    ...formData,
    stock:     Number(formData.stock)     || 0,
    min_stock: Number(formData.min_stock) || 0,
    price:     Number(formData.price)     || 0,
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.name.trim()) { setError('Nama produk tidak boleh kosong'); return }
    try {
      setLoading(true); setError(null)
      const { error: err } = await addProduct(getNormalizedData())
      if (err) throw err
      navigate('/products')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ProductForm
      title="Tambah Produk"
      subtitle="Produk Baru"
      formData={formData}
      onChange={handleChange}
      onSubmit={handleSubmit}
      loading={loading}
      error={error}
    />
  )
}