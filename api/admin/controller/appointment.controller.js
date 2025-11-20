const Appointment = require("../../../models/appointment.model");
const Customer = require("../../../models/customer.model");
const Service = require("../../../models/service.model");
const Garage = require("../../../models/garage.model");

// ==============================
// Tạo cuộc hẹn
// ==============================
module.exports.createAppointment = async (req, res) => {
  try {
    const { garage_id, service_id, customer_id, appointment_date, notes } = req.body;

    console.log("Received body:", req.body);

    // kiểm tra trường bắt buộc
    if (!garage_id || !service_id || !customer_id || !appointment_date) {
      return res.json({
        code: 400,
        message: "Vui lòng điền đầy đủ các trường!",
      });
    }


    const newAppointment = new Appointment({
      garage_id,
      service_id,
      customer_id,
      appointment_date,
      technician_id: null, // cho phép null, schema đã cho phép
      status: "pending",   // đúng kiểu String
      notes: notes || ""
    });

    const saved = await newAppointment.save();

    return res.json({
      code: 201,
      message: "Tạo cuộc hẹn mới thành công!",
      data: saved,
    });

  } catch (error) {
    console.error("Appointment error:", error);
    return res.json({
      code: 500,
      message: "Đã xảy ra lỗi khi tạo cuộc hẹn!",
      error: error.message,
    });
  }
};

// ==============================
// Lấy cuộc hẹn theo ID
// ==============================
module.exports.getAppointmentById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.json({ code: 400, message: "ID cuộc hẹn là bắt buộc!" });
    }

    const appointment = await Appointment.findById(id);

    if (!appointment) {
      return res.json({ code: 404, message: "Cuộc hẹn không tồn tại!" });
    }

    res.json({
      code: 200,
      message: "Lấy thông tin cuộc hẹn thành công!",
      data: appointment,
    });
  } catch (error) {
    console.error(error);
    res.json({
      code: 500,
      message: "Đã xảy ra lỗi khi lấy thông tin cuộc hẹn!",
      error: error.message,
    });
  }
};

// ==============================
// Chỉnh sửa cuộc hẹn cơ bản
// ==============================
module.exports.editAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findById(id);
    if (!appointment) {
      return res.json({ code: 404, message: "Cuộc hẹn không tồn tại!" });
    }

    const { garage_id, service_id, customer_id, appointment_date, technician_id, status } =
      req.body;

    if (garage_id !== undefined) appointment.garage_id = garage_id;
    if (service_id !== undefined) appointment.service_id = service_id;
    if (customer_id !== undefined) appointment.customer_id = customer_id;
    if (appointment_date !== undefined) appointment.appointment_date = appointment_date;
    if (technician_id !== undefined) appointment.technician_id = technician_id;
    if (status !== undefined) appointment.status = status;

    await appointment.save();

    res.json({
      code: 200,
      message: "Cập nhật thông tin cuộc hẹn thành công!",
      data: appointment,
    });
  } catch (error) {
    console.error(error);
    res.json({
      code: 500,
      message: "Đã xảy ra lỗi khi cập nhật thông tin cuộc hẹn!",
      error: error.message,
    });
  }
};

// ==============================
// Update kết hợp nhiều bảng (Customer, Garage, Service)
// ==============================
module.exports.updateAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const { customer_name, garage_name, service_name, appointment_date, notes } = req.body;

    const appointment = await Appointment.findById(id);
    if (!appointment) {
      return res.json({ code: 404, message: "Lịch hẹn không tồn tại" });
    }

    // Cập nhật customer
    const customer = await Customer.findById(appointment.customer_id);
    if (customer) await customer.updateOne({ full_name: customer_name });
    else return res.json({ code: 404, message: "Khách hàng không tồn tại" });

    // Cập nhật garage
    const garage = await Garage.findById(appointment.garage_id);
    if (garage) await garage.updateOne({ name: garage_name });
    else return res.json({ code: 404, message: "Garage không tồn tại" });

    // Cập nhật service
    const service = await Service.findById(appointment.service_id);
    if (service) await service.updateOne({ name: service_name });
    else return res.json({ code: 404, message: "Dịch vụ không tồn tại" });

    // Cập nhật appointment
    await appointment.updateOne({ appointment_date, notes });

    res.json({
      code: 200,
      message: "Cập nhật lịch hẹn thành công",
      data: { appointment, customer, garage, service },
    });
  } catch (error) {
    console.error(error);
    res.json({ code: 500, message: "Lỗi khi cập nhật lịch hẹn" });
  }
};

// ==============================
// Lấy tất cả cuộc hẹn
// ==============================
module.exports.getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find();

    res.json({
      code: 200,
      message: "Lấy danh sách cuộc hẹn thành công!",
      data: appointments,
    });
  } catch (error) {
    console.error(error);
    res.json({
      code: 500,
      message: "Đã xảy ra lỗi khi lấy danh sách cuộc hẹn!",
      error: error.message,
    });
  }
};

// ==============================
// Xóa cuộc hẹn
// ==============================
module.exports.deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findById(id);
    if (!appointment) {
      return res.json({ code: 404, message: "Cuộc hẹn không tồn tại!" });
    }

    await appointment.deleteOne();

    res.json({ code: 200, message: "Xóa cuộc hẹn thành công!" });
  } catch (error) {
    console.error(error);
    res.json({ code: 500, message: "Đã xảy ra lỗi khi xóa cuộc hẹn!" });
  }
};
