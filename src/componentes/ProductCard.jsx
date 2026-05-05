export default function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow hover:scale-105 transition">
      <h2 className="font-bold">{product.name}</h2>
      <p>S/ {product.price}</p>
      <button
        className="bg-black text-white px-3 py-1 mt-2 rounded"
        onClick={() => addToCart(product)}
      >
        Agregar
      </button>
    </div>
  );
}