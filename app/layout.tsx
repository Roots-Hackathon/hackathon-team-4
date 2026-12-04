import type { Metadata } from "next";
import "./globals.css";

// הפונט והעיצוב נבחרים על ידי הצוות. Claude מוסיף את הפונט שבחרתם דרך next/font.

// לשנות לשם האתר ולתיאור שלו (מופיע בלשונית הדפדפן ובשיתוף בוואטסאפ)
export const metadata: Metadata = {
  title: "שם האתר",
  description: "משפט אחד שמסביר מה האתר נותן למבקר",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="he" dir="rtl" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
