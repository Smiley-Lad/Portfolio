import img1 from "../Assets/img1.jpeg";
import Reveal from "../components/Reveal";

const About = () => {
  return (
    <section
      id="about"
      className="px-6 md:px-20 py-28 min-h-screen flex items-center"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center w-full bg-white/10 backdrop-blur-xl border border-white/20 p-10 md:p-14 rounded-3xl shadow-2xl">

        {/* TEXT */}
        <Reveal>
          <div>
            <p className="text-sm text-blue-400 mb-3 tracking-wide">
              🚀 Open to Frontend Developer Opportunities
            </p>

            <h2 className="text-4xl font-bold mb-6 text-white">
              About Me
            </h2>

            <p className="text-gray-300 leading-relaxed mb-4">
              I am a <span className="text-white font-medium">Frontend Developer</span> 
               specializing in building modern web applications using 
              <span className="text-white"> React, JavaScript, and TypeScript</span>. 
              I focus on creating responsive, scalable, and high-performance user interfaces.
            </p>

            <p className="text-gray-300 leading-relaxed mb-4">
              I have built real-world projects including AI interfaces, Web3 platforms, 
              and interactive applications with strong focus on performance and UX.
            </p>

            <p className="text-gray-300 leading-relaxed">
              I am passionate about solving real-world problems and continuously 
              improving my skills as a frontend engineer.
            </p>
          </div>
        </Reveal>

        {/* IMAGE */}
        <Reveal>
          <div className="flex justify-center">
            <div className="relative group">

              {/* Glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 blur-xl opacity-40 group-hover:opacity-70 transition"></div>

              <img
                src={img1}
                alt="profile"
                className="relative w-64 h-64 md:w-72 md:h-72 object-cover rounded-full border-4 border-white/20 shadow-2xl"
              />
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
};

export default About;