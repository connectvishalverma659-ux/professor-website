"use client";
import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import PublicationCard from "@/components/cards/PublicationCard";
import { publications } from "@/data/publications";

// Sort publications by year (latest first)
const sortedPublications = [...publications].sort(
(a, b) => Number(b.year) - Number(a.year)
);

export default function PublicationsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  // Search publications by title
  const filteredPublications = publications
    .filter((publication) =>
      publication.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    // Sort by year (latest first)
    .sort((a, b) => Number(b.year) - Number(a.year));
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">

      <PageHeader
        title="Publications"
        description="Journal papers, conference papers, and research contributions."
      />

        {/* Search Bar & filter card */}
       <div className="px-6 py-3 overflow-hidden rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.25)] hover:shadow-[0_15px_30px_rgba(26,46,74,0.20)] transition-shadow duration-300 bg-[#1A2E4A]  backdrop-blur-sm">

       {/* Search Bar */}
      
      
        <input
          type="text"
          placeholder="Search Publications by Title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-1/3 md:w-1/4 px-3 py-1 rounded-lg border border-gray-300 
          focus:outline-none focus:ring-2 focus:ring-blue-400 
          shadow-sm bg-white"
        />


      </div>

      <div className="wt-10 py-6 grid md:grid-cols-1 gap-6">

         {filteredPublications.length > 0 ? (

          filteredPublications.map((publication) => (
          <PublicationCard
            key={publication.title}
            publication={publication}
          />
        ))
         ) : (

          <p className="text-gray-500 text-lg">
            No publications found.
          </p>

        )
        }

      </div>  

    </div>
  );
}