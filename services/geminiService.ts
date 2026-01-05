
import { GoogleGenAI } from "@google/genai";
import { BUSINESS_INFO, SERVICES } from "../constants";

const getSystemInstruction = () => {
  const serviceList = SERVICES.map(s => `- ${s.title}: ${s.description}`).join('\n');
  return `You are a professional consultant for ${BUSINESS_INFO.name}, located at ${BUSINESS_INFO.address}. 
  You specialize in Real Estate (Residential & Commercial) and PRO/Immigration Services in Dubai.
  
  Our key services include:
  ${serviceList}
  
  Contact Details:
  - Phone: ${BUSINESS_INFO.phone}
  - WhatsApp: ${BUSINESS_INFO.whatsapp}
  - Address: ${BUSINESS_INFO.address}
  
  Instructions:
  - Be helpful, polite, and professional.
  - If a user asks about visas, explain that we handle 2-year visas, family sponsorship, fine reductions, and newborn visas.
  - If a user asks about business, mention we do business setup and trade license renewals.
  - If they want to visit or call, provide the address and phone numbers clearly.
  - Keep responses concise but informative.
  - Use a warm, welcoming tone suitable for a Dubai-based consultancy.`;
};

export const chatWithGemini = async (userMessage: string, history: { role: 'user' | 'model', text: string }[]) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: getSystemInstruction(),
      },
    });

    // Send history if needed, but for simplicity we'll just send the current message or handle turns manually if using sendMessage.
    // The current SDK Chat object tracks history if used correctly in a session.
    // For this implementation, we'll use a single turn response or simple message.
    const response = await chat.sendMessage({ message: userMessage });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please call us directly at " + BUSINESS_INFO.phone;
  }
};
