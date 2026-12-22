const mongoose = require("mongoose");

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGGOSE_PRIVET_KEY);
        console.log("database connected");
    }
    catch (error) {
        console.log("database conaction error", error);
    }
}

module.exports = connectDB;
