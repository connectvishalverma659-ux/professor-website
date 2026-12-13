"use client";
import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import AlumniStudentCard from "@/components/cards/alumniStudentCard";
import { alumniStudents } from "@/data/alumniStudents";

// Convert date into a sortable format
const getDateValue = (date: string) => {
  const [month, year] = date.split("-");

  const monthNumber = new Date(`${month} 1, ${year}`).getMonth();

  return new Date(Number(year), monthNumber).getTime();
};



export default function AlumniTeamPage() {

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedYear, setSelectedYear] = useState("All Years");
    const [selectedCourse, setSelectedCourse] = useState("All Courses");

  // Search students by name
  const filteredalumniStudents = alumniStudents
  .filter((alumniStudent) =>
    alumniStudent.name.toLowerCase().includes(searchTerm.toLowerCase())
  )
  .filter((alumniStudent) =>
    selectedYear === "All Years" ||
    alumniStudent.year.endsWith(selectedYear)
  )
  .filter((alumniStudent) =>
    selectedCourse === "All Courses" ||
    alumniStudent.degree === selectedCourse
  )


    // Sort by joining date (latest first)
    .sort((a, b) => getDateValue(b.year) - getDateValue(a.year));

    // Extract unique joining years
     const years = [
     ...new Set(alumniStudents.map((alumniStudent) => alumniStudent.year.split("-")[1]))
    ].sort((a, b) => Number(b) - Number(a));

    // Extract unique courses/degrees
     const courses = [
     ...new Set(alumniStudents.map((alumniStudent) => alumniStudent.degree))
    ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">

      <PageHeader
        title="Alumni Students & Team"
        description="Alumni students and research team members."
      />


        {/* Search Bar & filter card */}
       <div className="px-6 py-3 overflow-hidden rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.25)] hover:shadow-[0_15px_30px_rgba(26,46,74,0.20)] transition-shadow duration-300 bg-[#1A2E4A]  backdrop-blur-sm">
       
       <div className="flex flex-wrap items-center gap-4">
        
       {/* Search Bar */}
        <input
          type="text"
          placeholder="Search student by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/2 px-3 py-1 rounded-lg border border-gray-300 
          focus:outline-none focus:ring-2 focus:ring-blue-400 
          shadow-sm bg-white"
        />

        
        {/* Filter by Year */}
    <div className="flex items-center gap-2">

      <label className="text-white text-sm font-semibold whitespace-nowrap">
        Filter by Year:
      </label>

      <select
        value={selectedYear}
        onChange={(e) => setSelectedYear(e.target.value)}
        className="relative px-3 py-2 rounded-lg border border-gray-300
        bg-white text-gray-700 text-sm shadow-sm w-1/2
        focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <option value="All Years">All Years</option>

        {years.map((year) => (
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </select>

    </div>

    {/* Filter by Course */}
    <div className="flex items-center gap-2">

      <label className="text-white text-sm font-semibold whitespace-nowrap">
        Filter by Course:
      </label>

      <select
        value={selectedCourse}
        onChange={(e) => setSelectedCourse(e.target.value)}
        className="relative px-3 py-2 rounded-lg border border-gray-300
        bg-white text-gray-700 text-sm shadow-sm w-1/2
        focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <option value="All Courses">All Courses</option>

        {courses.map((course) => (
          <option key={course} value={course}>
            {course}
          </option>
        ))}
      </select>

    </div>





      </div>
      </div>

      <div className="wt-10 py-6 grid md:grid-cols-1 gap-6">

    {filteredalumniStudents.length > 0 ? (
      filteredalumniStudents.map((alumniStudent) => (

          <AlumniStudentCard
            key={alumniStudent.id}
            student={alumniStudent}
          />
        ))
        ) : (
      <p className="text-gray-500 text-lg">
        No students found.
      </p>
    )
      
      }

      </div>

    </div>
  );
}
  