import { GoogleGenAI, Type } from "@google/genai";
import { DailyPlan, FocusArea, CBTAnalysis, MicroStep, UserProfile } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDailyPlan = async (profile: UserProfile): Promise<DailyPlan> => {
  const modelId = "gemini-3-flash-preview";
  
  // Define specific context based on the focus area to guide the model's generation
  let areaContext = "";
  switch (profile.focusArea) {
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
    Generate a highly personalized daily self-improvement plan for a user.
    
    User Profile:
    - Name: ${profile.name}
    - Focus Area: ${profile.focusArea}
    - Current Stress Level (1-10): ${profile.stressLevel}
    - Specific Goal: "${profile.specificGoal}"
    - Biggest Challenge/Blocker: "${profile.primaryChallenge}"
    - Core Motivation: "${profile.motivationSource}"
    
    Context & Strategy: ${areaContext}
    
    Instructions:
    1. If stress level is high (>7), focus on small, manageable wins and self-compassion. If low (<4), push for high-productivity tasks.
    2. The affirmation must directly address their 'Biggest Challenge' or 'Specific Goal'.
    3. The tasks must be actionable steps towards '${profile.specificGoal}'.

    Provide the following in JSON format:
    1. affirmation: A powerful, short, present-tense morning affirmation including the name "${profile.name}" that directly instills belief in their ability to master ${profile.focusArea}.
    2. focusTip: A specific, actionable, and psychology-backed tip to help with ${profile.focusArea} today, considering their stress level.
    3. tasks: A list of 3-5 small, concrete, and achievable tasks for today.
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
      affirmation: `I, ${profile.name}, am taking control of my journey today.`,
      focusTip: `Take one small step towards improving your ${profile.focusArea.toLowerCase()} habits today.`,
      tasks: [
        { id: "1", text: "Take 3 deep breaths to center yourself", completed: false },
        { id: "2", text: "Identify one small goal for today", completed: false },
        { id: "3", text: "Reflect on a recent win", completed: false }
      ]
    };
  }
};

export const analyzeNegativeThought = async (thought: string, focusArea: FocusArea): Promise<CBTAnalysis> => {
  const modelId = "gemini-3-flash-preview";

  const prompt = `
    Act as a compassionate Cognitive Behavioral Therapy (CBT) expert.
    The user is focusing on: "${focusArea}".
    
    The user has expressed this negative thought: "${thought}".

    Your task:
    1. Identify the specific "Cognitive Distortion" at play (e.g., All-or-nothing thinking, Catastrophizing, Emotional Reasoning, Should Statements, Labeling).
    2. Provide a "Reframe": A more balanced, realistic, and compassionate way to view the situation, grounded in evidence.

    Return JSON format only.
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
            distortion: { type: Type.STRING },
            reframe: { type: Type.STRING }
          },
          required: ["distortion", "reframe"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as CBTAnalysis;
    }
    throw new Error("No data returned");
  } catch (error) {
    console.error("Error analyzing thought:", error);
    return {
      distortion: "General Stress",
      reframe: "It sounds like you're under a lot of pressure. Try to break this down into smaller, manageable pieces."
    };
  }
};

export const breakDownTask = async (task: string): Promise<MicroStep[]> => {
  const modelId = "gemini-3-flash-preview";

  const prompt = `
    Act as an expert executive function coach designed to help people with ADHD or procrastination issues.
    The user is feeling overwhelmed by this large task: "${task}".

    Your goal: Break this task down into 5-8 extremely small, concrete, non-intimidating micro-steps.
    - The first step should be so easy it's impossible to say no to (e.g., "Stand up", "Open the laptop").
    - Each step should be actionable.
    
    Return a JSON object containing an array of strings called "steps".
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
            steps: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["steps"]
        }
      }
    });

    if (response.text) {
      const data = JSON.parse(response.text) as { steps: string[] };
      return data.steps.map((text, index) => ({
        id: `micro-${Date.now()}-${index}`,
        text,
        completed: false
      }));
    }
    throw new Error("No data returned");
  } catch (error) {
    console.error("Error breaking down task:", error);
    return [
      { id: "err-1", text: "Define the very first step", completed: false },
      { id: "err-2", text: "Do that step for 2 minutes", completed: false }
    ];
  }
};