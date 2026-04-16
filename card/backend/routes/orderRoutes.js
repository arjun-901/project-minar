const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// ==================== SAVE ORDER ====================
router.post("/orders", async (req, res) => {
  try {
    console.log("BODY:", req.body); // 🔥 DEBUG

    // ✅ destructure with default values
    const {
      name,
      mobile,
      address,
      cardName,
      price,
      quantity
    } = req.body;

    // ✅ validation (IMPORTANT)
    if (!cardName || !price || !quantity) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields ❌"
      });
    }

    const total = Number(price) * Number(quantity);

    const order = new Order({
      name: name || "Guest",
      mobile: mobile || "0000000000",
      address: address || "No Address",
      cardName,
      price: Number(price),
      quantity: Number(quantity),
      total,
    });

    await order.save();

    res.json({
      success: true,
      message: "Order Saved ✅",
      data: order
    });

  } catch (err) {
    console.log("ERROR:", err); // 🔥 REAL ERROR
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});


// ==================== GET ALL ORDERS ====================
router.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Error fetching orders"
    });
  }
});


// ==================== UPDATE STATUS ====================
router.put("/order/:id", async (req, res) => {
  try {
    await Order.findByIdAndUpdate(req.params.id, {
      status: req.body.status
    });

    res.json({
      success: true,
      message: "Status Updated ✅"
    });

  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Update failed ❌"
    });
  }
});

module.exports = router;