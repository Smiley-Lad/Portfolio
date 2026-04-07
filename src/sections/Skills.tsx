import {
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaNodeJs,
  FaLinux,
} from "react-icons/fa";

import {
  SiTypescript,
  SiTailwindcss,
  SiRedux,
  SiVercel,
  SiNetlify,
  SiPython,
} from "react-icons/si";

import Reveal from "../components/Reveal";

const skills = [
  {
    title: "Frontend",
    items: [
      { name: "React", icon: <FaReact className="text-blue-400" />, level: 90 },
      { name: "JavaScript", icon: <FaJs className="text-yellow-400" />, level: 90 },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-500" />, level: 80 },
      { name: "HTML5", icon: <FaHtml5 className="text-orange-500" />, level: 95 },
      { name: "CSS3", icon: <FaCss3Alt className="text-blue-500" />, level: 90 },
      { name: "Tailwind", icon: <SiTailwindcss className="text-cyan-400" />, level: 90 },
      { name: "Redux", icon: <SiRedux className="text-purple-400" />, level: 75 },
    ],
  },
  {
    title: "Backend & APIs",
    items: [
      { name: "Node.js", icon: <FaNodeJs className="text-green-500" />, level: 70 },
      { name: "REST APIs", icon: <FaJs className="text-yellow-400" />, level: 85 },
      { name: "Fetch / Axios", icon: <FaJs className="text-yellow-400" />, level: 85 },
      { name: "Python", icon: <SiPython className="text-yellow-400" />, level: 70 },
    ],
  },
  {
    title: "Tools & Environment",
    items: [
      { name: "Git", icon: <FaGitAlt className="text-orange-500" />, level: 90 },
      { name: "GitHub", icon: <FaGithub className="text-white" />, level: 90 },
      { name: "Vercel", icon: <SiVercel className="text-white" />, level: 85 },
      { name: "Netlify", icon: <SiNetlify className="text-green-400" />, level: 80 },
      { name: "Linux", icon: <FaLinux className="text-White-300" />, level: 75 },
    ],
  },
];

const topSkills = [
  "React",
  "JavaScript",
  "Tailwind CSS",
  "Python",
  "Performance Optimization",
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="px-4 sm:px-6 md:px-20 py-28 min-h-screen flex items-center"
    >
      <div className="max-w-6xl mx-auto w-full">

        {/* 🔥 TITLE */}
        <h2 className="text-4xl font-bold text-white mb-10 text-center">
          Skills
        </h2>

        {/* 🔥 TOP SKILLS */}
        <Reveal>
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {topSkills.map((skill, i) => (
              <span
                key={i}
                className="px-5 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full text-sm font-medium shadow-lg hover:scale-105 transition"
              >
                {skill}
              </span>
            ))}
          </div>
        </Reveal>

        {/* 🔥 GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {skills.map((category, i) => (
            <Reveal key={i}>
              <div
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition"
              >
                <h3 className="text-xl font-semibold text-white mb-6">
                  {category.title}
                </h3>

                <div className="space-y-5">
                  {category.items.map((skill, index) => (
                    <div key={index}>

                      {/* 🔥 Skill Row */}
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-3">
                          <div className="text-xl">{skill.icon}</div>
                          <span className="text-gray-300 text-sm">
                            {skill.name}
                          </span>
                        </div>

                        <span className="text-xs text-gray-400">
                          {skill.level}%
                        </span>
                      </div>

                      {/* 🔥 Progress Bar */}
                      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Skills;