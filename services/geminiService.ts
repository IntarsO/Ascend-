import { GoogleGenAI, Type } from "@google/genai";
import { DailyPlan, FocusArea } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDailyPlan = async (focusArea: FocusArea, userName: string): Promise<DailyPlan> => {
  const modelId = "gemini-3-flash-preview";
  
  // Define specific context based on the focus area to guide the model's generation
  let areaContext = "";
  switch (focusArea) {
    case FocusArea.PROCRASTINATION:
      areaContext = "The user wants to stop delaying tasks. Focus on immediate action, breaking tasks down into micro-steps, utilizing the 2-minute rule, and building momentum.";
      break;
    case FocusArea.EMOTIONAL_EATING:
      areaContext = "The user struggles with eating due to emotions (stress/anxiety). Focus on mindful eating, identifying emotional triggers, hydration, and non-food coping mechanisms.";
      break;
    case FocusArea.SLEEP:
      areaContext = "The user wants better sleep quality. Focus on evening routines, reducing blue light, consistency, relaxation techniques, and creating a restful environment.";
      break;
    case FocusArea.CONFIDENCE:
      areaContext = "The user wants to build self-worth and reduce anxiety. Focus on positive self-talk, acknowledging strengths, body language, and small acts of bravery.";
      break;
    case FocusArea.GENERAL:
      areaContext = "The user wants overall personal growth. Focus on balance, productivity, health, and mindfulness.";
      break;
    default:
      areaContext = "Focus on general self-improvement and daily wellness.";
  }

  const prompt = `
    Generate a highly personalized daily self-improvement plan for a user named "${userName}" who is specifically focusing on: "${focusArea}".
    
    Context & Strategy: ${areaContext}

    Provide the following in JSON format:
    1. affirmation: A powerful, short, present-tense morning affirmation including the name "${userName}" that directly instills belief in their ability to master ${focusArea}.
    2. focusTip: A specific, actionable, and psychology-backed tip to help with ${focusArea} today.
    3. tasks: A list of 3-5 small, concrete, and achievable tasks for today that strictly contribute to improving ${focusArea}.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            affirmation: { type: Type.STRING },
            focusTip: { type: Type.STRING },
            tasks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  text: { type: Type.STRING },
                  completed: { type: Type.BOOLEAN },
                }
              }
            }
          },
          required: ["affirmation", "focusTip", "tasks"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as DailyPlan;
    }
    
    throw new Error("No data returned");
  } catch (error) {
    console.error("Error generating plan:", error);
    // Fallback if API fails or key is missing
    return {
      affirmation: `I, ${userName}, am taking control of my journey today.`,
      focusTip: `Take one small step towards improving your ${focusArea.toLowerCase()} habits today.`,
      tasks: [
        { id: "1", text: "Take 3 deep breaths to center yourself", completed: false },
        { id: "2", text: "Identify one small goal for today", completed: false },
        { id: "3", text: "Reflect on a recent win", completed: false }
      ]
    };
  }
};