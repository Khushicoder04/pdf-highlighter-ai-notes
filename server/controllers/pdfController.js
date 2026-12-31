const Pdf = require("../models/Pdf");
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");

const fileSystem = fs.promises;
const extractPdfText = require("../services/pdfService");
async function removeFile(filePath) {
    try {
        await fileSystem.unlink(filePath);
    } catch (error) {
        if (error.code !== "ENOENT") {
            console.error(error.message);
        }
    }
}

async function uploadPdf(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please select a PDF file"
            });
        }

        let content;

        try {
            content = await extractPdfText(req.file.path);
        } catch (error) {
            await removeFile(req.file.path);

            return res.status(400).json({
                message: "Unable to read PDF. File may be invalid or encrypted"
            });
        }

        const title = path.basename(
            req.file.originalname,
            path.extname(req.file.originalname)
        );

        const pdf = await Pdf.create({
            user: req.user._id,
            title: title,
            originalName: req.file.originalname,
            fileName: req.file.filename,
            filePath: req.file.path,
            fileSize: req.file.size,
            totalPages: content.totalPages,
            extractedText: content.text,
            pages: content.pages
        });

        return res.status(201).json({
            message: "PDF uploaded successfully",
            pdf: {
                id: pdf._id,
                title: pdf.title,
                fileSize: pdf.fileSize,
                totalPages: pdf.totalPages,
                createdAt: pdf.createdAt
            }
        });

    } catch (error) {
        if (req.file) {
            await removeFile(req.file.path);
        }

        console.error(error.message);

        return res.status(500).json({
            message: "PDF upload failed"
        });
    }
}

async function getAllPdfs(req, res) {
    try {
        const pdfs = await Pdf.find({
            user: req.user._id
        })
       .select("-filePath -fileName -pages -extractedText")
        .sort({ createdAt: -1 });

        return res.status(200).json({
            total: pdfs.length,
            pdfs: pdfs
        });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to retrieve PDFs"
        });
    }
}

async function getPdfById(req, res) {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid PDF ID"
            });
        }

        const pdf = await Pdf.findOne({
            _id: id,
            user: req.user._id
        }).select("-filePath -fileName");

        if (!pdf) {
            return res.status(404).json({
                message: "PDF not found"
            });
        }

        return res.status(200).json({ pdf });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to retrieve PDF"
        });
    }
}

async function viewPdf(req, res) {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid PDF ID"
            });
        }

        const pdf = await Pdf.findOne({
            _id: id,
            user: req.user._id
        });

        if (!pdf) {
            return res.status(404).json({
                message: "PDF not found"
            });
        }

        const absolutePath = path.resolve(pdf.filePath);

        try {
            await fileSystem.access(absolutePath);
        } catch {
            return res.status(404).json({
                message: "PDF file is missing"
            });
        }

        pdf.lastOpenedAt = new Date();
        await pdf.save();

        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", "inline");
        res.setHeader("Cache-Control", "private, no-store");
        res.setHeader("X-Content-Type-Options", "nosniff");

        return res.sendFile(absolutePath, (error) => {
            if (error && !res.headersSent) {
                res.status(500).json({
                    message: "Unable to open PDF"
                });
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to open PDF"
        });
    }
}

async function renamePdf(req, res) {
    try {
        const { id } = req.params;
        const { title } = req.body || {};

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid PDF ID"
            });
        }

        if (
            typeof title !== "string" ||
            !title.trim() ||
            title.trim().length > 200
        ) {
            return res.status(400).json({
                message: "Enter a valid PDF title"
            });
        }

        const pdf = await Pdf.findOneAndUpdate(
            {
                _id: id,
                user: req.user._id
            },
            {
                $set: { title: title.trim() }
            },
            {
                new: true,
                runValidators: true
            }
        ).select("-filePath -fileName");

        if (!pdf) {
            return res.status(404).json({
                message: "PDF not found"
            });
        }

        return res.status(200).json({
            message: "PDF renamed successfully",
            pdf: pdf
        });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to rename PDF"
        });
    }
}

async function deletePdf(req, res) {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid PDF ID"
            });
        }

        const pdf = await Pdf.findOneAndDelete({
            _id: id,
            user: req.user._id
        });

        if (!pdf) {
            return res.status(404).json({
                message: "PDF not found"
            });
        }

        await removeFile(pdf.filePath);

        return res.status(200).json({
            message: "PDF deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to delete PDF"
        });
    }
}

module.exports = {
    uploadPdf,
    getAllPdfs,
    getPdfById,
    viewPdf,
    renamePdf,
    deletePdf
};