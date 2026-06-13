import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Domain Frontrunning Blocker — Protect Your Domain Searches",
  description: "Proxy domain availability searches through anonymized channels to prevent registrars from frontrunning your domain ideas."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b9468ca3-23ed-479a-8a47-cd08be2ada3e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
