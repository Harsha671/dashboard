import React from "react";
import { taxes } from "../Data/FakeData";

const Taxes: React.FC = () => {
  return (
   <div className="min-h-screen p-6  dark:bg-gray-900 transition-colors duration-300">
      <div className="grid gap-4">
        {taxes.map((t, idx) => (
          <div
            key={idx}
            className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow flex justify-between">
            <span className="text-gray-700 dark:text-gray-300">
              {t.year} - {t.quarter}
            </span>
            <span className="font-semibold text-gray-900 dark:text-white">
              {t.amount}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Taxes;
