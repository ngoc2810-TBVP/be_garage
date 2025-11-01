const Admin = require('../../../models/Admin.model'); // Đảm bảo bạn đã import mô hình Admin đúng
const md5 = require("md5")
const crypto = require('crypto');

module.exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Kiểm tra dữ liệu đầu vào
        if (!username || !password) {
            return res.status(400).json({
                code: 400,
                message: "Vui lòng nhập đầy đủ username và password!",
            });
        }

        // Tìm Admin theo username
        const user = await Admin.findOne({
            where: { username: username },
        });

        if (!user) {
            return res.status(400).json({
                code: 400,
                message: "Username không tồn tại!",
            });
        }

        // So sánh mật khẩu hash
        if (md5(password) !== user.password_hash) {
            return res.status(400).json({
                code: 400,
                message: "Sai mật khẩu!",
            });
        }

        // Đăng nhập thành công
        const token = user.token; // Lấy token từ DB
        res.cookie("token", token); // Lưu token vào cookie

        res.status(200).json({
            code: 200,
            message: "Đăng nhập thành công!",
            token: token,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            code: 500,
            message: "Đã xảy ra lỗi trong quá trình xử lý!",
            error: error.message,
        });
    }
};


module.exports.checkToken = async (req, res) => {
  const token = req.headers['authorization']?.split(' ')[1];
  console.log(token)

  const user = await Admin.findOne({
    deleted: false,
    token: token
  })

  if (user) {
    res.json({
      code: 200,
      message: "Tồn tại token!",
    })
  } else {
    res.json({
      code: 400,
      message: "Token sai!",
    })
  }
}

// module.exports.verifyAccount = async (req, res) => {
//   try {
//     const authHeader = req.headers.authorization;
//     if (!authHeader) {
//       return res.status(401).json({ message: "Vui lòng gửi kèm token!" });
//     }

//     const token = authHeader.split(" ")[1]; // 'Bearer token_value'

//     const account = await Account.findOne({ token: token, deleted: false }).select("-password");

//     if (!account) {
//       return res.status(401).json({ message: "Token không hợp lệ hoặc tài khoản đã bị xóa!" });
//     }

//     // Tìm role tương ứng của tài khoản
//     const role = await Role.findOne({ _id: account.role_id, deleted: false });

//     res.json({
//       code: 200,
//       message: "Xác nhận tài khoản thành công!",
//       account: {
//         _id: account._id,
//         avatar: account.avatar,
//         email: account.email,
//         role: role ? role.name : null,
//         permissions: role ? role.permissions : null
//       }
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Lỗi hệ thống, vui lòng thử lại sau!" });
//   }
// };

module.exports.getAllAdmins = async (req, res) => {
    try {
        const admins = await Admin.findAll();
        res.status(200).json({
            code: 200,
            message: "Lấy danh sách Admins thành công!",
            data: admins,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            code: 500,
            message: "Đã xảy ra lỗi khi lấy danh sách Admins!",
            error: error.message,
        });
    }
};

module.exports.getAdminById = async (req, res) => {
    try {
        const { id } = req.params;

        const admin = await Admin.findByPk(id);
        if (!admin) {
            return res.status(404).json({
                code: 404,
                message: "Admin không tồn tại!",
            });
        }

        res.status(200).json({
            code: 200,
            message: "Lấy thông tin Admin thành công!",
            data: admin,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            code: 500,
            message: "Đã xảy ra lỗi khi lấy thông tin Admin!",
            error: error.message,
        });
    }
};

module.exports.createAdmin = async (req, res) => {
  try {
      const { username, password, full_name, thumbnail } = req.body;

      // Kiểm tra thông tin đầu vào
      if (!username || !password || !full_name || !thumbnail) {
          return res.status(400).json({
              code: 400,
              message: "Vui lòng nhập đầy đủ thông tin!",
          });
      }

      // Mã hóa mật khẩu bằng MD5
      const password_hash = md5(password);

      // Sinh token ngẫu nhiên dài 30 ký tự
      const token = crypto.randomBytes(15).toString('hex'); // 15 bytes = 30 ký tự hexa

      // Tạo bản ghi Admin mới
      const newAdmin = await Admin.create({
          username,
          password_hash,
          token,
          full_name,
          thumbnail,
      });

      res.status(201).json({
          code: 201,
          message: "Thêm Admin thành công!",
          data: newAdmin,
      });
  } catch (error) {
      console.error("Error:", error);
      res.status(500).json({
          code: 500,
          message: "Đã xảy ra lỗi khi thêm Admin!",
          error: error.message,
      });
  }
};
module.exports.editAdmin = async (req, res) => {
    try {
        const { id } = req.params;
        const { username, password, token, full_name, thumbnail } = req.body;

        const admin = await Admin.findByPk(id);
        if (!admin) {
            return res.status(404).json({
                code: 404,
                message: "Admin không tồn tại!",
            });
        }

        const password_hash = md5(password)

        await admin.update({
            username: username || admin.username,
            password_hash: password_hash,
            token: token || admin.token,
            full_name: full_name || admin.full_name,
            thumbnail
        });

        res.status(200).json({
            code: 200,
            message: "Cập nhật Admin thành công!",
            data: admin,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            code: 500,
            message: "Đã xảy ra lỗi khi cập nhật Admin!",
            error: error.message,
        });
    }
};

module.exports.deleteAdmin = async (req, res) => {
    try {
        const { id } = req.params;

        const admin = await Admin.findByPk(id);
        if (!admin) {
            return res.status(404).json({
                code: 404,
                message: "Admin không tồn tại!",
            });
        }

        await admin.destroy();

        res.status(200).json({
            code: 200,
            message: "Xóa Admin thành công!",
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            code: 500,
            message: "Đã xảy ra lỗi khi xóa Admin!",
            error: error.message,
        });
    }
};
