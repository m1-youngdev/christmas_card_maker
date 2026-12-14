import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Gift,
  Menu,
  X,
  Home,
  LayoutDashboard,
  Images,
  LogOut,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, signOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  // Close the sidebar whenever the route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  const handleLogout = async () => {
    setLogoutError("");

    const { error } = await signOut();

    if (error) {
      setLogoutError("Unable to log out. Please try again.");
      return;
    }

    setIsOpen(false);
    navigate("/");
  };

  const navLinks = [
    {
      name: "Home",
      path: "/",
      icon: Home,
    },
    {
      name: "How It Works",
      path: "/#how-it-works",
      icon: Home,
    },
    {
      name: "Templates",
      path: "/templates",
      icon: Images,
    },
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
      protected: true,
    },
  ];

  return (
    <>
      <nav className="w-full bg-[#FFFDF8] border-b border-gray-100 relative z-40">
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

          {/* Logged-out Navigation */}
          {!user && (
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
          )}

          {/* Logged-in Desktop Navigation */}
          {user && (
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
              <Link to="/" className="hover:text-[#A51D2D] transition">
                Home
              </Link>

              <Link
                to="/#how-it-works"
                className="hover:text-[#A51D2D] transition"
              >
                How It Works
              </Link>

              <Link to="/templates" className="hover:text-[#A51D2D] transition">
                Templates
              </Link>

              <Link to="/dashboard" className="hover:text-[#A51D2D] transition">
                Dashboard
              </Link>
            </div>
          )}

          {/* Logged-in Mobile Hamburger */}
          {user && (
            <button
              onClick={() => setIsOpen(true)}
              aria-label="Open navigation menu"
              className="md:hidden p-2 rounded-lg text-[#174B35] hover:bg-[#F5F1E8] transition"
            >
              <Menu size={28} />
            </button>
          )}
        </div>
      </nav>

      {/* Sidebar Overlay */}
      {user && (
        <>
          <div
            onClick={() => setIsOpen(false)}
            className={`md:hidden fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
              isOpen ? "opacity-100 visible" : "opacity-0 invisible"
            }`}
          />

          {/* Sidebar */}
          <aside
            className={`md-hidden fixed top-0 right-0 h-full w-80 max-w-[85%] bg-[#FFFDF8] z-50 shadow-2xl transition-transform duration-300 ${
              isOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            {/* Sidebar Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="bg-[#174B35] p-2 rounded-lg">
                  <Gift size={20} className="text-white" />
                </div>

                <span className="font-bold text-[#174B35]">
                  Christmas Wishes
                </span>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-lg hover:bg-[#F5F1E8] text-gray-600"
              >
                <X size={23} />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-5">
                Navigation
              </p>

              <div className="space-y-2">
                {navLinks
                  .filter((link) => !link.protected || user)
                  .map((link) => {
                    const Icon = link.icon;

                    return (
                      <Link
                        key={link.name}
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-700 hover:bg-[#F5F1E8] hover:text-[#174B35] transition"
                      >
                        <Icon size={20} />

                        <span className="font-medium text-sm">{link.name}</span>
                      </Link>
                    );
                  })}
              </div>

              {/* Logout */}
              <div className="border-t border-gray-100 mt-8 pt-6">
                {logoutError && (
                  <p className="text-sm text-red-600 mb-3">{logoutError}</p>
                )}

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-[#A51D2D] hover:bg-red-50 transition"
                >
                  <LogOut size={20} />

                  <span className="font-medium text-sm">Log Out</span>
                </button>
              </div>
            </div>
          </aside>
        </>
      )}
    </>
  );
}

export default Navbar;
