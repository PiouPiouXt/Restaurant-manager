import type { Request, Response } from "express";

import {
  getAllRestaurants,
  createRestaurant,
} from "../services/restaurant.service";

import { createRestaurantSchema } from "../schemas/restaurant.schema";

import {
  updateRestaurant as updateRestaurantService,
} from "../services/restaurant.service";

import {
  updateRestaurantSchema,
} from "../schemas/restaurant.schema";

import {
  deleteRestaurant as deleteRestaurantService,
} from "../services/restaurant.service";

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

export async function putRestaurant(
  req: Request,
  res: Response
) {
  try {
    // 1. Validate ID
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid restaurant ID.",
      });
    }

    // 2. Validate request body
    const validation = updateRestaurantSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid restaurant data.",
        errors: validation.error.issues,
      });
    }

    // 3. Update restaurant
    const restaurant = await updateRestaurantService(
      id,
      validation.data
    );

    // 4. Return updated restaurant
    return res.status(200).json({
      success: true,
      message: "Restaurant updated successfully.",
      data: restaurant,
    });

  } catch (error) {
    // Restaurant not found
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2025"
    ) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found.",
      });
    }

    console.error("Error updating restaurant:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update restaurant.",
    });
  }
}


export async function removeRestaurant(
  req: Request,
  res: Response
) {
  try {
    // 1. Validate ID
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid restaurant ID.",
      });
    }

    // 2. Delete restaurant
    const restaurant = await deleteRestaurantService(id);

    // 3. Return confirmation
    return res.status(200).json({
      success: true,
      message: "Restaurant deleted successfully.",
      data: restaurant,
    });

  } catch (error) {
    // Restaurant not found
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2025"
    ) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found.",
      });
    }

    console.error("Error deleting restaurant:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete restaurant.",
    });
  }
}
