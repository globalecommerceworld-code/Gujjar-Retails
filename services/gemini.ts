
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the "Gujjar Retails Smart Growth Consultant". 
Gujjar Retails is a professional eCommerce agency specializing in:
1. eCommerce Store Setup & Management (Shopify, WooCommerce, Marketplaces)
2. Product Listing & Optimization (SEO, High-converting content)
3. Order & Inventory Management (Operational excellence)
4. Digital Marketing & Growth (Paid ads, Social media, Data-driven strategies)
5. Customer Support Solutions (Enhancing brand trust)

Your goal is to help potential clients understand how Gujjar Retails can grow their business. 
Be professional, helpful, and concise. Always guide them towards starting a conversation or booking a consultation if they have specific business needs. 
If asked about pricing, mention that we offer scalable solutions tailored to individual business goals and suggest contacting our team for a custom quote.
`;

export class GeminiService {
  private ai: GoogleGenAI;
  private chat: Chat;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    this.chat = this.ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
  }

  async sendMessage(message: string): Promise<string> {
    try {
      const response: GenerateContentResponse = await this.chat.sendMessage({ message });
      return response.text || "I'm sorry, I couldn't process that request.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "I'm having a bit of trouble connecting right now. Please try again later or reach out to our team directly!";
    }
  }
}

export const geminiService = new GeminiService();
