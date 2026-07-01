import fs from "fs";
import { PDFParse } from "pdf-parse";

/**
 * Reads a PDF file and returns its text.
 * @param {string} filePath - Path of the uploaded PDF
 * @returns {string} Extracted text
 */
export const extractTextFromPDF = async (filePath) => {
    let parser;
    try {
        // Read the PDF file as a buffer
        const dataBuffer = fs.readFileSync(filePath);

        // Extract text from the PDF
        parser = new PDFParse({ data: dataBuffer });
        const data = await parser.getText();
        return data.text;

    } catch (error) {
        console.error("Error reading PDF:", error);
        throw error;
    } finally {
        if (parser) {
            await parser.destroy();
        }
    }
};