// components/WhyWeLead.jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const strengths = [
  {
    icon: "👥", // You can replace with SVG / heroicons / lucide icons
    title: "Unwavering Dedication to Customers",
    description: "We place our customers at the heart of everything we do — delivering transparency, trust, quality, and lifelong value through personalized service and post-handover support.",
    color: "from-blue-600 to-indigo-600",
  },
  {
    icon: "🏗️",
    title: "Powerful In-House Architectural & Construction Teams",
    description: "Our integrated in-house teams of architects, engineers, and master builders ensure seamless design-to-execution, superior quality control, timely delivery, and innovative construction excellence.",
    color: "from-emerald-600 to-teal-600",
  },
  {
    icon: "🌱",
    title: "Ever-Evolving Corporate Culture",
    description: "We foster a dynamic, inclusive, and forward-thinking environment that drives creativity, continuous learning, sustainability, and a passion for redefining modern living.",
    color: "from-amber-600 to-orange-600",
  },
];

const WhyWeLead = () => {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    // Title animation
    gsap.fromTo(
      sectionRef.current.querySelector('h2'),
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      }
    );

    // Cards stagger animation
    cardRefs.current.forEach((card, i) => {
      gsap.fromTo(
        card,
        { y: 80, opacity: 0, scale: 0.92 },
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
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">
            Our Dedication Makes Us Exemplary Leaders
          </h2>
          <p className="mt-5 text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
            In the private housing sector, we stand out through unwavering commitment to our customers, 
            the strength of our in-house teams, and a progressive corporate culture.
          </p>
        </div>

        {/* Strengths Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {strengths.map((item, idx) => (
            <div
              key={idx}
              ref={(el) => (cardRefs.current[idx] = el)}
              className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
            >
              {/* Gradient Top Bar */}
              <div className={`h-2 bg-gradient-to-r ${item.color}`} />

              <div className="p-8 md:p-10">
                {/* Icon */}
                <div className="mb-6 text-5xl md:text-6xl opacity-90 group-hover:opacity-100 transition-opacity">
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Subtle hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Closing Statement */}
        <div className="text-center mt-16 md:mt-20">
          <p className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-gray-200 italic">
            "Excellence in housing is not just what we build — it's who we are."
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyWeLead;