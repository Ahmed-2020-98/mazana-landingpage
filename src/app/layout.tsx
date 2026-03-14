import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["200", "300", "400", "500", "700", "800", "900"],
  display: "swap",
  variable: "--font-tajawal",
});

export const metadata: Metadata = {
  title: "مازنة للتطوير العقاري | Mazna Real Estate Development",
  description:
    "مازنة للتطوير العقاري - شريكك الموثوق في التطوير العقاري بالمملكة العربية السعودية. نقدم خدمات التطوير العقاري، الوساطة، البناء، وإدارة المشاريع بأعلى معايير الجودة.",
  keywords: [
    "مازنة",
    "تطوير عقاري",
    "عقارات السعودية",
    "الدمام",
    "الجبيل",
    "بناء",
    "وساطة عقارية",
  ],
  openGraph: {
    title: "مازنة للتطوير العقاري",
    description: "نصنع المستقبل العقاري بثقة وجودة",
    type: "website",
    locale: "ar_SA",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={tajawal.variable}>
      <body className="font-[family-name:var(--font-tajawal)] bg-white text-primary antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
