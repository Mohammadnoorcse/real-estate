// components/LuxuryFeatures.jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: "CLASSIC",
    description: "Timeless elegance meets modern comfort",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // or use your own rooftop terrace image
    label: "LUXURY",
  },
  {
    title: "LUXURY",
    description: "Exclusive rooftop living with infinity views",
    image: "https://thumbs.dreamstime.com/b/luxury-rooftop-terrace-infinity-pool-overlooks-nyc-skyline-dusk-modern-penthouse-offers-elegant-city-living-panoramic-411779475.jpg",
    label: "ROOFTOP",
  },
  {
    title: "WELLNESS COMMUNITIES",
    description: "Nature-integrated spaces for mind & body",
    image: "https://thumbs.dreamstime.com/b/bright-spacious-modern-gym-treadmills-weight-equipment-surrounded-large-windows-greenery-generative-ai-features-345286501.jpg",
    label: "WELLNESS",
  },
  {
    title: "COMMERCIAL",
    description: "Premium environments designed for success",
    image: "https://cdn.speedsize.com/e0ef94ef-bbea-450b-a400-575c3145c135/www.tilebar.com/learn/wp-content/uploads/2021/06/ss1-slbirbror30x60.jpg",
    label: "COMMERCIAL",
  },
];

const LuxuryFeatures = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card, index) => {
      gsap.fromTo(
        card,
        { y: 80, opacity: 0, scale: 0.92 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          delay: index * 0.15,
        }
      );
    });
  }, []);

  return (
    <section className="py-16 md:py-24 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">
            Discover Extraordinary Living
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Where luxury, wellness, and sophistication come together in perfect harmony
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              ref={(el) => (cardsRef.current[idx] = el)}
              className="group relative overflow-hidden rounded-2xl shadow-xl bg-black aspect-[4/5] md:aspect-square"
            >
              {/* Image */}
              <img
                src={feature.image}
                alt={feature.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-75 group-hover:brightness-90"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                <span className="inline-block px-4 py-1.5 mb-3 text-xs md:text-sm font-semibold tracking-wider text-white bg-orange-600/80 rounded-full backdrop-blur-sm">
                  {feature.label}
                </span>

                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  {feature.title}
                </h3>

                <p className="text-gray-200 text-sm md:text-base opacity-90 group-hover:opacity-100 transition-opacity">
                  {feature.description}
                </p>
              </div>

              {/* Subtle Shine Effect on Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-30 pointer-events-none bg-gradient-to-r from-transparent via-white/10 to-transparent transition-opacity duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LuxuryFeatures;