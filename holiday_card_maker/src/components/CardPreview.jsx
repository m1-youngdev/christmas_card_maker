
import { Gift } from "lucide-react";

function CardPreview({ template, recipient, message, sender }) {
  return (
    <div
      id="christmas-card"
      className="w-full max-w-md aspect-[4/5] rounded-2xl p-3 sm:p-5 shadow-xl mx-auto overflow-hidden"
      style={{ backgroundColor: template.background }}
    >
      <div
        className="h-full min-h-0 border rounded-xl p-3 sm:p-5 grid grid-rows-[auto_auto_1fr_auto] items-center text-center gap-3 overflow-hidden"
        style={{ borderColor: template.accent }}
      >
        {/* Header */}
        <div className="flex flex-col items-center">
          <Gift
            size={32}
            style={{ color: template.accent }}
          />

          <p
            className="text-[10px] sm:text-xs uppercase tracking-[0.2em] mt-2"
            style={{ color: template.accent }}
          >
            Season's Greetings
          </p>
        </div>

        {/* Christmas Greeting */}
        <h2
          className="font-christmas text-[clamp(2rem,5vw,3.5rem)] leading-none break-words"
          style={{ color: template.textColor }}
        >
          {template.greeting}
        </h2>

        {/* Personal Message */}
        <div className="w-full min-h-0 flex flex-col items-center justify-center overflow-hidden">
          <p
            className="text-xs sm:text-sm font-semibold mb-2 break-words max-w-full"
            style={{ color: template.textColor }}
          >
            Dear {recipient || "Someone Special"},
          </p>

          <p
            className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap break-words w-full max-h-full overflow-hidden"
            style={{ color: template.textColor }}
          >
            {message ||
              "May your Christmas be filled with love, laughter and beautiful memories."}
          </p>
        </div>

        {/* Sender */}
        <p
          className="font-christmas text-2xl sm:text-3xl leading-tight max-w-full break-words"
          style={{ color: template.accent }}
        >
          With Love, {sender || "Your Name"}
        </p>
      </div>
    </div>
  );
}

export default CardPreview;
