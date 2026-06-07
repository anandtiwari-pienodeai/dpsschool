import Link from "next/link";
import { GraduationCap, MapPin, Phone, Mail } from "lucide-react";
import { schoolInfo, navLinks } from "@/lib/data";

// Inline SVGs for brand icons (removed from lucide-react v1.x)
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon fill="white" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
  </svg>
);

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0f2460] text-white">
      {/* Main footer */}
      <div className="container-max px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              {/* TODO: Replace with real school logo using <Image> */}
              <div className="w-12 h-12 rounded-full bg-[#f59e0b] flex items-center justify-center">
                <GraduationCap className="w-7 h-7 text-[#0f2460]" />
              </div>
              <div>
                <p className="font-extrabold text-base text-white leading-tight max-w-[220px]">
                  {schoolInfo.name}
                </p>
                <p className="text-white/60 text-xs">Est. {schoolInfo.established}</p>
              </div>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed max-w-sm mb-5">
              A CBSE-affiliated co-educational school in Mungra Badshahpur, Jaunpur — nurturing
              excellence and building the leaders of tomorrow since {schoolInfo.established}.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {[
                { Icon: FacebookIcon, href: schoolInfo.social.facebook, label: "Facebook" },
                { Icon: XIcon, href: schoolInfo.social.twitter, label: "X (Twitter)" },
                { Icon: InstagramIcon, href: schoolInfo.social.instagram, label: "Instagram" },
                { Icon: YoutubeIcon, href: schoolInfo.social.youtube, label: "YouTube" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#f59e0b] flex items-center justify-center transition-colors group text-white/70 hover:text-[#0f2460]"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-5">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/65 hover:text-[#f59e0b] text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-5">
              Contact Info
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/65 text-sm">
                <MapPin className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
                {schoolInfo.location.full}
              </li>
              {schoolInfo.contact.phone.map((p) => (
                <li key={p} className="flex items-center gap-3 text-white/65 text-sm">
                  <Phone className="w-4 h-4 text-[#f59e0b] shrink-0" />
                  <a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-[#f59e0b] transition-colors">
                    {p}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-3 text-white/65 text-sm">
                <Mail className="w-4 h-4 text-[#f59e0b] shrink-0" />
                <a href={`mailto:${schoolInfo.contact.email}`} className="hover:text-[#f59e0b] transition-colors">
                  {schoolInfo.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-max px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/50 text-xs text-center sm:text-left">
            © {year} {schoolInfo.name}. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            CBSE Affiliated · Co-educational · Classes 1–10
          </p>
        </div>
      </div>
    </footer>
  );
}
