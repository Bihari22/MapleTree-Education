export default function Dashboard() {
  const cards = [
    ["Curriculum", "/dashboard/curriculum"],
    ["My Courses", "/dashboard/course/demo"],
    ["E-Library", "/dashboard/library"],
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map(([t, h]) => (
          <a key={t} href={h} className="block bg-white p-6 rounded-xl border hover:shadow-lg">
            <h3 className="font-semibold">{t}</h3>
            <p className="text-sm text-slate-500">Open {t}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
