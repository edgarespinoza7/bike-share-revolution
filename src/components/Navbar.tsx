import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="h-14 w-full shrink-0 flex items-center justify-between px-8 bg-white border-b border-accent">
      <Link href="/" className="font-bold text-xl text-primary">
        CycleMap
      </Link>

    </nav>
  );
}
