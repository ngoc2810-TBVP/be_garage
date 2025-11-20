const Notification = require("../../../models/notifications.model");
const Customer = require("../../../models/customer.model");
const Garage = require("../../../models/garage.model");
const Appointment = require("../../../models/appointment.model");

module.exports.index = async (req, res) => {
  try {
    // Lấy tất cả thông báo
    const notifications = await Notification.find({}).sort({ created_at: -1 });

    if (!notifications || notifications.length === 0) {
      return res.json({
        code: 404,
        message: "Không có thông báo nào!",
        data: [],
      });
    }

    // Map notifications và lấy dữ liệu customer, appointment, garage
    const notificationsWithMessages = await Promise.all(
      notifications.map(async (notification) => {
        const { customer_id, message, created_at, updated_at } = notification;

        let text = message || "";

        if (customer_id) {
          const customer = await Customer.findById(customer_id);
          const appointment = await Appointment.findOne({ customer_id });

          if (customer && appointment && appointment.garage_id) {
            const garage = await Garage.findById(appointment.garage_id);
            text = `<b>${customer.full_name}</b> - <b>${customer.phone_number}</b> đặt dịch vụ tại garage: <b>${garage ? garage.name : "N/A"}</b>`;
          }
        }

        return {
          id: notification._id,
          customer_id,
          message: text,
          created_at,
          updated_at,
        };
      })
    );

    res.json({
      code: 200,
      message: "Lấy thông báo thành công!",
      data: notificationsWithMessages,
    });
  } catch (error) {
    console.error("Error fetching notifications:", error);
    res.status(500).json({
      code: 500,
      message: "Lỗi server!",
      error: error.message,
    });
  }
};

module.exports.PostQuickOrder = async (req, res) => {
  try {
    const { customer_id, message } = req.body;

    if (!customer_id || !message) {
      return res.status(400).json({
        code: 400,
        message: "Customer ID và message là bắt buộc!",
      });
    }

    const notification = new Notification({
      customer_id,
      message,
      created_at: new Date(),
      updated_at: new Date(),
    });

    const data = await notification.save();

    res.json({
      code: 201,
      message: "Tạo thông báo thành công!",
      data,
    });
  } catch (error) {
    console.error("Error creating notification:", error);
    res.status(500).json({
      code: 500,
      message: "Lỗi server khi tạo thông báo!",
      error: error.message,
    });
  }
};
