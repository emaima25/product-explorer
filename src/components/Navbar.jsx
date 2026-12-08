
import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { totalItems } = useContext(CartContext);

  return (
    <nav className="bg-white border-b border-gray-200 px-8 py-5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Brand Logo */}
        <Link to="/">
          <h1 className="text-2xl font-bold tracking-widest text-gray-900">
            ÉLAN MARKET
          </h1>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-600">
          <Link to="/" className="hover:text-black">Home</Link>
          <a href="#" className="hover:text-black">Women</a>
          <a href="#" className="hover:text-black">Men</a>
          <a href="#" className="hover:text-black">Accessories</a>
        </div>

        {/* Cart */}
        <Link
          to="/cart"
          className="text-sm font-medium text-gray-900 hover:text-gray-500"
        >
          Shopping Bag ({totalItems})
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;
