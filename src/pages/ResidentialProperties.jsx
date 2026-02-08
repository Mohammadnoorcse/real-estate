// pages/ResidentialProperties.jsx
import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const properties = [
  {
    id: 1,
    name: "SPIRETECH The Address",
    location: "Mohakhali DOHS, Dhaka",
    type: "Luxury Apartments",
    status: "Ready to Move",
    bedrooms: "3–4",
    size: "1800–3200 sqft",
    features: ["Infinity Pool", "Gym", "24/7 Security", "Smart Home"],
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: "On Request",
    slug: "/projects/the-address",
  },
  {
    id: 2,
    name: "SPIRETECH Amari",
    location: "Gulshan Avenue, Dhaka",
    type: "High-end Residences",
    status: "Ongoing",
    bedrooms: "3–5",
    size: "2200–4500 sqft",
    features: ["Rooftop Garden", "Clubhouse", "Concierge"],
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG9tZXxlbnwwfHwwfHx8MA%3D%3D",
    price: "BDT 25–45 Cr",
    slug: "/projects/amari",
  },
  {
    id: 3,
    name: "SPIRETECH Eminence",
    location: "Banani, Dhaka",
    type: "Premium Apartments",
    status: "Upcoming",
    bedrooms: "2–4",
    size: "1400–2800 sqft",
    features: ["Wellness Floor", "Kids Zone", "EV Charging"],
    image:
      "https://plus.unsplash.com/premium_photo-1661964014750-963a28aeddea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8aG9tZXxlbnwwfHwwfHx8MA%3D%3D",
    price: "BDT 18–32 Cr",
    slug: "/projects/eminence",
  },
  {
    id: 4,
    name: "SPIRETECH Palm Spring",
    location: "Bashundhara R/A, Dhaka",
    type: "Family Residences",
    status: "Ready to Move",
    bedrooms: "3–4",
    size: "1600–3000 sqft",
    features: ["Lake View", "Park", "Community Hall"],
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGxhbmRzY2FwZXxlbnwwfHwwfHx8MA%3D%3D",
    price: "BDT 15–28 Cr",
    slug: "/projects/palm-spring",
  },
  // Add more properties...
];

const categories = ["All", "Ongoing", "Ready to Move", "Upcoming", "Luxury"];

const ResidentialProperties = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const cardRefs = useRef([]);

  const filteredProperties =
    activeCategory === "All"
      ? properties
      : properties.filter(
          (p) => p.status === activeCategory || p.type.includes(activeCategory),
        );

  useEffect(() => {
    cardRefs.current.forEach((card, i) => {
      gsap.fromTo(
        card,
        { y: 80, opacity: 0, scale: 0.94 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          delay: i * 0.1,
        },
      );
    });
  }, [filteredProperties]); // re-animate when filter changes

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      {/* Hero */}
      <section className="relative py-28 md:py-40 bg-gradient-to-br from-gray-900 via-blue-950 to-indigo-950 text-white">
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_30%_70%,rgba(59,130,246,0.15),transparent_60%)]" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Residential Properties
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto">
            Discover timeless homes crafted with luxury, innovation, and care —
            where every detail reflects our commitment to extraordinary living.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3 py-5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm md:text-base font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {filteredProperties.length === 0 ? (
            <div className="text-center py-20 text-gray-500 dark:text-gray-400 text-xl">
              No properties found in this category.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {filteredProperties.map((property, idx) => (
                <a
                  key={property.id}
                  href={property.slug}
                  ref={(el) => (cardRefs.current[idx] = el)}
                  className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-blue-500 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 block"
                >
                  {/* Image */}
                  <div className="relative h-64 md:h-72 overflow-hidden">
                    <img
                      src={property.image}
                      alt={property.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 px-4 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-full">
                      {property.status}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 md:p-8">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {property.name}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-400 mb-4 flex items-center">
                      <span className="mr-2">📍</span> {property.location}
                    </p>

                    <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">
                          Type
                        </span>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {property.type}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">
                          Size
                        </span>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {property.size}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">
                          Bedrooms
                        </span>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {property.bedrooms}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">
                          Starting From
                        </span>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {property.price}
                        </p>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {property.features.map((f, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full"
                        >
                          {f}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-blue-600 dark:text-blue-400 font-medium group-hover:underline">
                        View Details →
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Find Your Dream Home Today
          </h2>
          <p className="text-xl mb-10 opacity-90">
            Our team is ready to help you discover the perfect residence.
          </p>
          <a
            href="/contact"
            className="inline-block px-10 py-5 bg-white text-blue-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors text-lg shadow-lg"
          >
            Schedule a Visit
          </a>
        </div>
      </section>
    </div>
  );
};

export default ResidentialProperties;
