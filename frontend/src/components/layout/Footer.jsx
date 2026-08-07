import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube } from "lucide-react";

const links = {
  Services: ["Hair Cuts", "Coloring", "Treatments", "Styling", "Extensions"],
  Studio: ["About Us", "Our Team", "Gallery", "Careers", "Press"],
};

export default function Footer() {
  return (
    <footer className="bg-dark-2 border-t border-gold/20">
      <div className="max-w-6xl mx-auto px-10 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <div className="font-serif text-gold text-2xl tracking-widest mb-4">
            NEMI'S HAIR
          </div>
          <p className="text-muted text-sm leading-relaxed max-w-xs">
            Lagos's most sought-after luxury hair studio. Where every client
            leaves transformed.
          </p>
          <div className="flex gap-3 mt-6">
            <a
              href="https://instagram.com/nemishair"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 border border-gold/20 flex items-center justify-center text-muted hover:border-gold hover:text-pink-400 transition-all"
            >
              <Instagram size={16} />
            </a>
            <a
              href="https://twitter.com/nemishair"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 border border-gold/20 flex items-center justify-center text-muted hover:border-gold hover:text-sky-400 transition-all"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://facebook.com/nemishair"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 border border-gold/20 flex items-center justify-center text-muted hover:border-gold hover:text-blue-400 transition-all"
            >
              <Facebook size={16} />
            </a>
            <a
              href="https://youtube.com/@nemishair"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 border border-gold/20 flex items-center justify-center text-muted hover:border-gold hover:text-red-500 transition-all"
            >
              <Youtube size={16} />
            </a>
          </div>
        </div>

        {Object.entries(links).map(([title, items]) => (
          <div key={title}>
            <h4 className="text-xs tracking-widest uppercase text-gold mb-5">
              {title}
            </h4>
            <ul className="flex flex-col gap-2.5">
              {items.map((item) => (
                <li
                  key={item}
                  className="text-muted text-sm hover:text-ivory cursor-pointer transition-colors"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="text-xs tracking-widest uppercase text-gold mb-5">
            Contact
          </h4>
          <ul className="flex flex-col gap-2.5 text-sm text-muted">
            <li>📍 23 Adeola Odeku St, VI, Lagos</li>
            <li>
              <a
                href="tel:+2348012345678"
                className="hover:text-ivory transition-colors"
              >
                📞 +234 801 234 5678
              </a>
            </li>
            <li>
              <a
                href="mailto:hello@nemishair.com"
                className="hover:text-ivory transition-colors"
              >
                ✉️ hello@nemishair.com
              </a>
            </li>
            <li className="text-gold mt-3">Mon–Sat: 8am – 7pm</li>
            <li className="text-gold">Sunday: 10am – 4pm</li>
            <li className="mt-3">
              <a
                href="https://wa.me/2348012345678"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-gold/30 text-gold text-xs tracking-widest uppercase px-4 py-2.5 hover:bg-gold hover:text-dark transition-all"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-10 py-5 border-t border-gold/10 flex justify-between text-xs text-muted/60">
        <span>
          © {new Date().getFullYear()} Nemi&apos;s Hair. All rights reserved.
        </span>
        <span>Privacy Policy · Terms · Sitemap</span>
      </div>
    </footer>
  );
}
