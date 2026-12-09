import { Router } from "express";
import {
  getRestaurants,
  postRestaurant,
} from "../controller/restaurant.controller";

const router = Router();

router.get("/", getRestaurants);
router.post("/", postRestaurant);

export default router;
