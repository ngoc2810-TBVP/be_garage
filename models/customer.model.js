const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
    full_name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone_number: { type: String, required: true },
    address: { type: String, default: "" },
    deleted: { type: Boolean, default: false } // quản lý xóa mềm
}, {
    timestamps: {
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
});

const Customer = mongoose.model("Customer", customerSchema, "customers");
module.exports = Customer;
