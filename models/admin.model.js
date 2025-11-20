const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password_hash: { type: String, required: true },
    token: { type: String, default: null },
    thumbnail: { type: String, default: null },
    full_name: { type: String, default: null },
    deleted: { type: Boolean, default: false } // quản lý xóa mềm
}, {
    timestamps: {
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
});

const Admin = mongoose.model("Admin", adminSchema, "admins");
module.exports = Admin;
