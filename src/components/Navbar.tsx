import { useEffect, useState } from "react";

const Navbar = () => {
  const links = ["home", "about", "projects", "skills", "contact"];
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      links.forEach((id) => {
        const section = document.getElementById(id);
        if (!section) return;

        const rect = section.getBoundingClientRect();

        if (rect.top <= 150 && rect.bottom >= 150) {
          setActive(id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 px-4 sm:px-6 md:px-20 py-4 flex justify-between items-center bg-black/30 backdrop-blur-xl border-b border-white/10">

      {/* LOGO */}
      <h1 className="text-white font-bold text-lg tracking-wide">
        Hi, Welcome to My Portfolio
      </h1>

      {/* DESKTOP NAV */}
      <div className="hidden md:flex gap-6 text-sm">

        {links.map((l) => (
          <a
            key={l}
            href={`#${l}`}
            className={`relative transition duration-300 ${
              active === l
                ? "bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
                : "text-gray-300 hover:text-white"
            }`}
          >
            {l.toUpperCase()}

            {/* UNDERLINE */}
            <span
              className={`absolute left-0 -bottom-1 h-[2px] w-full transition-all duration-300 ${
                active === l
                  ? "bg-gradient-to-r from-blue-400 to-purple-500"
                  : "bg-transparent"
              }`}
            />
          </a>
        ))}

      </div>

      {/* MOBILE MENU BUTTON */}
      <button
        className="md:hidden text-white text-2xl"
        onClick={() => setOpen(!open)}
      >
        {open ? "✕" : "☰"}
      </button>

      {/* MOBILE MENU */}
      {open && (
        <div className="absolute top-16 left-0 w-full bg-black/90 backdrop-blur-xl border-t border-white/10 flex flex-col items-center gap-6 py-6 md:hidden">

          {links.map((l) => (
            <a
              key={l}
              href={`#${l}`}
              onClick={() => setOpen(false)}
              className={`text-lg transition ${
                active === l
                  ? "bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              {l.toUpperCase()}
            </a>
          ))}

        </div>
      )}
    </nav>
  );
};

export default Navbar;