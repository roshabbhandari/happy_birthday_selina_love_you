export interface MemoryPhoto {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  aspect?: 'portrait' | 'landscape' | 'square';
}

export interface BirthdayVideoConfig {
  id: string;
  src: string;
  poster?: string;
  title: string;
}

export const MEMORY_PHOTOS: MemoryPhoto[] = [
  {
    id: 'selina-portrait',
    src: '/media/photos/selina-portrait.jpeg',
    alt: 'Selina',
    aspect: 'portrait',
  },
];

export const BIRTHDAY_VIDEOS: BirthdayVideoConfig[] = [
  {
    id: 'memory-1',
    src: '/media/video/memory-1.mp4',
    title: 'Memory',
  },
  {
    id: 'selina-moment-1',
    src: '/media/video/selina-moment-1.mp4',
    title: 'Selina Moment I',
  },
  {
    id: 'selina-moment-2',
    src: '/media/video/selina-moment-2.mp4',
    title: 'Selina Moment II',
  },
  {
    id: 'june-15-morning-1',
    src: '/media/video/june-15-morning-1.mp4',
    title: 'June 15 Morning I',
  },
  {
    id: 'june-15-morning-2',
    src: '/media/video/june-15-morning-2.mp4',
    title: 'June 15 Morning II',
  },
  {
    id: 'june-20-evening',
    src: '/media/video/june-20-evening.mp4',
    title: 'June 20 Evening',
  },
];

export const BIRTHDAY_VIDEO = BIRTHDAY_VIDEOS[0];
