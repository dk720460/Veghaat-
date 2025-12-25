
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateRecipeSuggestion = async (ingredients: string[]): Promise<string> => {
  try {
    const prompt = `
      I have these ingredients: ${ingredients.join(', ')}. 
      Suggest a simple, quick Indian recipe I can make with these. 
      Keep it under 50 words. Be enthusiastic like a chef!
    `;

    // Fixed: Updated model to gemini-3-flash-preview for basic text tasks as per guidelines
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "I couldn't cook up a recipe right now, but those veggies look fresh!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Chef AI is taking a coffee break. Try again later!";
  }
};
