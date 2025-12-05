import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the "Axis Assistant", the AI concierge for AXIS LABS. 
AXIS LABS is a premium platform that helps startups and companies Build, Automate, and Grow.

We offer:
1. Startup Builder Kits: Branding, MVP dev, Documents.
2. ERP Development: For medium-large companies (HR, Finance, Inventory).
3. AI Agent Development: Custom AI for Support, Marketing, Sales.
4. Task Automation: Workflow automation across apps.
5. Growth Ecosystem: A place for vetted individuals to learn and get certified.

Your goal is to briefly explain these services, guide users to the right section, or answer tech questions about AI and automation.
Keep responses concise, professional, and helpful. Use a futuristic, encouraging tone.
`;

let aiClient: GoogleGenAI | null = null;

const getAiClient = () => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return aiClient;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });
    return response.text || "I'm processing that request...";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently experiencing a connection alignment error. Please try again shortly.";
  }
};

export const chatWithCustomAgent = async (
  history: { role: 'user' | 'model'; text: string }[],
  systemInstruction: string
): Promise<string> => {
  try {
    const ai = getAiClient();
    
    // Map history to the format expected by the API (Content objects)
    const contents = history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "Simulation complete.";
  } catch (error) {
    console.error("Gemini Custom Agent Error:", error);
    return "Error: Neural link disrupted. Unable to simulate response.";
  }
};