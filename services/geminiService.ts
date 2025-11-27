import { GoogleGenAI } from "@google/genai";
import { GeneratedImageResult } from "../types";

// Initialize the Gemini AI client
// NOTE: process.env.API_KEY is injected by the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Sends an image and a text prompt to the Gemini 2.5 Flash Image model to perform edits.
 * 
 * @param base64Image The raw base64 string of the image (without data:image/... prefix).
 * @param mimeType The MIME type of the original image.
 * @param prompt The user's instruction for editing the image.
 * @returns A promise resolving to the result containing either an image or text.
 */
export const processImageEdit = async (
  base64Image: string,
  mimeType: string,
  prompt: string
): Promise<GeneratedImageResult> => {
  try {
    // Using the specific model for "nano banana" / Flash Image as per requirements
    const model = 'gemini-2.5-flash-image';

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    const result: GeneratedImageResult = {};
    const candidate = response.candidates?.[0];

    if (candidate && candidate.content && candidate.content.parts) {
      for (const part of candidate.content.parts) {
        // Check for inline image data in the response
        if (part.inlineData && part.inlineData.data) {
           // Construct a usable Data URL
           const prefix = part.inlineData.mimeType 
             ? `data:${part.inlineData.mimeType};base64,` 
             : `data:image/png;base64,`; // Default fallback
           result.previewUrl = `${prefix}${part.inlineData.data}`;
        } 
        // Also capture text if present (sometimes the model explains what it did or refuses)
        else if (part.text) {
           result.text = part.text;
        }
      }
    }

    if (!result.previewUrl && !result.text) {
        throw new Error("The model returned an empty response.");
    }

    return result;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};