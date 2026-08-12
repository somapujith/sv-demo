import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Studioverse Intelligence Marketplace",
  description: "The intelligent market for film and content rights.",
  other: { "codex-preview": "development" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
