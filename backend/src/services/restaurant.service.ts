import { prisma } from "../config/prisma.js";

export async function getAllRestaurants() {
  return prisma.restaurant.findMany({
    orderBy: {
      id: "asc",
    },
  });
}