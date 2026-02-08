// components/Hero.jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const headlineRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    // Text animation
    gsap.timeline()
      .fromTo(
        headlineRef.current,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
      )
      .fromTo(
        subRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, ease: "power3.out" },
        "-=0.8"
      )
      .fromTo(
        ctaRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
        "-=0.8"
      );

    // Floating cards animation with slight parallax
    cardsRef.current.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 120 + index * 20,
          opacity: 0,
          rotation: index % 2 === 0 ? -6 : 6,
        },
        {
          y: 0,
          opacity: 1,
          rotation: 0,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          delay: index * 0.15,
        }
      );

      // Subtle floating animation
      gsap.to(card, {
        y: index % 2 === 0 ? "-=20" : "+=20",
        duration: 6 + index,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-950 pb-[10rem]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://thumbs.dreamstime.com/b/luxury-nyc-penthouse-terrace-infinity-pool-dusk-modern-apartment-balcony-overlooks-illuminated-city-skyline-upscale-urban-407266407.jpg"
          alt="Luxury rooftop infinity pool"
          className="w-full h-full object-cover brightness-50 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center md:text-left">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Text */}
          <div>
            <h1
              ref={headlineRef}
              className="text-4xl sm:text-5xl md:text-6xl  font-bold text-white leading-tight tracking-tight mb-6"
            >
              Elevate Your Lifestyle
              <br />
              <span className="text-blue-400">Discover True Luxury</span>
            </h1>

            <p
              ref={subRef}
              className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl"
            >
              Experience world-class residences with breathtaking views, wellness communities, and timeless elegance — crafted since 1984.
            </p>

            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start">
              <a
                href="#projects"
                className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg rounded-lg transition-all transform hover:scale-105 shadow-lg"
              >
                Explore Projects
              </a>
              <a
                href="#contact"
                className="inline-block px-8 py-4 bg-transparent border-2 border-white/60 hover:border-white text-white font-semibold text-lg rounded-lg transition-all hover:bg-white/10"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* Right - Floating Cards */}
          <div className="hidden md:grid grid-cols-2 gap-6 relative">
            {[
              {
                src: "https://thumbs.dreamstime.com/b/luxury-rooftop-infinity-pool-overlooking-city-skyline-dusk-modern-apartment-complex-features-lounge-chairs-wooden-deck-402405268.jpg",
                alt: "Rooftop Pool",
                label: "Infinity Views",
              },
              {
                src: "https://thumbs.dreamstime.com/b/stunning-view-city-skyline-modern-apartment-stylish-interior-large-windows-sunset-406791091.jpg",
                alt: "Luxury Interior",
                label: "Modern Elegance",
              },
              {
                src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4RoyAgJiUEGigbSAL9slSQ3gx2q5ui7mA5A&s",
                alt: "Green Terrace",
                label: "Wellness Living",
              },
              {
                src: "https://images.squarespace-cdn.com/content/v1/5696733025981d28a35ef8ab/a6ee8679-f3b1-4326-b6e6-46f01a5acc82/38.jpg",
                alt: "Premium Gym",
                label: "Wellness Spaces",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                ref={(el) => (cardsRef.current[idx] = el)}
                className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 transform-gpu"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-64 object-cover transition-transform duration-700 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="px-4 py-1.5 bg-white/20 backdrop-blur-sm text-white text-sm font-medium rounded-full">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-8 h-12 border-2 border-white/50 rounded-full flex items-center justify-center">
          <div className="w-1.5 h-3 bg-white rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;