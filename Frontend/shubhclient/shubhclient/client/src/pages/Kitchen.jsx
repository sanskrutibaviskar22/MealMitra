import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Kitchen = () => {
  const navigate = useNavigate();

  const [kitchenName] = useState("Your Kitchen");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const [meal, setMeal] = useState({
    foodName: "",
    category: "Veg",
    price: "",
    quantity: ""
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role !== "HOMEMAKER") {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleChange = (e) => {
    setMeal({ ...meal, [e.target.name]: e.target.value });
  };

  const handleAddMeal = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      foodName: meal.foodName,
      category: meal.category,
      price: Number(meal.price),
      quantity: Number(meal.quantity)
    };

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:9999/api/homemaker/menu",
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );

      alert("Meal added to daily menu 🍲");

      setShowModal(false);
      setMeal({ foodName: "", category: "Veg", price: "", quantity: "" });
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to add meal. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-orange-50 p-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <header className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm mb-8">
          <div>
            <h1 className="text-2xl font-bold text-orange-800">
              {kitchenName} 🍳
            </h1>
            <p className="text-gray-500 text-sm">Homemaker Dashboard</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setShowModal(true)}
              className="bg-orange-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-600"
            >
              + Add Daily Menu
            </button>

            <button
              onClick={handleLogout}
              className="border border-red-200 text-red-500 px-4 py-2 rounded-lg hover:bg-red-50"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Stat title="Active Orders" value="0" color="orange" />
          <Stat title="Total Earnings" value="₹0" color="green" />
          <Stat title="Menu Items" value="0" color="blue" />
          <Stat title="Rating" value="N/A" color="purple" />
        </div>

        {/* Orders */}
        <div className="bg-white rounded-2xl shadow-sm">
          <div className="p-6 border-b">
            <h2 className="text-lg font-bold">Recent Orders</h2>
          </div>
          <div className="p-12 text-center text-gray-500">
            <div className="text-5xl mb-4">🥗</div>
            No orders yet
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl">

            <div className="p-6 border-b flex justify-between">
              <h2 className="text-xl font-bold">Add to Daily Menu</h2>
              <button onClick={() => setShowModal(false)} className="text-xl">
                &times;
              </button>
            </div>

            <form onSubmit={handleAddMeal} className="p-6 space-y-4">
              <input
                name="foodName"
                value={meal.foodName}
                onChange={handleChange}
                placeholder="Food Name"
                className="w-full p-2 border rounded"
                required
              />

              <select
                name="category"
                value={meal.category}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              >
                <option value="Veg">Veg</option>
                <option value="Non-Veg">Non-Veg</option>
              </select>

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  name="price"
                  value={meal.price}
                  onChange={handleChange}
                  placeholder="Price (₹)"
                  className="p-2 border rounded"
                  required
                />
                <input
                  type="number"
                  name="quantity"
                  value={meal.quantity}
                  onChange={handleChange}
                  placeholder="Quantity"
                  className="p-2 border rounded"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 disabled:bg-orange-300"
              >
                {loading ? "Adding..." : "Add Meal"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

/* Reusable Stat Card */
const Stat = ({ title, value }) => (
  <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-orange-400">
    <p className="text-gray-400 text-xs font-bold uppercase">{title}</p>
    <p className="text-2xl font-bold">{value}</p>
  </div>
);

export default Kitchen;
    