import React from "react";
import { discounts } from "../Data/FakeData";

const Discounts: React.FC = () => {
  return (
       <div className="min-h-screen p-6  dark:bg-gray-900 transition-colors duration-300">

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {discounts.map((d) => (
          <div
            key={d.id}
            className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
              {d.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {d.details}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Discounts;
