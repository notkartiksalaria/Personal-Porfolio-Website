import { motion } from 'motion/react';
import { ArrowUpRight, Mail, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Contact() {
  return (
    <footer className="relative py-32 px-6 md:px-12 lg:px-24 bg-bg overflow-hidden">
      <div className="flex flex-col gap-24">
        <div className="flex flex-col gap-8">
          <span className="text-xs uppercase tracking-[0.4em] font-bold text-accent">Get in touch</span>
          <a 
            href="mailto:kartiksalaria844@gmail.com" 
            className="group relative inline-flex items-center gap-8"
            data-cursor="link"
          >
            <h2 className="text-5xl md:text-8xl lg:text-[10vw] font-display font-bold uppercase leading-none break-all">
              Let's <span className="italic font-serif font-normal lowercase text-accent group-hover:text-fg transition-colors duration-500">talk</span>
            </h2>
            <div className="hidden md:flex w-24 h-24 lg:w-32 lg:h-32 rounded-full border border-fg/20 items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-500">
              <ArrowUpRight className="w-12 h-12 lg:w-16 lg:h-16 group-hover:rotate-45 transition-transform duration-500" />
            </div>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pt-12 border-t border-fg/10">
          <div className="flex flex-col gap-4">
            <span className="text-[10px] uppercase tracking-widest font-bold text-fg/40">Socials</span>
            <div className="flex flex-wrap gap-4">
              <a href="#" className="p-3 rounded-full border border-fg/10 hover:bg-fg hover:text-bg transition-all duration-300"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="p-3 rounded-full border border-fg/10 hover:bg-fg hover:text-bg transition-all duration-300"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="p-3 rounded-full border border-fg/10 hover:bg-fg hover:text-bg transition-all duration-300"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-[10px] uppercase tracking-widest font-bold text-fg/40">Location</span>
            <p className="text-lg font-light">Himachal Pradesh, India<br />Available Globally</p>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-[10px] uppercase tracking-widest font-bold text-fg/40">Services</span>
            <p className="text-lg font-light">Video Editing, Color Grading,<br />Sound Design, Motion Graphics</p>
          </div>

          <div className="flex flex-col items-start md:items-end justify-end">
            <p className="text-[10px] uppercase tracking-widest font-bold text-fg/20">© 2026 Kartik Salaria</p>
          </div>
        </div>
      </div>

      {/* Decorative Background Element */}
      <div className="absolute -bottom-64 -right-64 w-[50vw] h-[50vw] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />
    </footer>
  );
}
