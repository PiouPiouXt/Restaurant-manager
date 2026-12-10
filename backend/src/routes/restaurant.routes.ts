import { Router } from "express";
import {
  getRestaurants,
  postRestaurant,
  putRestaurant,
  removeRestaurant,
} from "../controller/restaurant.controller";


const router = Router();

router.get("/", getRestaurants);
router.post("/", postRestaurant);
router.put("/:id", putRestaurant);
router.delete("/:id", removeRestaurant);

export default router;
