import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 border-b">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <img src="/logo.png" alt="Logo" className="w-6 h-6" />
        <span className="font-semibold">SOJU AI</span>
      </div>

      {/* Menu */}
      <div className="flex gap-6">
        <Link href="#">About</Link>
        <Link href="#">Feature</Link>
        <Link href="#">Download</Link>
      </div>

      {/* Sign In */}
      <button className="px-4 py-2 border rounded-full flex items-center gap-2">
        Sign In
        <span>👤</span>
      </button>
    </nav>
  );
}