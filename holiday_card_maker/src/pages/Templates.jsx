
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TemplateCard from "../components/TemplateCard";
import templates from "../data/templates";

function Templates() {
  return (
    <div className="min-h-screen bg-[#FFFDF8]">
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-[#A51D2D] uppercase tracking-widest text-sm font-semibold mb-3">
            Find Your Favourite
          </p>

          <h1 className="font-christmas text-6xl md:text-7xl text-[#174B35]">
            Christmas Card Templates
          </h1>

          <p className="text-gray-600 mt-5 leading-relaxed">
            Choose a beautiful design, make it personal,
            and share the joy of Christmas with someone special.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => (
            <div key={template.id}>
              <TemplateCard template={template} />

              <Link
                to={`/editor?template=${template.id}`}
                className="block text-center bg-[#174B35] text-white py-3 rounded-full mt-4 font-semibold hover:bg-[#103A29] transition"
              >
                Use This Template
              </Link>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Templates;
