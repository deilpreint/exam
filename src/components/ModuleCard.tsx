import Link from "next/link";
import type { ModuleLevel, ModuleTrack } from "@/data/modules";

export interface ModuleCardProps {
  id: number;
  title: string;
  track: ModuleTrack;
  hours: number;
  level: ModuleLevel;
  shortDesc: string;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

const TRACK_STYLES: Record<ModuleTrack, string> = {
  Frontend: "bg-sky-100 text-sky-800",
  Backend: "bg-emerald-100 text-emerald-800",
  Инструменты: "bg-amber-100 text-amber-800",
};

export default function ModuleCard({
  id,
  title,
  track,
  hours,
  level,
  shortDesc,
  isFavorite,
  onToggleFavorite,
}: ModuleCardProps) {
  return (
    <article className="relative flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${TRACK_STYLES[track]}`}
        >
          {track}
        </span>
        <button
          type="button"
          onClick={() => onToggleFavorite(id)}
          aria-label={
            isFavorite ? "Убрать из избранного" : "Добавить в избранное"
          }
          aria-pressed={isFavorite}
          className={`relative z-10 text-2xl leading-none transition ${
            isFavorite
              ? "text-amber-400"
              : "text-slate-300 hover:text-amber-300"
          }`}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>

      <h2 className="text-lg font-semibold leading-snug">
        {}
        <Link
          href={`/modules/${id}`}
          className="after:absolute after:inset-0 hover:text-indigo-600"
        >
          {title}
        </Link>
      </h2>

      <p className="flex-1 text-sm text-slate-600">{shortDesc}</p>

      <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-sm text-slate-500">
        <span>{hours} ч</span>
        <span>{level}</span>
      </div>
    </article>
  );
}
