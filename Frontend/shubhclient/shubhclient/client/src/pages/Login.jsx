import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // 1. Clean data before sending
      const loginData = { email: email.trim().toLowerCase(), password };

      const res = await axios.post("http://localhost:9999/api/auth/login", loginData);

      const { token, role } = res.data; // Assuming your backend sends role back

      if (token) {
        // 2. Store essential info
        localStorage.setItem("token", token);
        localStorage.setItem("role", role);

        // 3. Role-Based Navigation
        switch (role) {
          case "HOMEMAKER":
            navigate("/kitchen");
            break;
          case "DELIVERY":
            navigate("/delivery");
            break;
          case "ADMIN":
            navigate("/admin-panel");
            break;
          default:
            navigate("/meals"); // Standard for CUSTOMER
        }
      } else {
        setError("Invalid response from server");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login Failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-50 px-4">
      <div className="w-full max-w-sm bg-white rounded-xl shadow-lg p-7 animate-fade">
        <h2 className="text-2xl font-bold text-center text-gray-800">Welcome Back</h2>
        <p className="text-center text-gray-500 text-sm mb-5">Login to your TiffinWala account 👋</p>

        {error && (
          <div className="bg-red-50 text-red-500 text-xs p-2 rounded mb-3 text-center border border-red-100">
            {error}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="text-sm font-medium text-gray-600">Email</label>
            <input 
              type="email" 
              placeholder="Enter email" 
              className="input-style" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">Password</label>
            <input 
              type="password" 
              placeholder="Enter password" 
              className="input-style" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>

          <button type="submit" disabled={loading} className="btn-primary mt-2">
            {loading ? "Verifying..." : "Login"}
          </button>
        </form>

        <p className="text-center text-gray-500 mt-5 text-sm">
          Don't have an account?{" "}
          <span 
            className="text-orange-500 cursor-pointer hover:underline font-bold" 
            onClick={() => navigate("/signup")}
          >
            Sign up
          </span>
        </p>
      </div>

      <style jsx>{`
        @keyframes fade { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade { animation: fade 0.5s ease-out; }
        .input-style { width: 100%; margin-top: 4px; padding: 10px 12px; border: 1px solid #e5e7eb; border-radius: 8px; outline: none; transition: 0.2s; }
        .input-style:focus { border-color: #fb923c; box-shadow: 0 0 0 2px rgba(251,146,60,0.2); }
        .btn-primary { width: 100%; background: #fb923c; color: white; padding: 10px; border-radius: 8px; font-weight: 600; transition: 0.3s; border: none; cursor: pointer; }
        .btn-primary:hover { background: #f97316; box-shadow: 0 4px 12px rgba(249,115,22,0.3); }
        .btn-primary:disabled { background: #fdba74; cursor: not-allowed; }
      `}</style>
    </div>
  );
}

export default Login;