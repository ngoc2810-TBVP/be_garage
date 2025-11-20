const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
    customer_id: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
    garage_id: { type: mongoose.Schema.Types.ObjectId, ref: "Garage", required: true },

    technician_id: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Technician", 
        default: null 
    },

    service_id: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Service",
        required: true
    }],

    appointment_date: { type: Date, required: true },

    status: { 
        type: String, 
        default: "pending",
        enum: ["pending", "confirmed", "completed", "cancelled"]
    },

    notes: { type: String, default: "" }
}, {
    timestamps: {
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
});


const Appointment = mongoose.model("Appointment", appointmentSchema, "appointments");
module.exports = Appointment;
