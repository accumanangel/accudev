import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "Accu.Dev",
  description: "Developed by Accuman Angel Mafuva",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} text-sm antialiased`}>
        <div className="flex flex-col min-h-screen w-full">
          <div className="w-full bg-white/70 backdrop-blur sticky top-0 z-10 border-b border-gray-200">
            <nav className="flex items-center justify-between px-4 py-4 sm:max-w-1/2 mx-auto w-full">
              <div>
                <Link href={"/"} className="flex items-center gap-1">
                  <span className="bg-black h-[30px] w-[30px] rounded-full flex items-center justify-center text-white font-bold">
                    A
                  </span>

                  <strong>Accu.Dev</strong>
                </Link>
              </div>
              <div className="hidden sm:flex items-center gap-6">
                <Link href={"/"}>Home</Link>
                <Link href={"/"}>About</Link>
                <Link href={"/project"}>Projects</Link>
                <Link href={"/"}>Tech Stack</Link>
                <Link href={"/blog"}>Blog</Link>
              </div>
              <div>
                <Link
                  className="px-2 py-2 border border-gray-200 rounded font-medium"
                  href={"/"}
                >
                  Get In Touch
                </Link>
              </div>
            </nav>
          </div>
          <div className="flex flex-1">{children}</div>
          <div className="">footer</div>
        </div>
      </body>
    </html>
  );
}
