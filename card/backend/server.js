const fs = require("fs");
const path = require("path");
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const mongoose = require("mongoose");
const cloudinary = require("cloudinary").v2;

const loadEnv = require("./utils/loadEnv");

loadEnv(path.join(__dirname, ".env"));

const Order = require("./models/Order");
const Card = require("./models/Card");

const app = express();

const PORT = Number(process.env.PORT || 5000);
const BACKEND_URL = process.env.BACKEND_URL || `http://localhost:${PORT}`;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";
const MONGODB_URI = process.env.MONGODB_URI;
const uploadsDir = path.join(__dirname, process.env.UPLOAD_DIR || "uploads");

const pickEnv = (...keys) => keys.find((key) => process.env[key]) ? process.env[keys.find((key) => process.env[key])] : "";
const cloudinaryCloudName = pickEnv("CLOUDINARY_CLOUD_NAME", "cloudinary_cloud_name");
const cloudinaryApiKey = pickEnv("CLOUDINARY_API_KEY", "cloudinary_api_key");
const cloudinaryApiSecret = pickEnv("CLOUDINARY_API_SECRET", "cloudinary_api_secret");
const cloudinaryEnabled = Boolean(
  cloudinaryCloudName && cloudinaryApiKey && cloudinaryApiSecret
);

fs.mkdirSync(uploadsDir, { recursive: true });

if (cloudinaryEnabled) {
  cloudinary.config({
    cloud_name: cloudinaryCloudName,
    api_key: cloudinaryApiKey,
    api_secret: cloudinaryApiSecret,
  });
}

const allowedOrigins = FRONTEND_URL.split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("CORS origin not allowed"));
    },
  })
);

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(uploadsDir));

const upload = multer({ storage: multer.memoryStorage() });

const normalizeNumber = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const buildOrderPayload = (body) => {
  const quantity = normalizeNumber(body.quantity ?? body.qty, 0);
  const price = normalizeNumber(body.price, 0);
  const total =
    normalizeNumber(body.total, 0) || (quantity > 0 && price > 0 ? quantity * price : 0);

  return {
    customerName: body.customerName || body.name || "Guest",
    mobile: body.mobile || "",
    email: body.email || "",
    address: body.address || "",
    category: body.category || "General",
    cardName: body.cardName || body.card_name || "",
    cardImage: body.cardImage || body.image || "",
    orderSide: body.orderSide || "",
    quantity,
    price,
    total,
    eventDate: body.eventDate || body.event_date || null,
    venue: body.venue || "",
    groom: body.groom || "",
    groomFather: body.groomFather || "",
    groomMother: body.groomMother || "",
    groomAddress: body.groomAddress || "",
    groomMobile: body.groomMobile || "",
    bride: body.bride || "",
    brideFather: body.brideFather || "",
    brideMother: body.brideMother || "",
    brideAddress: body.brideAddress || "",
    brideMobile: body.brideMobile || "",
    deshnabhilashi: body.deshnabhilashi || "",
    parivar: body.parivar || "",
    vinit: body.vinit || "",
    baalAgrah: body.baalAgrah || "",
    preshak: body.preshak || "",
    senderMobile: body.senderMobile || body.SenderMobile || "",
    status: body.status || "Pending",
    advancePayment: normalizeNumber(body.advancePayment ?? body.advance_payment, 0),
    deliveryTime: body.deliveryTime || body.delivery_time || "",
    notes: body.notes || "",
  };
};

const serializeCard = (card) => ({
  _id: card._id,
  name: card.name,
  price: card.price,
  category: card.category,
  image: card.image,
  cloudinaryPublicId: card.cloudinaryPublicId || "",
  createdAt: card.createdAt,
  updatedAt: card.updatedAt,
});

const saveFileLocally = async (file) => {
  const safeName = file.originalname.replace(/\s+/g, "-");
  const filename = `${Date.now()}-${safeName}`;
  const filePath = path.join(uploadsDir, filename);
  await fs.promises.writeFile(filePath, file.buffer);

  return {
    imageUrl: `/uploads/${filename}`,
    cloudinaryPublicId: "",
  };
};

const uploadToCloudinary = (file) =>
  new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "cardcraft/cards",
        resource_type: "image",
      },
      (error, result) => {
        if (error || !result) {
          reject(error || new Error("Cloudinary upload failed"));
          return;
        }

        resolve({
          imageUrl: result.secure_url,
          cloudinaryPublicId: result.public_id,
        });
      }
    );

    uploadStream.end(file.buffer);
  });

const storeCardImage = async (file) => {
  if (cloudinaryEnabled) {
    return uploadToCloudinary(file);
  }

  return saveFileLocally(file);
};

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "Chandra Printing API is running",
    backendUrl: BACKEND_URL,
  });
});

app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "API healthy",
    backendUrl: BACKEND_URL,
    frontendUrl: FRONTEND_URL,
  });
});

app.get("/api/cards", async (_req, res) => {
  try {
    const cards = await Card.find().sort({ createdAt: -1 });
    res.json(cards.map(serializeCard));
  } catch (error) {
    console.error("Fetch cards error:", error);
    res.status(500).json({ success: false, message: "Unable to fetch cards" });
  }
});

