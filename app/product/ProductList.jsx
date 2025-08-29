import ProductCard from "./ProductCard";

export default function ProductList({ products }) {
  return (
    <div className="grid gap-6 p-4 grid-cols-[repeat(auto-fill,minmax(250px,1fr))]">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
