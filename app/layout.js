import { Noto_Serif_Bengali } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-serif-bengali",
  display: "swap",
});

export const metadata = {
  title: "Bayprostab - ব্যয় প্রস্তাব ও সম্পাদন",
  description: "Next.js Bayprostab & Bayprostab Execution with IndexedDB and Noto Serif Bengali",
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn" className={notoSerifBengali.variable}>
      <body className={`${notoSerifBengali.className} antialiased bg-white text-gray-800 min-h-screen`}>
        <header className="no-print sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link href="/" className="flex items-center" aria-label="Bayprostab home">
              <Image
                src="/logo/logo.png"
                alt="Bayprostab"
                width={96}
                height={48}
                priority
                className="h-10 w-auto object-contain"
              />
            </Link>
            <nav className="flex items-center space-x-2 sm:space-x-4 text-sm font-medium">
              <Link
                href="/bayprostab"
                className="px-3 py-1.5 rounded-md hover:bg-blue-50 text-gray-700 hover:text-blue-700 transition"
              >
                Bayprostab
              </Link>
              <Link
                href="/bayprostabexecution"
                className="px-3 py-1.5 rounded-md hover:bg-blue-50 text-gray-700 hover:text-blue-700 transition"
              >
                Bayprostab Execution
              </Link>
              <Link
                href="/rent"
                className="px-3 py-1.5 rounded-md hover:bg-blue-50 text-gray-700 hover:text-blue-700 transition"
              >
                House Rent
              </Link>
            </nav>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 pb-12">{children}</main>
      </body>
    </html>
  );
}
