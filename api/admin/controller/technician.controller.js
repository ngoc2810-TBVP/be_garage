const Technician = require("../../../models/technician.model");

module.exports.getAllTechnicians = async (req, res) => {
  try {
    const technicians = await Technician.find({});

    if (!technicians || technicians.length === 0) {
      return res.json({
        code: 404,
        message: "Không có kỹ thuật viên nào!",
        data: [],
      });
    }

    res.status(200).json({
      code: 200,
      message: "Lấy danh sách kỹ thuật viên thành công!",
      data: technicians,
    });
  } catch (error) {
    console.error("Error fetching technicians:", error);
    res.status(500).json({
      code: 500,
      message: "Đã xảy ra lỗi khi lấy danh sách kỹ thuật viên!",
      error: error.message,
    });
  }
};

module.exports.getTechnicianById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        code: 400,
        message: "ID kỹ thuật viên là bắt buộc!",
      });
    }

    const technician = await Technician.findById(id);
    if (!technician) {
      return res.status(404).json({
        code: 404,
        message: "Kỹ thuật viên không tồn tại!",
      });
    }

    res.status(200).json({
      code: 200,
      message: "Lấy thông tin kỹ thuật viên thành công!",
      data: technician,
    });
  } catch (error) {
    console.error("Error fetching technician by ID:", error);
    res.status(500).json({
      code: 500,
      message: "Đã xảy ra lỗi khi lấy thông tin kỹ thuật viên!",
      error: error.message,
    });
  }
};

module.exports.createTechnician = async (req, res) => {
  try {
    const { full_name, email, phone_number, specialty, thumbnail } = req.body;

    if (!full_name || !email || !phone_number || !thumbnail) {
      return res.status(400).json({
        code: 400,
        message: "Vui lòng nhập đầy đủ thông tin!",
      });
    }

    const newTechnician = new Technician({
      full_name,
      email,
      phone_number,
      specialty: specialty || "",
      thumbnail,
      created_at: new Date(),
      updated_at: new Date(),
    });

    const savedTechnician = await newTechnician.save();

    res.status(201).json({
      code: 201,
      message: "Thêm kỹ thuật viên thành công!",
      data: savedTechnician,
    });
  } catch (error) {
    console.error("Error creating technician:", error);
    res.status(500).json({
      code: 500,
      message: "Đã xảy ra lỗi khi thêm kỹ thuật viên!",
      error: error.message,
    });
  }
};

module.exports.editTechnician = async (req, res) => {
  try {
    const { id } = req.params;
    const { full_name, email, phone_number, specialty, thumbnail } = req.body;

    if (!id) {
      return res.status(400).json({
        code: 400,
        message: "ID kỹ thuật viên là bắt buộc!",
      });
    }

    const technician = await Technician.findById(id);
    if (!technician) {
      return res.status(404).json({
        code: 404,
        message: "Kỹ thuật viên không tồn tại!",
      });
    }

    technician.full_name = full_name !== undefined ? full_name : technician.full_name;
    technician.email = email !== undefined ? email : technician.email;
    technician.phone_number = phone_number !== undefined ? phone_number : technician.phone_number;
    technician.specialty = specialty !== undefined ? specialty : technician.specialty;
    technician.thumbnail = thumbnail !== undefined ? thumbnail : technician.thumbnail;
    technician.updated_at = new Date();

    const updatedTechnician = await technician.save();

    res.status(200).json({
      code: 200,
      message: "Cập nhật kỹ thuật viên thành công!",
      data: updatedTechnician,
    });
  } catch (error) {
    console.error("Error updating technician:", error);
    res.status(500).json({
      code: 500,
      message: "Đã xảy ra lỗi khi cập nhật kỹ thuật viên!",
      error: error.message,
    });
  }
};

module.exports.deleteTechnician = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        code: 400,
        message: "ID kỹ thuật viên là bắt buộc!",
      });
    }

    const technician = await Technician.findById(id);
    if (!technician) {
      return res.status(404).json({
        code: 404,
        message: "Kỹ thuật viên không tồn tại!",
      });
    }

    await technician.deleteOne();

    res.status(200).json({
      code: 200,
      message: "Xóa kỹ thuật viên thành công!",
    });
  } catch (error) {
    console.error("Error deleting technician:", error);
    res.status(500).json({
      code: 500,
      message: "Đã xảy ra lỗi khi xóa kỹ thuật viên!",
      error: error.message,
    });
  }
};
