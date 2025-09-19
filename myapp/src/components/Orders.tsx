import React from "react";
import { orders } from "../Data/FakeData";

const Orders: React.FC = () => {
  return (
    <div className="min-h-screen p-6  dark:bg-gray-900 transition-colors duration-300">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((o) => (
          <div
            key={o.id}
            className="p-4 rounded-lg shadow-md hover:shadow-lg transition bg-gray-50 dark:bg-gray-800">
            <h3 className="text-lg font-semibold mb-2 text-black dark:text-white bg-transparent">
              Order #{o.id}
            </h3>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              <span className="font-medium">Customer:</span> {o.customer}
            </p>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              <span className="font-medium">Amount:</span> {o.amount}
            </p>
            <p
              className={`mt-2 text-sm font-bold
                  ${ o.status === "Delivered"
                  ? "text-green-600 dark:text-green-400"
                    : o.status === "Pending"
                    ? "text-yellow-600 dark:text-yellow-400"
                    : o.status === "Cancelled"
                    ? "text-red-600 dark:text-red-400"
                    : "text-blue-600 dark:text-blue-400"
                }`} >
              {o.status}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Orders;