app.get("/cards", async (_req, res) => {
  try {
    const cards = await Card.find().sort({ createdAt: -1 });
    res.json(cards.map(serializeCard));
  } catch (error) {
    console.error("Fetch cards error:", error);
    res.status(500).json({ success: false, message: "Unable to fetch cards" });
  }
});

app.post("/api/cards", upload.single("image"), async (req, res) => {
  try {
    const { name, price, category } = req.body;

    if (!name || !price || !category || !req.file) {
      return res.status(400).json({ success: false, message: "All card fields are required" });
    }

    const storedImage = await storeCardImage(req.file);

    const card = await Card.create({
      name: String(name).trim(),
      price: normalizeNumber(price, 0),
      category: String(category).trim(),
      image: storedImage.imageUrl,
      cloudinaryPublicId: storedImage.cloudinaryPublicId,
    });

    res.status(201).json({
      success: true,
      message: "Card uploaded successfully",
      data: serializeCard(card),
    });
  } catch (error) {
    console.error("Upload card error:", error);
    res.status(500).json({ success: false, message: "Unable to upload card" });
  }
});

app.post("/upload-card", upload.single("image"), async (req, res) => {
  try {
    const { name, price, category } = req.body;

    if (!name || !price || !category || !req.file) {
      return res.status(400).json({ success: false, message: "All card fields are required" });
    }

    const storedImage = await storeCardImage(req.file);

    const card = await Card.create({
      name: String(name).trim(),
      price: normalizeNumber(price, 0),
      category: String(category).trim(),
      image: storedImage.imageUrl,
      cloudinaryPublicId: storedImage.cloudinaryPublicId,
    });

    res.status(201).json({
      success: true,
      message: "Card uploaded successfully",
      data: serializeCard(card),
    });
  } catch (error) {
    console.error("Upload card error:", error);
    res.status(500).json({ success: false, message: "Unable to upload card" });
  }
});

const deleteCardHandler = async (req, res) => {
  try {
    const card = await Card.findByIdAndDelete(req.params.id);

    if (!card) {
      return res.status(404).json({ success: false, message: "Card not found" });
    }

    if (card.cloudinaryPublicId && cloudinaryEnabled) {
      await cloudinary.uploader.destroy(card.cloudinaryPublicId, { resource_type: "image" });
    } else if (card.image?.startsWith("/uploads/")) {
      const imagePath = path.join(__dirname, card.image.replace(/^\/+/, ""));
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    res.json({ success: true, message: "Card deleted successfully" });
  } catch (error) {
    console.error("Delete card error:", error);
    res.status(500).json({ success: false, message: "Unable to delete card" });
  }
};

app.delete("/api/cards/:id", deleteCardHandler);
app.delete("/cards/:id", deleteCardHandler);

app.post("/api/orders", async (req, res) => {
  try {
    const payload = buildOrderPayload(req.body);

    if (!payload.cardName) {
      return res.status(400).json({ success: false, message: "Card name is required" });
    }

    if (payload.quantity <= 0) {
      return res.status(400).json({ success: false, message: "Quantity must be greater than 0" });
    }

    if (payload.total <= 0) {
      return res.status(400).json({ success: false, message: "Total must be greater than 0" });
    }

    const order = await Order.create(payload);

    res.status(201).json({
      success: true,
      message: "Order submitted successfully",
      data: order,
    });
  } catch (error) {
    console.error("Create order error:", error);
    res.status(500).json({ success: false, message: "Unable to create order" });
  }
});

app.get("/api/orders", async (_req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    console.error("Fetch orders error:", error);
    res.status(500).json({ success: false, message: "Unable to fetch orders" });
  }
});

app.get("/orders", async (_req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error("Fetch orders error:", error);
    res.status(500).json({ success: false, message: "Unable to fetch orders" });
  }
});

app.put("/api/orders/:id", async (req, res) => {
  try {
    const updates = {
      status: req.body.status,
      deliveryTime: req.body.deliveryTime || req.body.delivery_time || "",
      advancePayment: normalizeNumber(req.body.advancePayment ?? req.body.advance_payment, 0),
      notes: req.body.notes,
    };

    const order = await Order.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    res.json({ success: true, message: "Order updated successfully", data: order });
  } catch (error) {
    console.error("Update order error:", error);
    res.status(500).json({ success: false, message: "Unable to update order" });
  }
});

app.delete("/api/orders/:id", async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    res.json({ success: true, message: "Order deleted successfully" });
  } catch (error) {
    console.error("Delete order error:", error);
    res.status(500).json({ success: false, message: "Unable to delete order" });
  }
});

const sendStats = async (_req, res) => {
  try {
    const [orderSummary] = await Order.aggregate([
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          revenue: { $sum: "$total" },
        },
      },
    ]);

    res.json({
      success: true,
      totalOrders: orderSummary?.totalOrders || 0,
      revenue: orderSummary?.revenue || 0,
    });
  } catch (error) {
    console.error("Stats error:", error);
    res.status(500).json({ success: false, message: "Unable to fetch stats" });
  }
};

app.get("/api/stats", sendStats);
app.get("/stats", sendStats);

const startServer = async () => {
  if (!MONGODB_URI) {
    console.error("Missing MONGODB_URI. Update backend/.env before starting the server.");
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB Atlas connected");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

startServer();
