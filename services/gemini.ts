
import { GoogleGenAI } from "@google/genai";

/**
 * Provides a quick advice based on a topic.
 * Uses gemini-3-flash-preview for basic text tasks.
 */
export const getQuickAdvice = async (topic: string) => {
  // Always create a new instance right before making an API call to ensure latest API key usage
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Dê um conselho rápido e impactante de 2 frases sobre: ${topic}. Seja direto e masculino.`,
  });
  return response.text;
};

/**
 * Chats with a mentor character.
 * Uses gemini-3-flash-preview for conversational tasks.
 */
export const chatWithMentor = async (message: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: message,
    config: {
      systemInstruction: 'Você é um mentor de desenvolvimento pessoal masculino focado em disciplina, mentalidade e comunicação. Seja direto, motivador e utilize um tom de voz masculino e firme.',
    },
  });
  return response.text;
};

/**
 * Searches and provides information with grounding.
 * Uses gemini-3-flash-preview with googleSearch tool.
 */
export const searchPersonalDev = async (prompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  // Extract URLs from groundingChunks as required by grounding guidelines
  const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
    ?.filter((chunk: any) => chunk.web)
    .map((chunk: any) => ({
      title: chunk.web.title || 'Referência',
      uri: chunk.web.uri || '',
    })) || [];

  return {
    text: response.text || "Não foi possível obter uma resposta fundamentada no momento.",
    sources: sources
  };
};

/**
 * Edits an image based on a prompt.
 * Uses gemini-2.5-flash-image for image editing tasks.
 */
export const editProfileImage = async (base64ImageData: string, prompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            data: base64ImageData,
            mimeType: 'image/jpeg',
          },
        },
        {
          text: prompt,
        },
      ],
    },
  });

  // Iterate through parts to find the image part returned by the model
  let imageUrl = '';
  const parts = response.candidates?.[0]?.content?.parts || [];
  for (const part of parts) {
    if (part.inlineData) {
      imageUrl = `data:image/png;base64,${part.inlineData.data}`;
      break;
    }
  }
  return imageUrl;
};
