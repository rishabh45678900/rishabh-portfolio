import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rishabh Verma — Software Developer",
  description: "Portfolio of Rishabh Verma — backend engineering, full-stack products and AI.",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
