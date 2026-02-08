// pages/Landowners.jsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    icon: "💰",
    title: "Best Market Value",
    description:
      "We offer fair, competitive, and transparent pricing based on current market trends and future potential — no hidden costs.",
  },
  {
    icon: "🤝",
    title: "Joint Venture Opportunities",
    description:
      "Keep ownership and share profits — we handle design, approvals, construction, marketing and sales while you benefit from our expertise.",
  },
  {
    icon: "🏗️",
    title: "Full Project Execution",
    description:
      "End-to-end development: planning, RAJUK/DMDA approvals, financing support, quality construction, and timely handover.",
  },
  {
    icon: "🛡️",
    title: "100% Transparency & Legal Security",
    description:
      "Clear agreements, legal documentation, timely payments, and full compliance with all government regulations.",
  },
];

const steps = [
  {
    number: "01",
    title: "Submit Your Land Details",
    description:
      "Fill out a simple form or call us with location, size (katha/decimal), road width, and any existing structures.",
  },
  {
    number: "02",
    title: "Site Visit & Evaluation",
    description:
      "Our team visits the site, assesses potential, and discusses options (outright sale or JV).",
  },
  {
    number: "03",
    title: "Proposal & Agreement",
    description:
      "Receive a detailed proposal with pricing, share ratio (if JV), timeline, and payment schedule.",
  },
  {
    number: "04",
    title: "Start Development",
    description:
      "Sign agreement → we handle approvals, construction, marketing → you receive payments/profits as agreed.",
  },
];

const LandownersPage = () => {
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
      {/* Hero */}
      <section className="relative py-28 md:py-40 bg-gradient-to-br from-gray-900 via-blue-950 to-indigo-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_70%,rgba(59,130,246,0.15),transparent_60%)]" />

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Landowners & Land Partners
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Turn your land into a valuable asset — sell at the best price or
            partner with us for profitable joint development.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section
        ref={(el) => (sectionsRef.current[0] = el)}
        className="py-20 md:py-28"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 dark:text-white mb-16">
            Why Landowners Trust SPIRETECH
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 hover:border-blue-500 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="text-5xl mb-6">{benefit.icon}</div>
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
            Simple 4-Step Process
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connecting Lines (desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-300 dark:bg-gray-700 -translate-y-1/2 z-0" />

            {steps.map((step, i) => (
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

      {/* Success Stories / CTA */}
      <section
        ref={(el) => (sectionsRef.current[2] = el)}
        className="py-20 md:py-28 bg-gradient-to-br from-blue-600 to-indigo-700 text-white"
      >
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
            Successful Partnerships Across Dhaka
          </h2>
          <p className="text-xl md:text-2xl mb-12 opacity-95">
            We have successfully developed land in Gulshan, Banani, Dhanmondi,
            Uttara, Bashundhara, and many more locations — delivering value to
            landowners and quality homes to residents.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/contact"
              className="inline-block px-10 py-5 bg-white text-blue-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors text-lg shadow-lg"
            >
              Submit Your Land Details
            </a>
            <a
              href="tel:16604"
              className="inline-block px-10 py-5 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-700 transition-colors text-lg"
            >
              Call 16604
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        ref={(el) => (sectionsRef.current[3] = el)}
        className="py-20 md:py-28"
      >
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {[
              {
                q: "What kind of land are you looking for?",
                a: "We are interested in plots of 5+ katha in prime and growing areas of Dhaka with good road access. Both residential and commercial potential land are welcome.",
              },
              {
                q: "What is the difference between outright sale and joint venture?",
                a: "Outright sale = we buy your land at an agreed price. Joint venture = you keep ownership share and receive apartments/floors or profit share after project completion.",
              },
              {
                q: "How long does the process take?",
                a: "From initial discussion to agreement usually takes 2–6 weeks. Full development timeline depends on project size (1.5–4 years).",
              },
              {
                q: "Is my information confidential?",
                a: "Yes — 100%. We maintain strict confidentiality and only discuss details after signing an NDA if required.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-800 p-6 md:p-8 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700"
              >
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {item.q}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandownersPage;
