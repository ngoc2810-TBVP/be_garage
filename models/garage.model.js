const mongoose = require("mongoose");

const garageSchema = new mongoose.Schema({
    name: { type: String, required: true },
    location: { type: String, required: true },
    phone_number: { type: String, required: true }
}, {
    timestamps: {
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
});

const Garage = mongoose.model("Garage", garageSchema, "garages");
module.exports = Garage;
