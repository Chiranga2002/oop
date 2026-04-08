
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const getSafetyAdvice = async (context: string) => {
  if (!API_KEY) return "Be careful and maintain distance.";
  
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide 3 short, actionable safety tips for a villager who encountered this: ${context}. Keep it under 200 characters total.`,
    });
    return response.text || "Seek shelter immediately.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Stay calm and keep quiet.";
  }
};
