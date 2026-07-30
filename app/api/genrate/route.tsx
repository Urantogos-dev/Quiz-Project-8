import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({});

export const POST = async (req: Request) => {
  try {
    const { content } = await req.json();

    if (!content) {
      return NextResponse.json(
        { error: "Content is required" },
        { status: 400 },
      );
    }

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Please provide a concise summary of the following article: "${content}". 
      IMPORTANT: You MUST respond in the EXACT SAME language as the provided article (e.g., if the article is in Mongolian, summarize in Mongolian; if in English, summarize in English).`,
    });

    const summary = result?.candidates?.[0]?.content?.parts?.[0]?.text;
    return NextResponse.json({ summary });
  } catch (error) {
    console.error("Summary Gen Error:", error);
    return NextResponse.json(
      { error: "Failed to generate summary" },
      { status: 500 },
    );
  }
};
