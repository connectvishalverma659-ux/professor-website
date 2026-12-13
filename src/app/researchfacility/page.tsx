import PageHeader from "@/components/PageHeader";
import ResearchfacilityCard from "@/components/cards/ResearchfacilityCard";
import { researchimage } from "@/data/researchfacility";
export default function GalleryPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
    
          <PageHeader
            title="Research Facility"
            description="Research facility equipment Photos provided by CatLab."
          />

          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            
                  {researchimage.map((item) => (
                       <ResearchfacilityCard
                          key={item.id}
                          researchimage={item}
                        />
                          ))}
          </div>
    

    </div>
 
 
  );
}