import Logo from '@/components/Logo';
import { NAV_LINKS } from '@/data/site';

interface NavbarProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}

export default function Navbar({ isMenuOpen, setIsMenuOpen }: NavbarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-forest/95 backdrop-blur-md shadow-lg">
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2.5 group" aria-label="Mboa Kitchen — accueil">
            <Logo className="w-10 h-10 transition-transform group-hover:scale-105" />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-xl text-white tracking-wide">Mboa Kitchen</span>
              <span className="text-[10px] text-cream/60 tracking-[0.2em] uppercase mt-0.5">Yaoundé</span>
            </span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-cream/80 hover:text-orange transition-colors duration-200 relative group py-2"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <a
              href="#reservation"
              className="hidden sm:inline-flex items-center px-5 py-2.5 bg-orange text-white text-sm font-semibold rounded-full hover:bg-orange-dark transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Réserver
            </a>

            {/* Mobile toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden flex flex-col gap-1.5 p-2 text-cream"
              aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={isMenuOpen}
            >
              <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-400 ease-in-out bg-forest-dark ${isMenuOpen ? 'max-h-96 border-t border-cream/10' : 'max-h-0'}`}
      >
        <ul className="px-5 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block py-3 px-3 text-cream/90 hover:text-orange hover:bg-cream/5 rounded-lg transition-colors duration-200 font-medium"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#reservation"
              onClick={() => setIsMenuOpen(false)}
              className="block text-center py-3 bg-orange text-white font-semibold rounded-full"
            >
              Réserver une table
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
