import { BASE_URL } from "../../constants/config";
import type { GeminiAPIResponse, GenerateParams } from "../../interfaces";

export const generateGeminiResponse = async (params: GenerateParams) => {
  try {
    const response = await fetch(`${BASE_URL}/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      throw new Error("Failed to fetch from AI service");
    }

    const data: GeminiAPIResponse = await response.json();
    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error("Gemini API error:", error);
    throw new Error("Failed to get AI response");
  }
};
