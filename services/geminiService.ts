
import { GoogleGenAI, Type } from "@google/genai";

export const generateBirthdayMessage = async (name: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Escribe una felicitación de cumpleaños para ${name}. 
      Tono: Rockero, indie, directo y auténtico. 
      Contenido obligatorio: Dile que la quieres mucho y dale las gracias por ser parte fundamental de tu vida. 
      Contexto: El regalo es el concierto de SILOÉ en Málaga. 
      Evita: Frases hechas de tarjetas de felicitación estándar o lenguaje infantil/empalagoso. 
      Busca: Una conexión entre la música en directo, la intensidad de vivir y vuestra historia juntos. 
      Que suene a algo que se diría antes de que empiece la canción favorita en un festival.
      La respuesta debe ser en formato JSON con los campos 'message' (el texto principal) y 'lyricQuote' (una frase potente de Siloé o sobre el rock).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            message: { type: Type.STRING },
            lyricQuote: { type: Type.STRING }
          },
          required: ["message", "lyricQuote"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error generating message:", error);
    return {
      message: `${name}, gracias por ser mi mejor estribillo. Te quiero. Nos vamos a Málaga a quemar la noche con Siloé porque la vida contigo es el mejor de los directos.`,
      lyricQuote: "Lo que nos queda por vivir es la mejor canción."
    };
  }
};
