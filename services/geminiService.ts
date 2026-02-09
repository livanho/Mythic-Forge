
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { MTGCardData, CardRarity, CardColor } from "../types";

export const generateCardData = async (theme: string): Promise<MTGCardData> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Design a unique and flavor-rich Magic: The Gathering card based on the theme: "${theme}". 
    The card should be mechanically sound and use standard MTG terminology. 
    Ensure the artwork prompt is descriptive and suitable for a high-fantasy card game.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "The name of the card." },
          manaCost: { type: Type.STRING, description: "The mana cost using standard notation (e.g., {2}{W}{U})." },
          typeLine: { type: Type.STRING, description: "The full type line (e.g., Legendary Creature — Human Knight)." },
          rarity: { type: Type.STRING, enum: Object.values(CardRarity) },
          oracleText: { type: Type.STRING, description: "The rules text of the card." },
          flavorText: { type: Type.STRING, description: "Optional flavor text." },
          power: { type: Type.STRING, description: "Power if creature, otherwise null." },
          toughness: { type: Type.STRING, description: "Toughness if creature, otherwise null." },
          artPrompt: { type: Type.STRING, description: "A detailed prompt for generating high-quality MTG-style card art." },
          primaryColor: { type: Type.STRING, enum: Object.values(CardColor) },
          artistName: { type: Type.STRING, description: "A plausible fantasy artist name." }
        },
        required: ["name", "manaCost", "typeLine", "rarity", "oracleText", "artPrompt", "primaryColor", "artistName"]
      }
    }
  });

  if (!response.text) throw new Error("Failed to generate card text.");
  return JSON.parse(response.text) as MTGCardData;
};

export const generateCardArt = async (artPrompt: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Using gemini-2.5-flash-image as the default high-quality image generator
  // to ensure broad compatibility and reduce 403 Permission Denied errors.
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: `Magic the Gathering card art, high fantasy, epic atmosphere, detailed digital painting: ${artPrompt}`,
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  const candidates = response.candidates;
  if (!candidates || candidates.length === 0) {
    throw new Error("No candidates returned from image generation.");
  }

  for (const part of candidates[0].content.parts) {
    if (part.inlineData) {
      const base64 = part.inlineData.data;
      return `data:image/png;base64,${base64}`;
    }
  }

  throw new Error("Failed to find image data in response.");
};
