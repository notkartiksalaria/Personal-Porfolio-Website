import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Quote() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const x2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <section ref={containerRef} className="py-64 overflow-hidden bg-zinc-950">
      <div className="flex flex-col gap-8">
        <motion.div style={{ x: x1 }} className="whitespace-nowrap">
          <span className="text-[12vw] font-display font-bold uppercase leading-none opacity-10 outline-text">
            Your destination is our Journey • Your destination is our Journey • 
          </span>
        </motion.div>
        
        <div className="px-6 md:px-12 lg:px-24 text-center">
          <h2 className="text-4xl md:text-7xl font-serif italic text-balance">
            "Your destination is our <span className="text-accent not-italic font-display font-bold uppercase">Journey</span>."
          </h2>
        </div>

        <motion.div style={{ x: x2 }} className="whitespace-nowrap">
          <span className="text-[12vw] font-display font-bold uppercase leading-none opacity-10 outline-text">
            Your destination is our Journey • Your destination is our Journey • 
          </span>
        </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .outline-text {
          -webkit-text-stroke: 1px rgba(255,255,255,0.2);
          color: transparent;
        }
      `}} />
    </section>
  );
}
