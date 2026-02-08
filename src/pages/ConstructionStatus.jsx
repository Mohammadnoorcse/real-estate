// pages/ConstructionStatus.jsx
import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    name: "SPIRETECH Amari",
    location: "Gulshan Avenue, Dhaka",
    type: "Luxury Residential",
    progress: 68,
    startDate: "January 2024",
    expectedHandover: "December 2026",
    currentPhase: "Superstructure (Floor 18/32)",
    milestones: [
      { title: "Land Preparation", completed: true, date: "Feb 2024" },
      { title: "Foundation", completed: true, date: "May 2024" },
      { title: "Piling & Basement", completed: true, date: "Aug 2024" },
      { title: "Superstructure", completed: false, date: "Ongoing" },
      { title: "Finishing", completed: false, date: "2026" },
    ],
    recentPhotos: [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG9tZXxlbnwwfHwwfHx8MA%3D%3D",
      "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=1200",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
    ],
    update:
      "Floor 18 slab casting completed this week. Next: column & beam work on floor 19.",
  },
  {
    id: 2,
    name: "SPIRETECH Nexus Tower",
    location: "Banani, Dhaka",
    type: "Mixed-Use Commercial",
    progress: 45,
    startDate: "March 2024",
    expectedHandover: "June 2027",
    currentPhase: "Structure (Floor 9/18)",
    milestones: [
      { title: "Site Clearance", completed: true, date: "Apr 2024" },
      { title: "Foundation", completed: true, date: "Jul 2024" },
      { title: "Basement & Podium", completed: true, date: "Nov 2024" },
      { title: "Tower Structure", completed: false, date: "Ongoing" },
      { title: "Facade & Finishing", completed: false, date: "2026–27" },
    ],
    recentPhotos: [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG9tZXxlbnwwfHwwfHx8MA%3D%3D",
      "https://plus.unsplash.com/premium_photo-1661964014750-963a28aeddea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8aG9tZXxlbnwwfHwwfHx8MA%3D%3D",
    ],
    update:
      "Core completed up to level 9. Exterior cladding installation started.",
  },
  // Add more projects...
];

const ConstructionStatus = () => {
  const [selectedProject, setSelectedProject] = useState(projects[0]);
  const cardRefs = useRef([]);

  useEffect(() => {
    cardRefs.current.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
          delay: i * 0.2,
        },
      );
    });
  }, [selectedProject]);

  const progressColor =
    selectedProject.progress > 75
      ? "bg-green-500"
      : selectedProject.progress > 50
        ? "bg-blue-500"
        : selectedProject.progress > 25
          ? "bg-yellow-500"
          : "bg-orange-500";

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      {/* Hero */}
      <section className="relative py-28 md:py-40 bg-gradient-to-br from-gray-900 via-blue-950 to-indigo-950 text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_70%,rgba(59,130,246,0.15),transparent_60%)]" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Construction Status
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto">
            Real-time updates on our ongoing projects — transparency and
            progress you can trust.
          </p>
        </div>
      </section>

      {/* Project Selector */}
      <section className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3 py-5">
            {projects.map((project) => (
              <button
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={`px-6 py-3 rounded-full text-sm md:text-base font-medium transition-all duration-300 ${
                  selectedProject.id === project.id
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {project.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Left - Progress & Info */}
            <div
              ref={(el) => (cardRefs.current[0] = el)}
              className="space-y-10"
            >
              {/* Project Header */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  {selectedProject.name}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6 flex items-center">
                  <span className="mr-2">📍</span> {selectedProject.location} •{" "}
                  {selectedProject.type}
                </p>

                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium">Overall Progress</span>
                      <span className="font-bold">
                        {selectedProject.progress}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
                      <div
                        className={`h-4 rounded-full transition-all duration-1000 ${progressColor}`}
                        style={{ width: `${selectedProject.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 text-sm">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400 block">
                        Started
                      </span>
                      <p className="font-medium">{selectedProject.startDate}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400 block">
                        Expected Handover
                      </span>
                      <p className="font-medium">
                        {selectedProject.expectedHandover}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400 block">
                        Current Phase
                      </span>
                      <p className="font-medium">
                        {selectedProject.currentPhase}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Milestones */}
              <div
                ref={(el) => (cardRefs.current[1] = el)}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700"
              >
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Project Milestones
                </h3>
                <div className="space-y-5">
                  {selectedProject.milestones.map((milestone, i) => (
                    <div key={i} className="flex items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
                          milestone.completed
                            ? "bg-green-500 text-white"
                            : "bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200"
                        }`}
                      >
                        {milestone.completed ? "✓" : i + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{milestone.title}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {milestone.completed
                            ? milestone.date
                            : "In Progress / Planned"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right - Photos & Update */}
            <div className="space-y-10">
              {/* Latest Update */}
              <div
                ref={(el) => (cardRefs.current[2] = el)}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700"
              >
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Latest Update
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  {selectedProject.update}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Updated: {new Date().toLocaleDateString()}
                </p>
              </div>

              {/* Construction Gallery */}
              <div
                ref={(el) => (cardRefs.current[3] = el)}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700"
              >
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Recent Construction Photos
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedProject.recentPhotos.map((photo, i) => (
                    <div
                      key={i}
                      className="rounded-xl overflow-hidden shadow-md"
                    >
                      <img
                        src={photo}
                        alt={`Construction update ${i + 1}`}
                        className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16 md:mt-24">
            <a
              href="/contact"
              className="inline-block px-10 py-5 bg-blue-600 text-white font-semibold rounded-xl shadow-lg hover:bg-blue-700 transition-colors text-lg"
            >
              Get Detailed Progress Report
            </a>
            <p className="mt-4 text-gray-600 dark:text-gray-400">
              For more frequent updates, contact us at 16604
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ConstructionStatus;
