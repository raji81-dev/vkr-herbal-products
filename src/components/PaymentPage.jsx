import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PaymentPage() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("");

  useEffect(() => {
    // Load data from localStorage
    const storedAmount = JSON.parse(localStorage.getItem("paymentAmount"));
    const storedMethod = localStorage.getItem("paymentMethod");

    if (!storedAmount || !storedMethod) {
      alert("No payment information found. Please go back to checkout.");
      navigate("/checkout");
      return;
    }

    setAmount(storedAmount);
    setPaymentMethod(storedMethod);
  }, [navigate]);

  const handlePayment = () => {
    alert(
      `Payment Successful!\nMethod: ${paymentMethod}\nAmount Paid: ₹${amount}`
    );

    // Clear cart and payment info
    localStorage.removeItem("cart");
    localStorage.removeItem("totalPrice");
    localStorage.removeItem("paymentAmount");
    localStorage.removeItem("paymentMethod");

    navigate("/orderplaced");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center text-green-700">
        Payment Page
      </h1>

      <div className="max-w-2xl mx-auto bg-white p-6 shadow-md rounded-lg mt-6">
        <h2 className="text-xl font-semibold mb-4">Payment Summary</h2>
        <p className="mb-2">Payment Method: <strong>{paymentMethod}</strong></p>
        <p className="mb-4">Amount to Pay: <strong>₹{amount}</strong></p>

        {paymentMethod !== "COD" && (
          <button
            onClick={handlePayment}
            className="w-full bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          >
            Pay Now
          </button>
        )}

        {paymentMethod === "COD" && (
          <p className="text-red-500">COD selected. Go back to checkout to confirm order.</p>
        )}
      </div>
    </div>
  );
}
