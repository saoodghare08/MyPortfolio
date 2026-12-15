import data from './assets/data.json';
import images from './utils/imageMapper';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

function Project() {
  const { projects } = data;

  return (
    <div className="bg-surface relative pb-20">

      {/* UNIFIED VIEW: Vertical Sticky Stack */}
      <section className="min-h-screen">
        <div className="container mx-auto px-5 sm:px-6 pt-20 mb-10 md:mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-8xl font-display font-black text-text mb-4">
            FEATURED <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">WORK</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted max-w-xl leading-relaxed">
            Production systems, migrations, and full-stack applications across e-commerce, healthcare, automotive, and personal finance.
          </p>
        </div>

        <div className="container mx-auto px-4 sm:px-6 relative pb-24 md:pb-[40vh]">
          {projects.map((project, index) => (
            <StickyCard key={project.title} project={project} index={index} />
          ))}

          {/* GitHub CTA Card - The Final Card in the Stack */}
          <div
            className="sticky w-full mb-12 md:mb-20 group z-50 flex items-center justify-center p-2 sm:p-4 md:p-8"
            style={{ top: `${100 + projects.length * 16}px` }}
          >
            <div className="relative w-full max-w-4xl min-h-[300px] md:h-[48vh] bg-gradient-to-br from-primary to-secondary rounded-[2rem] md:rounded-[3rem] shadow-2xl flex flex-col items-center justify-center text-center py-10 px-6 md:p-8 border border-white/20 overflow-hidden">
              {/* Background Decor */}
              <FaGithub className="pointer-events-none absolute text-[14rem] md:text-[20rem] text-white/10 -bottom-16 -right-16 rotate-12" />

              <h3 className="text-3xl md:text-6xl font-display font-black text-white mb-4 md:mb-6 relative z-10">
                More on GitHub
              </h3>
              <p className="text-white/95 text-base md:text-lg mb-6 md:mb-8 max-w-md relative z-10 leading-relaxed">
                Check out my repositories for source code, tooling, and full-stack projects.
              </p>
              <a
                href="https://github.com/saoodghare08"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center px-8 md:px-10 py-3.5 md:py-4 bg-white text-primary font-bold text-base md:text-xl uppercase tracking-widest rounded-full hover:scale-105 hover:shadow-xl transition-transform relative z-10"
              >
                View Profile
              </a>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}

/* eslint-disable react/prop-types */
const StickyCard = ({ project, index }) => {
  const topOffset = 80 + index * 16;
  const primaryHref = project.liveUrl || project.codeUrl;

  return (
    <div
      className="sticky w-full mb-10 md:mb-20 group"
      style={{ top: `${topOffset}px`, zIndex: index + 1 }}
    >
      <div className="relative h-auto lg:h-[78vh] w-full rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-text/15 bg-background shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.35)] transition-transform duration-500 lg:hover:scale-[1.01] origin-top">

        {/* Split Layout: Image & Text */}
        <div className="flex flex-col-reverse lg:flex-row h-full">

          {/* Content Side */}
          <div className="lg:w-1/2 p-5 sm:p-8 md:p-12 lg:p-16 flex flex-col justify-between bg-surface/95 backdrop-blur-md relative z-10 lg:h-full">
            <div className="lg:overflow-y-auto no-scrollbar">
              <span className="text-5xl md:text-9xl font-black text-text/5 absolute top-3 right-4 lg:left-4 lg:right-auto -z-10 select-none">
                {String(index + 1).padStart(2, '0')}
              </span>
              {project.subtitle && (
                <p className="text-primary text-xs md:text-sm font-bold uppercase tracking-wider mb-1 md:mb-2 lg:mt-6">
                  {project.subtitle}
                </p>
              )}
              <h3 className="text-2xl sm:text-3xl md:text-5xl font-display font-black text-text mb-2 md:mb-4 leading-tight break-words">
                {project.title}
              </h3>
              <p className="text-sm sm:text-base md:text-lg text-muted leading-relaxed mb-4 md:mb-6">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5 md:gap-2 mb-4 md:mb-6">
                {(project.tags || []).map((tag) => (
                  <span key={tag} className="px-2.5 py-1 md:px-3 bg-background/80 border border-text/25 rounded-full text-xs font-medium text-text">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2 lg:pt-0">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[48px] flex items-center justify-center gap-2.5 px-6 py-3 md:px-8 md:py-3.5 bg-primary text-white font-bold uppercase tracking-wider rounded-full hover:bg-secondary transition-all hover:scale-[1.02] shadow-lg text-sm md:text-base"
                >
                  <FaExternalLinkAlt /> Live
                </a>
              )}
              {project.codeUrl && (
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full sm:w-auto min-h-[48px] flex items-center justify-center gap-2.5 px-6 py-3 md:px-8 md:py-3.5 font-bold uppercase tracking-wider rounded-full transition-all hover:scale-[1.02] text-sm md:text-base ${
                    project.liveUrl
                      ? 'border-2 border-text/75 bg-background/90 text-text hover:bg-text hover:text-background hover:border-text'
                      : 'bg-primary text-white hover:bg-secondary shadow-lg'
                  }`}
                >
                  <FaGithub className="text-base md:text-lg" /> Code
                </a>
              )}
            </div>
          </div>

          {/* Image Side */}
          <a
            href={primaryHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={project.title}
            className="lg:w-1/2 relative overflow-hidden aspect-[16/10] w-full lg:aspect-auto lg:h-full block group-hover:cursor-pointer"
          >
            <img
              src={images[project.imageKey]}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 lg:grayscale lg:group-hover:grayscale-0"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface/40 to-transparent lg:hidden" />
          </a>

        </div>
      </div>
    </div>
  );
};

export default Project;
