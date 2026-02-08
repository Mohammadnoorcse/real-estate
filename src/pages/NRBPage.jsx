// pages/NRB.jsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    icon: "🌍",
    title: "Invest from Anywhere",
    description:
      "Fully remote process — documentation, payments, and updates handled online or via our international support team.",
  },
  {
    icon: "💰",
    title: "Strong ROI & Appreciation",
    description:
      "Prime Dhaka locations with consistent property value growth — ideal for long-term investment and family security.",
  },
  {
    icon: "🏡",
    title: "Hassle-Free Ownership",
    description:
      "We assist with legal paperwork, power of attorney, and registration — making property ownership simple and secure.",
  },
  {
    icon: "🛡️",
    title: "Trusted Since 1984",
    description:
      "Transparent dealings, timely delivery, and dedicated NRB support team — thousands of NRBs already own SPIRETECH properties.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Choose Your Property",
    description:
      "Browse our residential, commercial, or ongoing projects online or request a virtual tour.",
  },
  {
    number: "02",
    title: "Reserve & Documentation",
    description:
      "Reserve your unit with a booking amount. We guide you through power of attorney and required documents.",
  },
  {
    number: "03",
    title: "Secure Payment",
    description:
      "Flexible payment plans — bank transfer, online payment gateway, or installment options.",
  },
  {
    number: "04",
    title: "Delivery & Handover",
    description:
      "We manage construction updates, registration, and handover — keys delivered to you or your nominee.",
  },
];

const NRBPage = () => {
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
    <div className="bg-gray-50 dark:bg-gray-950">
      {/* Hero Section */}
      <section className="relative py-28 md:py-40 bg-gradient-to-br from-gray-900 via-blue-950 to-indigo-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_70%,rgba(59,130,246,0.18),transparent_60%)]" />

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Welcome, Non-Resident Bangladeshis
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-4xl mx-auto leading-relaxed">
            Secure your future in Bangladesh with trusted real estate
            investments — designed especially for NRBs worldwide.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section
        ref={(el) => (sectionsRef.current[0] = el)}
        className="py-20 md:py-28"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 dark:text-white mb-16">
            Why NRBs Choose SPIRETECH
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 hover:border-blue-500 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 text-center"
              >
                <div className="text-6xl mb-6">{benefit.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-lg">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        ref={(el) => (sectionsRef.current[1] = el)}
        className="py-20 md:py-28 bg-white dark:bg-gray-900"
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 dark:text-white mb-16">
            Easy 4-Step Process for NRBs
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-300 dark:bg-gray-700 -translate-y-1/2 z-0" />

            {processSteps.map((step, i) => (
              <div
                key={i}
                className="relative z-10 bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 text-center hover:border-blue-500 transition-all duration-300 hover:shadow-xl"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">
                  {step.number}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials / Trust */}
      <section
        ref={(el) => (sectionsRef.current[2] = el)}
        className="py-20 md:py-28"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 dark:text-white mb-16">
            What NRBs Say About Us
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "SPIRETECH made everything so easy — I bought my dream apartment from Canada without any hassle.",
                author: "Rashed Khan, Toronto",
              },
              {
                quote:
                  "Excellent support team for NRBs. My family is now living in a beautiful SPIRETECH home in Gulshan.",
                author: "Farzana Ahmed, London",
              },
              {
                quote:
                  "Best investment decision — property value has increased significantly since handover.",
                author: "Shafiq Rahman, New York",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 italic text-gray-700 dark:text-gray-300"
              >
                <p className="mb-6 text-lg">“{item.quote}”</p>
                <p className="font-semibold text-gray-900 dark:text-white not-italic">
                  — {item.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
            Ready to Invest in Bangladesh?
          </h2>
          <p className="text-xl md:text-2xl mb-12 opacity-95 max-w-3xl mx-auto">
            Whether you're looking for a home for your family or a secure
            investment — we're here to make it simple and reliable.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/contact"
              className="inline-block px-10 py-5 bg-white text-blue-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors text-lg shadow-lg"
            >
              Get NRB Investment Guide
            </a>
            <a
              href="tel:16604"
              className="inline-block px-10 py-5 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-700 transition-colors text-lg"
            >
              Call 16604 (Toll-Free)
            </a>
          </div>

          <p className="mt-8 text-lg">
            WhatsApp / Viber / Email support available for NRBs worldwide
          </p>
        </div>
      </section>
    </div>
  );
};

export default NRBPage;
