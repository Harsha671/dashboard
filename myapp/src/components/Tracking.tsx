import React from "react";
import { shipments } from "../Data/FakeData";

const Tracking: React.FC = () => {
   return (
    <div className="min-h-screen p-6  dark:bg-gray-900 transition-colors duration-300">
      <div className="space-y-4">
        {shipments.map((s) => (
          <div
            key={s.id}
            className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow flex justify-between">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white">
                Order #{s.orderId}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                ETA: {s.eta}
              </p>
            </div>
            <span className="px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-700 dark:bg-blue-700 dark:text-blue-100">
              {s.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Tracking;
