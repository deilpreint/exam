import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="mb-2 text-3xl font-bold">Модуль не найден</h1>
      <p className="mb-6 text-slate-600">
        Такой страницы или модуля не существует.
      </p>
      <Link href="/" className="text-indigo-600 hover:underline">
        ← Назад к каталогу
      </Link>
    </div>
  );
}
