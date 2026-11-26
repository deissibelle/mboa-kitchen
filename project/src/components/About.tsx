import { Leaf, Flame, Heart } from 'lucide-react';

const values = [
  {
    icon: Leaf,
    title: 'Ingrédients locaux',
    text: 'Nous sélectionnons les meilleurs produits du terroir camerounais, directement auprès de producteurs de la région.',
  },
  {
    icon: Flame,
    title: 'Savoir-faire braisé',
    text: 'Le feu de bois et la braise sont au cœur de notre cuisine. Des techniques ancestrales maîtrisées avec précision.',
  },
  {
    icon: Heart,
    title: 'Hospitalité sincère',
    text: 'Chaque hôte est reçu comme un membre de la famille. La chaleur camerounaise, dans toute son authenticité.',
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-margin-section py-20 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Images */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/8629048/pexels-photo-8629048.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Chef de Mboa Kitchen en train de préparer un plat"
                className="w-full h-[420px] lg:h-[520px] object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 lg:-right-8 w-44 h-44 lg:w-56 lg:h-56 rounded-2xl overflow-hidden shadow-2xl border-4 border-cream">
              <img
                src="https://images.pexels.com/photos/37256027/pexels-photo-37256027.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Viandes braisées au charbon"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <span className="text-orange text-sm font-semibold tracking-[0.18em] uppercase mb-4 block">Notre histoire</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-forest leading-tight mb-6 text-balance">
              Une cuisine qui célèbre l'âme du Cameroun
            </h2>
            <p className="text-charcoal/70 text-lg leading-relaxed mb-6">
              Mboa Kitchen est né d'une conviction simple : la gastronomie camerounaise mérite une table qui la magnifie. Nous honorons les recettes transmises de génération en génération, tout en leur insufflant une touche résolument contemporaine.
            </p>
            <p className="text-charcoal/60 leading-relaxed mb-10">
              Chaque assiette est une invitation au voyage — des hauts plateaux de l'Ouest aux côtes du Littoral, en passant par les saveurs incandescentes du Nord. Ici, la tradition rencontre l'élégance.
            </p>

            <div className="space-y-6">
              {values.map((v) => (
                <div key={v.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-burgundy/10 flex items-center justify-center">
                    <v.icon className="w-5 h-5 text-burgundy" strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-forest mb-1">{v.title}</h3>
                    <p className="text-charcoal/60 text-sm leading-relaxed">{v.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
