import express from "express";
import multer from "multer";
import { extractTextFromPDF } from "../services/pdfService.js";

const router = express.Router();

const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, "src/uploads/");
    },

    filename(req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });

router.post("/", upload.single("pdf"), async (req, res) => {

    try {

        console.log(req.file);

        const text = await extractTextFromPDF(req.file.path);

        console.log(text);

        res.json({
            success: true,
            text
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

});

export default router;