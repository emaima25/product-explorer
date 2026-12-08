import { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
function ProductDetails() {
    const { addToCart } = useContext(CartContext);
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`/api/products/${id}`);

        if (!response.ok) {
          throw new Error("Product not found.");
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) return <p className="p-10 text-center">Loading product...</p>;

  if (error) return <p className="p-10 text-center">{error}</p>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <Link to="/" className="text-sm underline">
        ← Back to Products
      </Link>

      <div className="grid md:grid-cols-2 gap-12 mt-8">
        <img
          src={`/images${new URL(product.thumbnail).pathname}`}
          alt={product.title}
          className="w-full h-[450px] object-contain bg-white"
        />

        <div>
          <p className="text-sm uppercase tracking-widest text-gray-500">
            {product.category}
          </p>

          <h1 className="text-3xl font-semibold mt-4">
            {product.title}
          </h1>

          <p className="text-2xl mt-6">${product.price}</p>
          <button
  onClick={() => addToCart(product)}
  className="mt-8 bg-gray-900 text-white px-8 py-3 hover:bg-gray-700 transition"
>
  Add to Cart
</button>
          <p className="text-gray-600 mt-6 leading-7">
            {product.description}
          </p>

          <p className="mt-6">Rating: {product.rating} / 5</p>

          <p className="mt-2">Stock: {product.stock}</p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;