const Admin = require('../../../models/admin.model');
const md5 = require("md5");
const crypto = require("crypto");

// =========================================
// LOGIN
// =========================================
module.exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.json({
        code: 400,
        message: "Vui lòng nhập đầy đủ username và password!",
      });
    }

    const user = await Admin.findOne({
      username: username,
      deleted: false
    });

    if (!user) {
      return res.json({
        code: 400,
        message: "Username không tồn tại!",
      });
    }

    if (md5(password) !== user.password_hash) {
      return res.json({
        code: 400,
        message: "Sai mật khẩu!",
      });
    }

    const token = user.token;
    res.cookie("token", token);

    res.json({
      code: 200,
      message: "Đăng nhập thành công!",
      token: token
    });

  } catch (e) {
    console.log(e);
    res.json({
      code: 500,
      message: "Lỗi server!"
    });
  }
};


// =========================================
// CHECK TOKEN
// =========================================
module.exports.checkToken = async (req, res) => {
  const token = req.headers['authorization']?.split(' ')[1];

  const user = await Admin.findOne({
    token: token,
    deleted: false
  });

  if (user) {
    res.json({
      code: 200,
      message: "Token hợp lệ!"
    });
  } else {
    res.json({
      code: 400,
      message: "Token sai!"
    });
  }
};


// =========================================
// GET ALL ADMINS
// =========================================
module.exports.getAllAdmins = async (req, res) => {
  try {
    const admins = await Admin.find({ deleted: false });

    res.json({
      code: 200,
      message: "Lấy danh sách Admin thành công!",
      data: admins
    });

  } catch (e) {
    console.log(e);
    res.json({
      code: 500,
      message: "Lỗi server!"
    });
  }
};


// =========================================
// GET ADMIN BY ID
// =========================================
module.exports.getAdminById = async (req, res) => {
  try {
    const { id } = req.params;

    const admin = await Admin.findOne({
      _id: id,
      deleted: false
    });

    if (!admin) {
      return res.json({
        code: 404,
        message: "Admin không tồn tại!"
      });
    }

    res.json({
      code: 200,
      message: "Lấy thông tin Admin thành công!",
      data: admin
    });

  } catch (e) {
    console.log(e);
    res.json({
      code: 500,
      message: "Lỗi server!"
    });
  }
};


// =========================================
// CREATE ADMIN
// =========================================
module.exports.createAdmin = async (req, res) => {
  try {
    const { username, password, full_name } = req.body;

    console.log(req.body)

    // Thumbnail lấy từ req.file
    const thumbnail = req.file ? req.file.path : null;

    // Kiểm tra đủ dữ liệu
    if (!username || !password || !full_name) {
      return res.json({
        code: 400,
        message: "Vui lòng nhập đầy đủ thông tin!"
      });
    }

    // Kiểm tra username đã tồn tại hay chưa
    const existing = await Admin.findOne({ username });
    if (existing) {
      return res.json({
        code: 409,
        message: "Username đã tồn tại, vui lòng chọn tên khác!"
      });
    }

    // Hash password
    const password_hash = md5(password);
    // hoặc dùng bcrypt:
    // const password_hash = await bcrypt.hash(password, 10);

    // Tạo token
    const token = crypto.randomBytes(15).toString("hex");

    // Tạo admin mới
    const admin = new Admin({
      username,
      password_hash,
      token,
      full_name,
      thumbnail,
      deleted: false
    });

    const data = await admin.save();

    return res.json({
      code: 200,
      message: "Tạo Admin thành công!",
      data: data
    });

  } catch (e) {
    console.log("Create admin error:", e);
    return res.json({
      code: 500,
      message: "Lỗi server!"
    });
  }
};


// =========================================
// UPDATE ADMIN
// =========================================
module.exports.editAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, password, token, full_name, thumbnail } = req.body;

    const admin = await Admin.findOne({
      _id: id,
      deleted: false
    });

    if (!admin) {
      return res.json({
        code: 404,
        message: "Admin không tồn tại!"
      });
    }

    admin.username = username || admin.username;
    admin.full_name = full_name || admin.full_name;
    admin.thumbnail = thumbnail || admin.thumbnail;
    admin.token = token || admin.token;

    if (password) {
      admin.password_hash = md5(password);
    }

    const data = await admin.save();

    res.json({
      code: 200,
      message: "Cập nhật Admin thành công!",
      data: data
    });

  } catch (e) {
    console.log(e);
    res.json({
      code: 500,
      message: "Lỗi server!"
    });
  }
};


// =========================================
// DELETE ADMIN (SOFT DELETE)
// =========================================
module.exports.deleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    const admin = await Admin.findOne({
      _id: id,
      deleted: false
    });

    if (!admin) {
      return res.json({
        code: 404,
        message: "Admin không tồn tại!"
      });
    }

    admin.deleted = true;
    await admin.save();

    res.json({
      code: 200,
      message: "Xóa Admin thành công!"
    });

  } catch (e) {
    console.log(e);
    res.json({
      code: 500,
      message: "Lỗi server!"
    });
  }
};
