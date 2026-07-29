// app/api/quiz/route.ts
import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

export const POST = async (req: Request) => {
  try {
    const { summary } = await req.json();

    if (!summary) {
      return NextResponse.json(
        { error: "Summary is required" },
        { status: 400 },
      );
    }

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate 5 multiple choice questions based on this summary: ${summary}. 
      Return ONLY a valid JSON array without markdown syntax.
      Format:
      [
        {
          "question": "Question text here",
          "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
          "answer": "0"
        }
      ]`,
    });

    const rawText = result?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const jsonString = rawText.replace(/```json|```/g, "").trim();

    const parsedQuiz = JSON.parse(jsonString);

    // Хариу нь массив мөн үү гэдгийг баталгаажуулах
    const quiz = Array.isArray(parsedQuiz) ? parsedQuiz : [];

    return NextResponse.json({ quiz });
  } catch (error) {
    console.error("Quiz Gen Error:", error);
    return NextResponse.json(
      { error: "Failed to generate quiz", quiz: [] }, // Алдаа гарсан ч хоосон массив буцаана
      { status: 500 },
    );
  }
};
