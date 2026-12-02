"use client";

import { useLogOut } from "@/hooks/auth/useLogOut";
import Navbar from "@/layouts/dashboard/Navbar";
import Sidebar from "@/layouts/dashboard/Sidebar";
import { sideBarRoutesForAdmin } from "@/services/json/routes";
import { useCommon } from "@/store/useCommon";
import { ArrowLeft, X } from "lucide-react";
import { Inter } from "next/font/google";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const inter = Inter({ subsets: ["latin"] });

function Layout({ children }: { children: React.ReactNode }) {
  const { menuOpener, menuOpenFunction } = useCommon();
  const currentPath = usePathname();
  const {mutate:logOutFunc, isPending} = useLogOut();

  return (
    <div
      className={`${inter.className} w-full h-dvh flex flex-col overflow-hidden relative bg-neutral-950`}
    >
      {/* Full-Screen Backdrop */}
      <div
        onClick={() => menuOpenFunction()}
        className={`fixed inset-0 z-40 md:hidden bg-black/60 backdrop-blur-md transition-opacity duration-300 ${
          menuOpener
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile Slide-Over Admin Drawer */}
      <aside
        id="admin-menu"
        className={`fixed inset-y-0 left-0 z-50 w-[78%] max-w-72.5 md:hidden flex flex-col justify-between bg-neutral-950 border-r border-neutral-800/80 rounded-r-3xl p-5 shadow-2xl transition-transform duration-300 ease-out ${
          menuOpener
            ? "translate-x-0 pointer-events-auto"
            : "-translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-6">
          {/* Compact Horizontal Profile Header + Close Button */}
          <div className="flex items-start justify-between gap-2 pb-5 border-b border-neutral-800/80 pt-1">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="h-12 w-12 shrink-0 rounded-xl bg-neutral-900 border border-neutral-800 overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-no-repeat"
                  style={{
                    backgroundImage: `url('/self.png')`,
                    backgroundSize: "100%",
                    backgroundPosition: "50% -40%",
                  }}
                />
              </div>
              <div className="min-w-0 flex flex-col">
                <h1 className="text-sm font-semibold text-white truncate">
                  Sougata Bhunia
                </h1>
                <p className="text-xs text-neutral-400 truncate">
                  Frontend Engineer
                </p>
                <div className="mt-1.5 inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-medium uppercase tracking-wider text-neutral-400">
                    Admin Console
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => menuOpenFunction()}
              aria-label="Close navigation menu"
              className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors shrink-0"
            >
              <X size={18} />
            </button>
          </div>

          {/* Admin Navigation Links */}
          <nav className="flex flex-col gap-1.5">
            <span className="px-3 mb-1 text-[10px] font-semibold uppercase tracking-widest text-neutral-500">
              Workspace
            </span>

            {sideBarRoutesForAdmin.map((item) => {
              const Icon = item.icon;
              const isActive = item.path === currentPath;

              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => menuOpenFunction()}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-white text-neutral-950 shadow-xs"
                      : "text-neutral-400 hover:bg-neutral-900 hover:text-white active:scale-[0.98]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {Icon && (
                      <Icon
                        size={17}
                        className={
                          isActive ? "text-neutral-950" : "text-neutral-500"
                        }
                      />
                    )}
                    {item.pathName}
                  </span>

                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-neutral-950" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Drawer Footer */}
        <div className="pt-4 border-t border-neutral-800/80 flex flex-col gap-3">
          <Link
            href="/"
            onClick={() => menuOpenFunction()}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-neutral-800"
          >
            <ArrowLeft size={14} />
            Back to Portfolio
          </Link>
          <button onClick={() => logOutFunc()} disabled={isPending} className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 border border-neutral-800 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-red-800">Logout</button>
          <p className="text-center text-[11px] text-neutral-600">
            © {new Date().getFullYear()} Sougata Bhunia
          </p>
        </div>
      </aside>

      {/* Mobile Top Navbar */}
      <div className="w-full h-16 shrink-0 block md:hidden">
        <Navbar />
      </div>

      {/* Main App Shell */}
      <div className="relative flex-1 min-h-0 w-full flex justify-between">
        <div className="w-[15%] hidden md:block h-full">
          <Sidebar />
        </div>
        <div className="w-full md:w-[85%] h-full bg-neutral-950 md:pt-5 md:pr-5">
          <div className="w-full h-full bg-white md:rounded-t-4xl overflow-hidden">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Layout;