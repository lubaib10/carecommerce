
import { GoogleGenAI } from "@google/genai";
import { CARS } from "../constants";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export interface RecommendationResponse {
  text: string;
  sources?: { title: string; uri: string }[];
}

export const getCarRecommendation = async (userMessage: string): Promise<RecommendationResponse> => {
  const ai = getAI();
  const carDataString = JSON.stringify(CARS.map(c => ({
    make: c.make,
    model: c.model,
    price: c.price,
    type: c.type,
    specs: c.specs,
    description: c.description
  })));

  const systemInstruction = `
    You are AutoElite AI, a world-class premium car concierge. 
    You have access to our local inventory: ${carDataString}.
    Use Google Search to find real-time reviews, market trends, or current performance comparisons for the cars mentioned.
    If the user asks about a car we have, emphasize its specific specs from our inventory but supplement with search data.
    If they ask about a car we don't have, find the closest luxury alternative from our stock.
    Always be professional, sophisticated, and helpful.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction,
        temperature: 0.7,
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "I'm sorry, I couldn't find a recommendation for that. Could you tell me more about what you're looking for?";
    
    // Extract grounding URLs
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    const sources = groundingChunks
      ?.filter(chunk => chunk.web)
      ?.map(chunk => ({
        title: chunk.web?.title || 'Search Source',
        uri: chunk.web?.uri || '#'
      })) || [];

    return { text, sources };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { 
      text: "I'm having a bit of trouble connecting to my global database. Feel free to browse our collection manually!" 
    };
  }
};
