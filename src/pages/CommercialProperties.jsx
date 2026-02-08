// pages/CommercialProperties.jsx
import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const commercialProperties = [
  {
    id: 1,
    name: "SPIRETECH The Business Center",
    location: "Gulshan-1, Dhaka",
    type: "Corporate Office Tower",
    status: "Ready to Move",
    floors: "G+12",
    area: "3,500 – 18,000 sqft per floor",
    features: [
      "Centralized AC",
      "High-Speed Elevators",
      "Backup Power",
      "24/7 Security",
    ],
    image:
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGhvbWV8ZW58MHx8MHx8fDA%3D",
    price: "BDT 350–450/sqft (Sale) | BDT 45–65/sqft (Rent)",
    slug: "/projects/the-business-center",
  },
  {
    id: 2,
    name: "SPIRETECH Nexus Tower",
    location: "Banani, Dhaka",
    type: "Mixed-Use Development",
    status: "Ongoing",
    floors: "G+18",
    area: "4,000 – 22,000 sqft per floor",
    features: [
      "Retail Podium",
      "Office Floors",
      "Food Court",
      "Underground Parking",
    ],
    image:
      "https://plus.unsplash.com/premium_photo-1676968002512-3eac82b1d847?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGhvbWV8ZW58MHx8MHx8fDA%3D",
    price: "BDT 420–520/sqft (Sale) | On Request (Rent)",
    slug: "/projects/nexus-tower",
  },
  {
    id: 3,
    name: "SPIRETECH Signature Plaza",
    location: "Dhanmondi, Dhaka",
    type: "Premium Retail & Office",
    status: "Ready to Move",
    floors: "G+8",
    area: "1,200 – 10,000 sqft",
    features: [
      "High Footfall Location",
      "Glass Facade",
      "Modern Lobby",
      "CCTV",
    ],
    image:
      "https://images.unsplash.com/photo-1542744095-291d1f67b221?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: "BDT 380–480/sqft (Sale) | BDT 55–75/sqft (Rent)",
    slug: "/projects/signature-plaza",
  },
  {
    id: 4,
    name: "SPIRETECH Corporate Hub",
    location: "Uttara Sector 7, Dhaka",
    type: "Business Complex",
    status: "Upcoming",
    floors: "G+15",
    area: "2,800 – 15,000 sqft per floor",
    features: [
      "Co-working Spaces",
      "Conference Rooms",
      "Rooftop Terrace",
      "EV Charging",
    ],
    image:
      "https://images.unsplash.com/photo-1498409785966-ab341407de6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: "BDT 300–400/sqft (Pre-launch)",
    slug: "/projects/corporate-hub",
  },
  // Add more projects...
];

const categories = [
  "All",
  "Office",
  "Retail",
  "Mixed-Use",
  "Ongoing",
  "Ready",
  "Upcoming",
];

const CommercialProperties = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const cardRefs = useRef([]);

  const filteredProperties =
    activeCategory === "All"
      ? commercialProperties
      : commercialProperties.filter(
          (p) =>
            p.status === activeCategory ||
            p.type.toLowerCase().includes(activeCategory.toLowerCase()),
        );

  useEffect(() => {
    cardRefs.current.forEach((card, i) => {
      gsap.fromTo(
        card,
        { y: 90, opacity: 0, scale: 0.93 },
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
          delay: i * 0.12,
        },
      );
    });
  }, [filteredProperties]);

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-28 md:py-40 bg-gradient-to-br from-gray-900 via-indigo-950 to-blue-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_70%,rgba(99,102,241,0.18),transparent_60%)]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Commercial Properties
          </h1>
          <p className="text-xl md:text-2xl text-indigo-200 max-w-4xl mx-auto leading-relaxed">
            Strategic business locations, modern office towers, premium retail
            spaces and mixed-use developments — designed for success and
            visibility.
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
                    ? "bg-indigo-600 text-white shadow-lg"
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
              No commercial properties found in this category.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {filteredProperties.map((property, idx) => (
                <a
                  key={property.id}
                  href={property.slug}
                  ref={(el) => (cardRefs.current[idx] = el)}
                  className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-indigo-500 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 block"
                >
                  {/* Image */}
                  <div className="relative h-64 md:h-72 overflow-hidden">
                    <img
                      src={property.image}
                      alt={property.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 px-4 py-1.5 bg-indigo-600 text-white text-sm font-medium rounded-full">
                      {property.status}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 md:p-8">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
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
                          Floors
                        </span>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {property.floors}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">
                          Area
                        </span>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {property.area}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">
                          Price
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
                          className="px-3 py-1 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-300 text-xs rounded-full"
                        >
                          {f}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-indigo-600 dark:text-indigo-400 font-medium group-hover:underline">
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-blue-700 text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Elevate Your Business?
          </h2>
          <p className="text-xl mb-10 opacity-95">
            Discover premium commercial spaces designed for productivity,
            prestige and growth.
          </p>
          <a
            href="/contact"
            className="inline-block px-10 py-5 bg-white text-indigo-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors text-lg shadow-lg"
          >
            Inquire Now
          </a>
        </div>
      </section>
    </div>
  );
};

export default CommercialProperties;
