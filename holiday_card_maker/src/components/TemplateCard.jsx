
import { Link } from "react-router-dom";
import { ArrowRight, Gift, Sparkles } from "lucide-react";

function TemplateCard({ template }) {
  const isNewYear = template.occasion === "new-year";

  const OccasionIcon = isNewYear ? Sparkles : Gift;

  const heading = isNewYear
    ? "A New Beginning"
    : "Season's Greetings";

  const description = isNewYear
    ? "Here's to new opportunities, beautiful memories and brighter days."
    : "Wishing you love, happiness and beautiful memories.";

  return (
    <div className="group">

      {/* Card Design */}
      <div
        className="aspect-[4/5] rounded-2xl p-4 shadow-md transition duration-300 group-hover:-translate-y-2 group-hover:shadow-xl"
        style={{ backgroundColor: template.background }}
      >
        <div
          className="h-full border rounded-xl flex flex-col items-center justify-center text-center p-4"
          style={{ borderColor: template.accent }}
        >
          {/* Occasion Icon */}
          <OccasionIcon
            size={34}
            style={{ color: template.accent }}
            className="mb-6"
          />

          {/* Occasion Heading */}
          <p
            className="text-xs uppercase tracking-[0.2em] mb-5"
            style={{ color: template.accent }}
          >
            {heading}
          </p>

          {/* Main Greeting */}
          <h3
            className="font-christmas text-4xl md:text-5xl"
            style={{ color: template.textColor }}
          >
            {template.greeting}
          </h3>

          <div
            className="w-12 h-px my-6"
            style={{ backgroundColor: template.accent }}
          />

          {/* Description */}
          <p
            className="text-xs leading-relaxed max-w-[180px]"
            style={{ color: template.textColor }}
          >
            {description}
          </p>
        </div>
      </div>

      {/* Template Information */}
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-bold text-[#174B35]">
            {template.name}
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            {template.category}
          </p>
        </div>

        <Link
          to={`/editor?template=${template.id}`}
          className="text-[#A51D2D] hover:text-[#851624] mt-1"
          aria-label={`Use ${template.name} template`}
        >
          <ArrowRight size={20} />
        </Link>
      </div>

    </div>
  );
}

export default TemplateCard;
