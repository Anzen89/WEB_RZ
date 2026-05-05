import { useState } from "react";
import Navbar from "./componentes/Navbar";
import Home from "./pages/Home";

function App() {
  const [cart, setCart] = useState([]);

  return (
    <>
    <h1 className="text-6xl text-red-500">TAILWIND OK</h1>
      <Navbar cartCount={cart.length} />
      <Home cart={cart} setCart={setCart} />
    </>
  );
}

export default App;
