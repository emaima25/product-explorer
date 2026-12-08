
import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cartItems, removeFromCart, updateQuantity } =
    useContext(CartContext);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-serif text-gray-900 mb-10">
        Your Shopping Bag
      </h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-600 mb-6">
            Your shopping bag is empty.
          </p>
          <Link
            to="/"
            className="bg-gray-900 text-white px-8 py-3 inline-block"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-8">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row gap-6 border-b border-gray-200 pb-8"
              >
                <img
                  src={`/images${new URL(item.thumbnail).pathname}`}
                  alt={item.title}
                  className="w-full sm:w-40 h-40 object-cover bg-[#EAE3D8]"
                />

                <div className="flex-1">
                  <h2 className="text-xl font-serif">{item.title}</h2>

                  <p className="text-gray-600 mt-2">
                    ${item.price}
                  </p>

                  <div className="flex items-center gap-4 mt-5">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      className="border px-3 py-1"
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                      className="border px-3 py-1"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm text-red-600 underline mt-4"
                  >
                    Remove
                  </button>
                </div>

                <p className="font-medium">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <div className="text-right mt-10">
            <h2 className="text-2xl font-serif">
              Total: ${totalPrice.toFixed(2)}
            </h2>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
