"use client";

import { useParams } from "next/navigation";
import { courses } from "@/data/courses";

export default function Course() {
  const { id } = useParams();

  // Filter courses by curriculum (id)
  const filtered = courses.filter(
    (c) => c.curriculum === String(id)
  );

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">
        {String(id).toUpperCase()} Courses
      </h1>
      <p className="text-slate-500 mb-6">
        Available courses under this curriculum
      </p>

      {filtered.length === 0 ? (
        <div className="bg-white p-6 rounded-lg border text-slate-500">
          No courses available yet for this curriculum.
        </div>
      ) : (
        <div className="space-y-6">
          {filtered.map((course) => (
            <div
              key={course.id}
              className="bg-white p-6 rounded-xl border hover:shadow-lg transition"
            >
              <h3 className="text-lg font-semibold mb-1">
                {course.title}
              </h3>
              <p className="text-sm text-slate-600 mb-4">
                {course.description}
              </p>

              <div className="space-y-2">
                {course.lessons.map((l) => (
                  <div
                    key={l.title}
                    className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border"
                  >
                    <span className="text-sm">{l.title}</span>
                    <span className="text-xs px-2 py-1 rounded bg-indigo-100 text-indigo-700">
                      {l.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
