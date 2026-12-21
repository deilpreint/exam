export default function AboutPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="mb-4 text-3xl font-bold">О проекте</h1>
      <p className="mb-6 text-slate-700">
        «Каталог модулей» — учебное веб-приложение на Next.js (App Router),
        TypeScript и Tailwind CSS. Оно показывает каталог учебных модулей с
        поиском, фильтром по направлению, сортировкой по часам, страницей
        каждого модуля и списком избранного, который сохраняется в браузере.
      </p>
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <p>
          <span className="text-slate-500">Автор:</span> Лоскутов Иван Юрьевич
        </p>
        <p>
          <span className="text-slate-500">Группа:</span> 03-24 ИСИП ОФ 11
        </p>
      </div>
    </div>
  );
}
