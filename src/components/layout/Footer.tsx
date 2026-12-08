"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { footerColumns, site } from "@/lib/data";

/* Social links removed Dec 2026: the nexgenpublishers profiles are
   unverified, and the name is also used by other businesses. Add them
   back only once the owner confirms they belong to this agency. */

export default function Footer() {
  return (
    <footer className="border-t border-gold-500/10 bg-ink-900">
      {/* Grid updated to 5 columns: Brand | Services | Company | Legal | Contact */}
      <div className="container-site grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
        {/* Brand */}
        <div>
          <Link href="/home" className="inline-block">
            <Image
              src="/images/Nextgen.png"
              alt="NextGen Book Publishers"
              width={500}
              height={200}
              className="h-20 w-auto object-contain sm:h-24 md:h-28 lg:h-32 xl:h-40"
            />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
            A publishing house for authors who expect more from first
            idea to bookshelf, we craft books that endure.
          </p>
        </div>

        {/* Link columns Services, Company, Legal */}
        {footerColumns.map((col) => (
          <div key={col.title}>
            <h4 className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-400">
              {col.title}
            </h4>
            <ul className="mt-5 space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/65 transition-colors duration-300 hover:text-gold-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-400">
            Get in Touch
          </h4>
          <ul className="mt-5 space-y-4 text-sm text-cream/65">
            <li className="flex items-start gap-3">
              <Phone size={16} className="mt-0.5 shrink-0 text-gold-400" />
              <a href={site.phoneHref} className="transition-colors hover:text-gold-300">
                {site.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={16} className="mt-0.5 shrink-0 text-gold-400" />
              <a href={`mailto:${site.email}`} className="break-all transition-colors hover:text-gold-300">
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold-400" />
              <span>{site.address}</span>
            </li>
          </ul>
          <p className="mt-4 text-xs text-muted">{site.hours}</p>
        </div>
      </div>

      <div className="border-t border-gold-500/10">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          {/* Bottom bar links all 3 policy pages */}
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-gold-300">Privacy Policy</Link>
            <Link href="/terms" className="transition-colors hover:text-gold-300">Terms of Service</Link>
            <Link href="/cookies" className="transition-colors hover:text-gold-300">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}