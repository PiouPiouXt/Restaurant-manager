import { prisma } from "../config/prisma.js";
import type { CreateRestaurantInput } from "../schemas/restaurant.schema";
import type { UpdateRestaurantInput } from "../schemas/restaurant.schema";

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


export async function updateRestaurant(
  id: number,
  data: UpdateRestaurantInput
) {
  return await prisma.restaurant.update({
    where: {
      id,
    },
    data,
  });
}


export async function deleteRestaurant(id: number) {
  return await prisma.restaurant.delete({
    where: {
      id,
    },
  });
}

