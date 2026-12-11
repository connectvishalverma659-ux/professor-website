import { Course } from "@/types/course";

type CourseCardProps = {
  course: Course;
};

export default function CourseCard({
  course,
}: CourseCardProps) {
  return (
    <div className="p-6 overflow-hidden rounded-lg shadow-md hover:shadow-[0_15px_30px_rgba(26,46,74,0.20)] transition-shadow duration-300 bg-[#E6EFFB]  backdrop-blur-sm">
      <h3 className="text-xl font-semibold mb-3">
        {course.name}
      </h3>

      <p className="mb-2">
        <strong>Course Code:</strong> {course.code}
      </p>

      <p>
        <strong>institute:</strong> {course.institute}
      </p>
    </div>
  );
}