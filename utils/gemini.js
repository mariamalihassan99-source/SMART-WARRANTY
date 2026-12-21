
const { GoogleGenAI } = require("@google/genai");
const fs = require("fs");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const scanReceipt = async (imagePath, mimeType) => {
  const imageData = fs.readFileSync(imagePath).toString("base64");

  const response = await ai.models.generateContent({
   model: "gemini-3.5-flash-lite",

    contents: [
      {
        inlineData: {
          mimeType: mimeType,
          data: imageData
        }
      },
      {
        text: `Read this receipt and extract the following information:
        productName, brand, purchaseDate, price, serialNumber.

        Return only the information visible in the receipt.
        Do not guess missing information.
        Use null for information that is not available.
        Return the purchaseDate in YYYY-MM-DD format.
        Return price as a number.`
      }
    ],

    config: {
      responseMimeType: "application/json",
      responseJsonSchema: {
        type: "OBJECT",
        properties: {
          productName: { type: "STRING", nullable: true },
          brand: { type: "STRING", nullable: true },
          purchaseDate: { type: "STRING", nullable: true },
          price: { type: "NUMBER", nullable: true },
          serialNumber: { type: "STRING", nullable: true }
        },
        required: [
          "productName",
          "brand",
          "purchaseDate",
          "price",
          "serialNumber"
        ]
      }
    }
  });

  return JSON.parse(response.text);
};

module.exports = scanReceipt;
