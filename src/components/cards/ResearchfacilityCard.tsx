import { ResearchImage } from "@/types/researchfacility";
import Image from "next/image";

type ResearchfacilityCardProps = {
  researchimage: ResearchImage;
};

export default function ResearchfacilityCard({
  researchimage,
}: ResearchfacilityCardProps) {
  return (
    <div className="overflow-hidden rounded-lg shadow-md hover:shadow-[0_15px_30px_rgba(26,46,74,0.20)] transition-shadow duration-300  backdrop-blur-sm">
      <Image
        src={researchimage.image}
        alt={researchimage.title}
        width={400}
        height={400}
        className="w-full aspect-[4/3] object-cover rounded-lg"
      />

      <div className="p-2">
        <h3 className="text-sm font-semibold mb-2">
          {researchimage.title}
        </h3>

        {/*}

        <p className="text-sm text-gray-600">
          {researchimage.description}
        </p>
*/}


      </div>
    </div>
  );
}