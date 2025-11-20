const Customer = require("../../../models/customer.model");
const Appointment = require("../../../models/appointment.model");
const mongoose = require("mongoose");

module.exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.find({}); // Lấy tất cả
    res.json({
      code: 200,
      message: "Lấy danh sách khách hàng thành công!",
      data: customers,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      code: 500,
      message: "Đã xảy ra lỗi khi lấy danh sách khách hàng!",
      error: error.message,
    });
  }
};

module.exports.getCustomerById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        code: 400,
        message: "ID khách hàng là bắt buộc!",
      });
    }

    const customer = await Customer.findById(id);

    if (!customer) {
      return res.status(404).json({
        code: 404,
        message: "Khách hàng không tồn tại!",
      });
    }

    res.json({
      code: 200,
      message: "Lấy thông tin khách hàng thành công!",
      data: customer,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      code: 500,
      message: "Đã xảy ra lỗi khi lấy thông tin khách hàng!",
      error: error.message,
    });
  }
};

module.exports.createCustomer = async (req, res) => {
  try {
    const { full_name, email, phone_number, address } = req.body;

    // kiểm tra email trùng
    const existedEmail = await Customer.findOne({ email });
    if (existedEmail) {
      return res.json({
        code: 400,
        message: "Email đã được sử dụng!",
      });
    }

    const newCustomer = new Customer({
      full_name,
      email,
      phone_number,
      address,
    });

    const data = await newCustomer.save();

    return res.json({
      code: 201,
      message: "Tạo khách hàng thành công!",
      data,
    });

  } catch (error) {
    console.error(error);
    res.json({
      code: 500,
      message: "Đã xảy ra lỗi khi tạo khách hàng!",
      error: error.message,
    });
  }
};

module.exports.editCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const { full_name, email, phone_number, address } = req.body;

    if (!id) {
      return res.status(400).json({
        code: 400,
        message: "ID khách hàng là bắt buộc!",
      });
    }

    const customer = await Customer.findById(id);

    if (!customer) {
      return res.status(404).json({
        code: 404,
        message: "Khách hàng không tồn tại!",
      });
    }

    // Cập nhật từng trường nếu có dữ liệu gửi lên
    if (full_name !== undefined) customer.full_name = full_name;
    if (email !== undefined) customer.email = email;
    if (phone_number !== undefined) customer.phone_number = phone_number;
    if (address !== undefined) customer.address = address;

    await customer.save();

    res.json({
      code: 200,
      message: "Cập nhật thông tin khách hàng thành công!",
      data: customer,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      code: 500,
      message: "Đã xảy ra lỗi khi cập nhật thông tin khách hàng!",
      error: error.message,
    });
  }
};

module.exports.updateCustomerName = async (req, res) => {
  const { id } = req.params;
  const { full_name } = req.body;

  if (!id) {
    return res.status(400).json({
      code: 400,
      message: "ID khách hàng là bắt buộc!",
    });
  }

  if (!full_name) {
    return res.status(400).json({
      code: 400,
      message: "Tên khách hàng là bắt buộc!",
    });
  }

  try {
    const customer = await Customer.findById(id);

    if (!customer) {
      return res.status(404).json({
        code: 404,
        message: "Khách hàng không tồn tại!",
      });
    }

    customer.full_name = full_name;
    await customer.save();

    res.json({
      code: 200,
      message: "Cập nhật tên khách hàng thành công!",
      data: customer,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      code: 500,
      message: "Lỗi khi cập nhật tên khách hàng!",
      error: error.message,
    });
  }
};

module.exports.deleteCustomer = async (req, res) => {
  try {
    const id = req.params.id;

    // 1. Kiểm tra ID hợp lệ
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.json({
        code: 400,
        message: "ID khách hàng không hợp lệ!"
      });
    }

    // 2. Kiểm tra tồn tại
    const customer = await Customer.findById(id);

    if (!customer) {
      return res.json({
        code: 404,
        message: "Khách hàng không tồn tại!"
      });
    }

    // 3. Soft delete
    customer.deleted = true;
    await customer.save();

    return res.json({
      code: 200,
      message: "Xóa khách hàng thành công (soft delete)!"
    });

  } catch (error) {
    console.error("Delete customer error:", error);

    return res.status(500).json({
      code: 500,
      message: "Đã xảy ra lỗi khi xóa khách hàng!",
      error: error.message
    });
  }
};

