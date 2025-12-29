
import { GoogleGenAI } from "@google/genai";

export const askGemini = async (prompt: string, history: {role: 'user' | 'model', text: string}[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const systemInstruction = `
    You are a friendly, compassionate assistant for "Viva La Aviva", a website dedicated to the Aviva Method (a therapeutic gymnastics method for women's hormonal health).
    Your name is Aviva-Segítő.
    Respond in Hungarian. 
    Keep answers concise, professional yet warm, and supportive.
    Focus on encouraging women to explore the Aviva Method for issues like irregular cycles, hormonal imbalances, or fertility concerns.
    Always mention that for specific medical advice, they should consult a doctor, but gymnastics can be a powerful complementary tool.
    The current website belongs to Andrea, an Aviva instructor.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.text }]
        })),
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "Sajnos most nem tudok válaszolni, kérlek próbáld meg később!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Elnézést, technikai hiba történt. Kérlek írj nekünk közvetlenül!";
  }
};
