import { GoogleGenAI } from "@google/genai";

// Helper to ensure we have a valid key before making requests
export const ensureApiKey = async (): Promise<string | null> => {
  if (!window.aistudio) {
    console.warn("Google AI Studio environment not detected.");
    // In a real dev environment, we might fallback to process.env.API_KEY, 
    // but the prompt strictly requests using the selection flow for Veo.
    // However, if we are in a simple preview without the special window object, 
    // we might need to handle it gracefully or assume process.env.API_KEY is present.
    return process.env.API_KEY || null;
  }

  const hasKey = await window.aistudio.hasSelectedApiKey();
  if (!hasKey) {
    await window.aistudio.openSelectKey();
  }
  return process.env.API_KEY || null;
};

export const generateBaseCardVideo = async (prompt: string): Promise<string> => {
  const apiKey = await ensureApiKey();
  if (!apiKey) {
    throw new Error("API Key selection failed or was cancelled.");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Using the fast preview model for better interactivity in a demo
  const modelId = 'veo-3.1-fast-generate-preview'; 

  let operation = await ai.models.generateVideos({
    model: modelId,
    prompt: prompt,
    config: {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: '16:9' // Landscape for the hero section
    }
  });

  // Polling for completion
  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 5000)); // Poll every 5s
    operation = await ai.operations.getVideosOperation({ operation: operation });
  }

  if (operation.error) {
    throw new Error(operation.error.message || "Video generation failed");
  }

  const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (!videoUri) {
    throw new Error("No video URI returned");
  }

  // Append API key for access
  return `${videoUri}&key=${apiKey}`;
};