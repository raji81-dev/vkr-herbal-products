import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function CheckoutPage() {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const [userDetails, setUserDetails] = useState({
    name: "",
    phone: "",
    address: "",
    pincode: "",
    city: "",
    state: "",
    country: "India",
    landmark: "",
    paymentMethod: "COD", // COD | GPAY | UPI | CARD
  });

  // Load cart and total from localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);

    const totalAmount = storedCart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    setTotal(totalAmount);

    const storedUserDetails = JSON.parse(localStorage.getItem("userDetails"));
    if (storedUserDetails) setUserDetails(storedUserDetails);
  }, []);

  const handleInputChange = (e) => {
    setUserDetails({ ...userDetails, [e.target.name]: e.target.value });
  };

  const placeOrder = () => {
    const { name, phone, address, pincode, city, state, paymentMethod } =
      userDetails;

    if (!name || !phone || !address || !pincode || !city || !state) {
      alert("Please fill all required address details");
      return;
    }

    if (paymentMethod === "COD") {
      alert(`🎉 Order Placed Successfully!  
Name: ${name}  
Payment Method: Cash on Delivery  
Total Amount: ₹${total}`);
      
      localStorage.removeItem("cart");
      localStorage.removeItem("userDetails");
      localStorage.setItem("totalPrice", 0);

      navigate("/orderplaced");
    } else {
      // Redirect to online payment page
      localStorage.setItem("paymentAmount", total);
      localStorage.setItem("paymentMethod", paymentMethod);
      navigate("/payment"); // new page to handle GPAY, UPI, CARD
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center text-green-700">
        Checkout
      </h1>

      <div className="max-w-4xl mx-auto bg-white p-6 shadow-md rounded-lg mt-6">
        {/* Order Summary */}
        <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
        {cart.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          cart.map((item, index) => (
            <div key={index} className="flex justify-between border-b py-2">
              <span>{item.name} × {item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))
        )}
        <div className="text-right font-bold mt-4 text-lg">
          Total: ₹{total}
        </div>

        {/* Billing Details */}
        <h2 className="text-xl font-semibold mt-6 mb-3">Billing Details</h2>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={userDetails.name}
          onChange={handleInputChange}
          className="w-full p-2 mb-3 border rounded"
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={userDetails.phone}
          onChange={handleInputChange}
          className="w-full p-2 mb-3 border rounded"
        />
        <textarea
          name="address"
          placeholder="Full Address"
          value={userDetails.address}
          onChange={handleInputChange}
          className="w-full p-2 mb-3 border rounded"
        />
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={userDetails.pincode}
            onChange={handleInputChange}
            className="p-2 border rounded"
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={userDetails.city}
            onChange={handleInputChange}
            className="p-2 border rounded"
          />
        </div>
        <div className="grid grid-cols-2 gap-4 mt-3">
          <input
            type="text"
            name="state"
            placeholder="State"
            value={userDetails.state}
            onChange={handleInputChange}
            className="p-2 border rounded"
          />
          <input
            type="text"
            name="country"
            value="India"
            readOnly
            className="p-2 border rounded bg-gray-200"
          />
        </div>
        <input
          type="text"
          name="landmark"
          placeholder="Landmark (Optional)"
          value={userDetails.landmark}
          onChange={handleInputChange}
          className="w-full p-2 mt-3 border rounded"
        />

        {/* Payment Options */}
        <h2 className="text-xl font-semibold mt-6 mb-3">Payment Method</h2>
        <div className="space-y-2">
          {["COD", "GPAY", "UPI", "CARD"].map((method) => (
            <label key={method} className="flex items-center gap-2">
              <input
                type="radio"
                name="paymentMethod"
                value={method}
                checked={userDetails.paymentMethod === method}
                onChange={handleInputChange}
              />
              {method === "COD"
                ? "Cash on Delivery"
                : method === "GPAY"
                ? "Google Pay"
                : method === "UPI"
                ? "UPI"
                : "Credit/Debit Card"}
            </label>
          ))}
        </div>

        <button
          onClick={placeOrder}
          className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg w-full hover:bg-green-700"
        >
          {userDetails.paymentMethod === "COD" ? "Place Order" : "Pay Now"}
        </button>
      </div>
    </div>
  );
}
