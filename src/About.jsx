import { motion } from "framer-motion";
import data from "./assets/data.json";
import { FaCode, FaLaptopCode, FaCoffee, FaProjectDiagram } from "react-icons/fa";

function About() {
  const { profile, projects } = data;

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="min-h-screen bg-background py-20 relative overflow-hidden flex items-center">
      <div className="container mx-auto px-5 sm:px-6">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl md:text-7xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-10 md:mb-16 text-center"
        >
          ABOUT ME
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 h-auto md:h-[800px]">

          {/* Stats Card - Tall */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-primary to-secondary text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col justify-between gap-6"
          >
            <div>
              <FaProjectDiagram size={40} className="mb-3 opacity-85" />
              <h3 className="text-4xl font-black mb-1">{projects.length}+</h3>
              <p className="font-medium opacity-95">Projects Completed</p>
            </div>
            <div>
              <h3 className="text-4xl font-black mb-1">Since Jan 2024</h3>
              <p className="font-medium opacity-95">Experience</p>
            </div>
            <div>
              <FaCoffee size={32} className="mb-2 opacity-85" />
              <h3 className="text-xl font-bold">Infinite</h3>
              <p className="font-medium opacity-95">Coffee Consumed</p>
            </div>
          </motion.div>

          {/* Main Bio Card - Large */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-2 md:row-span-2 bg-surface/90 backdrop-blur-xl border border-text/15 p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col justify-center gap-5"
          >
            <div className="flex items-center gap-4 mb-1">
              <div className="p-3 bg-primary/15 rounded-full text-primary">
                <FaLaptopCode size={24} />
              </div>
              <h3 className="text-2xl font-bold text-text">Who I Am</h3>
            </div>
            <div className="md:max-h-[45vh] lg:max-h-none md:overflow-y-auto md:pr-2 flex flex-col gap-4 md:gap-5">
              {profile.intro.map((paragraph, index) => (
                <p key={index} className="text-sm sm:text-base md:text-lg text-muted leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="p-4 bg-background rounded-xl border border-text/10 border-l-4 border-l-primary mt-2">
              <p className="text-text text-sm sm:text-base italic">&ldquo;{profile.quote}&rdquo;</p>
            </div>
          </motion.div>

          {/* Skills Card - Wide/Remaining */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="md:col-span-1 md:row-span-1 bg-surface/90 backdrop-blur-xl border border-text/15 p-6 sm:p-8 rounded-3xl shadow-xl overflow-hidden relative group"
          >
            <div className="flex items-center gap-4 mb-5">
              <div className="p-3 bg-secondary/15 rounded-full text-secondary">
                <FaCode size={24} />
              </div>
              <h3 className="text-2xl font-bold text-text">Tech Stack</h3>
            </div>
            <div className="md:max-h-[30vh] lg:max-h-none md:overflow-y-auto md:pr-2">
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.06 }}
                    className="px-3 py-1.5 bg-background border border-text/25 rounded-lg text-sm font-medium text-text hover:bg-primary hover:text-white hover:border-primary transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default About;
