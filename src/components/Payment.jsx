import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthProvider";

const Payment = ({ item, onClose, onSuccess }) => {
  const [authUser] = useAuth();
  const userId = authUser?._id || authUser?.id;

  const [paymentNumber, setPaymentNumber] = useState("");
  const [paymentError, setPaymentError] = useState("");

  const handlePaymentSubmit = async () => {
    const isValid = /^[0-9]{11}$/.test(paymentNumber);

    if (!isValid) {
      setPaymentError("❌ Invalid number. Please enter a valid 11-digit number.");
      return;
    }

    if (!userId) {
      setPaymentError("❌ User not authenticated.");
      return;
    }

    try {
      const res = await axios.post(
        import.meta.env.VITE_API_URL + "/api/payments",
        {
          userId,
          bookId: item._id || item.id,
          paymentNumber,
        }
      );

      if (res.data.success || res.data.alreadyPaid) {
        setPaymentError("");
        onSuccess();
        onClose();
        alert("✅ Payment successful. You can now read the book.");
      }
    } catch (err) {
      console.error(err);
      setPaymentError("❌ Server error. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center">
      <div className="bg-white dark:bg-slate-900 rounded-xl p-8 w-[90%] max-w-lg shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-2xl font-bold text-gray-400 hover:text-red-500"
        >
          &times;
        </button>

        <h2 className="text-2xl font-bold text-center text-pink-600 dark:text-pink-400 mb-6">
          Complete Your Purchase
        </h2>

        <p className="mb-2 text-gray-700 dark:text-gray-300 text-sm">
          Pay ৳{item.price} to <strong>01XXXXXXXXX</strong> via Bkash or Nagad
        </p>

        <input
          type="text"
          value={paymentNumber}
          onChange={(e) => setPaymentNumber(e.target.value)}
          placeholder="Enter your Bkash/Nagad number"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
        />

        {paymentError && (
          <p className="text-red-500 text-sm mt-2">{paymentError}</p>
        )}

        <button
          onClick={handlePaymentSubmit}
          className="w-full mt-4 px-4 py-2 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition"
        >
          Confirm Payment
        </button>
      </div>
    </div>
  );
};

export default Payment;