// pages/Leadership.jsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const leadershipTeam = [
  {
    name: "Arshi Haider",
    position: "Chairman & Managing Director",
    bio: "With over 30 years of experience in real estate development, Arshi Haider has guided SPIRETECH from its inception in 1984 to become one of Bangladesh's most respected developers, known for integrity, innovation, and customer-centric excellence.",
    image:
      "https://images.unsplash.com/photo-1556155092-490a1ba16284?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    highlight: true,
  },
  {
    name: "Mohammad Imran",
    position: "Director – Projects",
    bio: "Leading the project execution team, Mohammad Imran ensures every development meets the highest standards of quality, timeline, and architectural vision.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Sabrina Rahman",
    position: "Head of Design & Architecture",
    bio: "Sabrina brings creative leadership to our in-house design team, blending modern aesthetics with functional, timeless living spaces.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Kazi Faisal",
    position: "Chief Operating Officer",
    bio: "Overseeing day-to-day operations, Kazi ensures seamless coordination across departments while maintaining SPIRETECH’s commitment to excellence and customer satisfaction.",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
];

const Leadership = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    // Hero title animation
    gsap.fromTo(
      ".hero-title",
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
    );

    // Cards stagger animation
    cardsRef.current.forEach((card, i) => {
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
          delay: i * 0.15,
        },
      );
    });
  }, []);

  return (
    <div className="bg-gray-50 dark:bg-gray-950">
      {/* Hero Section */}
      <section className="relative py-28 md:py-40 bg-gradient-to-br from-gray-900 via-blue-950 to-indigo-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.18),transparent_60%)]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <h1 className="hero-title text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Our Leadership
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Guided by vision, integrity, and decades of experience — the team
            driving SPIRETECH’s legacy of excellence since 1984.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Founder / Chairman Highlight */}
          <div className="mb-20 md:mb-28 text-center">
            <div
              ref={(el) => (cardsRef.current[0] = el)}
              className="inline-block max-w-4xl mx-auto"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-blue-600 transform hover:scale-[1.02] transition-transform duration-500">
                <img
                  src={leadershipTeam[0].image}
                  alt={leadershipTeam[0].name}
                  className="w-full h-96 md:h-[500px] object-cover brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
                  <h2 className="text-3xl md:text-5xl font-bold mb-3">
                    {leadershipTeam[0].name}
                  </h2>
                  <p className="text-xl md:text-2xl text-blue-300 mb-4">
                    {leadershipTeam[0].position}
                  </p>
                  <p className="text-lg md:text-xl opacity-90 max-w-3xl">
                    {leadershipTeam[0].bio}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Rest of Leadership Team */}
          <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 dark:text-white mb-16">
            Our Leadership Team
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {leadershipTeam.slice(1).map((member, index) => (
              <div
                key={index}
                ref={(el) => (cardsRef.current[index + 1] = el)}
                className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-blue-500 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                <div className="p-8 text-center">
                  <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {member.name}
                  </h4>
                  <p className="text-lg text-blue-600 dark:text-blue-400 font-medium mb-4">
                    {member.position}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values / Closing */}
      <section className="py-20 md:py-28 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-10">
            Guided by Timeless Values
          </h2>
          <p className="text-xl md:text-2xl leading-relaxed opacity-95 max-w-4xl mx-auto">
            Integrity, innovation, customer-first philosophy, and unwavering
            commitment to quality — these are the principles that shape every
            decision our leadership makes.
          </p>
          <div className="mt-12">
            <a
              href="/contact"
              className="inline-block px-10 py-5 bg-white text-blue-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors text-lg shadow-lg"
            >
              Connect with Our Leadership Team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Leadership;
