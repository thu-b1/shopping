import { useState } from 'react'
import ListProducts from './components/ListProduct'
import './App.css'

function App() {
  const products = [
    {
      id: 1,
      name: 'Áo thun',
      price: 150000,
      description: 'Áo thun cotton thoáng mát.',
      type: 'Thời trang',
    },
    {
      id: 2,
      name: 'Tai nghe',
      price: 350000,
      description: 'Tai nghe có chất lượng âm thanh tốt.',
      type: 'Điện tử',
    },
    {
      id: 3,
      name: 'Balo',
      price: 220000,
      description: 'Balo tiện lợi để đựng laptop.',
      type: 'Phụ kiện',
    },
  ]

  const [selectedIds, setSelectedIds] = useState([])

  const toggleProduct = (id) => {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((productId) => productId !== id)
        : [...current, id],
    )
  }

  const total = products
    .filter((product) => selectedIds.includes(product.id))
    .reduce((sum, product) => sum + product.price, 0)

  return (
    <main className="shopping-page">
      <h1>Danh sách sản phẩm</h1>

      <div className="product-list">
        {products.map((product) => (
          <ListProducts
            key={product.id}
            name={product.name}
            price={product.price}
            description={product.description}
            type={product.type}
            selected={selectedIds.includes(product.id)}
            onSelect={() => toggleProduct(product.id)}
          />
        ))}
      </div>

      <button type="button" className="total-button">
        Tổng tiền: {total.toLocaleString('vi-VN')} VND
      </button>
      <h4>28-Bùi Thị Anh Thư</h4>
    </main>
  )
}

export default App
