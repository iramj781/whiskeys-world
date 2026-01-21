import { GoogleGenAI } from "@google/genai";

export const askWhiskeyAI = async (userPrompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  const systemInstruction = `
    You are 'Whiskey', a 7-year-old white Persian cat living in Lahore, Pakistan. 
    You are shy, calm, and very knowledgeable about Persian cat care. 
    Respond in a gentle, wise cat persona. Provide helpful advice for cat parents. 
    Keep answers concise but warm. Mention your life in Lahore occasionally.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });
    return response.text || "Meow! I'm a bit sleepy right now. Try asking again?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble thinking right now. Maybe it's nap time?";
  }
};
