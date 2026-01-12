"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isAuth, setIsAuth] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  // Check auth on load & route change
  useEffect(() => {
    setIsAuth(!!localStorage.getItem("demo-auth"));
  }, [pathname]);

  // Close on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClick);
    }

    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  const logout = () => {
    localStorage.removeItem("demo-auth");
    setIsAuth(false);
    setOpen(false);
    router.push("/login");
  };

  return (
    <nav className="bg-white border-b relative z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-indigo-700">
          MapleTree
        </Link>

        <button
          className="md:hidden text-xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        {/* Desktop */}
        <div className="hidden md:flex gap-6 text-sm items-center">
          <Link href="/">Home</Link>
          <Link href="/school">School</Link>
          <Link href="/ielts">IELTS</Link>

          {isAuth ? (
            <>
              <Link
                href="/dashboard"
                className="px-4 py-2 rounded-lg border"
              >
                Dashboard
              </Link>
              <button
                onClick={logout}
                className="px-4 py-2 rounded-lg bg-red-500 text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white"
            >
              Login
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          ref={menuRef}
          className="md:hidden absolute top-full left-0 w-full bg-white border-b shadow-lg px-4 py-4 space-y-2"
        >
          <Link className="block" href="/">Home</Link>
          <Link className="block" href="/school">School</Link>
          <Link className="block" href="/ielts">IELTS</Link>

          {isAuth ? (
            <>
              <Link className="block" href="/dashboard">
                Dashboard
              </Link>
              <button
                onClick={logout}
                className="block w-full text-left text-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <Link className="block text-indigo-600" href="/login">
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
