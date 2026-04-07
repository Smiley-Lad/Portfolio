import img2 from "../Assets/web3img.webp";
import img3 from "../Assets/CodeX.webp";
import img4 from "../Assets/VCEC.jpg";

import { FaGithub } from "react-icons/fa";
import Reveal from "../components/Reveal";

const projects = [
  {
    title: "Web3 Crowdfunding Platform",
    desc: "Built a decentralized crowdfunding platform with wallet integration and real-time updates.",
    impact: "Improved UI responsiveness by ~20% through optimized rendering.",
    tech: ["React.js", "JavaScript", "Tailwind CSS", "Solidity"],
    img: img2,
    github: "https://github.com/Smiley-Lad/web3-crowdFunding",
  },
  {
    title: "AI Chat Interface (CodeX)",
    desc: "Developed a ChatGPT-style interface with dynamic rendering and API integration.",
    impact: "Reduced UI lag by ~20% by optimizing component re-renders.",
    tech: ["React.js", "JavaScript", "Tailwind CSS", "Python", "OpenAI"],
    img: img3,
    github: "https://github.com/Smiley-Lad/codex",
  },
  {
    title: "Voice-Controlled E-commerce",
    desc: "Created a voice-enabled shopping interface with search and navigation features.",
    impact: "Enhanced accessibility and interaction using voice workflows.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Alan AI"],
    img: img4,
    github: "https://github.com/Smiley-Lad/voice-controlled-shoping-site",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="px-4 sm:px-6 md:px-20 py-28 min-h-screen flex items-center"
    >
      <div className="max-w-6xl mx-auto w-full">

        {/* TITLE */}
        <Reveal>
          <h2 className="text-4xl font-bold text-white mb-16 text-center">
            Projects
          </h2>
        </Reveal>

        {/* PROJECT LIST */}
        <div className="space-y-12">

          {projects.map((p, i) => (
            <Reveal key={i}>
              <div
                className="group grid grid-cols-1 md:grid-cols-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-purple-500/20 transition duration-300"
              >

                {/* IMAGE */}
                <div className="overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-6 sm:p-8 flex flex-col justify-center">

                  <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4">
                    {p.title}
                  </h3>

                  <p className="text-gray-300 mb-3 text-sm sm:text-base">
                    {p.desc}
                  </p>

                  <p className="text-green-400 text-sm mb-4">
                    {p.impact}
                  </p>

                  {/* TECH BADGES */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {p.tech.map((t, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 text-xs bg-white/10 border border-white/20 rounded-full text-gray-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* 🔥 PREMIUM BUTTON */}
                  <div>
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 px-5 py-2 
                      bg-black/50 backdrop-blur-xl border border-white/20 
                      text-white rounded-xl font-medium 
                      hover:scale-105 hover:-translate-y-1 
                      hover:border-purple-400 hover:text-purple-300
                      hover:shadow-lg hover:shadow-purple-500/30 
                      transition duration-300"
                    >
                      <FaGithub className="text-lg group-hover:rotate-6 transition" />
                      View Code
                    </a>
                  </div>

                </div>

              </div>
            </Reveal>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;