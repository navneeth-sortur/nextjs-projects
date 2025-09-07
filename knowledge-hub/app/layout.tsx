import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ResourcesProvider } from "@/context/ResourcesContext";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Knowledge Hub",
  description: "Bookmark & notes hub in your browser"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full bg-gray-100">
      <body className="flex min-h-screen flex-col font-sans text-gray-900">
        <Navbar />
        <ResourcesProvider>
          <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
            {children}
          </main>
        </ResourcesProvider>
        <Footer />
      </body>
    </html>
  );
}
