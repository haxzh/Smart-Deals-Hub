import Link from 'next/link';

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-slate-900">
          Smart Deals Hub
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-6 text-sm font-medium text-slate-700">
          <Link href="/" className="transition hover:text-blue-700">
            Home
          </Link>
          <Link href="/smartdealshub-privacy-policy" className="transition hover:text-blue-700">
            Privacy Policy
          </Link>
        </nav>
      </div>
    </header>
  );
}
