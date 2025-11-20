const Garage = require("../../../models/garage.model");

module.exports.getAllGarages = async (req, res) => {
  try {
    const garages = await Garage.find({});
    res.json({
      code: 200,
      message: "Lấy danh sách Garage thành công!",
      data: garages,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      code: 500,
      message: "Đã xảy ra lỗi khi lấy danh sách Garage!",
      error: error.message,
    });
  }
};

module.exports.getGarageById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        code: 400,
        message: "ID Garage là bắt buộc!",
      });
    }

    const garage = await Garage.findById(id);

    if (!garage) {
      return res.status(404).json({
        code: 404,
        message: "Garage không tồn tại!",
      });
    }

    res.json({
      code: 200,
      message: "Lấy thông tin Garage thành công!",
      data: garage,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      code: 500,
      message: "Đã xảy ra lỗi khi lấy thông tin Garage!",
      error: error.message,
    });
  }
};

module.exports.createGarage = async (req, res) => {
  try {
    const { name, location, phone_number } = req.body;

    if (!name || !location || !phone_number) {
      return res.status(400).json({
        code: 400,
        message: "Vui lòng nhập đầy đủ thông tin!",
      });
    }

    const newGarage = new Garage({
      name,
      location,
      phone_number,
    });

    await newGarage.save();

    res.json({
      code: 201,
      message: "Thêm Garage thành công!",
      data: newGarage,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      code: 500,
      message: "Đã xảy ra lỗi khi thêm Garage!",
      error: error.message,
    });
  }
};

module.exports.editGarage = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, location, phone_number } = req.body;

    if (!id) {
      return res.status(400).json({
        code: 400,
        message: "ID Garage là bắt buộc!",
      });
    }

    const garage = await Garage.findById(id);

    if (!garage) {
      return res.status(404).json({
        code: 404,
        message: "Garage không tồn tại!",
      });
    }

    // Cập nhật từng trường nếu có dữ liệu gửi lên
    if (name !== undefined) garage.name = name;
    if (location !== undefined) garage.location = location;
    if (phone_number !== undefined) garage.phone_number = phone_number;

    await garage.save();

    res.json({
      code: 200,
      message: "Cập nhật Garage thành công!",
      data: garage,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      code: 500,
      message: "Đã xảy ra lỗi khi cập nhật Garage!",
      error: error.message,
    });
  }
};

module.exports.deleteGarage = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        code: 400,
        message: "ID Garage là bắt buộc!",
      });
    }

    const garage = await Garage.findById(id);

    if (!garage) {
      return res.status(404).json({
        code: 404,
        message: "Garage không tồn tại!",
      });
    }

    await garage.remove();

    res.json({
      code: 200,
      message: "Xóa Garage thành công!",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      code: 500,
      message: "Đã xảy ra lỗi khi xóa Garage!",
      error: error.message,
    });
  }
};
