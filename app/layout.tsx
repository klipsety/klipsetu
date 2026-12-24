import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Klipsetu — Creator assets, all in one place",
  description: "Discover free creator resources, editing assets, sounds and overlays.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
