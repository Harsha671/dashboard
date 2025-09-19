import React from "react";
import { Link } from "react-router-dom";
import {PieChart,Users,Settings,ShoppingCart,Truck,Percent,Book,FileText,Sun,Moon,Menu} from "lucide-react";
import { useTheme } from "./ThemeContext";
import type { SidebarProps } from "../Data/Interfaces";

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const { theme, toggleTheme } = useTheme(); 
  return (
    <div
      className={`fixed top-0 left-0 h-screen z-30 transition-all duration-300
        ${theme === "dark" ? "bg-gray-900 text-white" : "bg-blue-900 text-white"}
        ${isOpen ? "w-64" : "w-16"} overflow-hidden flex flex-col`}>
      <div className="flex items-center justify-between p-4 border-b border-blue-800">
        {isOpen && <span className="text-lg font-bold">My Application</span>}
        <button
          className="text-lg font-bold text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          <Menu size={20} />
        </button>
      </div>
      <ul className="mt-6 flex-1 space-y-4">
        <li>
          <Link
            to="/"
            className="flex items-center px-4 py-2 hover:text-green-400 transition">
            <PieChart className="mr-2" size={18} /> {isOpen && "Dashboard"}
          </Link>
        </li>
        <li>
          <Link
            to="/orders"
            className="flex items-center px-4 py-2 hover:text-green-400 transition">
            <ShoppingCart className="mr-2" size={18} /> {isOpen && "Orders"}
          </Link>
        </li>
        <li>
          <Link
            to="/customers"
            className="flex items-center px-4 py-2 hover:text-green-400 transition">
            <Users className="mr-2" size={18} /> {isOpen && "Customers"}
          </Link>
        </li>
        <li>
          <Link
            to="/marketplace"
            className="flex items-center px-4 py-2 hover:text-green-400 transition">
            <ShoppingCart className="mr-2" size={18} /> {isOpen && "Marketplace"}
          </Link>
        </li>
        <li>
          <Link
            to="/tracking"
            className="flex items-center px-4 py-2 hover:text-green-400 transition">
            <Truck className="mr-2" size={18} /> {isOpen && "Tracking"}
          </Link>
        </li>
        <li>
          <Link
            to="/discounts"
            className="flex items-center px-4 py-2 hover:text-green-400 transition">
            <Percent className="mr-2" size={18} /> {isOpen && "Discounts"}
          </Link>
        </li>
        <li>
          <Link
            to="/ledger"
            className="flex items-center px-4 py-2 hover:text-green-400 transition">
            <Book className="mr-2" size={18} /> {isOpen && "Ledger"}
          </Link>
        </li>
        <li>
          <Link
            to="/taxes"
            className="flex items-center px-4 py-2 hover:text-green-400 transition">
            <FileText className="mr-2" size={18} /> {isOpen && "Taxes"}
          </Link>
        </li>
         <li>
          <Link
            to="/settings"
            className="flex items-center px-4 py-2 hover:text-green-400 transition">
            <Settings className="mr-2" size={18} /> {isOpen && "Settings"}
          </Link>
        </li>
      </ul>
      <button
        onClick={toggleTheme}
        className="flex items-center px-4 py-2 mb-4 hover:text-green-400 transition">
        {theme === "dark" ? (
          <Sun className="mr-2" size={18} />
        ) : (
          <Moon className="mr-2" size={18} />
        )}
        {isOpen && (theme === "dark" ? "Light Mode" : "Dark Mode")}
      </button>
    </div>
  );
};
export default Sidebar;
