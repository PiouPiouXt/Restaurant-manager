import type { Request, Response } from "express";
import { getAllRestaurants } from "../services/restaurant.service.js";

export async function getRestaurants(
  _req: Request,
  res: Response
) {
  try {
    const restaurants = await getAllRestaurants();

    res.status(200).json({
      success: true,
      data: restaurants,
    });
  } catch (error) {
    console.error("GET restaurants error:", error);

    res.status(500).json({
      success: false,
      message: "Impossible de récupérer les restaurants.",
    });
  }
}