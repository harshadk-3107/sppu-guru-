
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from '../constants';
import type { UserContext } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export async function getGuruResponse(prompt: string, context: UserContext): Promise<string> {
  try {
    const fullPrompt = `User Context: Branch - ${context.branch}, Year - ${context.year}.\n\nUser Query: ${prompt}`;
    
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: fullPrompt,
        config: {
            systemInstruction: SYSTEM_PROMPT,
        }
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        return `An error occurred: ${error.message}. Please check your API key and network connection.`;
    }
    return "An unknown error occurred while contacting the AI model.";
  }
}
