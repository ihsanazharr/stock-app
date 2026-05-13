import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import DashboardPage from './pages/DashboardPage'
import ProductsPage from './pages/ProductsPage'
import AddProductPage from './pages/AddProductPage'
import EditProductPage from './pages/EditProductPage'
import './App.css'

function App() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Navbar />
      <main
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '28px 20px 48px',
        }}
      >
        <Routes>
          <Route path="/"           element={<DashboardPage />} />
          <Route path="/products"   element={<ProductsPage />} />
          <Route path="/add"        element={<AddProductPage />} />
          <Route path="/edit/:id"   element={<EditProductPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
