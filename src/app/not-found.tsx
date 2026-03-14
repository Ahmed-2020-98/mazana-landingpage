import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-6">
      <div className="text-center">
        <h1 className="text-8xl font-extrabold text-secondary/20">404</h1>
        <h2 className="mt-4 text-2xl font-bold text-primary">
          الصفحة غير موجودة
        </h2>
        <p className="mt-2 text-primary/60">
          عذراً، الصفحة التي تبحث عنها غير موجودة.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-xl bg-secondary px-8 py-3 font-bold text-white shadow-lg shadow-secondary/25 transition-all hover:bg-accent"
        >
          العودة للرئيسية
        </Link>
      </div>
    </div>
  );
}
