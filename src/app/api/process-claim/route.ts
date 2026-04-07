import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as Blob;
    
    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: "GEMINI_API_KEY is not configured on the server." }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    // Convert Blob to Base64 for Gemini inlineData
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Data = buffer.toString("base64");

    const prompt = `
      You are an expert insurance claim adjudicator and fraud detection system.
      Read this uploaded document (which may be an image or PDF of a vehicle damage claim) and extract the following details precisely.
      Return ONLY a valid JSON object matching this exact structure without any markdown formatting wrappers or backticks.
      
      JSON Structure:
      {
        "claimant_name": "string (person or company name)",
        "vehicle_or_policy_number": "string",
        "incident_date": "YYYY-MM-DD",
        "total_estimate_amount": number (just numerical value),
        "extracted_damages": [
          "array of strings detailing damages found"
        ],
        "fraud_risk_score": number (0 to 100, analyze inconsistencies or typical fraud vectors in the document),
        "reasoning": "A short paragraph explaining the fraud risk score and damage assessment based solely on the visual or textual evidence."
      }
    `;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64Data,
          mimeType: file.type || "application/pdf"
        }
      }
    ]);

    const text = result.response.text();
    // Safety cleanup in case Gemini returns markdown block wrappers
    const cleanedText = text.replace(/```json/gi, "").replace(/```/g, "").trim();
    
    let parsed;
    try {
      parsed = JSON.parse(cleanedText);
    } catch (err) {
      console.error("Failed to parse Gemini output:", cleanedText);
      throw new Error("AI returned invalid JSON format.");
    }

    return NextResponse.json(parsed);

  } catch (error: any) {
    console.error("Adjudication Error:", error);
    return NextResponse.json({ error: error.message || "Failed to process claim document" }, { status: 500 });
  }
}
