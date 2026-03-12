import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BTS ARMY Memory Card Generator | Arirang Concert",
  description:
    "Create your personalized BTS Arirang concert memory card. Pick your bias, describe your mood, and let AI craft a unique memory just for you. Share to Instagram & X. Made for ARMY 💜",
  openGraph: {
    title: "BTS ARMY Memory Card Generator",
    description: "Turn your concert moment into a shareable memory card, crafted by AI for ARMY 💜",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
