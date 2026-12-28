const mongoose = require("mongoose");

const subcribSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    plan: {
        type: String,
        enum: ["free", "paid"],
        default: "free"
    },
    startDate: {
        type: Date,
    },
    endDate: {
        type: Date,
    },
    status: {
        type: String,
        required: true,
        enum: ["active", "expired"],
          default: "active"
    },
    stripeCustomerId: {
        type: String,
    },
    stripeSubscriptionId: {
        type: String,
    },
    stripePriceId: {
        type: String,
    }
}, { timestamps: true })

const subcribModel = mongoose.model("subcrib", subcribSchema)
module.exports = subcribModel