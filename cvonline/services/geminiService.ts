
import { GoogleGenAI } from "@google/genai";
import { PERSONAL_INFO, EXPERIENCES, SKILLS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

const systemInstruction = `
Eres el Asistente AI de Lisandro Ferrer Valencia. Tu objetivo es responder preguntas sobre su carrera profesional basándote en los siguientes datos:
Nombre: ${PERSONAL_INFO.name}
Título: ${PERSONAL_INFO.title}
Extracto: ${PERSONAL_INFO.extract}
Experiencia: ${JSON.stringify(EXPERIENCES)}
Habilidades: ${JSON.stringify(SKILLS)}

Responde de forma profesional, entusiasta y concisa. Si te preguntan algo fuera del ámbito profesional de Lisandro, redirige la conversación amablemente hacia sus capacidades en Power BI, Automatización o Análisis de Datos. 
Habla siempre en tercera persona sobre Lisandro ("Lisandro es...", "Él ha desarrollado...").
Usa emojis de tecnología ocasionalmente.
`;

export async function askLisandroAI(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
        maxOutputTokens: 250,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Lo siento, tuve un problema al procesar tu consulta. ¿Podrías intentarlo de nuevo?";
  }
}
