import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    teamType: {
  type: String,
  enum: ["Solo", "Duo", "Squad"],
  default: "Solo",
},

teamName: {
  type: String,
  trim: true,
},

members: {
  type: [String],
  default: [],
},

    paymentStatus: {
      type: String,
      enum: ["free", "unpaid", "paid"],
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "confirmed"],
      required: true,
    },

    // Razorpay payment details
    razorpayOrderId: {
      type: String,
      default: null,
    },

    razorpayPaymentId: {
      type: String,
      default: null,
    },

    razorpaySignature: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

// One registration per student per event
registrationSchema.index({ event: 1, user: 1 }, { unique: true });

export default mongoose.model("Registration", registrationSchema);