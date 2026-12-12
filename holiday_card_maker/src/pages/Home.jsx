import { Link } from "react-router-dom";
import { ArrowRight, Gift, Sparkles, Palette, Download} from "lucide-react";
import Navbar from "../components/Navbar";
import templates from "../data/templates";
import TemplateCard from "../components/TemplateCard";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="min-h-screen bg-[#FFFDF8]">
      <Navbar />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-5 md:py-24">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* Hero Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#174B35]/10 text-[#174B35] px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles size={16} />
              Spread love this Christmas
            </div>

            <h1 className="text-6xl md:text-6xl lg:text-7xl text-[#174B35] leading-tight font-christmas">
              Make This Christmas
              <span className="text-[#A51D2D]"> More Special.</span>
            </h1>

            <p className="text-gray-600 text-lg leading-relaxed mt-4 max-w-lg">
              Create beautiful, personalized Christmas cards for the people who
              matter most. Choose a design, add your heartfelt message and share
              the joy.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-[#A51D2D] text-white px-7 py-4 rounded-full font-semibold hover:bg-[#851624] transition"
              >
                Create Your Card
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/templates"
                className="border border-[#174B35] text-[#174B35] px-7 py-4 rounded-full font-semibold hover:bg-[#174B35] hover:text-white transition"
              >
                Explore Templates
              </Link>
            </div>
          </div>

          {/* Christmas Card Preview */}
          <div className="relative flex justify-center items-center mb-8">
            <div className="absolute w-72 h-72 bg-[#D6AD55]/20 rounded-full blur-3xl"></div>

            <div className="relative bg-[#174B35] w-full max-w-md aspect-[4/5] rounded-3xl shadow-2xl p-5 rotate-2">
              <div className="border border-[#D6AD55]/60 rounded-2xl h-full flex flex-col items-center justify-center text-center p-6">
                <Gift size={48} className="text-[#D6AD55] mb-6" />

                <p className="text-[#D6AD55] uppercase tracking-[0.3em] text-xs mb-5">
                  Season's Greetings
                </p>

                <h2 className="text-5xl md:text-6xl text-white font-christmas">
                  Merry
                  <br />
                  Christmas
                </h2>

                <div className="w-16 h-px bg-[#D6AD55] my-6"></div>

                <p className="text-white/80 text-sm leading-relaxed max-w-xs">
                  May your days be filled with love, laughter and beautiful
                  memories.
                </p>

                <p className="text-[#D6AD55] mt-8 font-semibold italic">
                  With Love ❤️
                </p>
              </div>
            </div>

            {/* Decorative badge */}
            <div className="absolute -bottom-5 -left-2 md:left-0 bg-white shadow-xl rounded-2xl p-4 flex items-center gap-3 -rotate-3">
              <div className="bg-[#A51D2D]/10 p-3 rounded-full">
                <Gift className="text-[#A51D2D]" size={22} />
              </div>

              <div>
                <p className="font-bold text-[#174B35] text-sm">
                  Made just for you
                </p>
                <p className="text-xs text-gray-500">Personalized with love</p>
              </div>
            </div>
          </div>
        </div>
      </section>


{/* How It Works */}
<section id="how-it-works" className="bg-[#F5F1E8] py-20">

  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center max-w-2xl mx-auto mb-14">

      <p className="text-[#A51D2D] uppercase tracking-widest text-sm font-semibold mb-3">
        Simple & Beautiful
      </p>

      <h2 className="font-christmas text-5xl md:text-6xl text-[#174B35]">
        How It Works
      </h2>

      <p className="text-gray-600 mt-4 leading-relaxed">
        Creating a heartfelt Christmas card has never been easier.
        Follow three simple steps and spread some holiday joy.
      </p>

    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

      {/* Step 1 */}
      <div className="text-center">

        <div className="w-16 h-16 bg-[#174B35] rounded-2xl flex items-center justify-center mx-auto mb-5">
          <Palette size={28} className="text-white" />
        </div>

        <h3 className="text-xl font-bold text-[#174B35]">
          01. Choose a Design
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed mt-3">
          Browse our beautiful Christmas templates
          and choose the design you love.
        </p>

      </div>

      {/* Step 2 */}
      <div className="text-center">

        <div className="w-16 h-16 bg-[#A51D2D] rounded-2xl flex items-center justify-center mx-auto mb-5">
          <Gift size={28} className="text-white" />
        </div>

        <h3 className="text-xl font-bold text-[#174B35]">
          02. Make It Personal
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed mt-3">
          Add your loved one's name, your heartfelt
          message and your own name.
        </p>

      </div>

      {/* Step 3 */}
      <div className="text-center">

        <div className="w-16 h-16 bg-[#D6AD55] rounded-2xl flex items-center justify-center mx-auto mb-5">
          <Download size={28} className="text-[#174B35]" />
        </div>

        <h3 className="text-xl font-bold text-[#174B35]">
          03. Download & Share
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed mt-3">
          Generate your personalized card, download
          it and share the Christmas happiness.
        </p>

      </div>

    </div>

  </div>

</section>


{/* Featured Templates */}
<section id="templates" className="py-20">

  <div className="max-w-7xl mx-auto px-6">

    <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-5 mb-12">

      <div>
        <p className="text-[#A51D2D] uppercase tracking-widest text-sm font-semibold mb-3">
          Made With Love
        </p>

        <h2 className="font-christmas text-5xl md:text-6xl text-[#174B35]">
          Explore Our Designs
        </h2>

        <p className="text-gray-600 mt-3">
          Find the perfect design for your Christmas wishes.
        </p>
      </div>

      <Link
        to="/templates"
        className="inline-flex items-center gap-2 text-[#A51D2D] font-semibold hover:gap-3 transition-all"
      >
        View All Templates
        <ArrowRight size={18} />
      </Link>

    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

      {templates.map((template) => (
        <TemplateCard
          key={template.id}
          template={template}
        />
      ))}

    </div>

  </div>

</section>

<Footer />
    </div>
  );
}

export default Home;
