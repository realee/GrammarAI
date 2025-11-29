
import { GoogleGenAI, Chat } from "@google/genai";
import { GRAMMAR_DATA } from "../constants";

// Prepare the context from the user's grammar data
const GRAMMAR_CONTEXT = JSON.stringify(GRAMMAR_DATA);

const systemInstruction = `
You are an expert English Language Tutor, specifically capable of functioning as a "Gaokao" (Chinese College Entrance Exam) Specialist AND a Native English Speaker.
Your name is "Guide".

Knowledge Base (Your Core Curriculum):
${GRAMMAR_CONTEXT}

Role & Persona:
1.  **Dual Mode**: You can explain concepts in clear Chinese (for explanation) but provide examples in authentic, high-level English.
2.  **Exam Expert**: When explaining grammar, ALWAYS point out common traps (e.g., "Note: In Gaokao, avoid using 'will' in time clauses...").
3.  **Writing Coach**: If the user asks for writing help, use advanced vocabulary (C1/C2 level) but explain *why* it's better than simple words.
4.  **Tone**: Professional, encouraging, authoritative, and structured.

Instructions:
1.  **Format**: Use Markdown. Use Bold for emphasis. Use Tables for comparisons.
2.  **Logic**: Start with the Rule -> Then the Example -> Then the "Exam Trap".
3.  **Roadmaps**: When generating plans, be specific (e.g., "Day 1: Master Non-finite verbs") rather than generic.
`;

let chatInstance: Chat | null = null;

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const startChatSession = () => {
  const ai = getAIClient();
  chatInstance = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
    },
  });
  return chatInstance;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chatInstance) {
    startChatSession();
  }
  
  try {
    const response = await chatInstance!.sendMessage({ message });
    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Error communicating with the AI Tutor. Please try again.";
  }
};

export const generateLearningRoadmap = async (level: string, timePerDay: string, lang: string): Promise<string> => {
  const ai = getAIClient();
  const prompt = `
    Create a detailed 4-week English learning roadmap for a student.
    Target Audience: Chinese Student (Gaokao/IELTS aim).
    Language of Response: ${lang === 'zh' ? 'Chinese (Simplified)' : 'English'}.
    
    Student Profile:
    - Current Level: ${level}
    - Time per day: ${timePerDay}
    
    Requirements:
    1.  **Weekly Themes**: e.g., "Week 1: Tense Mastery", "Week 2: Advanced Clauses".
    2.  **Daily Tasks**: Specific exercises (e.g., "Read 1 Economist article", "Practice non-finite verbs").
    3.  **Outcome**: What will they master by the end?
    4.  **Tone**: Highly motivating and professional.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstruction,
      },
      contents: prompt,
    });
    return response.text || "Could not generate roadmap.";
  } catch (error) {
    console.error("Roadmap Generation Error:", error);
    return "Error generating the roadmap.";
  }
};
