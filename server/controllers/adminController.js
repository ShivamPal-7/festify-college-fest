import User from "../models/User.js";
import Event from "../models/Event.js";
import Registration from "../models/Registration.js";

export const getAdminStats = async (req, res) => {
  const [
    totalEvents,
    totalStudents,
    totalRegistrations,
    paidRegistrations,
  ] = await Promise.all([
    Event.countDocuments(),
    User.countDocuments({ role: "student" }),
    Registration.countDocuments(),
    Registration.find({ paymentStatus: "paid" }).populate("event", "fee"),
  ]);

  const totalRevenue = paidRegistrations.reduce(
    (total, registration) =>
      total + (registration.event?.fee || 0),
    0
  );

  res.json({
    totalEvents,
    totalStudents,
    totalRegistrations,
    totalRevenue,
  });
};