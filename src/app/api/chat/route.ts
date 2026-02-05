import connectDb from "@/lib/db";
import Settings from "@/model/setting.model";
import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { message, ownerId } = await req.json();
    if (!ownerId || !message) {
      return NextResponse.json(
        { message: "ownerId and message are required" },
        { status: 400 },
      );
    }

    await connectDb();
    const setting = await Settings.findOne({ ownerId });
    if (!setting) {
      return NextResponse.json(
        { message: " chatbot is not configured for this ownerId" },
        { status: 404 },
      );
    }
    const knowledge = `bussiness name- ${setting.bussinessName || "not provided"}
    support email- ${setting.supportEmail || "not provided"}
    knowledge base- ${setting.knowledge || "not provided"}`;

    const prompt = ` you are a professional customer support assistent for this bussiness.
    Use only the below knowledge to answer the question.you can answer the question in a friendly manner and you can also use emojis if needed.D not invert new policies , prices, or promises.
    
    if the customer is completely unrelated to the information,or cannot be reasonably answered with the information provided, reply with "Sorry, I don't have that information. Please contact support for further assistance."
    
    .....................
    BUSSINESS INFORMATION:
    .....................
    ${knowledge}
    
    .....................
    CUSTOMER QUESTION:
    .....................
    ${message}
    
    ......................
    ANSWER:
    ......................
    `;

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const res = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    const response = NextResponse.json(res.text);
    response.headers.set("Access-Control-Allow-Origin", "*");
    response.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    response.headers.set("Access-Control-Allow-Headers", "Content-Type");
    return response;
  } catch (error) {
    const response = NextResponse.json(
      { message: `chat error ${error}` },
      { status: 500 },
    );
    response.headers.set("Access-Control-Allow-Origin", "*");
    response.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    response.headers.set("Access-Control-Allow-Headers", "Content-Type");
    return response;
  }
}

export const OPTIONS = async () => {
  return NextResponse.json(
    { message: "OK" },
    {
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    },
  );
};
