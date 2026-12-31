const mongoose = require("mongoose");

const pdfSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },
        title: {
            type: String,
            required: true,
            trim: true
        },
        originalName: {
            type: String,
            required: true
        },
        fileName: {
            type: String,
            required: true
        },
        filePath: {
            type: String,
            required: true
        },
        fileSize: {
            type: Number,
            required: true
        },
        totalPages: {
            type: Number,
            default: 0
        },
        extractedText: {
            type: String,
            default: "",
            select: false
        },
        pages: [
            {
                pageNumber: Number,
                text: String,
                _id: false
            }
        ],
        lastReadPage: {
            type: Number,
            default: 1
        },
        lastOpenedAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Pdf", pdfSchema);