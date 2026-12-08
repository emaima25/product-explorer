
import { useEffect, useState } from "react";
import useDebounce from "../hooks/useDebounce";
import { Link } from "react-router-dom";
function ProductSection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 500);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const categories = [
  ...new Set(products.map((product) => product.category)),
];
  const filteredProducts = products.filter((product) => {
  const matchesSearch = product.title
    .toLowerCase()
    .includes(debouncedSearch.toLowerCase());

  const matchesCategory =
    selectedCategory === "all" ||
    product.category === selectedCategory;

  return matchesSearch && matchesCategory;
});
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/api/products?limit=0", {
  mode: "cors",
});

        if (!response.ok) {
          throw new Error("Failed to fetch products.");
        }

        const data = await response.json();
        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-8 py-16">
      <div className="text-center mb-12">
        <p className="text-xs tracking-[0.3em] text-stone-500 uppercase">
          EXPLORE OUR CATALOGUE
        </p>

        <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mt-3">
          Discover Our Products
        </h2>

        <p className="text-gray-500 mt-4">
          Browse a diverse range of products selected for your everyday needs.
        </p>
        <div className="mt-8 max-w-2xl mx-auto flex flex-col sm:flex-row gap-4">
  <input
    type="text"
    placeholder="Search products..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="flex-1 border border-gray-300 bg-white px-5 py-3 text-sm outline-none focus:border-gray-900"
  />

  <select
    value={selectedCategory}
    onChange={(e) => setSelectedCategory(e.target.value)}
    className="border border-gray-300 bg-white px-5 py-3 text-sm outline-none focus:border-gray-900"
  >
    <option value="all">All Categories</option>

    {categories.map((category) => (
      <option key={category} value={category}>
        {category}
      </option>
    ))}
  </select>
</div>
      </div>

      {loading && (
        <p className="text-center text-gray-500">
          Loading products...
        </p>
      )}

      {error && (
        <p className="text-center text-red-600">
          {error}
        </p>
      )}

      
{!loading && !error && (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
    {filteredProducts.map((product) => (
      <Link
        to={`/product/${product.id}`}
        key={product.id}
        className="group block"
      >
        <div className="h-72 bg-[#EAE3D8] overflow-hidden">
          <img
            src={`/images${new URL(product.thumbnail).pathname}`}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
        </div>

        <div className="mt-4">
          <p className="text-xs uppercase tracking-widest text-stone-500">
            {product.category}
          </p>

          <h3 className="text-lg font-serif text-gray-900 mt-2">
            {product.title}
          </h3>

          <p className="text-sm text-gray-700 mt-2">
            ${product.price}
          </p>
        </div>
      </Link>
    ))}
  </div>
)}

    </section>
  );
}

export default ProductSection;
