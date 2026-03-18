import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';

export default function CustomCursor() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [cursorVariant, setCursorVariant] = useState<'default' | 'project' | 'link'>('default');
  const [cursorText, setCursorText] = useState('');

  const springConfig = { damping: 25, stiffness: 150 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveMouse = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverType = target.getAttribute('data-cursor');
      const text = target.getAttribute('data-cursor-text');

      if (hoverType === 'project') {
        setCursorVariant('project');
        setCursorText(text || 'VIEW');
      } else if (hoverType === 'link' || target.tagName === 'A' || target.tagName === 'BUTTON') {
        setCursorVariant('link');
      } else {
        setCursorVariant('default');
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', moveMouse);
    window.addEventListener('mouseover', handleHover);

    return () => {
      window.removeEventListener('mousemove', moveMouse);
      window.removeEventListener('mouseover', handleHover);
    };
  }, [mouseX, mouseY]);

  const variants = {
    default: {
      width: 16,
      height: 16,
      backgroundColor: '#f27d26',
      mixBlendMode: 'difference' as const,
    },
    project: {
      width: 100,
      height: 100,
      backgroundColor: '#ffffff',
      mixBlendMode: 'normal' as const,
      color: '#000000',
    },
    link: {
      width: 40,
      height: 40,
      backgroundColor: '#f27d26',
      mixBlendMode: 'difference' as const,
    }
  };

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none flex items-center justify-center rounded-full overflow-hidden"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={cursorVariant}
      variants={variants}
      transition={{ type: 'spring', damping: 20, stiffness: 100 }}
    >
      {cursorVariant === 'project' && (
        <span className="text-[10px] font-display font-bold tracking-widest uppercase">
          {cursorText}
        </span>
      )}
    </motion.div>
  );
}
