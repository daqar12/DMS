import LayoutShell from "@/components/LayoutShell";
import "./globals.css";

export const metadata = {
  title: "Admin Dashboard",
  description: "Modern Admin Dashboard built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
