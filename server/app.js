import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import uploadRoutes from "./src/routes/upload.js";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/upload", uploadRoutes);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
});

server.on("error", (err) => {
    console.log("Server Error:", err);
});