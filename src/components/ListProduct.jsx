
function ListProducts({ name, price, description, type, selected, onSelect }) {
  return (
    <div
      className={`product-card ${selected ? 'selected' : ''}`}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelect()
        }
      }}
    >
      <h2>{name}</h2>
      <p className="product-price">{price.toLocaleString('vi-VN')} VND</p>
      <p>{description}</p>
      <p className="product-type">Loại: {type}</p>
      <span className="select-label">{selected ? 'Đã chọn' : 'Chọn sản phẩm'}</span>
    </div>
  )
}

export default ListProducts
