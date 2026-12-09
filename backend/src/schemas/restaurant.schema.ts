import { z } from "zod";

export const createRestaurantSchema = z.object({
  name: z.string().min(1, "Le nom est obligatoire"),

  cuisine: z.string().min(1, "La cuisine est obligatoire"),

  rating: z.number().min(0).max(5),

  isOpen: z.boolean().default(true),

  deliveryTime: z.number().int().positive(),

  priceRange: z.string().min(1, "La gamme de prix est obligatoire"),

  image: z.string().min(1, "L'image est obligatoire"),
});

export type CreateRestaurantInput = z.infer<
  typeof createRestaurantSchema
>;