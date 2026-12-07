export type Restaurant = {
  id: number;
  name: string;
  cuisine: Cuisine;
  rating: number;
  deliveryTime: number;
  priceRange: 1 | 2 | 3;
  isOpen: boolean;
  image: string;
}

export type Cuisine = "Tous"|"Italienne"|"Japonaise"|"Burger"|"Malagasy";