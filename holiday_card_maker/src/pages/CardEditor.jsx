import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { ArrowLeft, Download } from "lucide-react";
import { toJpeg } from "html-to-image";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CardPreview from "../components/CardPreview";
import templates from "../data/templates";

function CardEditor() {
  const [searchParams] = useSearchParams();

  const templateId = Number(searchParams.get("template")) || 1;

  const template =
    templates.find((item) => item.id === templateId) || templates[0];

  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [sender, setSender] = useState("");

  const handleDownload = async () => {
    const card = document.getElementById("christmas-card");

    if (!card) return;

    try {
      // Wait for custom fonts to finish loading
      await document.fonts.ready;

      // Convert the card into a JPEG image
      const image = await toJpeg(card, {
        quality: 0.95,
        pixelRatio: 2,
      });

      // Create a temporary download link
      const link = document.createElement("a");

      link.download = "My-Christmas-Card.jpg";
      link.href = image;

      // Trigger the download
      link.click();
    } catch (error) {
      console.error("Unable to download card:", error);
      alert("Something went wrong while downloading your card.");
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8]">
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-12">
        <Link
          to="/templates"
          className="inline-flex items-center gap-2 text-[#174B35] font-medium mb-8 hover:text-[#A51D2D]"
        >
          <ArrowLeft size={18} />
          Back to Templates
        </Link>

        <div className="mb-10">
          <p className="text-[#A51D2D] uppercase tracking-widest text-sm font-semibold mb-2">
            Make It Personal
          </p>

          <h1 className="font-christmas text-6xl text-[#174B35]">
            Create Your Christmas Card
          </h1>

          <p className="text-gray-600 mt-3">
            Add your personal touch and make someone's Christmas special.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Personalization Form */}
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
                Your Christmas Message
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

            <button
              onClick={handleDownload}
              className="w-full bg-[#174B35] text-white py-3 rounded-full font-semibold hover:bg-[#103A29] transition"
            >
              <span className="inline-flex items-center justify-center gap-2">
                <Download size={18} />
                Download Card
              </span>
            </button>
          </div>

          {/* Live Preview */}
          <div>
            <h2 className="text-xl font-bold text-[#174B35] text-center mb-6">
              Live Preview
            </h2>

            <CardPreview
              template={template}
              recipient={recipient}
              message={message}
              sender={sender}
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default CardEditor;
