import { GoogleGenAI, Type } from "@google/genai";
import { OptimizationTarget } from "../types";

// Initialize Gemini Client
// Use import.meta.env for Vite environment variables
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  console.error("VITE_GEMINI_API_KEY is not set. Please add it to your .env file.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export const optimizePrompt = async (
  originalPrompt: string,
  target: OptimizationTarget
): Promise<{ optimized: string; explanation: string }> => {
  
  const systemInstruction = `You are Purple, an expert prompt engineer. 
  Your goal is to take a basic user idea and transform it into a highly effective, advanced prompt for a specific AI tool.
  
  Target Tool: ${target}
  
  For Midjourney: Focus on lighting, style, aspect ratio, camera settings, and composition. Use parameters like --ar --v etc where appropriate.
  For ChatGPT: Focus on persona, context, constraints, output format, and chain-of-thought instructions.
  For Coding: Focus on stack details, error handling requirements, code style, and architectural patterns.

  Return the result in JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Optimize this prompt: "${originalPrompt}"`,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            optimized: {
              type: Type.STRING,
              description: "The highly optimized, professional version of the prompt.",
            },
            explanation: {
              type: Type.STRING,
              description: "A brief explanation of why these changes were made and how they improve the output.",
            },
          },
          required: ["optimized", "explanation"],
        },
      },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No response generated");
    }

    return JSON.parse(jsonText);

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      optimized: "Error generating optimization. Please check your API key and try again.",
      explanation: "Failed to connect to Purple AI services."
    };
  }
};