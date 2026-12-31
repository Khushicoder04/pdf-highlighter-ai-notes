const { PDFParse } = require("pdf-parse");
const fs = require("fs").promises;

async function extractPdfText(filePath) {
    const buffer = await fs.readFile(filePath);

    const parser = new PDFParse({
        data: buffer
    });

    try {
        const result = await parser.getText();

        return {
            text: result.text,
            totalPages: result.total,
            pages: result.pages.map(page => ({
                pageNumber: page.num,
                text: page.text
            }))
        };
    } finally {
        await parser.destroy();
    }
}

module.exports = extractPdfText;