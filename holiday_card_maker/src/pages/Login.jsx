import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Gift, ArrowLeft } from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    const { error } = await signIn(email, password);

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    const destination = location.state?.from?.pathname || "/dashboard";
    const search = location.state?.from?.search || "";

    navigate(`${destination}${search}`, { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8]">
      <Navbar />

      <section className="max-w-md mx-auto px-6 py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[#174B35] mb-8 hover:text-[#A51D2D]"
        >
          <ArrowLeft size={18} />
          Back Home
        </Link>

        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
          {/* Heading */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-[#174B35] rounded-xl flex items-center justify-center mx-auto mb-4">
              <Gift size={28} className="text-[#D6AD55]" />
            </div>

            <h1 className="font-christmas text-5xl text-[#174B35]">
              Welcome Back
            </h1>

            <p className="text-gray-500 text-sm mt-3">
              Log in to continue creating beautiful Christmas cards.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin}>
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#174B35]"
              />
            </div>

            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#174B35]"
              />
            </div>

            {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#A51D2D] text-white py-3 rounded-full font-semibold hover:bg-[#851624] transition disabled:opacity-60"
            >
              {loading ? "Logging In..." : "Login"}
            </button>
          </form>

          {/* Register Link */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Don't have an account?{" "}
            <Link
              to="/register"
              state={location.state}
              className="text-[#A51D2D] font-semibold hover:underline"
            >
              Create Account
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Login;
