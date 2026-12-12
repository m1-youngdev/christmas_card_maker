
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Gift, ArrowLeft } from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

function Register() {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    const { data, error } = await signUp(email, password);

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    if (data.session) {
      navigate("/dashboard");
    } else {
      setSuccess(
        "Account created! Please check your email to confirm your account."
      );
    }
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

          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-[#174B35] rounded-xl flex items-center justify-center mx-auto mb-4">
              <Gift size={28} className="text-[#D6AD55]" />
            </div>

            <h1 className="font-christmas text-5xl text-[#174B35]">
              Create Your Account
            </h1>

            <p className="text-gray-500 text-sm mt-3">
              Join us and start creating beautiful Christmas cards.
            </p>
          </div>

          <form onSubmit={handleRegister}>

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
                placeholder="Create a password"
                required
                minLength={6}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#174B35]"
              />
            </div>

            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Confirm Password
              </label>

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Enter your password again"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#174B35]"
              />
            </div>

            {error && (
              <p className="text-red-600 text-sm mb-4">
                {error}
              </p>
            )}

            {success && (
              <p className="text-green-700 text-sm mb-4">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#A51D2D] text-white py-3 rounded-full font-semibold hover:bg-[#851624] transition disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#A51D2D] font-semibold hover:underline"
            >
              Login
            </Link>
          </p>

        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Register;
