
import { GoogleGenAI, Type } from "@google/genai";
import { HouseState, FullEstimate } from "../types";
import { COUNTRY_CONFIG } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIEstimate = async (house: HouseState): Promise<FullEstimate> => {
  const countryData = COUNTRY_CONFIG.find(c => c.value === house.country) || COUNTRY_CONFIG[0];
  
  const prompt = `
    Act as an expert residential building contractor and quantity surveyor specialized in localized construction costs for a platform called "Jenga Bill'd".
    
    Calculate a realistic construction cost estimate for the following house configuration situated in ${house.country}:
    
    Country of Build: ${house.country}
    Target Currency: ${countryData.currency} (Use ${countryData.symbol} for display)
    Specific Location: ${house.location}
    Material Quality Tier: ${house.materialQuality}
    Roof Type: ${house.roofType}
    Exterior: ${house.exteriorFinish}
    Foundation: ${house.foundationType}
    
    Rooms:
    ${house.rooms.map(r => `- ${r.type}: ${r.width}x${r.length}ft, Flooring: ${r.flooring}, Walls: ${r.wallFinish}, Windows: ${r.windows}`).join('\n')}
    
    STRICT REQUIREMENT: Provide all costs in ${countryData.currency}.
    
    Provide a detailed breakdown of costs including:
    1. Foundation & Sitework
    2. Framing & Structural
    3. Exterior (Roofing, Siding, Windows)
    4. Plumbing, Electrical & HVAC
    5. Interior Finishes (Flooring, Paint, Cabinetry)
    6. Labor & Permits
    
    Include expert "Jenga Bill'd Advice" on how to specifically reduce costs for this configuration in ${house.country} without sacrificing structural integrity.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            totalCost: { type: Type.NUMBER },
            costPerSqFt: { type: Type.NUMBER },
            totalSqFt: { type: Type.NUMBER },
            breakdown: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  estimatedCost: { type: Type.NUMBER },
                  description: { type: Type.STRING }
                },
                required: ["category", "estimatedCost", "description"]
              }
            },
            aiAdvice: { type: Type.STRING }
          },
          required: ["totalCost", "costPerSqFt", "totalSqFt", "breakdown", "aiAdvice"]
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return { ...result, currencySymbol: countryData.symbol };
  } catch (error) {
    console.error("AI Estimation Error:", error);
    throw error;
  }
};
