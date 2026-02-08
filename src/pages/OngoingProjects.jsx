// pages/OngoingProjects.jsx
import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ongoingProjects = [
  {
    id: 1,
    name: "SPIRETECH Amari",
    location: "Gulshan Avenue, Dhaka",
    type: "Residential",
    status: "Ongoing",
    progress: 68,
    expectedHandover: "Q4 2026",
    floors: "G+32",
    units: "168 Luxury Apartments",
    highlights: ["Infinity Pool", "Sky Lounge", "Wellness Floor", "Smart Home"],
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    slug: "/projects/amari",
  },
  {
    id: 2,
    name: "SPIRETECH Nexus Tower",
    location: "Banani, Dhaka",
    type: "Mixed-Use",
    status: "Ongoing",
    progress: 45,
    expectedHandover: "Q2 2027",
    floors: "G+18",
    units: "Office + Retail + Food Court",
    highlights: [
      "High-Speed Elevators",
      "Rooftop Terrace",
      "Underground Parking",
    ],
    image:
      "https://plus.unsplash.com/premium_photo-1689609950112-d66095626efb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG9tZXxlbnwwfHwwfHx8MA%3D%3D",
    slug: "/projects/nexus-tower",
  },
  {
    id: 3,
    name: "SPIRETECH Eminence",
    location: "Banani Road 11, Dhaka",
    type: "Residential",
    status: "Ongoing",
    progress: 82,
    expectedHandover: "Q1 2026",
    floors: "G+16",
    units: "92 Apartments",
    highlights: ["Green Terrace", "Kids Zone", "Gym & Spa", "EV Charging"],
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG9tZXxlbnwwfHwwfHx8MA%3D%3D",
    slug: "/projects/eminence",
  },
  {
    id: 4,
    name: "SPIRETECH Corporate Hub",
    location: "Uttara Sector 7, Dhaka",
    type: "Commercial",
    status: "Ongoing",
    progress: 32,
    expectedHandover: "Q3 2027",
    floors: "G+15",
    units: "Office Floors + Co-working",
    highlights: ["Conference Center", "Modern Lobby", "Backup Power"],
    image:
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGhvbWV8ZW58MHx8MHx8fDA%3D",
    slug: "/projects/corporate-hub",
  },
  // Add more ongoing projects...
];

const categories = ["All", "Residential", "Commercial", "Mixed-Use"];

const OngoingProjects = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const cardRefs = useRef([]);

  const filteredProjects =
    activeCategory === "All"
      ? ongoingProjects
      : ongoingProjects.filter((p) => p.type === activeCategory);

  useEffect(() => {
    cardRefs.current.forEach((card, i) => {
      gsap.fromTo(
        card,
        { y: 90, opacity: 0, scale: 0.94 },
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
  }, [filteredProjects]);

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      {/* Hero */}
      <section className="relative py-28 md:py-40 bg-gradient-to-br from-gray-900 via-blue-950 to-indigo-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_30%_70%,rgba(59,130,246,0.15),transparent_60%)]" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Ongoing Projects
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto">
            Watch your future home or business space take shape — modern
            designs, premium locations, and uncompromising quality in progress.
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
                className={`px-6 py-2.5 rounded-full text-sm md:text-base font-medium transition-all ${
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
              No ongoing projects in this category at the moment.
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
                  {/* Image + Progress Overlay */}
                  <div className="relative h-64 md:h-72 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    {/* Progress Bar */}
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <div className="mb-2 flex justify-between text-sm text-white">
                        <span>Construction Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2.5">
                        <div
                          className="bg-blue-500 h-2.5 rounded-full transition-all duration-1000"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="absolute top-4 right-4 px-4 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-full">
                      Ongoing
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
                          {project.expectedHandover}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">
                          Floors
                        </span>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {project.floors}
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

                    <div className="flex items-center justify-between">
                      <span className="text-blue-600 dark:text-blue-400 font-medium group-hover:underline">
                        View Construction Updates →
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
              href="/construction-status"
              className="inline-block px-10 py-5 bg-blue-600 text-white font-semibold rounded-xl shadow-lg hover:bg-blue-700 transition-colors text-lg"
            >
              See Live Construction Status
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OngoingProjects;
