"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import {
  FiMenu,
  FiX,
  FiHome,
  FiBook,
  FiLayers,
  FiFolder,
  FiChevronLeft,
  FiChevronRight,
  FiUser,
} from "react-icons/fi";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const sidebarRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!localStorage.getItem("demo-auth")) {
      router.replace("/login");
    }
  }, [router]);

  // GSAP entrance animation
  useEffect(() => {
    if (sidebarRef.current && mainRef.current) {
      gsap.fromTo(
        sidebarRef.current,
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
      );
      gsap.fromTo(
        mainRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, delay: 0.2, ease: "power3.out" }
      );
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("demo-auth");
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-gradient-to-br from-indigo-50 via-slate-50 to-blue-50">
      {/* Soft animated background blobs */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-[400px] h-[400px] bg-indigo-300/20 rounded-full blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[300px] h-[300px] bg-blue-300/20 rounded-full blur-3xl animate-pulse" />

      {/* Top Bar */}
      <header className="h-18 bg-white/80 backdrop-blur border-b flex items-center justify-between px-4 md:px-6 z-30 relative">
        <div className="flex items-center gap-3">
          <button className="md:hidden text-xl" onClick={() => setOpen(true)}>
            <FiMenu />
          </button>

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden md:flex items-center justify-center w-9 h-9 rounded-full border border-slate-200 bg-white hover:bg-indigo-50 text-slate-700 shadow-sm"
          >
            {collapsed ? <FiChevronRight size={18} /> : <FiChevronLeft size={18} />}
          </button>

          <div>
            <h1 className="text-base font-semibold text-slate-900">
              MapleTree Education
            </h1>
            <p className="text-[10px] text-slate-500">
              Student Learning Portal
            </p>
          </div>
        </div>

        <button
          onClick={() => setProfileOpen(true)}
          className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-indigo-50"
        >
          <div className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs">
            <FiUser />
          </div>
          <span className="hidden sm:block text-xs text-slate-600">
            student@demo.com
          </span>
        </button>
      </header>

      {/* Body */}
      <div className="flex flex-1 relative">
        {open && (
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-10 bg-black/40 md:hidden"
          />
        )}

   {/* Sidebar */}
<aside
  className={`fixed md:relative top-14 md:top-0 left-0 h-[calc(100vh-3.5rem)] md:h-auto
  bg-gradient-to-br from-indigo-50/90 via-slate-50/90 to-blue-50/90
  backdrop-blur-md border-r border-white/40
  transition-transform duration-300 z-20
  ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0
  ${collapsed ? "md:w-16" : "md:w-64"} w-64`}
>

  {/* Mobile header */}
  <div className="md:hidden flex items-center justify-between px-4 py-2 border-b mt-4">
    <span className="font-medium text-slate-900">Menu</span>
    <button onClick={() => setOpen(false)} className="text-lg">
      <FiX />
    </button>
  </div>

  <nav className="h-full flex flex-col p-4 text-sm overflow-y-auto relative overflow-visible">
    {[
      ["Dashboard", "/dashboard", <FiHome />],
      ["Curriculum", "/dashboard/curriculum", <FiLayers />],
      ["Courses", "/dashboard/course/cambridge", <FiBook />],
      ["E-Library", "/dashboard/library", <FiFolder />],
    ].map(([t, h, icon]) => (
      <Link
        key={t as string}
        href={h as string}
        onClick={() => setOpen(false)}
        className="group relative flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-indigo-50 text-slate-700"
      >
        <span className="text-lg">{icon}</span>

        <span className={`${collapsed ? "md:hidden" : ""} block`}>
          {t}
        </span>

      </Link>
    ))}
  </nav>
</aside>


        {/* Main */}
        <main
          ref={mainRef}
          className="flex-1 px-4 md:px-8 py-6 overflow-y-auto relative"
        >
          {children}
        </main>
      </div>

      {/* Profile Overlay */}
      {profileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setProfileOpen(false)}
        />
      )}

      {/* Profile Panel */}
      <aside
        className={`fixed z-50 inset-y-0 right-0 w-72 bg-white border-l shadow-xl transition-transform duration-300
        ${profileOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-5 border-b flex justify-between items-center">
          <div>
            <h3 className="font-semibold text-slate-900 text-sm">
              Student Profile
            </h3>
            <p className="text-[10px] text-slate-500">
              student@demo.com
            </p>
          </div>
          <button onClick={() => setProfileOpen(false)}>
            <FiX />
          </button>
        </div>

        <div className="p-5 space-y-4 text-sm">
          <div className="p-3 rounded-lg bg-slate-50 border">
            <p className="text-slate-500 text-[10px] mb-1">Name</p>
            <p className="font-medium text-sm">Demo Student</p>
          </div>

          <button
            onClick={logout}
            className="w-full mt-6 px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 text-sm"
          >
            Logout
          </button>
        </div>
      </aside>
    </div>
  );
} 

