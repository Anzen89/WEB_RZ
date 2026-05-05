import ProductCard from "../componentes/ProductCard";

const products = [
  { id: 1, name: "Polera Oversize", price: 50 },
  { id: 2, name: "Casaca Denim", price: 120 },
  { id: 3, name: "Vestido Casual", price: 80 },
];

export default function Home({ cart, setCart }) {
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="grid grid-cols-3 gap-4 p-6">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} addToCart={addToCart} />
      ))}
    </div>
  );
}