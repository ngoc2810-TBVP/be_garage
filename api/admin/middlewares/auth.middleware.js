const Admin = require("../../../models/admin.model");

module.exports.requireAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        code: 401,
        message: "Vui lòng gửi kèm token!",
      });
    }

    const tokenParts = authHeader.split(" ");

    if (tokenParts.length !== 2 || tokenParts[0] !== "Bearer") {
      return res.status(400).json({
        code: 400,
        message: "Token không đúng định dạng!",
      });
    }

    const token = tokenParts[1];

    const user = await Admin.findOne({ token, deleted: false }).select("-password");

    if (!user) {
      return res.status(401).json({
        code: 401,
        message: "Token không hợp lệ hoặc đã hết hạn!",
      });
    }

    req.user = user; // Thông tin user dùng cho middleware/route tiếp theo
    next();
  } catch (error) {
    console.error("Error in requireAuth middleware:", error);
    return res.status(500).json({
      code: 500,
      message: "Lỗi hệ thống",
      error: error.message,
    });
  }
};
