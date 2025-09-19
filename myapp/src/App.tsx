import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Orders from "./components/Orders";
import Customers from "./components/Customers";
import Settings from "./components/Settings";
import Marketplace from "./components/Marketplace";
import Tracking from "./components/Tracking";
import Discounts from "./components/Discounts";
import Ledger from "./components/Ledger";
import Taxes from "./components/Taxes";
import { ThemeProvider, useTheme } from "./components/ThemeContext";

const AppContent: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const { theme } = useTheme();
  return (
    <div className={`flex min-h-screen ${
        theme === "dark" ? "bg-gray-900 text-white" : "bg-white text-black"
      }`}>
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className={`flex-1 p-6 transition-all duration-300 ${
          theme === "dark" ? "bg-gray-800 text-white" : "bg-gray-100 text-black"
        } ${sidebarOpen ? "ml-64" : "ml-16"}`}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/tracking" element={<Tracking />} />
          <Route path="/discounts" element={<Discounts />} />
          <Route path="/ledger" element={<Ledger />} />
          <Route path="/taxes" element={<Taxes />} />
        </Routes>
      </div>
    </div>
  );
};
const App: React.FC = () => {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  );
};
export default App;
