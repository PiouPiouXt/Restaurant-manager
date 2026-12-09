import express from "express";
import cors from "cors";
import restaurantRoutes from "./routes/restaurant.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Restaurant Manager API is running.",
  });
});

// Restaurant routes
app.use("/api/restaurants", restaurantRoutes);

export default app;