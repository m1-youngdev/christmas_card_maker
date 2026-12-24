import { Link } from "react-router-dom";
import { Gift, Heart } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import yaydayyLogo2 from "../assets/yaydayyLogo2.png"

function Footer() {
  return (
    <footer className="bg-[#174B35] text-white mt-15">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2">
              <img src={yaydayyLogo2} alt="Logo" 
              className="w-7/12" 
              />
            </Link>

            <p className="text-white/70 text-sm leading-relaxed mt-4 max-w-xs">
              Create beautiful personalized Christmas cards and make every
              festive moment special.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-3">Quick Links</h3>

            <div className="flex flex-col gap-3 text-sm text-white/70">
              <Link to="/" className="hover:text-[#D6AD55]">
                Home
              </Link>

              <Link to="/templates" className="hover:text-[#D6AD55]">
                Templates
              </Link>

              <Link to="/login" className="hover:text-[#D6AD55]">
                Login
              </Link>

              <Link to="/register" className="hover:text-[#D6AD55]">
                Create Account
              </Link>
            </div>
          </div>

          {/* CTA */}
          <div>
            <h3 className="font-bold mb-4">Spread Some Christmas Joy</h3>

            <p className="text-white/70 text-sm leading-relaxed mb-5">
              Give someone a reason to smile this Christmas. Create a card just
              for them.
            </p>

            <Link
              to="/register"
              className="inline-flex items-center gap-2 bg-[#A51D2D] px-5 py-3 rounded-full text-sm font-semibold mb-5 hover:bg-[#851624] transition"
            >
              Create Your Card
              <Gift size={17} />
            </Link>
          </div>
        </div>

        {/* Social Handles */}
          <div className="flex items-center justify-center gap-4">
            <a
              href="https://x.com/Y0ung_D3v"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D6AD55] transition"
            >
              <FaXTwitter size={30} />
            </a>

            <a
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D6AD55] transition"
            >
              <FaLinkedinIn size={30} />
            </a>
          </div>

        <div className="border-t border-white/20 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-white/60">
          <p>
            © {new Date().getFullYear()} Christmas Wishes. All rights reserved.
          </p>

          <p className="flex items-center gap-1">
            Made with <Heart size={15} className="text-[#D6AD55]" /> for
            Christmas.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
