import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Add from "./pages/Add";
import List from "./pages/List";
import Categories from "./pages/Categories";
import Orders from "./pages/Orders";
import Customers from "./pages/Customers";
import Coupons from "./pages/Coupons";
import Reviews from "./pages/Reviews";
import Analytics from "./pages/Analytics";
import Login from "./components/Login";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Bulletproof backend URL resolution: never uses localhost on live domains
const resolveBackendUrl = () => {
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    const isLocalhost =
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "::1" ||
      host.startsWith("192.168.") ||
      host.startsWith("10.");

    if (!isLocalhost) {
      if (
        process.env.REACT_APP_BACKEND_URL &&
        !process.env.REACT_APP_BACKEND_URL.includes("localhost")
      ) {
        return process.env.REACT_APP_BACKEND_URL.replace(/\/+$/, "");
      }
      return "https://forever-ecommerce-kl7z.onrender.com";
    }

    if (process.env.REACT_APP_BACKEND_URL) {
      return process.env.REACT_APP_BACKEND_URL.replace(/\/+$/, "");
    }
    return "http://localhost:5000";
  }
  return "https://forever-ecommerce-kl7z.onrender.com";
};

export const backendUrl = resolveBackendUrl();

export const currency = process.env.REACT_APP_CURRENCY || "₹";

const App = () => {
  const [token, setToken] = useState(() => {
    const saved = localStorage.getItem("adminToken");
    if (!saved || saved === "null" || saved === "undefined") {
      return "";
    }
    return saved.replace(/^["']|["']$/g, "").trim();
  });

  useEffect(() => {
    if (token && token !== "null" && token !== "undefined") {
      localStorage.setItem("adminToken", token);
    } else {
      localStorage.removeItem("adminToken");
    }
  }, [token]);

  return (
    <div className="bg-sky-50/30 min-h-screen text-slate-800 flex flex-col justify-between selection:bg-blue-100 selection:text-blue-900">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />

      {token === "" ? (
        <Login setToken={setToken} />
      ) : (
        <div className="flex flex-col min-h-screen w-full overflow-x-hidden">
          {/* Top Navbar */}
          <Navbar setToken={setToken} />

          {/* Main Layout (Responsive Sidebar + Main Content) */}
          <div className="flex flex-1 w-full">
            {/* Sidebar (Desktop vertical / Mobile bottom bar) */}
            <Sidebar />

            {/* Dynamic Main Workspace with safe mobile padding */}
            <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 pb-24 md:pb-8 admin-fade-up">
              <Routes>
                <Route path="/" element={<Dashboard token={token} />} />
                <Route path="/add" element={<Add token={token} />} />
                <Route path="/list" element={<List token={token} />} />
                <Route path="/categories" element={<Categories token={token} />} />
                <Route path="/orders" element={<Orders token={token} />} />
                <Route path="/customers" element={<Customers token={token} />} />
                <Route path="/coupons" element={<Coupons token={token} />} />
                <Route path="/reviews" element={<Reviews token={token} />} />
                <Route path="/analytics" element={<Analytics token={token} />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
