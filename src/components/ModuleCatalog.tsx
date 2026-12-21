"use client";

import { useEffect, useMemo, useState } from "react";
import { COURSE_MODULES, type ModuleTrack } from "@/data/modules";
import ModuleCard from "./ModuleCard";

type TrackFilter = "Все" | ModuleTrack;
type SortOrder = "asc" | "desc";

const TRACKS: TrackFilter[] = ["Все", "Frontend", "Backend", "Инструменты"];
const STORAGE_KEY = "favorite-modules";

export default function ModuleCatalog() {
  const [query, setQuery] = useState("");
  const [track, setTrack] = useState<TrackFilter>("Все");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setFavorites(JSON.parse(raw) as number[]);
    } catch {
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites, loaded]);

  function toggleFavorite(id: number) {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  const visibleModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSE_MODULES.filter(
      (m) =>
        m.title.toLowerCase().includes(q) &&
        (track === "Все" || m.track === track) &&
        (!onlyFavorites || favorites.includes(m.id)),
    ).sort((a, b) =>
      sortOrder === "asc" ? a.hours - b.hours : b.hours - a.hours,
    );
  }, [query, track, sortOrder, onlyFavorites, favorites]);

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 md:flex-row md:items-center">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск по названию…"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 md:flex-1"
        />

        <select
          value={track}
          onChange={(e) => setTrack(e.target.value as TrackFilter)}
          aria-label="Направление"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          {TRACKS.map((t) => (
            <option key={t} value={t}>
              {t === "Все" ? "Все направления" : t}
            </option>
          ))}
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as SortOrder)}
          aria-label="Сортировка по часам"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="asc">Часы: по возрастанию</option>
          <option value="desc">Часы: по убыванию</option>
        </select>

        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={onlyFavorites}
            onChange={(e) => setOnlyFavorites(e.target.checked)}
            className="h-4 w-4 accent-amber-500"
          />
          Только избранное ({favorites.length})
        </label>
      </div>

      {visibleModules.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
          Модули не найдены
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleModules.map((m) => (
            <ModuleCard
              key={m.id}
              id={m.id}
              title={m.title}
              track={m.track}
              hours={m.hours}
              level={m.level}
              shortDesc={m.shortDesc}
              isFavorite={favorites.includes(m.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
