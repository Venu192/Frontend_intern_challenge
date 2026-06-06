import { getCourses } from "./actions/getCourses";
import CourseCard from "./components/CourseCard";
import SIdebar from "./components/SIdebar";
import HeroTile from "./components/HeroTile";
import ActivityTile from "./components/ActivityTile";

export default async function Home() {
  const courses = await getCourses();

  const averageProgress = Math.round(
    courses.reduce((sum, course) => sum + course.progress, 0) /
      courses.length
  );

  const completedCourses = courses.filter(
    (course) => course.progress >= 90
  ).length;

  return (
    <div className="flex">
      <SIdebar />

      <main className="p-8 flex-1">
        <h1 className="text-4xl font-bold mb-6">
          Student Learning Dashboard
        </h1>

        {/* Hero Tile */}
        <div className="mb-6">
          <HeroTile />
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="border border-slate-700 bg-slate-800 p-4 rounded-xl shadow-lg">
            <h2 className="text-lg">Total Courses</h2>
            <p className="text-2xl font-bold">
              {courses.length}
            </p>
          </div>

          <div className="border border-slate-700 bg-slate-800 p-4 rounded-xl shadow-lg">
            <h2 className="text-lg">Completed</h2>
            <p className="text-2xl font-bold">
              {completedCourses}
            </p>
          </div>

          <div className="border border-slate-700 bg-slate-800 p-4 rounded-xl shadow-lg">
            <h2 className="text-lg">Average Progress</h2>
            <p className="text-2xl font-bold">
              {averageProgress}%
            </p>
          </div>
        </div>

        {/* Course Cards */}
        <div className="grid md:grid-cols-2 gap-4">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              title={course.title}
              progress={course.progress}
              icon_name={course.icon_name}
            />
          ))}
        </div>

        {/* Activity Tile */}
        <div className="mt-6">
          <ActivityTile />
        </div>
      </main>
    </div>
  );
}