"use client";

import Link from "next/link";
import { useAuth } from "../contexts/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="flex justify-between items-center px-8 py-4 border-b">
     {/* Logo */}
<div className="flex items-center gap-2">
  {/* Cat emoji */}
  <span className="text-xl">🐱</span>
  <span className="font-semibold">SOJU AI</span>
</div>

      {/* Menu */}
      <div className="flex gap-6">
        <Link href="#">About</Link>
        <Link href="#">Feature</Link>
        <Link href="#">Download</Link>
      </div>

      {/* User Menu */}
      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-4">
            <span>Welcome, {user.name}!</span>
            <button 
              onClick={logout}
              className="px-4 py-2 border rounded-full flex items-center gap-2"
            >
              Logout
            </button>
          </div>
        ) : (
          <>
            <Link href="/login" className="px-4 py-2 border rounded-full flex items-center gap-2">
              Login
            </Link>
            <button className="px-4 py-2 bg-blue-500 text-white rounded-full flex items-center gap-2">
              Sign Up
            </button>
          </>
        )}
      </div>
    </nav>
  );
}