import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    address: "",   // We use this for the UI
    city: "",
    pincode: "",
    role: "CUSTOMER",
    licenceNo: "",
    kitchenName: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // FIX: Map 'address' to 'location' to satisfy backend requirement
      const dataToSend = {
        ...form,
        location: form.address // This fixes the "location cannot be null" error
      };

      const res = await axios.post("http://localhost:9999/api/auth/register", dataToSend);
      
      alert("Account Created ✅");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Signup Failed. Please check your details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-50 px-4 py-10">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg p-7 animate-fade">
        <h2 className="text-2xl font-bold text-center text-gray-800">Create Account</h2>
        <p className="text-center text-gray-500 text-sm mb-5">Join the TiffinWala community 🚀</p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-2 rounded-lg text-sm mb-4 text-center">
            {error}
          </div>
        )}

        <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
          
          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-gray-500 uppercase ml-1">I want to join as a:</label>
            <select 
              name="role" 
              value={form.role} 
              onChange={handleChange} 
              className="input-style bg-gray-50 font-medium"
            >
              <option value="CUSTOMER">Customer</option>
              <option value="HOMEMAKER">Homemaker (Chef)</option>
              <option value="DELIVERY">Delivery Partner</option>
            </select>
          </div>

          <input name="name" placeholder="Full Name" className="input-style" value={form.name} onChange={handleChange} required />
          <input name="phone" placeholder="Phone Number" className="input-style" value={form.phone} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email address" className="input-style" value={form.email} onChange={handleChange} required />
          <input name="password" type="password" placeholder="Password" className="input-style" value={form.password} onChange={handleChange} required />

          {/* HOMEMAKER FIELDS */}
          {form.role === "HOMEMAKER" && (
            <>
              <div className="md:col-span-2 border-t border-orange-100 mt-2 pt-2">
                <p className="text-xs font-bold text-orange-600 mb-2 uppercase">Kitchen Details</p>
              </div>
              <input name="kitchenName" placeholder="Kitchen Name" className="input-style md:col-span-2" value={form.kitchenName} onChange={handleChange} required />
              <input name="address" placeholder="Kitchen Address" className="input-style md:col-span-2" value={form.address} onChange={handleChange} required />
            </>
          )}

          {/* DELIVERY FIELDS */}
          {form.role === "DELIVERY" && (
            <>
              <div className="md:col-span-2 border-t border-blue-100 mt-2 pt-2">
                <p className="text-xs font-bold text-blue-600 mb-2 uppercase">Licence Verification</p>
              </div>
              <input name="licenceNo" placeholder="Driving Licence Number" className="input-style md:col-span-2" value={form.licenceNo} onChange={handleChange} required />
            </>
          )}

          {/* CUSTOMER FIELDS */}
          {form.role === "CUSTOMER" && (
            <input name="address" placeholder="Home Address" className="input-style md:col-span-2" value={form.address} onChange={handleChange} required />
          )}

          <input name="city" placeholder="City" className="input-style" value={form.city} onChange={handleChange} required />
          <input name="pincode" placeholder="Pincode" className="input-style" value={form.pincode} onChange={handleChange} required />

          <div className="md:col-span-2 mt-6">
            <button type="submit" disabled={loading} className="btn-primary shadow-orange-200">
              {loading ? "Creating Account..." : "Register Now"}
            </button>
          </div>
        </form>

        <p className="text-center text-gray-500 mt-6 text-sm">
          Already have an account?{" "}
          <span className="text-orange-500 cursor-pointer hover:underline font-bold" onClick={() => navigate("/login")}>
            Login here
          </span>
        </p>
      </div>

      <style jsx>{`
        @keyframes fade { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade { animation: fade 0.4s ease-out; }
        .input-style { width: 100%; margin-top: 4px; padding: 12px 14px; border: 1px solid #e5e7eb; border-radius: 10px; outline: none; transition: 0.2s; font-size: 0.95rem; }
        .input-style:focus { border-color: #fb923c; box-shadow: 0 0 0 3px rgba(251,146,60,0.15); }
        .btn-primary { width: 100%; background: #fb923c; color: white; padding: 14px; border-radius: 10px; font-weight: 700; transition: 0.3s; cursor: pointer; border: none; font-size: 1rem; }
        .btn-primary:hover { background: #f97316; box-shadow: 0 6px 20px rgba(249,115,22,0.3); }
        .btn-primary:disabled { background: #fdba74; cursor: not-allowed; }
      `}</style>
    </div>
  );
}

export default Signup;