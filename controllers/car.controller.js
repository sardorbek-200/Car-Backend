const Car = require("../models/car.model");

const getAllCars = async (req, res, next) => {
  try {
    const cars = await Car.find(); 
    res.status(200).json({
      success: true,
      message: "OK",
      data: cars,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
const getOneCar = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id); 
    if (!car) {
      return res.status(404).json({ success: false, message: "Car not found" });
    }
    res.status(200).json({
      success: true,
      message: "OK",
      data: car,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const createCar = async (req, res, next) => {
  try {
    const { carname, color, manufactoryYear, mileage, imageURL } = req.body;
    const car = await Car.create({ carname, color, manufactoryYear, mileage, imageURL });

    res.status(201).json({
      success: true,
      message: "Created",
      data: car,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const updateCar = async (req, res, next) => {
  try {
    const { carname, color, manufactoryYear, mileage, imageURL } = req.body;

    const car = await Car.findByIdAndUpdate(
      req.params.id,
      { carname, color, manufactoryYear, mileage, imageURL },
      { new: true, runValidators: true },
    );

    if (!car) {
      return res.status(404).json({ success: false, message: "Car not found" });
    }

    res.status(200).json({
      success: true,
      message: "Updated",
      data: car,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const deleteCar = async (req, res, next) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);
    if (!car) {
      return res.status(404).json({ success: false, message: "Car not found" });
    }

    res.status(200).json({
      success: true,
      message: "Deleted",
      data: car,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = {
  getAllCars,
  getOneCar,
  createCar,
  updateCar,
  deleteCar,
};