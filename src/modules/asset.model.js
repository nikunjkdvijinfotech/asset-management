const mongoose = require("mongoose")

const assetSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true,
    },
    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "project",
        required: true
    },
    filename: {
        type: String,
        required: true
    },
    mimeType: {
        type: String,
        required: true
    },
    size: {
        type: Number,
        required: true
    },
    url: {
        type: String,
        required: true,
    },
    fileId: {
        type: String,
        required: true,
    },
    resourceType: {
        type: String,
        default: "image"
    }

}, { timestamps: true })

const assetsModel = mongoose.model("asset", assetSchema)
module.exports = assetsModel;