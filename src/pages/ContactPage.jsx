// pages/Contact.jsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ContactPage = () => {
  const formRef = useRef(null);
  const infoRef = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    // Entrance animations
    gsap.fromTo(
      infoRef.current,
      { opacity: 0, x: -60 },
      {
        opacity: 1,
        x: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: infoRef.current, start: "top 80%" },
      },
    );

    gsap.fromTo(
      formRef.current,
      { opacity: 0, x: 60 },
      {
        opacity: 1,
        x: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: formRef.current, start: "top 80%" },
      },
    );

    gsap.fromTo(
      mapRef.current,
      { opacity: 0, scale: 0.92 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: { trigger: mapRef.current, start: "top 80%" },
      },
    );
  }, []);

  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-indigo-950 to-purple-950 opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(99,102,241,0.12),transparent_60%)]" />

        <div className="relative container mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-300 via-indigo-300 to-purple-300">
            Get in Touch
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We're here to help you find your next property or answer any
            questions. Reach out — our team is ready to assist you.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 lg:px-8 pb-24 mt-6">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-16">
          {/* Contact Information */}
          <div ref={infoRef} className="space-y-10">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-10 border border-gray-700/50 backdrop-blur-sm shadow-2xl">
              <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                Contact Details
              </h2>

              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white text-2xl flex-shrink-0 shadow-lg">
                    <span>📞</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-1">
                      Toll-Free Hotline
                    </h3>
                    <a
                      href="tel:16604"
                      className="text-2xl font-medium text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      16604
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-600 to-emerald-600 flex items-center justify-center text-white text-2xl flex-shrink-0 shadow-lg">
                    <span>💬</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-1">WhatsApp</h3>
                    <a
                      href="https://wa.me/88017116604xx"
                      className="text-xl text-green-400 hover:text-green-300 transition-colors"
                    >
                      +880 1711-6604xx
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-2xl flex-shrink-0 shadow-lg">
                    <span>✉️</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-1">Email</h3>
                    <a
                      href="mailto:info@SPIRETECH.com.bd"
                      className="text-xl text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      info@SPIRETECH.com.bd
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center text-white text-2xl flex-shrink-0 shadow-lg">
                    <span>📍</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-1">Head Office</h3>
                    <p className="text-lg text-gray-300 leading-relaxed">
                      SPIRETECH - The Address <br />
                      Plot # 1, Road # 104, Gulshan-2 / Mohakhali DOHS <br />
                      Dhaka - 1212, Bangladesh
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-10 border border-gray-700/50 backdrop-blur-sm shadow-2xl">
              <h3 className="text-2xl font-bold mb-6 text-white">
                Connect With Us
              </h3>
              <div className="flex gap-6">
                {["facebook-f", "instagram", "linkedin-in", "youtube"].map(
                  (icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-14 h-14 rounded-2xl bg-gray-800 hover:bg-blue-600/30 flex items-center justify-center text-gray-400 hover:text-blue-400 transition-all duration-300 hover:scale-110 shadow-lg"
                    >
                      <i className={`fab fa-${icon} text-2xl`}></i>
                    </a>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div ref={formRef}>
            <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-xl rounded-3xl p-10 xl:p-12 border border-gray-700/50 shadow-2xl">
              <h2 className="text-3xl font-bold mb-10 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                Send a Message
              </h2>

              <form className="space-y-7">
                <div className="grid md:grid-cols-2 gap-7">
                  <div>
                    <label className="block text-gray-300 mb-2 font-medium">
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-6 py-4 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 outline-none transition-all duration-300"
                      placeholder="Your full name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-medium">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full px-6 py-4 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 outline-none transition-all duration-300"
                      placeholder="+880 17xxxxxxxx"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-medium">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full px-6 py-4 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 outline-none transition-all duration-300"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-medium">
                    I'm Interested In
                  </label>
                  <select className="w-full px-6 py-4 rounded-xl bg-gray-800/50 border border-gray-700 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 outline-none transition-all duration-300">
                    <option value="">Select option</option>
                    <option>Residential Property</option>
                    <option>Commercial Property</option>
                    <option>Ongoing Project</option>
                    <option>Land / Joint Venture</option>
                    <option>General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-medium">
                    Your Message
                  </label>
                  <textarea
                    rows={5}
                    className="w-full px-6 py-4 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 outline-none transition-all duration-300"
                    placeholder="Tell us how we can help you..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-5 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-blue-600/30 text-lg transform hover:scale-[1.02]"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div ref={mapRef} className="mt-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            Visit Our Office
          </h2>
          <div className="bg-gray-900 rounded-3xl overflow-hidden border border-gray-700/50 shadow-2xl aspect-video">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.892!2d90.405!3d23.775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c0b!2sMohakhali%20DOHS%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1730000000000!5m2!1sen!2sbd"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <p className="text-center text-sm text-gray-500 mt-3">
            SPIRETECH - The Address, Mohakhali DOHS / Gulshan-2, Dhaka
          </p>
        </div>
      </div>

      {/* Quick Contact Bar */}
      <section className="bg-gradient-to-r from-blue-900 to-indigo-900 py-16 text-white">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Talk?
          </h3>
          <p className="text-xl mb-10 opacity-90 max-w-3xl mx-auto">
            Our team is available 24/7 for NRBs and local clients
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="tel:16604"
              className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 px-12 py-5 rounded-full font-semibold text-lg transition-all duration-300 flex items-center gap-3 shadow-lg"
            >
              <span className="text-2xl">📞</span> Call 16604
            </a>
            <a
              href="https://wa.me/88017116604xx"
              className="bg-green-600/90 hover:bg-green-600 px-12 py-5 rounded-full font-semibold text-lg transition-all duration-300 flex items-center gap-3 shadow-lg"
            >
              <span className="text-2xl">💬</span> WhatsApp Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
