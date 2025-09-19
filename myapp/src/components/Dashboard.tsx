import React from "react";
import {BarChart,Bar,XAxis,YAxis,Tooltip,PieChart,Pie,Cell,ResponsiveContainer,} from "recharts";
import {summaryCards} from "../Data/FakeData";
import {barData,pieData,COLORS} from "../Data/FakeData";

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8" >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {summaryCards.map((card, i) => (
          <div key={i} className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-black dark:text-white">{card.title}</h3>
            <p className="text-2xl font-bold text-black dark:text-white">{card.value}</p>
            <span className={ card.change.startsWith("+") ? "text-green-500" : "text-red-500"}>
              {card.change}
            </span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
          <h2 className="mb-4 font-bold text-black dark:text-white">Product Sales</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="#8884d8" />
              <Bar dataKey="margin" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
          <h2 className="mb-4 font-bold text-black dark:text-white">Sales by Category</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" outerRadius={100} label>
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
        <h2 className="mb-4 font-bold text-black dark:text-white">Sales by Country</h2>
        <table className="w-full text-left">
         <thead>
         <tr>
      <th className="text-black dark:text-white">Country</th>
      <th className="text-black dark:text-white">Sales %</th>
     </tr>
  </thead>
  <tbody>
    <tr>
      <td className="text-black dark:text-white">USA</td>
      <td className="text-black dark:text-white">40%</td>
    </tr>
    <tr>
      <td className="text-black dark:text-white">India</td>
      <td className="text-black dark:text-white">30%</td>
    </tr>
    <tr>
      <td className="text-black dark:text-white">UK</td>
      <td className="text-black dark:text-white">20%</td>
    </tr>
    <tr>
      <td className="text-black dark:text-white">Germany</td>
      <td className="text-black dark:text-white">10%</td>
    </tr>
  </tbody>
        </table>
      </div>
    </div>
  );
};
export default Dashboard;
