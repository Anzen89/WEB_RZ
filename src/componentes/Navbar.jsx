export default function Navbar({ cartCount }) {
  return (
    <div className="flex justify-between p-4 bg-black text-white">
      <h1 className="text-xl font-bold">UrbanStyle</h1>
      <div>🛒 {cartCount}</div>
    </div>
  );
}