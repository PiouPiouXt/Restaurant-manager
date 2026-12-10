import { Router } from "express";
import {
  getRestaurants,
  postRestaurant,
  putRestaurant,
} from "../controller/restaurant.controller";


const router = Router();

router.get("/", getRestaurants);
router.post("/", postRestaurant);
router.put("/:id", putRestaurant);

export default router;
