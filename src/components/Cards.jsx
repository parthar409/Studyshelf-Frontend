import React, { useEffect, useState } from "react";
import axios from "axios";
import Payment from "./Payment";
import { useAuth } from "../context/AuthProvider";

function Cards({ item }) {
  const [authUser] = useAuth();
  const userId = authUser?._id || authUser?.id;

  const [showPayment, setShowPayment] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const [checkingPayment, setCheckingPayment] = useState(true);

  const hasValidLink = item?.link && item.link.trim() !== "";

  useEffect(() => {
    // free book বা user নাই → payment check লাগবে না
    if (!userId || !(item?._id || item?.id) || item.price === 0) {
      setCheckingPayment(false);
      return;
    }

    setCheckingPayment(true);

    axios
      .get(
        import.meta.env.VITE_API_URL +
        `/api/payments/${userId}/${item._id || item.id}`
      )
      .then((res) => setIsPaid(res.data.paid))
      .catch((err) => {
        console.error("❌ Payment check failed:", err);
        setIsPaid(false);
      })
      .finally(() => setCheckingPayment(false));
  }, [userId, item?._id, item?.id, item?.price]);

  return (
    <div className="mt-4 my-3 p-3">
      <div className="card w-[280px] h-[380px] bg-base-100 shadow-xl hover:scale-105 duration-200 dark:bg-slate-900 dark:text-white dark:border">
        <figure className="h-[200px] overflow-hidden">
          <img
            src={item?.image}
            alt={item?.name || "Item"}
            className="w-full h-full"
          />
        </figure>

        <div className="card-body p-4 flex flex-col justify-between">
          <div>
            <h2 className="card-title text-lg mb-2">
              {item?.name}
              <div className="badge badge-secondary ml-2">
                {item?.category}
              </div>
            </h2>
            <p className="text-sm">{item?.title}</p>
          </div>

          <div className="card-actions justify-between items-center mt-4">
            <div className="badge badge-outline text-base">
              {item.price === 0 ? "Free" : `৳${item.price}`}
            </div>

            {checkingPayment ? (
              <div className="text-sm text-gray-500">Checking...</div>
            ) : item.price === 0 || isPaid ? (
              hasValidLink ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer px-4 py-2 rounded-full border hover:bg-pink-500 hover:text-white duration-200"
                >
                  Read Now
                </a>
              ) : (
                <div className="cursor-not-allowed px-4 py-2 rounded-full border text-gray-400 bg-gray-200">
                  Read Now
                </div>
              )
            ) : (
              <button
                onClick={() => setShowPayment(true)}
                className="cursor-pointer px-4 py-2 rounded-full border hover:bg-pink-500 hover:text-white duration-200"
              >
                Buy Now
              </button>
            )}
          </div>
        </div>
      </div>

      {showPayment && (
        <Payment
          item={item}
          onClose={() => setShowPayment(false)}
          onSuccess={() => {
            setIsPaid(true);
            setShowPayment(false);
          }}
        />
      )}
    </div>
  );
}

export default Cards;