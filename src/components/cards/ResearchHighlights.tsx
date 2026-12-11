import { ResearchHighlight } from "@/types/ResearchHighlights";

type ResearchCardProps = {
  research: ResearchHighlight;
};

export default function ResearchHighlightCard({
  research,
}: ResearchCardProps) {
  return (
    <div className="p-6 overflow-hidden rounded-lg shadow-md hover:shadow-[0_15px_30px_rgba(26,46,74,0.20)] transition-shadow duration-300 bg-[#E6EFFB]  backdrop-blur-sm">
      <h3 className="text-xl font-semibold mb-3">
        {research.title}
      </h3>

      <p className="font-[var(--font-inter)] text-gray-600">
        {research.description}
      </p>
    </div>
  );
}