import React from "react";
import { useTheme } from "./ThemeContext"; 

const Settings: React.FC = () => {
  const { theme } = useTheme();
  return (
    <div
      className={`flex items-center justify-center min-h-screen p-4 ${
        theme === "dark" ? "bg-gray-900" : "bg-gray-100"}`}>
      <div
        className={`w-full max-w-md p-6 rounded-lg shadow-md transition-colors duration-300 ${
          theme === "dark" ? "bg-gray-800 text-white" : "bg-white text-black"}`}>
        <h2 className="mb-6 text-2xl font-bold text-center">Settings</h2>
        <form className="space-y-4">
          <div>
            <label className="block mb-1">Update Profile</label>
            <input
              className={`border p-2 w-full rounded focus:outline-none focus:ring-2 transition-colors duration-300 ${
                theme === "dark"
                  ? "bg-gray-700 border-gray-600 text-white placeholder-gray-300 focus:ring-green-500"
                  : "bg-white border-gray-300 text-black placeholder-gray-500 focus:ring-green-500"}`}
              placeholder="Enter new name"/>
          </div>
          <div>
            <label className="block mb-1">Change Password</label>
            <input
              type="password"
              className={`border p-2 w-full rounded focus:outline-none focus:ring-2 transition-colors duration-300 ${
                theme === "dark"
                  ? "bg-gray-700 border-gray-600 text-white placeholder-gray-300 focus:ring-green-500"
                  : "bg-white border-gray-300 text-black placeholder-gray-500 focus:ring-green-500" }`}
              placeholder="Enter new password" />
          </div>
          <button
            className={`w-full px-4 py-2 rounded font-semibold transition-colors duration-300 ${
              theme === "dark"
                ? "bg-green-600 hover:bg-green-500 text-white"
                : "bg-green-500 hover:bg-green-600 text-white" }`}>
            Save
          </button>
        </form>
      </div>
    </div>
  );
};
export default Settings;
