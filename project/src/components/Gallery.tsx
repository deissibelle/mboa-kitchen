const galleryImages = [
  {
    src: 'https://images.pexels.com/photos/13994299/pexels-photo-13994299.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Assortiment de plats camerounais en flat lay',
    span: 'lg:col-span-2 lg:row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/16014227/pexels-photo-16014227.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Plateau de grillades mixtes',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/27556971/pexels-photo-27556971.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Plantains frits dorés',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/12181763/pexels-photo-12181763.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Ambiance soirée au restaurant',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/29962541/pexels-photo-29962541.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Plat de poisson grillé garni',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/5041489/pexels-photo-5041489.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Plateau de fruits de mer et accompagnements',
    span: 'lg:col-span-2',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-margin-section py-20 lg:py-32 bg-forest">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-orange-light text-sm font-semibold tracking-[0.18em] uppercase mb-4 block">Galerie</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-cream leading-tight mb-4 text-balance">
            L'art culinaire en images
          </h2>
          <p className="text-cream/60 text-lg leading-relaxed">
            Un aperçu de nos créations et de l'atmosphère qui vous attend chez Mboa Kitchen.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[180px] lg:auto-rows-[220px] gap-3 lg:gap-4">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-xl ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-forest-dark/0 group-hover:bg-forest-dark/20 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
