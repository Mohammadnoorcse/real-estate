// components/BusinessesInitiatives.jsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const initiatives = [
  {
    name: "Square Feet Story",
    logo: "https://i.pinimg.com/564x/ab/f5/aa/abf5aabeb94c550b567b9a5297d79127.jpg", // replace with real logo URL
    description: "Design & Build by SPIRETECH",
  },
  {
    name: "The Business Center",
    logo: "https://i.pinimg.com/564x/33/b7/14/33b7143ff8dbd6dd3462980eaf1d6038.jpg",
    description: "",
  },
  {
    name: "Building Products",
    logo: "https://i.pinimg.com/originals/91/51/b8/9151b85ce24c5a8cac02aa4c6a061bb2.jpg",
    description: "",
  },
  {
    name: "Stellar Women",
    logo: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiun3HIOGDd26NvihuzOAEqJcNJoGIz_VYLVyWWyqMb1h_Chnob1RSkDmQPfIVCzdTmlcbNsx2u-WR9NpAqg1ztHu1wjWKWLaxhv7OEYZrAC7flnLK2rpm1CkM8OXBk7_HxPRKPw0RRDYyQFq9z41AH0mA6nda7dTYA_-y7XaG42GqSfotes3sSERKG/s0/modern-house-contemporary.jpg",
    description: "The Daily Star • Spark Your Inner Power",
  },
  {
    name: "Landscapers",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReTyZQo1uo1JV0DRiU4TlrcSVmCGw26ruIcg&s",
    description: "",
  },
  {
    name: "FSS",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPYvIBz59wqr71hxwXNUIkmyXl2RwsyrLtzQ&s",
    description: "Fire Safety Services",
  },
  // Add more if needed
];

const BusinessesInitiatives = () => {
  const titleRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    // Title animation
    gsap.fromTo(
      titleRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 85%",
        },
      },
    );

    // Cards staggered animation
    gsap.utils.toArray(cardRefs.current).forEach((card, i) => {
      gsap.fromTo(
        card,
        {
          y: 60,
          opacity: 0,
          scale: 0.94,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
          delay: i * 0.1,
        },
      );
    });
  }, []);

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center mb-12 md:mb-16">
          <h2
            ref={titleRef}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight"
          >
            BUSINESSES & INITIATIVES
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {initiatives.map((item, index) => (
            <div
              key={index}
              ref={(el) => (cardRefs.current[index] = el)}
              className="group relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Logo container */}
              <div className="h-44 md:h-48 flex items-center justify-center p-8 bg-white">
                <img
                  src={item.logo}
                  alt={item.name}
                  className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Footer info */}
              <div className="px-6 py-5 border-t border-gray-100 bg-gray-50">
                <h3 className="text-lg font-semibold text-gray-800 text-center group-hover:text-blue-700 transition-colors">
                  {item.name}
                </h3>
                {item.description && (
                  <p className="mt-1 text-sm text-gray-500 text-center">
                    {item.description}
                  </p>
                )}
              </div>

              {/* Subtle overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Optional CTA */}
        <div className="text-center mt-12">
          <a
            href="/businesses"
            className="inline-block px-8 py-4 bg-gray-800 text-white font-medium rounded-lg hover:bg-gray-900 transition-colors"
          >
            Learn More About Our Ventures
          </a>
        </div>
      </div>
    </section>
  );
};

export default BusinessesInitiatives;
