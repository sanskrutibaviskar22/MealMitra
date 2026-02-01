import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Delivery = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Security Check: Redirect if not a delivery partner
    const role = localStorage.getItem("role");
    const token = localStorage.getItem("token");

    if (!token || role !== "DELIVERY") {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-blue-50 p-6">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center bg-white p-5 rounded-xl shadow-sm mb-6">
          <div>
            <h1 className="text-2xl font-bold text-blue-800">Delivery Dashboard</h1>
            <p className="text-gray-500 text-sm">Welcome back, Partner! 🏍️</p>
          </div>
          <button 
            onClick={handleLogout}
            className="bg-red-100 text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-red-200 transition"
          >
            Logout
          </button>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Status Card */}
          <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-blue-500">
            <h3 className="text-gray-400 text-sm font-bold uppercase">Pending Tasks</h3>
            <p className="text-3xl font-bold text-gray-800">0</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-green-500">
            <h3 className="text-gray-400 text-sm font-bold uppercase">Today's Earnings</h3>
            <p className="text-3xl font-bold text-gray-800">₹0</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-orange-500">
            <h3 className="text-gray-400 text-sm font-bold uppercase">Completed</h3>
            <p className="text-3xl font-bold text-gray-800">0</p>
          </div>
        </main>

        <section className="mt-8 bg-white rounded-xl shadow-sm p-10 text-center">
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
               <span className="text-4xl">📦</span>
            </div>
            <h2 className="text-xl font-semibold text-gray-700">No active orders</h2>
            <p className="text-gray-500">New delivery requests will appear here.</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Delivery;