import { useState, useEffect } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";

import { ArrowLeft, Download, Save, CheckCircle2 } from "lucide-react";

import { toJpeg } from "html-to-image";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CardPreview from "../components/CardPreview";
import templates from "../data/templates";

import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";

function CardEditor() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const { user } = useAuth();

  const templateId = Number(searchParams.get("template")) || 1;
  const cardId = searchParams.get("card");

  const template =
    templates.find((item) => item.id === templateId) || templates[0];
  const occasionName =
    template.occasion === "new-year" ? "New Year" : "Christmas";

  const cardTitle = `${occasionName} Card`;

  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [sender, setSender] = useState("");

  const [loadingCard, setLoadingCard] = useState(Boolean(cardId));
  const [saving, setSaving] = useState(false);

  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState("");

  // Retrieve saved card when reopening it
  useEffect(() => {
    const fetchCard = async () => {
      if (!cardId || !user?.id) return;

      setLoadingCard(true);

      const { data, error } = await supabase
        .from("cards")
        .select("*")
        .eq("id", cardId)
        .eq("user_id", user.id)
        .single();

      if (error) {
        console.error("Unable to retrieve card:", error);
        setSaveError("Unable to load this card. Please try again.");
        setLoadingCard(false);
        return;
      }

      setRecipient(data.recipient);
      setMessage(data.message);
      setSender(data.sender);

      setLoadingCard(false);
    };

    fetchCard();
  }, [cardId, user?.id]);

  // Download Card
  const handleDownload = async () => {
    const card = document.getElementById("christmas-card");

    if (!card) return;

    try {
      await document.fonts.ready;

      const image = await toJpeg(card, {
        quality: 0.95,
        pixelRatio: 2,
      });

      const link = document.createElement("a");

      link.download = `My-${occasionName}-Card.jpg`;
      link.href = image;

      link.click();
    } catch (error) {
      console.error("Unable to download card:", error);
      alert("Something went wrong while downloading your card.");
    }
  };

  // Save a new card or update an existing one
  const handleSave = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    setSaving(true);
    setSaveMessage("");
    setSaveError("");

    let result;

    if (cardId) {
      result = await supabase
        .from("cards")
        .update({
          recipient,
          message,
          sender,
        })
        .eq("id", cardId)
        .eq("user_id", user.id);
    } else {
      result = await supabase.from("cards").insert({
        user_id: user.id,
        template_id: template.id,
        recipient,
        message,
        sender,
      });
    }

    setSaving(false);

    if (result.error) {
      console.error("Unable to save card:", result.error);
      setSaveError("Unable to save your card. Please try again.");
      return;
    }

    setSaveMessage(
      cardId
        ? "Your card has been updated successfully!"
        : "Your card has been saved successfully!",
    );
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8]">
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-12">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-[#174B35] font-medium mb-8 hover:text-[#A51D2D]"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="mb-10">
          <p className="text-[#A51D2D] uppercase tracking-widest text-sm font-semibold mb-2">
            Make It Personal
          </p>

          <h1 className="font-christmas text-6xl text-[#174B35]">
            {cardId ? `Edit Your ${cardTitle}` : `Create Your ${cardTitle}`}
          </h1>

          <p className="text-gray-600 mt-3">
            Add your personal touch and make someone's special day
            memorable.{" "}
          </p>
        </div>

        {loadingCard ? (
          <div className="text-center py-20 text-[#174B35]">
            Loading your saved card...
          </div>
        ) : (
          <>
            {saveError && (
              <p className="text-red-600 text-sm mb-6">{saveError}</p>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-12 items-start min-w-0 w-full">
              {" "}
              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-[#174B35] mb-6">
                  Your Message
                </h2>

                <div className="mb-5">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Recipient's Name
                  </label>

                  <input
                    type="text"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="Who is this card for?"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#174B35]"
                  />
                </div>

                <div className="mb-5">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Your {occasionName} Message{" "}
                  </label>

                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write something heartfelt..."
                    rows="5"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#174B35] resize-none"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Name
                  </label>

                  <input
                    type="text"
                    value={sender}
                    onChange={(e) => setSender(e.target.value)}
                    placeholder="Who is sending this card?"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#174B35]"
                  />
                </div>
              </div>
              {/* Preview and Actions */}
              <div className="w-full min-w-0 flex flex-col items-center">
                {" "}
                <h2 className="text-xl font-bold text-[#174B35] text-center mb-6">
                  Live Preview
                </h2>
                <CardPreview
                  template={template}
                  recipient={recipient}
                  message={message}
                  sender={sender}
                />
                <div className="max-w-md mx-auto mt-8 space-y-3">
                  <button
                    onClick={handleDownload}
                    className="w-full bg-[#174B35] text-white py-3 rounded-full font-semibold hover:bg-[#103A29] transition"
                  >
                    <span className="inline-flex items-center justify-center gap-2">
                      <Download size={18} />
                      Download Card
                    </span>
                  </button>

                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="w-full bg-[#A51D2D] text-white py-3 rounded-full font-semibold hover:bg-[#851624] transition disabled:opacity-60"
                  >
                    <span className="inline-flex items-center justify-center gap-2">
                      {saving ? (
                        "Saving Card..."
                      ) : (
                        <>
                          <Save size={18} />
                          {cardId ? "Update Card" : "Save Card"}
                        </>
                      )}
                    </span>
                  </button>

                  {saveMessage && (
                    <p className="text-green-700 text-sm text-center flex items-center justify-center gap-2">
                      <CheckCircle2 size={17} />
                      {saveMessage}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </section>

      <Footer />
    </div>
  );
}

export default CardEditor;
