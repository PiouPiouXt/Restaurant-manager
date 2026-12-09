import { Router } from "express";
import { getRestaurants } from "../controller/restaurant.controller.js";

const router = Router();

router.get("/", getRestaurants);

export default router;