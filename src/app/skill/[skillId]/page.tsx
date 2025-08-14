// src/app/skill/[skillId]/page.tsx
import { items } from '@/data/items';
import { skills } from '@/data/skills';

type Params = { params: Promise<{ skillId: string }> };

export default async function SkillPage({ params }: Params) {
  const { skillId } = await params;

  const skill = skills.find(s => s.skill_id === skillId);
  const bank  = items.filter(i => i.skill_id === skillId);

  if (!skill) return <main className="p-6">Skill not found.</main>;
  if (bank.length === 0) return <main className="p-6">No items yet for this skill.</main>;

  // If your ItemPlayer is a client component, you can import and use it here:
  const ItemPlayer = (await import('@/components/itemplayer')).default;

  return (
    <main className="p-6 max-w-4xl mx-auto space-y-4">
      <div>
        <div className="text-sm text-slate-500">Grade {skill.grade}</div>
        <h1 className="text-2xl font-bold">{skill.title}</h1>
        <p className="text-slate-700">{skill.objective}</p>
      </div>
      <ItemPlayer bank={bank} />
    </main>
  );
}
