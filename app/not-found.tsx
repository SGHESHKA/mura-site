import Link from "next/link";

export default function NotFound() {
  return (
    <div className="felt grid min-h-svh place-items-center bg-forest px-6 text-center text-ivory">
      <div>
        <p className="font-serif text-[clamp(5rem,3rem+8vw,12rem)] font-light leading-none text-gold">404</p>
        <p className="font-serif mt-4 text-3xl">Бұл бет табылмады.</p>
        <p className="mt-2 text-ivory/60">This page could not be found. · Страница не найдена.</p>
        <Link href="/" className="btn btn-gold mt-8">
          Басты бет
        </Link>
      </div>
    </div>
  );
}
