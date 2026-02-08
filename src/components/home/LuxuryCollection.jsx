// components/LuxuryCollection.jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const collections = [
  {
    title: "Signature Residences",
    category: "Residential",
    description: "Timeless elegance with panoramic views and bespoke finishes",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    badge: "Exclusive",
    link: "/projects/signature-residences",
  },
  {
    title: "Infinity Living",
    category: "Luxury Rooftop",
    description: "Private infinity pools and sky lounges in the heart of the city",
    image: "https://thumbs.dreamstime.com/b/luxury-rooftop-infinity-pool-overlooking-city-skyline-dusk-modern-apartment-complex-features-lounge-chairs-wooden-deck-402405268.jpg",
    badge: "Flagship",
    link: "/projects/infinity-living",
  },
  {
    title: "Wellness Retreats",
    category: "Wellness Communities",
    description: "Biophilic design integrated with green spaces and premium amenities",
    image: "https://thumbs.dreamstime.com/b/bright-spacious-modern-gym-treadmills-weight-equipment-surrounded-large-windows-greenery-generative-ai-features-345286501.jpg",
    badge: "Premium",
    link: "/projects/wellness",
  },
  {
    title: "Prime Commercial",
    category: "Commercial",
    description: "Sophisticated business environments designed for prestige and productivity",
    image: "https://images.unsplash.com/photo-1497366811353-915e3c261e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    badge: "Corporate",
    link: "/projects/commercial",
  },
];

const LuxuryCollection = () => {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    // Section title fade + slide
    gsap.fromTo(
      sectionRef.current.querySelector('h2'),
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      }
    );

    // Cards staggered reveal
    cardRefs.current.forEach((card, i) => {
      gsap.fromTo(
        card,
        { y: 100, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          delay: i * 0.2,
        }
      );
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white tracking-tight">
            The Luxury Collection
          </h2>
          <p className="mt-5 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Curated masterpieces that redefine elevated living and sophisticated workspaces
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {collections.map((item, idx) => (
            <div
              key={idx}
              ref={(el) => (cardRefs.current[idx] = el)}
              className="group relative overflow-hidden rounded-2xl shadow-2xl bg-black aspect-[4/5] md:aspect-[3/4] transition-all duration-700 hover:shadow-3xl"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 brightness-75 group-hover:brightness-90"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Content */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                {/* Badge */}
                <span className="inline-block px-4 py-1.5 mb-4 text-xs md:text-sm font-semibold tracking-wider text-white bg-amber-700/80 rounded-full backdrop-blur-md border border-amber-500/30">
                  {item.badge}
                </span>

                {/* Title & Category */}
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                  {item.title}
                </h3>

                <span className="text-sm md:text-base text-amber-200 font-medium mb-3 block">
                  {item.category}
                </span>

                <p className="text-gray-200 text-sm md:text-base opacity-90 group-hover:opacity-100 transition-opacity line-clamp-3">
                  {item.description}
                </p>

                {/* View More */}
                <a
                  href={item.link}
                  className="mt-6 inline-flex items-center text-white font-medium hover:text-amber-300 transition-colors group/link"
                >
                  Explore Collection
                  <svg
                    className="ml-2 w-5 h-5 transform group-hover/link:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>

              {/* Subtle Hover Shine */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-30 pointer-events-none bg-gradient-to-r from-transparent via-white/15 to-transparent transition-opacity duration-700" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 md:mt-20">
          <a
            href="/projects"
            className="inline-block px-10 py-5 bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-white font-semibold text-lg rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            View All Collections
          </a>
        </div>
      </div>
    </section>
  );
};

export default LuxuryCollection;