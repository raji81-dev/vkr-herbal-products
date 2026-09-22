import React from "react";
import { useNavigate } from "react-router-dom";

export default function CartPage({ cart, removeFromCart, updateQuantity }) {
  const navigate = useNavigate();
  console.log("Cart items in CartPage:", cart);
  // Calculate total price
  const cartTotal = cart || [];
  const calculateTotal = () => {
    return cart.reduce((total, item) => {
      return total + (Number(item.price || 0) * item.quantity);
    }, 0);
  };

  // Go to checkout
  const goToCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("totalPrice", calculateTotal());

    navigate("/checkout");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Title */}
      <h1 className="text-3xl font-bold text-center text-green-700 mb-8">
        Shopping Cart
      </h1>

      {/* Empty Cart */}
      {cart.length === 0 ? (
        <div className="text-center mt-10">

          <p className="text-gray-500 text-lg">
            Your cart is empty. Add some products!
          </p>

          <button
            onClick={() => navigate("/categories")}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
          >
            Continue Shopping
          </button>

        </div>
      ) : (

        <div className="max-w-5xl mx-auto bg-white p-6 rounded-lg shadow-lg">

          {/* Table */}
          <div className="overflow-x-auto">

            <table className="w-full border-collapse">

              <thead>
                <tr className="bg-green-600 text-white">

                  <th className="p-3 text-left">
                    Product
                  </th>

                  <th className="p-3">
                    Price
                  </th>

                  <th className="p-3">
                    Quantity
                  </th>

                  <th className="p-3">
                    Total
                  </th>

                  <th className="p-3">
                    Actions
                  </th>

                </tr>
              </thead>

              <tbody>

                {cart.map((item, index) => (

                  <tr
                    key={`${item.id}-${index}`}
                    className="border-b text-center"
                  >

                    {/* Product */}
                    <td className="p-3 flex items-center text-left">

                      <img
                        src={item.img || item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg mr-3 object-cover"
                      />

                      <span className="font-semibold">
                        {item.name}
                      </span>

                    </td>

                    {/* Price */}
                    <td className="p-3 font-bold">
                      ₹{item.price}
                    </td>

                    {/* Quantity */}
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

                    {/* Total */}
                    <td className="p-3 font-bold">
                      ₹{(Number(item.price || 0) * item.quantity).toFixed(2)}
                    </td>

                    {/* Remove */}
                    <td className="p-3">

                      <button
                        onClick={() => removeFromCart(index)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Remove
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          {/* Bottom */}
          <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">

            <h2 className="text-2xl font-bold">
              Total: ₹{calculateTotal()}
            </h2>

            <button
              onClick={goToCheckout}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
            >
              Proceed to Checkout
            </button>

          </div>

        </div>
      )}

    </div>
  );
}