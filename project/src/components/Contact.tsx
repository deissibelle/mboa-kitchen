import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';

export default function Contact() {
  return (
    <section id="contact" className="scroll-margin-section py-20 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-orange text-sm font-semibold tracking-[0.18em] uppercase mb-4 block">Contact</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-forest leading-tight mb-4 text-balance">
            Nous rendre visite
          </h2>
          <p className="text-charcoal/60 text-lg leading-relaxed">
            Au cœur de Yaoundé, ouvert toute la semaine pour vous accueillir.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Info card */}
          <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-sm space-y-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-burgundy/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-burgundy" strokeWidth={1.8} />
              </div>
              <div>
                <h3 className="font-serif text-lg text-forest mb-1">Adresse</h3>
                <p className="text-charcoal/60 text-sm leading-relaxed">{SITE_CONFIG.address}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-burgundy/10 flex items-center justify-center">
                <Phone className="w-5 h-5 text-burgundy" strokeWidth={1.8} />
              </div>
              <div>
                <h3 className="font-serif text-lg text-forest mb-1">Téléphone</h3>
                <a href={`tel:${SITE_CONFIG.phoneDisplay.replace(/\s/g, '')}`} className="text-charcoal/60 text-sm hover:text-orange transition-colors">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-burgundy/10 flex items-center justify-center">
                <Mail className="w-5 h-5 text-burgundy" strokeWidth={1.8} />
              </div>
              <div>
                <h3 className="font-serif text-lg text-forest mb-1">Email</h3>
                <a href={`mailto:${SITE_CONFIG.email}`} className="text-charcoal/60 text-sm hover:text-orange transition-colors">
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-burgundy/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-burgundy" strokeWidth={1.8} />
              </div>
              <div className="flex-grow">
                <h3 className="font-serif text-lg text-forest mb-3">Horaires d'ouverture</h3>
                <ul className="space-y-2">
                  {SITE_CONFIG.hours.map((h) => (
                    <li key={h.day} className="flex justify-between items-baseline text-sm border-b border-cream pb-2 last:border-0">
                      <span className="text-charcoal/70 font-medium">{h.day}</span>
                      <span className="text-charcoal/50">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Map / Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg min-h-[400px] lg:min-h-full">
            <iframe
              title="Localisation de Mboa Kitchen à Yaoundé"
              src="https://www.openstreetmap.org/export/embed.html?bbox=11.45%2C3.84%2C11.55%2C3.88&layer=mapnik&marker=3.86,11.50"
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
