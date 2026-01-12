import { curriculums } from "@/data/curriculums";
import Link from "next/link";

export default function Curriculum() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Curriculum</h1>
      <p className="text-slate-500 mb-6">
        Choose a curriculum to explore available courses.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {curriculums.map((c) => (
          <Link
            key={c.id}
            href={`/dashboard/course/${c.id}`}
            className="bg-white p-6 rounded-xl border hover:shadow-lg transition cursor-pointer"
          >
            <h3 className="text-lg font-semibold mb-1">{c.name}</h3>
            <p className="text-sm text-slate-600">{c.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
