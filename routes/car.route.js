const express = require("express");
const {
  getAllCars,
  getOneCar,
  createCar,
  updateCar,
  deleteCar,
} = require("../controllers/Car.controller");

const router = express.Router();

router.get("/", getAllCars);
router.get("/:id", getOneCar);
router.post("/", createCar);
router.put("/:id", updateCar);
router.delete("/:id", deleteCar);

module.exports = router;
