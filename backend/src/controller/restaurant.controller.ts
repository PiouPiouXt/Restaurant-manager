import type { Request, Response } from "express";

import {
  getAllRestaurants,
  createRestaurant,
} from "../services/restaurant.service";

import { createRestaurantSchema } from "../schemas/restaurant.schema";

export async function getRestaurants(
  req: Request,
  res: Response
) {
  try {
    const restaurants = await getAllRestaurants();

    return res.status(200).json({
      success: true,
      data: restaurants,
    });
  } catch (error) {
    console.error("Error fetching restaurants:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch restaurants.",
    });
  }
}

export async function postRestaurant(
  req: Request,
  res: Response
) {
  try {
    // 1. Validate incoming data
    const validation = createRestaurantSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid restaurant data.",
        errors: validation.error.issues,
      });
    }

    // 2. Create restaurant in database
    const restaurant = await createRestaurant(validation.data);

    // 3. Return created restaurant
    return res.status(201).json({
      success: true,
      message: "Restaurant created successfully.",
      data: restaurant,
    });

  } catch (error) {
    console.error("Error creating restaurant:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create restaurant.",
    });
  }
}
