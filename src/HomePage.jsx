import { Link } from "react-scroll";
import { motion } from "framer-motion";
import data from "./assets/data.json";
import images from "./utils/imageMapper";
import { FaDownload, FaGithub, FaLinkedin } from "react-icons/fa";

function HomePage() {
  const { profile } = data;
  const firstName = profile.name.split(" ")[0].toUpperCase();

  // Mouse Move Tilt Effect (desktop pointer devices)
  const handleMouseMove = (e) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height, left, top } = currentTarget.getBoundingClientRect();
    const x = clientX - left;
    const y = clientY - top;
    const rotateX = (y / height - 0.5) * 16;
    const rotateY = (x / width - 0.5) * -16;

    currentTarget.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
      {/* Animated Background Blobs */}
      <div className="pointer-events-none absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/15 rounded-full blur-[120px] animate-float" />
      <div
        className="pointer-events-none absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary/15 rounded-full blur-[120px] animate-float"
        style={{ animationDelay: "2s" }}
      />

      <div className="container mx-auto px-5 sm:px-6 z-10 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12 pt-[88px] md:pt-28 pb-12 lg:pb-16">
        {/* Hero Text Content */}
        <div className="w-full lg:w-7/12 text-left">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ fontSize: "clamp(2.15rem, 9.2vw, 4.75rem)" }}
            className="font-display font-black text-text mb-3 leading-[1.05] tracking-tight break-words"
          >
            <span className="block">HELLO,</span>
            <span className="inline-block pr-1 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              I&apos;M {firstName}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-base sm:text-lg lg:text-xl font-bold text-text mb-2.5 leading-snug max-w-2xl"
          >
            {profile.headline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-sm sm:text-base lg:text-lg text-muted font-normal mb-6 lg:mb-8 max-w-xl leading-relaxed"
          >
            {profile.subline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-col sm:flex-row sm:flex-wrap gap-3 w-full justify-start"
          >
            <a
              href={`${import.meta.env.BASE_URL}Saood_Ghare_SDE.pdf`}
              download="Saood_Ghare_SDE.pdf"
              className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-primary text-white text-sm font-bold uppercase tracking-widest rounded-full hover:bg-secondary hover:scale-[1.02] transition-all duration-300 cursor-pointer text-center shadow-lg"
            >
              <FaDownload /> Download Resume
            </a>
            <Link
              to="projects"
              href="#projects"
              smooth={true}
              duration={800}
              offset={-70}
              className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center gap-2 px-7 py-3.5 border-2 border-text/75 bg-background/90 text-text text-sm font-bold uppercase tracking-widest rounded-full hover:bg-text hover:text-background hover:border-text transition-all duration-300 cursor-pointer text-center"
            >
              View Projects
            </Link>
            <a
              href="https://github.com/saoodghare08"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3.5 border-2 border-text/75 bg-background/90 text-text text-sm font-bold uppercase tracking-widest rounded-full hover:bg-text hover:text-background hover:border-text transition-all duration-300 cursor-pointer text-center"
            >
              <FaGithub className="text-base" /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/saood-ghare/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3.5 border-2 border-text/75 bg-background/90 text-text text-sm font-bold uppercase tracking-widest rounded-full hover:bg-text hover:text-background hover:border-text transition-all duration-300 cursor-pointer text-center"
            >
              <FaLinkedin className="text-base" /> LinkedIn
            </a>
          </motion.div>
        </div>

        {/* 3D Tilt Image Card — 4:5 portrait ratio centered on face & upper body */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="w-full lg:w-5/12 flex justify-center lg:justify-end perspective-[1000px]"
        >
          <div
            className="relative w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[420px] xl:max-w-[450px] aspect-[4/5] transition-transform duration-150 ease-out cursor-pointer group"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div className="pointer-events-none absolute inset-2 bg-gradient-to-tr from-primary to-secondary rounded-[2rem] opacity-25 blur-2xl" />
            <div className="absolute inset-0 border border-text/15 bg-surface rounded-[2rem] overflow-hidden shadow-2xl z-10 transition-all duration-300 group-hover:shadow-primary/25">
              <img
                src={images.Farewell}
                alt={profile.name}
                style={{ objectPosition: "50% 18%" }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-6 left-6 right-6 text-white z-20 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <p className="font-bold text-lg">Based in the UAE</p>
                <p className="text-sm text-gray-200">On-site UAE · Remote Mumbai</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default HomePage;
