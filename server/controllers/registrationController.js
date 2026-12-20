import crypto from "node:crypto";
import Razorpay from "razorpay";
import Event from "../models/Event.js";
import Registration from "../models/Registration.js";

const getRazorpay = () => {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    throw new Error("Razorpay credentials are missing");
  }

  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
};

// Register for an event
export const createRegistration = async (req, res) => {
  const { eventId, teamType, teamName, members } = req.body || {};

  const event = await Event.findById(eventId);

  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  const selectedType = teamType || "Solo";

  const teamSizes = {
    Solo: 1,
    Duo: 2,
    Squad: 4,
  };

  if (!teamSizes[selectedType]) {
    return res.status(400).json({ message: "Invalid team type" });
  }

  const totalMembers = teamSizes[selectedType];

  if (totalMembers > event.maxTeamSize) {
    return res.status(400).json({
      message: `This event allows a maximum of ${event.maxTeamSize} members`,
    });
  }

  const team = String(teamName || "").trim();

  const teammates = (Array.isArray(members) ? members : [])
    .map((m) => String(m).trim())
    .filter(Boolean);

  if (selectedType === "Solo") {
    if (teammates.length !== 0) {
      return res.status(400).json({
        message: "Solo registration cannot include additional members",
      });
    }
  } else {
    if (!team) {
      return res.status(400).json({
        message: "Team name is required",
      });
    }

    if (teammates.length !== totalMembers - 1) {
      return res.status(400).json({
        message: `Please enter all ${totalMembers - 1} additional member names`,
      });
    }
  }

  const paid = event.fee > 0;

  try {
    const registration = await Registration.create({
      event: event._id,
      user: req.user.id,
      teamType: selectedType,
      teamName: selectedType === "Solo" ? undefined : team,
      members: teammates,
      paymentStatus: paid ? "unpaid" : "free",
      status: paid ? "pending" : "confirmed",
    });

    res.status(201).json(registration);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({
        message: "You are already registered for this event",
      });
    }

    throw err;
  }
};
// Get Razorpay payment order
export const createPaymentOrder = async (req, res) => {
  const registration = await Registration.findOne({
    _id: req.params.id,
    user: req.user.id,
  }).populate("event", "title fee");

  if (!registration) {
    return res.status(404).json({ message: "Registration not found" });
  }

  if (registration.paymentStatus !== "unpaid") {
    return res.status(400).json({ message: "No payment is pending" });
  }

  if (!registration.event || registration.event.fee <= 0) {
    return res.status(400).json({ message: "Invalid event payment" });
  }

  const amount = Math.round(registration.event.fee * 100);

  const order = await getRazorpay().orders.create({
    amount,
    currency: "INR",
    receipt: `reg_${registration._id}`,
    notes: {
      registrationId: registration._id.toString(),
      userId: req.user.id.toString(),
    },
  });

  registration.razorpayOrderId = order.id;
  await registration.save();

  res.json({
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    keyId: process.env.RAZORPAY_KEY_ID,
    eventTitle: registration.event.title,
  });
};

// Verify Razorpay payment
export const verifyPayment = async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = req.body || {};

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ message: "Payment details are incomplete" });
  }

  const registration = await Registration.findOne({
    _id: req.params.id,
    user: req.user.id,
  });

  if (!registration) {
    return res.status(404).json({ message: "Registration not found" });
  }

  if (registration.paymentStatus === "paid") {
    return res.json({
      message: "Payment already verified",
      registration,
    });
  }

  if (registration.razorpayOrderId !== razorpay_order_id) {
    return res.status(400).json({ message: "Invalid payment order" });
  }

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  const expected = Buffer.from(expectedSignature, "hex");
  const received = Buffer.from(razorpay_signature, "hex");

  if (
    expected.length !== received.length ||
    !crypto.timingSafeEqual(expected, received)
  ) {
    return res.status(400).json({ message: "Payment signature verification failed" });
  }

  // Confirm payment status directly with Razorpay
  const payment = await getRazorpay().payments.fetch(razorpay_payment_id);

  if (
    payment.order_id !== razorpay_order_id ||
    payment.status !== "captured"
  ) {
    return res.status(400).json({
      message: "Payment has not been captured yet",
    });
  }

  registration.paymentStatus = "paid";
  registration.status = "confirmed";
  registration.razorpayPaymentId = razorpay_payment_id;
  registration.razorpaySignature = razorpay_signature;

  await registration.save();

  res.json({
    message: "Payment verified successfully",
    registration,
  });
};

// Student registrations
export const myRegistrations = async (req, res) => {
  const regs = await Registration.find({ user: req.user.id })
    .populate("event", "title date venue fee imageUrl")
    .sort({ createdAt: -1 });

  res.json(regs);
};

// Disable old demo payment endpoint
export const payRegistration = async (req, res) => {
  return res.status(410).json({
    message: "Demo payment is disabled. Use Razorpay checkout.",
  });
};

// Admin registrations
export const allRegistrations = async (req, res) => {
  const regs = await Registration.find()
    .populate("event", "title date fee")
    .populate("user", "name email")
    .sort({ createdAt: -1 });

  res.json(regs);
};

