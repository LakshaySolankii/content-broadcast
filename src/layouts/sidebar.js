"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { cn } from "@/lib/utils";
import { ROLES } from "@/utils/constants";
import {
  LayoutDashboard,
  Upload,
  FileText,
  CheckCircle,
  List,
} from "lucide-react";

const teacherLinks = [
  { href: "/teacher", label: "Dashboard", icon: LayoutDashboard },
  { href: "/teacher/upload", label: "Upload Content", icon: Upload },
  { href: "/teacher/my-content", label: "My Content", icon: FileText },
];

const principalLinks = [
  { href: "/principal", label: "Dashboard", icon: LayoutDashboard },
  { href: "/principal/pending", label: "Pending Approvals", icon: CheckCircle },
  { href: "/principal/all-content", label: "All Content", icon: List },
];

export function Sidebar({ open, onClose }) {
  const { user } = useAuth();
  const pathname = usePathname();

  const links = user?.role === ROLES.TEACHER ? teacherLinks : principalLinks;

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-14 z-40 h-[calc(100vh-3.5rem)] w-64 border-r bg-background transition-transform duration-200 ease-in-out md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <nav className="flex flex-col gap-1 p-4">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
