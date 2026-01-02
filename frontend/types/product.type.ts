export enum ProductCategory {
  FURNITURES = "Antique Furniture",
  ARTWORKS = "Art & Paintings",
  CERAMICS = "Ceramics & Pottery",
  JEWELRIES = "Antique Jewelry",
  WATCHES = "Watches & Horology",
  BOOKS = "Books & Manuscripts",
  DECORATIVE_OBJECTS = "Decorative Objects",
  RELIGIOUS_OBJECTS = "Religious Objects",
  SILVERWARE = "Silverware & Metal Objects",
  TEXTILES = "Rugs & Textiles",
  COINS = "Coins & Medals",
  SCULPTURES = "Sculptures",
  GLASSWARE = "Glassware & Crystal",
  MUSICAL_INSTRUMENTS = "Antique Musical Instruments",
  MILITARY_OBJECTS = "Military Antiques",
  COLLECTIBLES = "Collectibles",
  OTHER = "Other",
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  imageUrl: string;
  createdAt: string; // ISO Date string
  updatedAt: string; // ISO Date string
  city: string;
}

export type CreateProductDTO = Omit<Product, "id" | "createdAt" | "updatedAt">;

export type UpdateProductDTO = Partial<CreateProductDTO>;
