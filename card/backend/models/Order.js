const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      default: "Guest",
      trim: true,
    },
    mobile: {
      type: String,
      default: "",
      trim: true,
    },
    email: {
      type: String,
      default: "",
      trim: true,
    },
    address: {
      type: String,
      default: "",
      trim: true,
    },
    category: {
      type: String,
      default: "General",
      trim: true,
    },
    cardName: {
      type: String,
      required: true,
      trim: true,
    },
    cardImage: {
      type: String,
      default: "",
    },
    orderSide: {
      type: String,
      default: "",
      trim: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    price: {
      type: Number,
      default: 0,
      min: 0,
    },
    total: {
      type: Number,
      required: true,
      min: 0,
    },
    eventDate: {
      type: String,
      default: "",
    },
    venue: {
      type: String,
      default: "",
      trim: true,
    },
    groom: { type: String, default: "", trim: true },
    groomFather: { type: String, default: "", trim: true },
    groomMother: { type: String, default: "", trim: true },
    groomAddress: { type: String, default: "", trim: true },
    groomMobile: { type: String, default: "", trim: true },
    bride: { type: String, default: "", trim: true },
    brideFather: { type: String, default: "", trim: true },
    brideMother: { type: String, default: "", trim: true },
    brideAddress: { type: String, default: "", trim: true },
    brideMobile: { type: String, default: "", trim: true },
    deshnabhilashi: { type: String, default: "", trim: true },
    parivar: { type: String, default: "", trim: true },
    vinit: { type: String, default: "", trim: true },
    baalAgrah: { type: String, default: "", trim: true },
    preshak: { type: String, default: "", trim: true },
    senderMobile: { type: String, default: "", trim: true },
    status: {
      type: String,
      default: "Pending",
      enum: ["Pending", "Paid", "Printed", "Ready", "Delivered"],
    },
    advancePayment: {
      type: Number,
      default: 0,
      min: 0,
    },
    deliveryTime: {
      type: String,
      default: "",
    },
    notes: {
      type: String,
      default: "",
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
