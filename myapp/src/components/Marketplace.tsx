import React from "react";
import { products } from "../Data/FakeData";

const Marketplace: React.FC = () => {
  return (
    <div className="p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
              {p.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">Price: {p.price}</p>
            <p className="text-gray-600 dark:text-gray-300">
              Stock: {p.stock}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Marketplace;
