import ProductCard from "./ProductCard";

async function ProductList() {
  const res = await fetch("http://localhost:3000/products", {});
  const products = await res.json();

  return (
    <div>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;
