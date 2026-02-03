
import { ArtPiece, Artist } from './types';

export const ARTISTS: Artist[] = [
  {
    id: 'a1',
    name: 'Elena Vance',
    bio: 'Based in Seattle, Elena has spent two decades mastering the delicate interplay of light and shadow in abstract oil painting. Her work is held in permanent collections across three continents.',
    philosophy: 'I believe art should be a conversation between the subconscious of the creator and the soul of the observer, bypassing the limitations of language.',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'a2',
    name: 'Marcus Thorne',
    bio: 'Thorne is a sculptor who works primarily in bronze and forged steel. His training in structural engineering informs the geometric tension inherent in his monoliths.',
    philosophy: 'Geometry is the skeleton of the universe. My work attempts to make those invisible structures tangible and heavy.',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'a3',
    name: 'Sora Kim',
    bio: 'A pioneer in responsive digital installations, Sora blends traditional Korean motifs with cutting-edge generative algorithms.',
    philosophy: 'The boundary between digital and physical is an illusion. My art seeks to prove that code can carry as much emotional weight as a brushstroke.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'a4',
    name: 'David Miller',
    bio: 'Photographer David Miller specializes in long-exposure landscape studies, capturing the movement of time across geological features.',
    philosophy: 'Time is my primary medium; light is simply how I record its passing.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
  }
];

export const ART_PIECES: ArtPiece[] = [
  {
    id: '1',
    title: 'Ethereal Whispers',
    artistId: 'a1',
    artistName: 'Elena Vance',
    price: 4200,
    category: 'Painting',
    style: 'Abstract',
    description: 'A captivating abstract piece exploring the boundary between consciousness and dream states using layered oil glazes.',
    imageUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80',
    dimensions: '36" x 48"',
    year: 2023
  },
  {
    id: '2',
    title: 'Monolith IV',
    artistId: 'a2',
    artistName: 'Marcus Thorne',
    price: 8500,
    category: 'Sculpture',
    style: 'Minimalism',
    description: 'A minimalist bronze study in geometric tension and heavy form, perfect for architectural spaces.',
    imageUrl: 'https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&w=800&q=80',
    dimensions: '24" x 24" x 60"',
    year: 2024
  },
  {
    id: '3',
    title: 'Neon Pulse',
    artistId: 'a3',
    artistName: 'Sora Kim',
    price: 1200,
    category: 'Digital',
    style: 'Generative',
    description: 'A high-definition generative art piece that responds to urban sounds, capturing the rhythm of a city night.',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    dimensions: 'Variable (Digital Asset)',
    year: 2024
  },
  {
    id: '4',
    title: 'Frozen Time',
    artistId: 'a4',
    artistName: 'David Miller',
    price: 2800,
    category: 'Photography',
    style: 'Realism',
    description: 'A long-exposure monochrome photograph of the Arctic coast, revealing textures hidden to the naked eye.',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    dimensions: '24" x 36"',
    year: 2022
  },
  {
    id: '5',
    title: 'Crimson Tide',
    artistId: 'a1',
    artistName: 'Elena Vance',
    price: 3800,
    category: 'Painting',
    style: 'Abstract',
    description: 'Part of the "Liquid Elements" series, this work uses intense pigments to simulate tidal movements.',
    imageUrl: 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=800&q=80',
    dimensions: '40" x 40"',
    year: 2023
  },
  {
    id: '6',
    title: 'Shadow play',
    artistId: 'a2',
    artistName: 'Marcus Thorne',
    price: 5500,
    category: 'Sculpture',
    style: 'Geometric',
    description: 'Forged steel with light-interactive surfaces, creating changing shadows throughout the day.',
    imageUrl: 'https://images.unsplash.com/photo-1549289141-19813958f272?auto=format&fit=crop&w=800&q=80',
    dimensions: '30" x 30" x 30"',
    year: 2024
  }
];
