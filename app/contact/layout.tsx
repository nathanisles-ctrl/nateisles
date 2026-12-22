import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Nate Isles",
  description:
    "Questions about OL Mastery, coaching, press, or the line.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
