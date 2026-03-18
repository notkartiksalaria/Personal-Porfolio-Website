import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Project, projects } from '../data/projects';
import { cn } from '../lib/utils';

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, index % 2 === 0 ? -50 : 50]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  return (
    <motion.div 
      ref={containerRef}
      style={{ y, scale }}
      className={cn(
        "group relative w-full aspect-[16/10] md:aspect-square lg:aspect-[16/9] overflow-hidden rounded-2xl bg-zinc-900",
        index % 2 !== 0 ? "md:mt-24" : ""
      )}
      data-cursor="project"
      data-cursor-text="PLAY"
    >
      <video 
        src={project.videoUrl}
        loop 
        muted 
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out pointer-events-none"
        onMouseOver={(e) => (e.target as HTMLVideoElement).play()}
        onMouseOut={(e) => {
          const v = e.target as HTMLVideoElement;
          v.pause();
          v.currentTime = 0;
        }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 pointer-events-none">
        <div className="flex items-center gap-4">
          <span className="text-xs font-display font-bold tracking-widest uppercase text-accent">{project.category}</span>
          <span className="text-xs font-mono text-fg/40">{project.year}</span>
        </div>
        <h3 className="text-4xl md:text-5xl font-display font-bold uppercase leading-none">{project.title}</h3>
        <p className="max-w-md text-sm text-fg/60 line-clamp-2">{project.description}</p>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
        <div className="flex flex-col gap-4">
          <span className="text-xs uppercase tracking-[0.4em] font-bold text-accent">Portfolio</span>
          <h2 className="text-6xl md:text-8xl font-display font-bold uppercase leading-none">
            Curated <br /> <span className="italic font-serif font-normal lowercase">Works</span>
          </h2>
        </div>
        <p className="max-w-xs text-fg/40 text-sm leading-relaxed">
          A selection of projects that define my current creative direction and technical capabilities.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
        {projects.map((project, index) => (
          <div key={project.id}>
            <ProjectCard project={project} index={index} />
          </div>
        ))}
      </div>
    </section>
  );
}
