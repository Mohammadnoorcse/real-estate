// pages/Businesses.jsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const businesses = [
  {
    name: "Square Feet Story by SPIRETECH",
    tagline: "Design & Build",
    description:
      "Premium turnkey interior design and construction services for homes and offices.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    link: "/square-feet-story",
    logo: "/logos/square-feet-story.png", // replace with actual logo
  },
  {
    name: "The Business Center",
    tagline: "Corporate Excellence",
    description:
      "Iconic commercial towers offering world-class office spaces in prime locations.",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG9tZXxlbnwwfHwwfHx8MA%3D%3D",
    link: "/the-business-center",
  },
  {
    name: "SPIRETECH Building Products",
    tagline: "Quality Materials",
    description:
      "Premium bricks, blocks, and construction materials trusted by builders nationwide.",
    image:
      "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    link: "/building-products",
  },
  {
    name: "The Daily Star Stellar Women",
    tagline: "Spark Your Inner Power",
    description:
      "An empowering initiative celebrating and supporting women's achievements.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    link: "/stellar-women",
  },
  {
    name: "Landscapers",
    tagline: "Green Living",
    description:
      "Creating sustainable, beautiful landscapes and rooftop gardens for modern living.",
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    link: "/landscapers",
  },
  {
    name: "FSS Fire Safety Services",
    tagline: "Safety First",
    description:
      "Advanced fire detection, suppression, and safety solutions for residential & commercial buildings.",
    image:
      "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    link: "/fss",
  },
];

const BusinessesPage = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(
        card,
        { y: 100, opacity: 0, scale: 0.92 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          delay: i * 0.15,
        },
      );
    });
  }, []);

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      {/* Hero */}
      <section className="relative py-32 md:py-40 bg-gradient-to-br from-gray-900 via-blue-950 to-indigo-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_70%,rgba(59,130,246,0.18),transparent_60%)]" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Our Businesses & Initiatives
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Beyond real estate — we build excellence across industries, creating
            value, sustainability, and positive impact since 1984.
          </p>
        </div>
      </section>

      {/* Businesses Grid */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {businesses.map((business, index) => (
              <a
                key={index}
                href={business.link}
                ref={(el) => (cardsRef.current[index] = el)}
                className="group relative bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-blue-500 transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 block"
              >
                {/* Image */}
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={business.image}
                    alt={business.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                  {/* Logo (optional - if you have logos) */}
                  {/* <div className="absolute top-6 left-6 w-20 h-20 bg-white/90 backdrop-blur-sm rounded-2xl p-3 shadow-lg">
                    <img src={business.logo} alt="" className="w-full h-full object-contain" />
                  </div> */}
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <h3 className="text-2xl md:text-3xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                    {business.name}
                  </h3>
                  <p className="text-lg font-medium text-blue-300 mb-3">
                    {business.tagline}
                  </p>
                  <p className="text-gray-200 opacity-90 line-clamp-2">
                    {business.description}
                  </p>

                  <div className="mt-6 flex items-center text-white font-medium group-hover:text-blue-300 transition-colors">
                    Explore More
                    <svg
                      className="ml-2 w-5 h-5 transform group-hover:translate-x-2 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </div>
                </div>

                {/* Shine Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-30 pointer-events-none bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 md:py-28 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
            One Vision. Multiple Impacts.
          </h2>
          <p className="text-xl md:text-2xl mb-10 opacity-95">
            From building homes to empowering women and ensuring safety — we're
            committed to creating a better tomorrow.
          </p>
          <a
            href="/contact"
            className="inline-block px-10 py-5 bg-white text-blue-700 font-semibold rounded-xl shadow-lg hover:bg-gray-100 transition-all text-lg"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  );
};

export default BusinessesPage;
