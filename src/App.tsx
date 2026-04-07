import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";


function App() {
  return (
    <div className="relative min-h-screen text-white">

      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />

    </div>
  );
}

export default App;
