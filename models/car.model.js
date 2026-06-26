const mongoose = require("mongoose");

const CarSchema = new mongoose.Schema(
  {
    carname : {
      type : String,
      required : true,
    },
    color : {
      type : String,
      required : true,
    },
    manufactoryYear : {
      type : Number,
      required : true,
    },
    mileage : {
      type : Number,
      required : true,
    },
    imageURL : {
      type : String,
      required : true,
    },
    viewcount : {
      type :Number,
      required : true,
      default :0,
    }
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Car", CarSchema);
