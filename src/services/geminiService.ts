import { GoogleGenAI, Type } from "@google/genai";
import { AIGenerationResponse } from "../types";

export const generateNewsContent = async (topic: string): Promise<AIGenerationResponse | null> => {
  if (!process.env.API_KEY) {
    console.error("API Key is missing");
    return null;
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    You are a senior editor for Al Jazeera Arabic.
    Generate a breaking news card content about the following topic: "${topic}".
    The tone should be professional, neutral, and journalistic.
    Language: Arabic.
    
    Return a JSON object with:
    - category: A short 2-3 word category (e.g., "تطورات غزة", "الانتخابات الأمريكية").
    - headline: A strong, punchy headline (max 15 words).
    - body: A summary paragraph (max 40 words).
    - bulletPoints: An array of 3 key bullet points summarizing the event.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview", // Efficient for text generation
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING },
            headline: { type: Type.STRING },
            body: { type: Type.STRING },
            bulletPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["headline", "body", "category", "bulletPoints"]
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text) as AIGenerationResponse;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};
