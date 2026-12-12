
import { Link } from "react-router-dom";
import { Gift } from "lucide-react";

function Navbar() {
  return (
    <nav className="w-full bg-[#FFFDF8] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-[#174B35] p-2 rounded-lg">
            <Gift size={22} className="text-white" />
          </div>

          <span className="text-lg font-bold text-[#174B35]">
            Christmas Wishes
          </span>
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#how-it-works" className="hover:text-[#A51D2D]">
            How It Works
          </a>

          <a href="#templates" className="hover:text-[#A51D2D]">
            Templates
          </a>
        </div>

        {/* Authentication */}
        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="hidden sm:block text-sm font-semibold text-[#174B35] hover:text-[#A51D2D]"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-[#A51D2D] text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#851624] transition"
          >
            Get Started
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
