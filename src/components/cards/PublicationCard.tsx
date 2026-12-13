import { Publication } from "@/types/publication";

type PublicationCardProps = {
  publication: Publication;
};

export default function PublicationCard({
  publication,
}: PublicationCardProps) {
  return (
    <div className="p-6 overflow-hidden rounded-lg shadow-md hover:shadow-[0_15px_30px_rgba(26,46,74,0.20)] transition-shadow duration-300 bg-[#E6EFFB]  backdrop-blur-sm">

      <h3 className="px-2 text-xl font-semibold mb-3">
        {publication.title}
      </h3>


     <p className="px-2 mb-3 text-base font-semibold">
     <strong className="not-italic text-black">A. Kaithal, </strong>{publication.Names}
      <span className="font-[var(--font-playfair)] text-blue-800 italic font-normal tracking-normal">
         {publication.Other}
      </span>
      <span className="font-[var(--font-playfair)] text-blue-800 font-bold tracking-normal">
         {publication.year}{", "}
      </span>
      <span className="font-[var(--font-playfair)] text-blue-800 italic font-normal tracking-normal">
         {publication.other2}
      </span>
      <span className="font-[var(--font-playfair)] text-blue-800 font-normal tracking-normal">
         {publication.page}
      </span>
     </p>
  
     <p className="px-2 text-gray-600 mb-2 ">
        <strong>Abstract :</strong> {publication.journal}
      </p>
      
      <a
         href={publication.link}
         target="_blank"
            rel="noopener noreferrer"
        className="text-blue-600 "
      >
          <button className="w-30 h-7 flex items-center text-xs justify-center hover:text-gray-300 text-[#F7F8F9] overflow-hidden rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.25)] hover:shadow-[0_15px_30px_rgba(26,46,74,0.20)] transition-shadow duration-300 bg-[#1A2E4A]  backdrop-blur-sm">
            View Publication
          </button>
        
      </a>

    </div>
  );
}
