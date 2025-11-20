const Service = require("../../../models/service.model");
const Appointment = require("../../../models/appointment.model");

module.exports.getAllServices = async (req, res) => {
  try {
    const services = await Service.find({});

    if (!services || services.length === 0) {
      return res.json({
        code: 404,
        message: "Không có dịch vụ nào!",
        data: [],
      });
    }

    res.json({
      code: 200,
      message: "Lấy toàn bộ dịch vụ thành công!",
      data: services,
    });
  } catch (error) {
    console.error("Error fetching services:", error);
    res.status(500).json({
      code: 500,
      message: "Đã xảy ra lỗi khi lấy danh sách dịch vụ!",
      error: error.message,
    });
  }
};

module.exports.getServiceById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        code: 400,
        message: "ID dịch vụ là bắt buộc!",
      });
    }

    const service = await Service.findById(id);

    if (!service) {
      return res.status(404).json({
        code: 404,
        message: "Dịch vụ không tồn tại!",
      });
    }

    res.json({
      code: 200,
      message: "Lấy thông tin dịch vụ thành công!",
      data: service,
    });
  } catch (error) {
    console.error("Error fetching service by ID:", error);
    res.status(500).json({
      code: 500,
      message: "Đã xảy ra lỗi khi lấy thông tin dịch vụ!",
      error: error.message,
    });
  }
};

module.exports.createService = async (req, res) => {
  try {
    const { name, description, price, duration } = req.body;

    if (!name || price === undefined) {
      return res.status(400).json({
        code: 400,
        message: "Tên và giá dịch vụ là bắt buộc!",
      });
    }

    const newService = new Service({
      name,
      description: description || "",
      price,
      duration,
      created_at: new Date(),
      updated_at: new Date(),
    });

    const savedService = await newService.save();

    res.status(201).json({
      code: 201,
      message: "Tạo dịch vụ mới thành công!",
      data: savedService,
    });
  } catch (error) {
    console.error("Error creating service:", error);
    res.status(500).json({
      code: 500,
      message: "Đã xảy ra lỗi khi tạo dịch vụ!",
      error: error.message,
    });
  }
};

module.exports.editService = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price } = req.body;

    if (!id) {
      return res.status(400).json({
        code: 400,
        message: "ID dịch vụ là bắt buộc!",
      });
    }

    const service = await Service.findById(id);
    if (!service) {
      return res.status(404).json({
        code: 404,
        message: "Dịch vụ không tồn tại!",
      });
    }

    service.name = name !== undefined ? name : service.name;
    service.description = description !== undefined ? description : service.description;
    service.price = price !== undefined ? price : service.price;
    service.updated_at = new Date();

    const updatedService = await service.save();

    res.json({
      code: 200,
      message: "Cập nhật dịch vụ thành công!",
      data: updatedService,
    });
  } catch (error) {
    console.error("Error updating service:", error);
    res.status(500).json({
      code: 500,
      message: "Đã xảy ra lỗi khi cập nhật dịch vụ!",
      error: error.message,
    });
  }
};

module.exports.deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        code: 400,
        message: "ID dịch vụ là bắt buộc!",
      });
    }

    const service = await Service.findById(id);
    if (!service) {
      return res.status(404).json({
        code: 404,
        message: "Dịch vụ không tồn tại!",
      });
    }

    // Xóa các appointment liên quan
    await Appointment.updateMany(
      { service_id: id },
      { $set: { service_id: null } } // Hoặc xóa luôn nếu cần: Appointment.deleteMany({ service_id: id })
    );

    await service.deleteOne();

    res.json({
      code: 200,
      message: "Xóa dịch vụ và cập nhật các bản ghi liên quan thành công!",
    });
  } catch (error) {
    console.error("Error deleting service:", error);
    res.status(500).json({
      code: 500,
      message: "Đã xảy ra lỗi khi xóa dịch vụ!",
      error: error.message,
    });
  }
};
