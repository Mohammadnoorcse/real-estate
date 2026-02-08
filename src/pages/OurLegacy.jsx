// pages/OurLegacy.jsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  {
    year: "1984",
    title: "The Beginning",
    description:
      "SPIRETECH was founded with a vision to bring quality housing and trust to the people of Bangladesh. What started as a small team with big dreams laid the foundation for decades of excellence.",
    image:
      "https://plus.unsplash.com/premium_photo-1689609950112-d66095626efb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG9tZXxlbnwwfHwwfHx8MA%3D%3D",
    align: "left",
  },
  {
    year: "1990s",
    title: "First Landmarks",
    description:
      "Delivery of early residential projects in prime Dhaka locations. These developments established SPIRETECH as a reliable name in private housing.",
    image:
      "https://plus.unsplash.com/premium_photo-1661964014750-963a28aeddea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8aG9tZXxlbnwwfHwwfHx8MA%3D%3D",
    align: "right",
  },
  {
    year: "2005",
    title: "Expansion & Innovation",
    description:
      "Introduction of modern architectural designs, larger townships, and integrated commercial spaces — setting new standards in the industry.",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG9tZXxlbnwwfHwwfHx8MA%3D%3D",
    align: "left",
  },
  {
    year: "2015",
    title: "Luxury & Wellness Era",
    description:
      "Launch of premium residences with rooftop infinity pools, green communities, and wellness-focused living — redefining luxury in Bangladesh.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    align: "right",
  },
  {
    year: "Today",
    title: "A Lasting Legacy",
    description:
      "Hundreds of delivered projects, thousands of happy families, and a strong pipeline of future landmarks. SPIRETECH continues to build not just homes, but trust, community, and heritage.",
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    align: "left",
    highlight: true,
  },
];

const OurLegacy = () => {
  const timelineRefs = useRef([]);

  useEffect(() => {
    timelineRefs.current.forEach((el, i) => {
      gsap.fromTo(
        el,
        {
          opacity: 0,
          x: i % 2 === 0 ? -80 : 80,
          y: 40,
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
          delay: i * 0.2,
        },
      );
    });

    // Timeline line animation
    gsap.fromTo(
      ".timeline-line",
      { scaleY: 0 },
      {
        scaleY: 1,
        transformOrigin: "top",
        duration: 2.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".timeline-container",
          start: "top 10%",
          end: "bottom 90%",
          scrub: true,
        },
      },
    );
  }, []);

  return (
    <div className="bg-gray-50 dark:bg-gray-950">
      {/* Hero */}
      <section className="relative py-32 md:py-40 bg-gradient-to-br from-gray-900 via-blue-950 to-gray-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(59,130,246,0.12),transparent_60%)]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Our Legacy
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Since 1984, we have built more than homes — we have built trust,
            communities, and a heritage of excellence that spans generations.
          </p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 md:py-32 relative">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="relative timeline-container">
            {/* Vertical Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-300 dark:bg-gray-700 rounded-full timeline-line hidden md:block" />

            {milestones.map((milestone, index) => (
              <div
                key={index}
                ref={(el) => (timelineRefs.current[index] = el)}
                className={`flex flex-col md:flex-row items-center mb-16 md:mb-24 last:mb-0 ${
                  milestone.align === "left"
                    ? "md:justify-start"
                    : "md:justify-end"
                }`}
              >
                {/* Year Circle */}
                <div className="z-10 flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-full bg-white dark:bg-gray-800 border-4 border-blue-600 shadow-lg text-2xl md:text-3xl font-bold text-blue-600 mb-6 md:mb-0">
                  {milestone.year}
                </div>

                {/* Content Card */}
                <div
                  className={`w-full md:w-5/12 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-10 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-2xl hover:border-blue-500 ${
                    milestone.align === "left" ? "md:mr-12" : "md:ml-12"
                  } ${milestone.highlight ? "ring-2 ring-blue-500" : ""}`}
                >
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    {milestone.title}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                    {milestone.description}
                  </p>

                  {/* Image */}
                  <div className="mt-6 rounded-xl overflow-hidden shadow-md">
                    <img
                      src={milestone.image}
                      alt={milestone.title}
                      className="w-full h-56 md:h-64 object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-20 md:py-28 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
            A Legacy That Continues to Grow
          </h2>
          <p className="text-xl md:text-2xl leading-relaxed opacity-95 mb-10">
            Every building we create carries the spirit of 1984 — dedication,
            integrity, and a promise to build better futures.
          </p>
          <a
            href="/projects"
            className="inline-block px-10 py-5 bg-white text-blue-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors text-lg shadow-lg"
          >
            Discover Our Journey Through Projects
          </a>
        </div>
      </section>
    </div>
  );
};

export default OurLegacy;
