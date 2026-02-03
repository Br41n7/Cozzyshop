
import { GoogleGenAI } from "@google/genai";
import { ART_PIECES } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getArtCuratorResponse = async (userMessage: string, history: { role: string, parts: any[] }[]) => {
  try {
    const artContext = ART_PIECES.map(art => 
      `${art.title} by ${art.artistName} ($${art.price}): ${art.description}`
    ).join('\n');

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({ role: h.role, parts: h.parts })),
        { role: 'user', parts: [{ text: userMessage }]}
      ],
      config: {
        systemInstruction: `You are the chief Art Curator for CozzyShop Arts. 
          CozzyShop is a warm, boutique-style gallery that focuses on emotional connection and accessible luxury.
          The current collection includes:
          ${artContext}
          
          Help customers find art that makes their home feel "cozzy" and personal. 
          Your tone should be warm, inviting, professional, yet friendly. 
          If they ask for something specific, try to match it to our collection. 
          Always mention the price and artist when recommending.`,
        temperature: 0.8,
        topP: 0.9,
      }
    });

    return response.text;
  } catch (error) {
    console.error("AI Curator Error:", error);
    return "I apologize, but I am having trouble connecting to my creative database. How else can I help you find the perfect piece for your home today?";
  }
};
