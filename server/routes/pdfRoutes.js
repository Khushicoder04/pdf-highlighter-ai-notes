const express = require("express");
const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
    uploadPdf,
    getAllPdfs,
    getPdfById,
    viewPdf,
    renamePdf,
    deletePdf
} = require("../controllers/pdfController");

const router = express.Router();

router.use(protect);

router.post("/upload", (req, res, next) => {
    upload.single("pdf")(req, res, (error) => {
        if (error) {
            return res.status(400).json({
                message: error.code === "LIMIT_FILE_SIZE"
                    ? "PDF size must not exceed 20 MB"
                    : error.message
            });
        }

        next();
    });
}, uploadPdf);

router.get("/", getAllPdfs);
router.get("/:id", getPdfById);
router.get("/:id/view", viewPdf);
router.put("/:id", renamePdf);
router.delete("/:id", deletePdf);

module.exports = router;