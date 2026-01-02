import { deleteGeminiApiKey, getGeminiApiKey } from "@/utils/gemini.utils";
import { GoogleGenAI } from "@google/genai";

// Safely initialize API
let ai: GoogleGenAI | null = null;

export const isIAConfigured = () => {
  const apiKey = getGeminiApiKey();
  return apiKey != null;
};

export const generateProductDescription = async (
  productName: string,
  category: string,
  keyFeatures: string[]
): Promise<string> => {
  if (!ai) {
    const apiKey = getGeminiApiKey();
    if (apiKey) {
      ai = new GoogleGenAI({ apiKey });
    } else {
      throw new Error("API configuration missing");
    }
  }

  try {
    const prompt = `Write a compelling, sophisticated description for an antique product sold at a high-end vintage store.
    Product Name: ${productName}
    Category: ${category}
    Key Features/Condition: ${keyFeatures.join(",")}
    
    Keep it under 60 words. Emphasize historical value and craftsmanship.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return response.text || "Description could not be generated.";
  } catch (error) {
    deleteGeminiApiKey();
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate description via AI.");
  }
};

export const generateProductTitle = async (
  productName: string,
  category: string,
  keyFeatures: string[]
): Promise<string> => {
  if (!ai) {
    const apiKey = getGeminiApiKey();
    if (apiKey) {
      ai = new GoogleGenAI({ apiKey });
    } else {
      throw new Error("API configuration missing");
    }
  }

  try {
    const prompt = `
Generate a refined, high-conversion product title for a high-end antique marketplace.

Requirements:
- Elegant, luxurious, and professional tone
- Highlight rarity, historical era, origin, or craftsmanship if available
- Optimized for SEO (clear keywords, no filler words)
- Appeals to collectors, interior designers, and antique enthusiasts
- Between 6 and 12 words
- No emojis, no clickbait
- Output ONE title only No Special caracters

Product Name: ${productName}
Category: ${category}
Key Features / Condition: ${keyFeatures.join(",")}
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return response.text?.trim() || "Title could not be generated.";
  } catch (error) {
    deleteGeminiApiKey();
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate product title via AI.");
  }
};
