import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Pathfinder Jobs Bhubaneswar',
    short_name: 'Pathfinder',
    description: 'Your Gateway to Career Excellence in Bhubaneswar',
    start_url: '/',
    display: 'standalone',
    background_color: '#f0f4f8',
    theme_color: '#4A90E2',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
