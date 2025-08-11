import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="mx-auto max-w-6xl px-6 py-5 flex items-center justify-between">
        <div className="text-xl font-bold">MHS</div>
        <nav className="flex gap-6 text-sm">
          <Link href="/services">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/contact" className="font-semibold">Contact</Link>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Mortgage Health Solutions
          </h1>
          <p className="mt-4 text-lg">
            We help Australians secure the right home loan—stress-free, transparent, and fast.
          </p>
          <div className="mt-8 flex gap-4">
            <Link href="/contact" className="px-5 py-3 rounded-lg bg-slate-900 text-white">
              Book a free chat
            </Link>
            <Link href="/services" className="px-5 py-3 rounded-lg border">
              Explore services
            </Link>
          </div>
          <ul className="mt-8 text-sm grid gap-2 list-disc pl-5">
            <li>Home & Investment Loans</li>
            <li>Refinancing & Rate Reviews</li>
            <li>Pre-Approvals & First Home Buyer Guidance</li>
          </ul>
        </div>
        <div className="rounded-2xl h-64 md:h-80 bg-gradient-to-br from-slate-100 to-slate-200" />
      </section>

      <footer className="mt-20 border-t">
        <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-slate-600">
          © {new Date().getFullYear()} Mortgage Health Solutions. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
