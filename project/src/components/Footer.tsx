import Logo from '@/components/Logo';
import { Instagram, Facebook, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, NAV_LINKS } from '@/data/site';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <Logo className="w-10 h-10 transition-transform group-hover:scale-105" />
              <span className="font-serif text-xl text-white">Mboa Kitchen</span>
            </div>
            <p className="text-sm leading-relaxed text-cream/50 max-w-xs">
              Les saveurs du Cameroun, autrement. Une cuisine moderne ancrée dans la tradition, au cœur de Yaoundé.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h3 className="font-serif text-white text-base mb-4">Navigation</h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-cream/50 hover:text-orange transition-colors duration-200">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-white text-base mb-4">Contact</h3>
            <ul className="space-y-2.5 text-sm text-cream/50">
              <li>{SITE_CONFIG.address}</li>
              <li>
                <a href={`tel:${SITE_CONFIG.phoneDisplay.replace(/\s/g, '')}`} className="hover:text-orange transition-colors">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-orange transition-colors">
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Social + CTA */}
          <div>
            <h3 className="font-serif text-white text-base mb-4">Suivez-nous</h3>
            <div className="flex gap-3 mb-6">
              <a
                href="#"
                aria-label="Instagram"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-cream/10 hover:bg-orange transition-colors duration-200"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-cream/10 hover:bg-orange transition-colors duration-200"
              >
                <Facebook className="w-4.5 h-4.5" />
              </a>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-cream/10 hover:bg-orange transition-colors duration-200"
              >
                <MessageCircle className="w-4.5 h-4.5" />
              </a>
            </div>
            <a
              href="#reservation"
              className="inline-flex items-center px-5 py-2.5 bg-orange text-white text-sm font-semibold rounded-full hover:bg-orange-dark transition-colors duration-200"
            >
              Réserver une table
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cream/40">
            © {new Date().getFullYear()} Mboa Kitchen. Tous droits réservés.
          </p>
          <p className="text-xs text-cream/40">
            Conçu avec soin par Sibelle Web Studio.
          </p>
        </div>
      </div>
    </footer>
  );
}
