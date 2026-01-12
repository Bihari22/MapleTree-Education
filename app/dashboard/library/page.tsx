import { resources } from "@/data/resources";

export default function Library() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">E-Library</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((r) => (
          <div
            key={r.id}
            className="bg-white p-6 rounded-xl border"
          >
            <h3 className="font-semibold">{r.title}</h3>
            <span className="text-xs text-slate-500">{r.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
