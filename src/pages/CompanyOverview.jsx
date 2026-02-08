// pages/CompanyOverview.jsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CompanyOverview = () => {
  const sectionsRef = useRef([]);

  useEffect(() => {
    sectionsRef.current.forEach((section, i) => {
      gsap.fromTo(
        section,
        { y: 70, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
          delay: i * 0.15,
        },
      );
    });
  }, []);

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-gradient-to-br from-blue-950 via-indigo-950 to-gray-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.15),transparent_50%)]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Building Trust Since <span className="text-blue-400">1984</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            For over four decades, SPIRETECH has been transforming skylines and
            lives — delivering world-class residences, innovative commercial
            spaces, and enduring value.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section
        ref={(el) => (sectionsRef.current[0] = el)}
        className="py-20 md:py-28"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-8">
                Who We Are
              </h2>
              <div className="space-y-6 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                <p>
                  SPIRETECH is one of Bangladesh’s most respected real estate
                  developers, renowned for creating landmark residential
                  communities, premium commercial spaces, and integrated
                  townships that stand the test of time.
                </p>
                <p>
                  Founded in 1984, we have successfully delivered hundreds of
                  projects across Dhaka and beyond — combining architectural
                  excellence, engineering precision, and a deep understanding of
                  what makes a home truly special.
                </p>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-700">
              <img
                src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGxhbmRzY2FwZXxlbnwwfHwwfHx8MA%3D%3D"
                alt="SPIRETECH landmark project"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-sm uppercase tracking-wider">
                  Flagship Project
                </p>
                <p className="text-2xl font-semibold">The Address</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section
        ref={(el) => (sectionsRef.current[1] = el)}
        className="py-20 md:py-28 bg-white dark:bg-gray-900"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 dark:text-white mb-16">
            Our Core Values
          </h2>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                title: "Integrity & Transparency",
                desc: "We believe in honest communication, ethical practices, and delivering what we promise — every time.",
              },
              {
                title: "Customer First",
                desc: "Your dream home is our priority. We listen, understand, and go beyond expectations to create lasting satisfaction.",
              },
              {
                title: "Excellence in Execution",
                desc: "From concept to handover — our in-house architects, engineers, and construction teams ensure world-class quality.",
              },
            ].map((value, i) => (
              <div
                key={i}
                className="bg-gray-50 dark:bg-gray-800 p-8 md:p-10 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-blue-500 transition-all duration-300 hover:shadow-xl"
              >
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-lg">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section
        ref={(el) => (sectionsRef.current[2] = el)}
        className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950"
      >
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <div className="space-y-16">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Mission
              </h3>
              <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 leading-relaxed max-w-4xl mx-auto">
                To create iconic living and working spaces that inspire, endure,
                and enrich lives — while setting new benchmarks in quality,
                innovation, and customer experience.
              </p>
            </div>

            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Vision
              </h3>
              <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 leading-relaxed max-w-4xl mx-auto">
                To be the most trusted and admired real estate brand in
                Bangladesh and beyond — recognized for excellence,
                sustainability, and meaningful impact on communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Ready to Experience SPIRETECH Difference?
          </h2>
          <p className="text-xl mb-10 opacity-90">
            Discover our ongoing projects, completed landmarks, and future
            vision.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/projects"
              className="inline-block px-10 py-5 bg-white text-blue-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors text-lg"
            >
              Explore Projects
            </a>
            <a
              href="/contact"
              className="inline-block px-10 py-5 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-700 transition-colors text-lg"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CompanyOverview;
