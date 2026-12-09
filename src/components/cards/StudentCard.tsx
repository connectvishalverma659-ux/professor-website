import { Student } from "@/types/student";
type StudentCardProps = {
  student: Student;
};

export default function StudentCard({
  student,
}: StudentCardProps) {
  return (
    <div className="overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 backdrop-blur-sm">

           <div className=" grid md:grid-cols-7 gap-10">

            {/* Photo Section */}
                    <div className="py-1  ">
                      <img
                        src={student.profileImage}
                        alt={student.name}
                        className="w-24 h-32 object-cover rounded-lg"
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
         </div>
    
    </div>

      <p>
        <strong>Bio:</strong> {student.Bio}
      </p>
    </div>
  );
}