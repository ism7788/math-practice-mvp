import Link from 'next/link';
import { skills } from '@/data/skills';

export default function Home() {
  return (
    <main className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Math Practice (Grades 3–6)</h1>
      <div className="grid sm:grid-cols-2 gap-4">
        {skills.map(s => (
          <Link key={s.skill_id} href={`/skill/${s.skill_id}`} className="block p-4 rounded-2xl border shadow-sm bg-white hover:shadow-md">
            <div className="text-sm text-gray-500">Grade {s.grade}</div>
            <div className="text-lg font-semibold">{s.title}</div>
            <div className="text-gray-600">{s.objective}</div>
          </Link>
        ))}
      </div>
    </main>
  );
}
