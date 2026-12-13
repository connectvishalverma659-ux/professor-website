import { alumniStudent } from "@/types/alumni students";
type AlumniStudentCardProps = {
  student: alumniStudent;
};

export default function AlumniStudentCard({
  student,
}: AlumniStudentCardProps) {
  return (
    <div className="p-6 overflow-hidden rounded-lg shadow-md hover:shadow-[0_15px_30px_rgba(26,46,74,0.20)] transition-shadow duration-300 bg-[#E6EFFB]  backdrop-blur-sm">

           <div className=" grid md:grid-cols-7 gap-10">

            {/* Photo Section */}
                    <div className="py-1 md:col-span-2">
                      <img
                        src={student.profileImage}
                        alt={student.name}
                        className=" object-cover rounded-lg"  
                        style={{
                          backgroundAttachment: "fixed",
                        backgroundPosition: "center",
                        }}
                      /> 
                    </div>  

            {/* Student name & details*/}
            <div className="md:col-span-5">
            <h3 className="text-xl font-semibold mb-2">
             {student.name}
            </h3>

            <p>
               <strong>Degree:</strong> {student.degree}
            </p>

            <p>
              <strong>Research Topic:</strong> {student.topic}
            </p>

           <p>
             <strong>Year:</strong> {student.year}
            </p>

            <p>
        <strong>Bio:</strong> {student.Bio}
             </p>


         </div>

    
    </div>

      
    </div>
  );
}