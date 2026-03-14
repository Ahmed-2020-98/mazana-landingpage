import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { navLinks, services, contactInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/images/logo2.webp"
                alt="مازنة"
                width={40}
                height={40}
                className="h-10 w-auto brightness-0 invert"
              />
              <div>
                <p className="text-lg font-bold">مازنة</p>
                <p className="text-xs text-white/60">للتطوير العقاري</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-white/70">
              شريكك الموثوق في التطوير العقاري. نصنع المستقبل العقاري بثقة
              وجودة عالية تتجاوز التوقعات.
            </p>
          </div>

          <div>
            <h3 className="mb-6 text-base font-bold">روابط سريعة</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-base font-bold">خدماتنا</h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    href="/services"
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-base font-bold">تواصل معنا</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-white/70">
                <Phone size={18} className="mt-0.5 shrink-0 text-secondary" />
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="transition-colors hover:text-white"
                  dir="ltr"
                >
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/70">
                <Mail size={18} className="mt-0.5 shrink-0 text-secondary" />
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="transition-colors hover:text-white"
                  dir="ltr"
                >
                  {contactInfo.email}
                </a>
              </li>
              {contactInfo.offices.map((office) => (
                <li
                  key={office.label}
                  className="flex items-start gap-3 text-sm text-white/70"
                >
                  <MapPin
                    size={18}
                    className="mt-0.5 shrink-0 text-secondary"
                  />
                  <div>
                    <span className="block font-medium text-white/90">
                      {office.label}
                    </span>
                    {office.address}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} مازنة للتطوير العقاري. جميع الحقوق
            محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
