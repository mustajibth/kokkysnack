
import { GoogleGenAI, Type } from "@google/genai";

export const generateProductDescription = async (productName: string, category: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Buatkan deskripsi produk yang menarik dan menggugah selera untuk snack bernama "${productName}" dalam kategori "${category}". Deskripsi harus singkat (maksimal 3 kalimat), menggunakan bahasa Indonesia yang santai tapi profesional untuk UMKM bernama Kokky Snack.`,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text?.trim() || "Camilan lezat berkualitas dari Kokky Snack yang siap menemani waktu santai Anda.";
  } catch (error) {
    console.error("Gemini AI error:", error);
    return "Camilan lezat berkualitas dari Kokky Snack yang siap menemani waktu santai Anda.";
  }
};
