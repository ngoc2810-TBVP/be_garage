const mongoose = require("mongoose");

const technicianSchema = new mongoose.Schema({
    full_name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone_number: { type: String, required: true },
    thumbnail: { type: String, default: "" },
    specialty: { type: String, default: "" }
}, {
    timestamps: {
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
});

const Technician = mongoose.model("Technician", technicianSchema, "technicians");
module.exports = Technician;
