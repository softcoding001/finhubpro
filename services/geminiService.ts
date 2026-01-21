
import { GoogleGenAI } from "@google/genai";

export async function getExpertAdvice(topic: string, prompt: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `As an expert in ${topic}, please provide a professional, high-value insight about: ${prompt}. Focus on accuracy and provide actionable tips. Format in clean markdown.`,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I couldn't generate advice right now. Please try again later.";
  }
}
