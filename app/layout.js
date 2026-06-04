import { Bricolage_Grotesque } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"] });

export const metadata = {
  title: "TradeLock — Tes règles. Immuables.",
  description:
    "TradeLock rend tes règles de trading immuables. Tu les définis une fois. Tu ne peux plus les modifier. Même sous pression.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" data-theme="light" className="scroll-smooth">
      <body className={bricolage.className}>
        <div>
          <Toaster />
        </div>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
