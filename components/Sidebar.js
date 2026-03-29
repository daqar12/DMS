"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
// Import Lucide icons
import { LayoutDashboard, Users, ReceiptIndianRupee } from "lucide-react";

const Sidebar = () => {
  const pathname = usePathname();

  const links = [
    {
      name: "Dashboard",
      href: "/",
      icon: LayoutDashboard
    },
    {
      name: "Users",
      href: "/users",
      icon: Users
    },
    {
      name: "Transactions",
      href: "/transactions",
      icon: ReceiptIndianRupee
    },
  ];

  return (
    <div className="w-64 bg-white text-black h-screen fixed top-0 left-0 border-r border-gray-200 transition-all duration-300 flex flex-col shadow-sm">
      {/* Header */}
      <div className="p-6 text-2xl font-bold border-b border-gray-100 uppercase tracking-wider">
        <span className="text-emerald-600">Admin</span> Panel
      </div>

      {/* Navigation */}
      <nav className="mt-8 flex-1">
        <ul className="space-y-2 px-4">
          {links.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;

            return (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`flex items-center gap-4 py-3 px-4 rounded-lg transition-all duration-200 group ${isActive
                      ? "bg-emerald-600 text-white shadow-md"
                      : "text-gray-600 hover:bg-emerald-50 hover:text-emerald-700 hover:translate-x-1"
                    }`}
                >
                  <Icon
                    size={22}
                    strokeWidth={isActive ? 2.5 : 2}
                    className={`transition-colors ${isActive ? "text-white" : "text-gray-400 group-hover:text-emerald-600"
                      }`}
                  />
                  <span className="font-medium">{link.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-6 border-t border-gray-100 text-sm text-gray-400 text-center">
        © 2026 Dashboard.
      </div>
    </div>
  );
};

export default Sidebar;