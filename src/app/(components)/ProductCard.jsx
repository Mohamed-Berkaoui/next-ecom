import React from 'react'

function ProductCard({product}) {
    localStorage.setItem('product', JSON.stringify(product));
  return (
    <div className='product-box'>
        <img src={product.image} alt="" />
        <h4>{product.title}</h4>
        <p>{product.price} $</p>
        <button>add to cart</button>
    </div>
  )
}

export default ProductCard