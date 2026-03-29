"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import Sidebar from "./Sidebar";
import TopHeader from "./TopHeader";

export default function LayoutShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  // Simple authentication check
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn && pathname !== "/login") {
      router.push("/login");
    }
  }, [pathname, router]);

  // If we are on the login page, don't show the sidebar and header
  const isLoginPage = pathname === "/login";

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 ml-64">
        <TopHeader />
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
