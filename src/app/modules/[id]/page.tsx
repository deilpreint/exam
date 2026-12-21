import Link from "next/link";
import { notFound } from "next/navigation";
import { COURSE_MODULES } from "@/data/modules";

export default async function ModulePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const courseModule = COURSE_MODULES.find((m) => m.id === Number(id));

  if (!courseModule) notFound();

  return (
    <article className="max-w-2xl">
      <Link href="/" className="text-sm text-indigo-600 hover:underline">
        ← Назад к каталогу
      </Link>

      <h1 className="mt-4 mb-3 text-3xl font-bold">{courseModule.title}</h1>

      <div className="mb-6 flex flex-wrap gap-3 text-sm">
        <span className="rounded-full bg-slate-200 px-3 py-1">
          {courseModule.track}
        </span>
        <span className="rounded-full bg-slate-200 px-3 py-1">
          {courseModule.hours} ч
        </span>
        <span className="rounded-full bg-slate-200 px-3 py-1">
          {courseModule.level}
        </span>
      </div>

      <p className="mb-6 text-slate-700">{courseModule.fullDesc}</p>

      <h2 className="mb-2 text-lg font-semibold">Темы</h2>
      <ul className="list-disc space-y-1 pl-6 text-slate-700">
        {courseModule.topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
    </article>
  );
}
