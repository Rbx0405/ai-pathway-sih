"use client";

import Link from "next/link";
import { Menu, X, Moon, Sun, User, LogIn, UserPlus } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("theme") : null;
    const prefersDark =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldDark = stored ? stored === "dark" : prefersDark;
    setIsDark(shouldDark);
    document.documentElement.classList.toggle("dark", shouldDark);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  const links = [
    { href: "/", label: "Home" },
    { href: "/more", label: "More" },
    { href: "/login", label: "Login" },
    { href: "/signup", label: "Signup" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-black/40 backdrop-blur border-b border-black/10 dark:border-white/10">
      <nav className="container-responsive flex items-center justify-between h-14">
        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setUserOpen((v) => !v)}
              className="p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
              aria-label="Open auth menu"
              title="Login / Signup"
            >
              <User size={18} />
            </button>
            {userOpen && (
              <div className="absolute left-0 mt-2 min-w-36 rounded-md border border-black/10 dark:border-white/10 bg-white dark:bg-black shadow-lg z-50">
                <ul className="py-1 text-sm">
                  <li>
                    <Link
                      href="/login"
                      className="block px-3 py-2 hover:bg-black/5 dark:hover:bg-white/10"
                      onClick={() => setUserOpen(false)}
                    >
                      <span className="inline-flex items-center gap-2">
                        <LogIn size={16} /> Login
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/signup"
                      className="block px-3 py-2 hover:bg-black/5 dark:hover:bg-white/10"
                      onClick={() => setUserOpen(false)}
                    >
                      <span className="inline-flex items-center gap-2">
                        <UserPlus size={16} /> Signup
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
            )}
          </div>
          <Link href="/" className="font-semibold tracking-tight">
            AI Learning Path
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
            aria-label="Toggle theme"
            title={isDark ? "Switch to light" : "Switch to dark"}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="sm:hidden p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
            aria-label="Toggle Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <ul className="hidden sm:flex gap-6 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:underline underline-offset-4">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {open && (
        <div className="sm:hidden border-t border-black/10 dark:border-white/10">
          <ul className="container-responsive py-2 space-y-2">
            <li>
              <button
                onClick={toggleTheme}
                className="w-full text-left block py-2 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
              >
                {isDark ? "Switch to light" : "Switch to dark"}
              </button>
            </li>
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block py-2"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
