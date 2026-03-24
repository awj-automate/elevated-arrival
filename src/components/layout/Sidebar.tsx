"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Briefcase, Users, Bell, Plane } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/jobs", label: "Jobs", icon: Briefcase },
  { href: "/drivers", label: "Drivers", icon: Users },
  { href: "/alerts", label: "Alerts", icon: Bell },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-neutral-200 bg-white">
      {/* Brand */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center gap-3 px-7 py-8"
      >
        <motion.div
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 shadow-md shadow-amber-500/15"
          whileHover={{ scale: 1.08, rotate: -5 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          <Plane className="h-5 w-5 text-white" />
        </motion.div>
        <div className="flex flex-col">
          <span className="font-heading text-[15px] font-semibold tracking-wide text-neutral-900">
            Elevated Arrival
          </span>
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
            Nashville VIP
          </span>
        </div>
      </motion.div>

      <div className="mx-5 h-px bg-neutral-100" />

      <nav className="flex flex-1 flex-col gap-1 px-4 py-6">
        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
          Operations
        </p>
        {navItems.map((item, i) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;

          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
            >
              <Link
                href={item.href}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl px-4 py-2.5 text-[13px] font-medium transition-all duration-200",
                  isActive
                    ? "bg-amber-50 text-neutral-900 shadow-sm"
                    : "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-700 hover:translate-x-1"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full bg-amber-500"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon
                  className={cn(
                    "size-[18px] shrink-0 transition-colors",
                    isActive
                      ? "text-amber-600"
                      : "text-neutral-400 group-hover:text-neutral-500"
                  )}
                />
                {item.label}
                {isActive && (
                  <div className="ml-auto h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse-dot" />
                )}
              </Link>
            </motion.div>
          );
        })}
      </nav>

      <div className="mx-5 h-px bg-neutral-100" />
      <div className="px-7 py-5">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse-dot" />
          <p className="text-[11px] font-medium text-neutral-400">System Online</p>
        </div>
      </div>
    </aside>
  );
}
