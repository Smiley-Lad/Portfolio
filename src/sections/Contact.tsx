import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

import gmailIcon from "../assets/gmail.png";
import locationIcon from "../assets/placeholder.png";
import phone from "../assets/phone.png";
import Reveal from "../components/Reveal";
const SERVICE_ID = import.meta.env.VITE_EMAIL_SERVICE;
const TEMPLATE_ID = import.meta.env.VITE_EMAIL_TEMPLATE;
const PUBLIC_KEY = import.meta.env.VITE_EMAIL_KEY;

const Contact = () => {
  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.current) return;

    setLoading(true);

    emailjs
      .sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        form.current,
        PUBLIC_KEY
      )
      .then(
        () => {
          toast.success("Message sent successfully");
          setLoading(false);
          form.current?.reset();
        },
        (error) => {
          console.log(error);
          toast.error("Failed to send message - please try again later");
          setLoading(false);
        }
      );
  };

  return (
    <section
      id="contact"
      className="px-4 sm:px-6 md:px-20 py-28 min-h-screen flex items-center"
    >
      <div className="max-w-6xl mx-auto w-full">

        {/* TITLE */}
        <h2 className="text-4xl font-bold text-white mb-16 text-center">
          Get In Touch
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* 🔥 FORM */}
          <Reveal>
            <form
              ref={form}
              onSubmit={sendEmail}
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-xl"
            >

              <input
                type="text"
                name="user_name"
                placeholder="Your Name"
                required
                className="w-full mb-4 p-3 rounded-lg bg-white/5 border border-white/20 text-white placeholder-gray-400 
                focus:outline-none focus:border-blue-400 transition"
              />

              <input
                type="email"
                name="user_email"
                placeholder="Your Email"
                required
                className="w-full mb-4 p-3 rounded-lg bg-white/5 border border-white/20 text-white placeholder-gray-400 
                focus:outline-none focus:border-blue-400 transition"
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows={5}
                required
                className="w-full mb-6 p-3 rounded-lg bg-white/5 border border-white/20 text-white placeholder-gray-400 
                focus:outline-none focus:border-blue-400 transition"
              />

              {/* 🔥 BUTTON WITH SPINNER */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl font-medium text-white 
                bg-gradient-to-r from-blue-500 to-purple-500
                flex items-center justify-center gap-2
                hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30 
                active:scale-95 transition duration-300 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Sending...
                  </>
                ) : (
                  "Send Message"
                )}
              </button>

            </form>
          </Reveal>

          {/* 🔥 CONTACT INFO */}
          <Reveal>
            <div className="flex flex-col justify-center gap-8">

              <p className="text-gray-300">
                Feel free to reach out for collaborations, freelance work, or job opportunities.
              </p>

              {/* 🔥 SOCIAL ICONS */}
              <div className="flex gap-6">

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/narasimma-raj-g"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative p-4 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 
                  hover:scale-110 hover:-translate-y-1 transition duration-300 shadow-lg hover:shadow-blue-500/30"
                >
                  <FaLinkedin className="text-2xl text-blue-500" />
                  <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-xs bg-black text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
                    LinkedIn
                  </span>
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/Smiley-Lad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative p-4 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 
                  hover:scale-110 hover:-translate-y-1 transition duration-300 shadow-lg hover:shadow-white/20"
                >
                  <FaGithub className="text-2xl text-white" />
                  <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-xs bg-black text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
                    GitHub
                  </span>
                </a>

                {/* Gmail */}
                <a
                  href="mailto:rajnarasimma378@gmail.com"
                  className="group relative p-4 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 
                  hover:scale-110 hover:-translate-y-1 transition duration-300 shadow-lg hover:shadow-red-500/30"
                >
                  <SiGmail className="text-2xl text-red-500" />
                  <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-xs bg-black text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
                    Gmail
                  </span>
                </a>

              </div>

              {/* 🔥 DETAILS */}
              <div className="text-gray-400 space-y-3">

                <p className="flex items-center gap-3">
                  <img src={phone} alt="Phone" className="w-5 h-5" />
                  +91-9566472767
                </p>

                <p className="flex items-center gap-3">
                  <img src={gmailIcon} alt="Gmail" className="w-5 h-5" />
                  rajnarasimma378@gmail.com
                </p>

                <p className="flex items-center gap-3">
                  <img src={locationIcon} alt="Location" className="w-5 h-5" />
                  Coimbatore, Tamil Nadu, India
                </p>

              </div>

            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};

export default Contact;