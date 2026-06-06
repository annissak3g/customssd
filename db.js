const mongoose = require("mongoose");

const connectDB = async () => {
    // Accept either MONGO_URI or MONGODB_URI (common names across hosts)
    const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
    if (!uri) {
        console.warn('⚠️  MONGO_URI / MONGODB_URI not set; skipping MongoDB connection (safe for read-only or static requests).');
        return;
    }

    try {
        await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true, serverSelectionTimeoutMS: 5000 });
        console.log("✅ MongoDB Connected");
    } catch (error) {
        console.error("❌ MongoDB Error:", error && (error.message || error));
        // Don't exit; allow the app to continue running and report errors in logs.
    }
};

module.exports = connectDB;