
export interface Artist {
  id: string;
  name: string;
  bio: string;
  philosophy: string;
  avatarUrl: string;
}

export interface ArtPiece {
  id: string;
  title: string;
  artistId: string;
  artistName: string;
  price: number;
  category: 'Painting' | 'Sculpture' | 'Digital' | 'Photography' | 'Cloth Art' | 'Wall Art';
  style: string;
  description: string;
  imageUrl: string;
  dimensions: string;
  year: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export type ViewState = 'gallery' | 'detail' | 'cart' | 'artist' | 'checkout' | 'success';
