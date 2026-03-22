import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between border-b border-white/5 bg-coffee/40 px-8 py-5 backdrop-blur-lg transition-all duration-300">
      <Link href="/" className="font-heading text-2xl tracking-[0.2em] text-cream">
        ANAGANAGA
      </Link>
      <div className="hidden gap-8 font-body text-xs uppercase tracking-[0.2em] text-cream/80 md:flex">
        <Link href="#" className="transition-colors hover:text-caramel">
          Shop
        </Link>
        <Link href="#" className="transition-colors hover:text-caramel">
          Our Story
        </Link>
        <Link href="#" className="transition-colors hover:text-caramel">
          Visit Us
        </Link>
      </div>
      <button className="text-cream md:hidden">
        <svg
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4 6h16M4 12h16m-7 6h7"
          />
        </svg>
      </button>
    </nav>
  );
}
