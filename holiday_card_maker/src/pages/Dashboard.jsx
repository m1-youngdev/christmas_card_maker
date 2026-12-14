
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Gift,
  Plus,
  LogOut,
  Sparkles,
  ArrowRight,
  Eye,
  EyeOff,
  Trash2,
  CalendarDays,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";
import templates from "../data/templates";

function Dashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");
  const [showEmail, setShowEmail] = useState(false);

  const [cards, setCards] = useState([]);
  const [loadingCards, setLoadingCards] = useState(true);
  const [cardsError, setCardsError] = useState("");
  const [deletingCard, setDeletingCard] = useState(null);

  // Fetch the user's saved cards
  useEffect(() => {
    const fetchCards = async () => {
      if (!user?.id) return;

      setLoadingCards(true);
      setCardsError("");

      const { data, error } = await supabase
        .from("cards")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Unable to fetch cards:", error);
        setCardsError("Unable to load your saved cards.");
      } else {
        setCards(data || []);
      }

      setLoadingCards(false);
    };

    fetchCards();
  }, [user?.id]);

  // Delete a saved card
  const handleDelete = async (cardId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this card?"
    );

    if (!confirmed) return;

    setDeletingCard(cardId);
    setCardsError("");

    const { error } = await supabase
      .from("cards")
      .delete()
      .eq("id", cardId)
      .eq("user_id", user.id);

    setDeletingCard(null);

    if (error) {
      console.error("Unable to delete card:", error);
      setCardsError("Unable to delete this card. Please try again.");
      return;
    }

    setCards((previousCards) =>
      previousCards.filter((card) => card.id !== cardId)
    );
  };

  // Logout
  const handleLogout = async () => {
    setLoggingOut(true);
    setError("");

    const { error } = await signOut();

    setLoggingOut(false);

    if (error) {
      setError("Unable to log out. Please try again.");
      return;
    }

    navigate("/login");
  };

  const userEmail = user?.email || "";
  const userName = userEmail.split("@")[0];

  return (
    <div className="min-h-screen bg-[#FFFDF8]">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Welcome Section */}
        <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#174B35]">
              Welcome back, {userName}!
            </h1>

            <p className="text-gray-500 mt-2">
              Ready to spread some Christmas joy?
            </p>
          </div>
        </section>

        {error && <p className="text-red-600 text-sm mb-6">{error}</p>}

        {/* Create Card Banner */}
        <section className="bg-[#174B35] rounded-3xl p-8 md:p-12 text-white mb-14 relative overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <div className="flex items-center gap-2 text-[#D6AD55] mb-4">
              <Sparkles size={20} />
              <span className="text-sm font-semibold uppercase tracking-wider">
                Make it personal
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Create a Christmas card they'll never forget.
            </h2>

            <p className="text-white/80 leading-relaxed mb-8">
              Choose a beautiful design, write your heartfelt message, and share
              the joy of Christmas with someone special.
            </p>

            <Link
              to="/templates"
              className="inline-flex items-center gap-2 bg-[#D6AD55] text-[#174B35] px-7 py-3 rounded-full font-bold hover:bg-[#e7c77f] transition"
            >
              <Plus size={20} />
              Create New Card
              <ArrowRight size={18} />
            </Link>
          </div>

          <Gift
            size={180}
            className="absolute -right-8 -bottom-10 text-white/10 rotate-12"
          />
        </section>

        {/* Saved Cards Section */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-[#174B35]">My Cards</h2>
              <p className="text-gray-500 text-sm mt-1">
                Your Christmas creations in one place.
              </p>
            </div>
          </div>

          {loadingCards ? (
            <div className="text-center py-12 text-gray-500">
              Loading your cards...
            </div>
          ) : cardsError ? (
            <div className="text-center py-12 text-red-600">
              {cardsError}
            </div>
          ) : cards.length === 0 ? (
            <div className="bg-white border border-gray-100 rounded-2xl p-10 text-center shadow-sm">
              <div className="w-16 h-16 bg-[#F5F1E8] rounded-full flex items-center justify-center mx-auto mb-5">
                <Gift size={30} className="text-[#174B35]" />
              </div>

              <h3 className="text-xl font-semibold text-[#174B35] mb-2">
                No saved cards yet
              </h3>

              <p className="text-gray-500 text-sm max-w-md mx-auto mb-6">
                You haven't created any cards yet. Start with a beautiful
                template and create something special.
              </p>

              <Link
                to="/templates"
                className="inline-flex items-center gap-2 text-[#A51D2D] font-semibold hover:underline"
              >
                Explore Templates
                <ArrowRight size={18} />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cards.map((card) => {
                const template = templates.find(
                  (item) => item.id === card.template_id
                ) || templates[0];

                return (
                  <div
                    key={card.id}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                  >
                    {/* Mini Card Preview */}
                    <div
                      className="h-48 p-4 flex items-center justify-center"
                      style={{ backgroundColor: template.background }}
                    >
                      <div
                        className="w-full h-full border rounded-lg flex flex-col items-center justify-center text-center p-3 overflow-hidden"
                        style={{ borderColor: template.accent }}
                      >
                        <p
                          className="font-christmas text-3xl mb-2"
                          style={{ color: template.textColor }}
                        >
                          {template.greeting}
                        </p>

                        <p
                          className="text-sm font-semibold"
                          style={{ color: template.textColor }}
                        >
                          Dear {card.recipient || "Someone Special"},
                        </p>

                        <p
                          className="text-xs mt-2 line-clamp-2"
                          style={{ color: template.textColor }}
                        >
                          {card.message || "A Christmas message filled with love."}
                        </p>

                        <p
                          className="font-christmas text-xl mt-2"
                          style={{ color: template.accent }}
                        >
                          With Love, {card.sender || "Your Name"}
                        </p>
                      </div>
                    </div>

                    {/* Card Details */}
                    <div className="p-5">
                      <h3 className="font-bold text-[#174B35] text-lg">
                        To: {card.recipient || "Someone Special"}
                      </h3>

                      <p className="text-gray-500 text-sm mt-2 flex items-center gap-2">
                        <CalendarDays size={15} />
                        {new Date(card.created_at).toLocaleDateString()}
                      </p>

                      <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
                        <Link
                          to={`/editor?template=${card.template_id}&card=${card.id}`}
                          className="text-[#174B35] font-semibold text-sm hover:underline"
                        >
                          Reopen Card
                        </Link>

                        <button
                          onClick={() => handleDelete(card.id)}
                          disabled={deletingCard === card.id}
                          className="text-red-500 hover:text-red-700 transition disabled:opacity-50"
                          title="Delete card"
                        >
                          {deletingCard === card.id ? (
                            "Deleting..."
                          ) : (
                            <Trash2 size={19} />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Account Information */}
        <section className="border-t border-gray-200 pt-8">
          <h2 className="text-lg font-bold text-[#174B35] mb-3">
            Account Information
          </h2>

          <p className="text-sm text-gray-500 mb-2">Email Address</p>

          <div className="flex items-center gap-3">
            <p className="font-medium text-gray-700">
              {showEmail ? userEmail : "••••••••••••••••"}
            </p>

            <button
              type="button"
              onClick={() => setShowEmail(!showEmail)}
              className="text-gray-500 hover:text-[#174B35] transition"
              aria-label={
                showEmail ? "Hide email address" : "Show email address"
              }
              title={showEmail ? "Hide email" : "Show email"}
            >
              {showEmail ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="inline-flex items-center justify-center gap-2 border border-gray-200 px-5 py-3 rounded-full text-gray-600 mt-8 hover:bg-gray-100 transition disabled:opacity-50"
          >
            <LogOut size={18} />
            {loggingOut ? "Logging Out..." : "Logout"}
          </button>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Dashboard;
