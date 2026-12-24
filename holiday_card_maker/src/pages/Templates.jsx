import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TemplateCard from "../components/TemplateCard";
import templates from "../data/templates";

function Templates() {
  const occasions = [
    {
      id: "christmas",
      name: "Christmas",
      subtitle: "Share the joy and warmth of Christmas.",
    },
    {
      id: "new-year",
      name: "New Year",
      subtitle: "Welcome new beginnings and fresh possibilities.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFFDF8]">
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-16">

        {/* Page Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[#A51D2D] uppercase tracking-widest text-sm font-semibold mb-3">
            Find Your Favourite
          </p>

          <h1 className="font-christmas text-6xl md:text-7xl text-[#174B35]">
            Card Templates
          </h1>

          <p className="text-gray-600 mt-5 leading-relaxed">
            Find the perfect design for your special moments.
            Make it personal and share it with someone special.
          </p>
        </div>

        {/* Occasion Sections */}
        <div className="space-y-20">
          {occasions.map((occasion) => {
            const occasionTemplates = templates.filter(
              (template) => template.occasion === occasion.id
            );

            return (
              <section key={occasion.id}>

                {/* Occasion Heading */}
                <div className="mb-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#174B35]">
                    {occasion.name}
                  </h2>

                  <p className="text-gray-600 mt-2">
                    {occasion.subtitle}
                  </p>
                </div>

                {/* Templates */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {occasionTemplates.map((template) => (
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
            );
          })}
        </div>

      </section>

      <Footer />
    </div>
  );
}

export default Templates;