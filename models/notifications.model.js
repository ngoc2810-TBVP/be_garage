const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
    customer_id: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
    message: { type: String, required: true }
}, {
    timestamps: {
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
});

const Notification = mongoose.model("Notification", notificationSchema, "notifications");
module.exports = Notification;
