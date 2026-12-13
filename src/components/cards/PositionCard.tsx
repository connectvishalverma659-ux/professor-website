import { Position } from "@/types/position";

type PositionCardProps = {
  position: Position;
};

export default function PositionCard({
  position,
}: PositionCardProps) {
  return (
    <div className="p-6 overflow-hidden rounded-lg shadow-md hover:shadow-[0_15px_30px_rgba(26,46,74,0.20)] transition-shadow duration-300 bg-[#E6EFFB]  backdrop-blur-sm">
      <h3 className="text-xl font-semibold mb-3">
        {position.title}
      </h3>

      <p>
        <strong>Type:</strong> {position.type}
      </p>

      <p>
        <strong>Status:</strong> {position.status}
      </p>

      <p className="my-3">
        {position.description}
      </p>

      <a
        href={`mailto:${position.applyEmail}`}
        className="w-20 h-7 flex items-center text-xs justify-center hover:text-gray-300 text-[#F7F8F9] overflow-hidden rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.25)] hover:shadow-[0_15px_30px_rgba(26,46,74,0.20)] transition-shadow duration-300 bg-[#1A2E4A]  backdrop-blur-sm"
      >
        Apply Now
      </a>
    </div>
  );
}