import { useState } from "react";
import Reveal from "../components/Reveal";

const Hero = () => {
  const [showResume, setShowResume] = useState(false);

  return (
    <>
      {/* HERO SECTION */}
      <section
        id="home"
        className="flex items-center justify-center min-h-screen px-4 sm:px-6 md:px-20 text-center"
      >
        <div className="max-w-4xl w-full">

          {/* NAME */}
          <Reveal>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6 text-white">
              Narasimmaraj G
            </h1>
          </Reveal>

          {/* ROLE */}
          <Reveal>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6">
              Frontend Developer | React | Performance-Focused UI
            </p>
          </Reveal>

          {/* DESCRIPTION */}
          <Reveal>
            <p className="max-w-xl mx-auto text-gray-400 mb-8 text-sm sm:text-base">
              I build scalable and high-performance web applications with modern UI and optimized user experiences.
            </p>
          </Reveal>

          {/* BUTTONS */}
          <Reveal>
            <div className="flex justify-center gap-4 flex-wrap">

              {/* VIEW RESUME */}
              <button
                onClick={() => setShowResume(true)}
                className="px-5 sm:px-6 py-2 sm:py-3 bg-white text-black rounded-xl font-medium 
                hover:scale-105 hover:shadow-lg hover:text-purple-300 hover:shadow-purple-500/30 hover:bg-black/100
                active:scale-95 transition duration-300"
              >
                View Resume
              </button>

              {/* SCROLL PROJECTS */}
              <a
                href="#projects"
                className="px-5 sm:px-6 py-2 sm:py-3 border border-white/30 rounded-xl text-white
                hover:border-purple-400 hover:text-purple-300 
                hover:shadow-lg hover:shadow-purple-500/30 duration-300"
              >
                Explore Projects
              </a>

            </div>
          </Reveal>
        </div>
      </section>

      {/* 🔥 RESUME MODAL */}
      {showResume && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 px-4">

          <div className="relative w-full max-w-5xl h-[80vh] bg-white rounded-2xl overflow-hidden shadow-2xl">

            {/* CLOSE BUTTON */}
            <button
              onClick={() => setShowResume(false)}
              className="absolute top-3 right-4 text-black text-xl font-bold z-10"
            >
              ✕
            </button>

            {/* PDF VIEWER */}
            <iframe
              src="/resume.pdf"
              className="w-full h-full"
              title="Resume"
            />

            {/* DOWNLOAD BUTTON */}
            <a
              href="/resume.pdf"
              download
              className="absolute bottom-4 right-4 px-4 py-2 bg-black text-white rounded-lg text-sm hover:opacity-80"
            >
              Download
            </a>

          </div>
        </div>
      )}
    </>
  );
};

export default Hero;