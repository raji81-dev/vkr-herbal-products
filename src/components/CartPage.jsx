import React from "react";
import { useNavigate } from "react-router-dom";

export default function CartPage({ cart, updateQuantity, removeFromCart }) {
  const navigate = useNavigate();

  const calculateTotal = () =>
    cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const goToCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    localStorage.setItem("cart", JSON.stringify(cart));  // <-- important
    localStorage.setItem("totalPrice", calculateTotal());
    navigate("/checkout");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center text-green-700">
        Shopping Cart
      </h1>

      {cart.length === 0 ? (
        <div className="text-center mt-10">
          <p className="text-gray-500 text-lg">
            Your cart is empty. Add some products!
          </p>
          <button
            onClick={() => navigate("/categories")}
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-lg">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-green-600 text-white">
                <th className="p-3 text-left">Product</th>
                <th className="p-3">Price</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Total</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id} className="border-b text-center">
                  <td className="p-3 flex items-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-lg mr-3"
                    />
                    <span className="font-semibold">{item.name}</span>
                  </td>

                  <td className="p-3 font-bold">₹{item.price}</td>

                  <td className="p-3">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                      className="px-2 bg-gray-300 rounded-l"
                    >
                      -
                    </button>

                    <span className="px-3">{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                      className="px-2 bg-gray-300 rounded-r"
                    >
                      +
                    </button>
                  </td>

                  <td className="p-3 font-bold">
                    ₹{item.price * item.quantity}
                  </td>

                  <td className="p-3">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-6 flex justify-between items-center">
            <h2 className="text-2xl font-bold">
              Total: ₹{calculateTotal()}
            </h2>

            <button
              onClick={goToCheckout}
              className="bg-green-600 text-white px-6 py-2 rounded-lg"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
