import { prisma } from "../config/prisma.js";
import type { CreateRestaurantInput } from "../schemas/restaurant.schema";

export async function getAllRestaurants() {
  return prisma.restaurant.findMany({
    orderBy: {
      id: "asc",
    },
  });
}

export async function createRestaurant(data: CreateRestaurantInput) {
  return await prisma.restaurant.create({
    data,
  });
}

