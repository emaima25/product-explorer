import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductSection from "./components/ProductSection";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
function Home() {
  return (
    <>
      <Hero />
      <ProductSection />
    </>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </div>
  );
}

export default App;