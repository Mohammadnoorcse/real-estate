// pages/CompletedProperties.jsx
import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const completedProjects = [
  {
    id: 1,
    name: "SPIRETECH The Address",
    location: "Mohakhali DOHS, Dhaka",
    type: "Residential",
    handoverYear: "2023",
    units: "124 Luxury Apartments",
    status: "Handed Over",
    highlights: [
      "Infinity Pool",
      "Gym & Spa",
      "24/7 Security",
      "Smart Home Features",
    ],
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    slug: "/projects/the-address",
    testimonial:
      "A dream home that truly feels like forever — thank you SPIRETECH!",
  },
  {
    id: 2,
    name: "SPIRETECH Palm Spring",
    location: "Bashundhara R/A, Dhaka",
    type: "Residential",
    handoverYear: "2022",
    units: "210 Family Residences",
    status: "Handed Over",
    highlights: [
      "Lake View",
      "Central Park",
      "Kids Play Area",
      "Community Hall",
    ],
    image:
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGhvbWV8ZW58MHx8MHx8fDA%3D",
    slug: "/projects/palm-spring",
    testimonial:
      "Perfect blend of luxury and tranquility. Best decision we made.",
  },
  {
    id: 3,
    name: "SPIRETECH The Business Center",
    location: "Gulshan-1, Dhaka",
    type: "Commercial",
    handoverYear: "2021",
    units: "Office Floors + Retail Spaces",
    status: "Handed Over",
    highlights: [
      "High-Speed Elevators",
      "Centralized AC",
      "Backup Power",
      "Prime Location",
    ],
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG9tZXxlbnwwfHwwfHx8MA%3D%3D",
    slug: "/projects/the-business-center",
    testimonial:
      "Prestigious address for our corporate office — highly recommended.",
  },
  {
    id: 4,
    name: "SPIRETECH Signature Plaza",
    location: "Dhanmondi, Dhaka",
    type: "Commercial",
    handoverYear: "2020",
    units: "Retail + Office Complex",
    status: "Handed Over",
    highlights: [
      "High Footfall",
      "Modern Facade",
      "Ample Parking",
      "Food Court",
    ],
    image:
      "https://images.unsplash.com/photo-1542744095-291d1f67b221?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    slug: "/projects/signature-plaza",
    testimonial: "Our retail business has thrived here since day one.",
  },
  // Add more completed projects...
];

const categories = ["All", "Residential", "Commercial", "Mixed-Use"];

const CompletedProperties = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const cardRefs = useRef([]);

  const filteredProjects =
    activeCategory === "All"
      ? completedProjects
      : completedProjects.filter((p) => p.type === activeCategory);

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
  }, [filteredProjects]);

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      {/* Hero */}
      <section className="relative py-28 md:py-40 bg-gradient-to-br from-gray-900 via-blue-950 to-indigo-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_30%_70%,rgba(59,130,246,0.15),transparent_60%)]" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Completed Projects
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto">
            Trusted homes and business spaces already handed over — where
            families live happily and businesses thrive with pride.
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

      {/* Projects Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-20 text-gray-500 dark:text-gray-400 text-xl">
              No completed projects found in this category.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {filteredProjects.map((project, idx) => (
                <a
                  key={project.id}
                  href={project.slug}
                  ref={(el) => (cardRefs.current[idx] = el)}
                  className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-blue-500 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 block"
                >
                  {/* Image */}
                  <div className="relative h-64 md:h-72 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    <div className="absolute top-4 right-4 px-4 py-1.5 bg-green-600 text-white text-sm font-medium rounded-full">
                      Handed Over {project.handoverYear}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 md:p-8">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {project.name}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-400 mb-4 flex items-center">
                      <span className="mr-2">📍</span> {project.location}
                    </p>

                    <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">
                          Type
                        </span>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {project.type}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">
                          Handover
                        </span>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {project.handoverYear}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">
                          Units
                        </span>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {project.units}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">
                          Status
                        </span>
                        <p className="font-medium text-green-600 dark:text-green-400">
                          {project.status}
                        </p>
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.highlights.map((h, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 text-xs rounded-full"
                        >
                          {h}
                        </span>
                      ))}
                    </div>

                    {/* Testimonial Snippet */}
                    {project.testimonial && (
                      <div className="italic text-sm text-gray-600 dark:text-gray-400 border-l-4 border-blue-500 pl-4 mb-6">
                        “{project.testimonial}”
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <span className="text-blue-600 dark:text-blue-400 font-medium group-hover:underline">
                        View Gallery & Details →
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}

          {/* CTA */}
          <div className="text-center mt-16 md:mt-20">
            <a
              href="/contact"
              className="inline-block px-10 py-5 bg-blue-600 text-white font-semibold rounded-xl shadow-lg hover:bg-blue-700 transition-colors text-lg"
            >
              Book a Visit to Our Completed Projects
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CompletedProperties;
