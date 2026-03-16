const express = require("express");
const router = express.Router();
const Route = require("../models/Route");
const { protectAdmin } = require("../middleware/authMiddleware");

router.post("/", protectAdmin, async (req, res) => {
  try {
    const { routeNumber, routeFrom, routeTo } = req.body;

    const existingRoute = await Route.findOne({
      routeNumber,
      routeFrom,
      routeTo,
    });

    if (existingRoute) {
      return res.status(400).json({ message: "Route already exists" });
    }

    const route = await Route.create({
      routeNumber,
      routeFrom,
      routeTo,
    });

    res.status(201).json(route);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const routes = await Route.find().sort({ createdAt: -1 });
    res.json(routes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;