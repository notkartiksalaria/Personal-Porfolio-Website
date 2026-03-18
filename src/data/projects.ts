export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  year: string;
}

export const projects: Project[] = [
  {
    id: 'cinematic-showreel-2026',
    title: 'Cinematic Showreel',
    category: 'Showreel / 2026',
    description: 'A masterclass in rhythm and visual storytelling, showcasing the breadth of editing styles from high-octane action to minimalist noir.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-stars-in-the-night-sky-41159-large.mp4',
    thumbnailUrl: 'https://picsum.photos/seed/showreel/1920/1080',
    year: '2026'
  },
  {
    id: 'urban-rhythm',
    title: 'Urban Rhythm',
    category: 'Music Video',
    description: 'Aggressive match-cutting and glitch aesthetics used to synchronize city movement with experimental electronic beats.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-set-of-plateaus-seen-from-the-height-of-a-bird-4434-large.mp4',
    thumbnailUrl: 'https://picsum.photos/seed/urban/1920/1080',
    year: '2025'
  },
  {
    id: 'silent-echoes',
    title: 'Silent Echoes',
    category: 'Short Film',
    description: 'A deep dive into slow-burn pacing and atmospheric sound design. Every frame is a deliberate choice in emotional resonance.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-waves-coming-to-the-shore-41168-large.mp4',
    thumbnailUrl: 'https://picsum.photos/seed/silent/1920/1080',
    year: '2025'
  },
  {
    id: 'neon-dreams',
    title: 'Neon Dreams',
    category: 'Commercial',
    description: 'Hyper-saturated color grading and seamless transitions designed for a futuristic fashion brand.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-night-sky-with-stars-and-a-galaxy-41160-large.mp4',
    thumbnailUrl: 'https://picsum.photos/seed/neon/1920/1080',
    year: '2024'
  }
];
