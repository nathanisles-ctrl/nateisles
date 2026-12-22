import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nateisles.com"),
  title: "Nate Isles | OL Mastery, the college-to-pro playbook for offensive linemen",
  description:
    "Offensive line coaching from Nate Isles, six pro seasons in the NFL, CFL and AFL. Pass sets, playbooks, film study, camp and the business side. $5 a month.",
  openGraph: {
    title: "What coaches forget to teach.",
    description: "OL Mastery: the college-to-pro playbook for offensive linemen, from Nate Isles.",
    type: "website",
  },
  twitter: { card: "summary_large_image", site: "@nateisles" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-obsidian text-bone font-body min-h-screen">
        <CustomCursor />
        <Nav />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
}
