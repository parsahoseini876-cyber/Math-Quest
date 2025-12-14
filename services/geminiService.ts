import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Question, Quiz, Subject } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const questionSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    text: { type: Type.STRING, description: "The question text." },
    options: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Exactly 4 multiple choice options.",
    },
    correctIndex: { type: Type.INTEGER, description: "The index (0-3) of the correct answer." },
    explanation: { type: Type.STRING, description: "A short explanation of why the answer is correct." },
    difficulty: { type: Type.STRING, enum: ["Easy", "Medium", "Hard"] },
    imageQuery: { type: Type.STRING, description: "A short 2-4 word descriptive keyword for a visualization (e.g., 'Falling Apple', 'Moving Car'). Required for Physics." }
  },
  required: ["text", "options", "correctIndex", "explanation", "difficulty"],
};

const quizResponseSchema: Schema = {
  type: Type.ARRAY,
  items: questionSchema,
};

export const generateQuizQuestions = async (
  grade: number,
  topic: string,
  week: number,
  subject: Subject = 'Math'
): Promise<Question[]> => {
  try {
    let promptContext = "";
    
    if (subject === 'Physics') {
      promptContext = `
        Subject: Physics / Science.
        Requirements:
        1. **Daily Life Context**: Every question MUST relate to a real-world daily life scenario (e.g., riding a bike, cooking, playground, sports).
        2. **Visuals**: For EVERY question, provide a 'imageQuery' string that describes the scene in 2-4 words.
        3. Conceptual Focus: Focus on understanding concepts rather than complex calculations.
      `;
    } else {
      promptContext = `
        Subject: Math.
        Requirements:
        1. Focus on the core math topic.
        2. Make the tone encouraging.
      `;
    }

    const prompt = `
      Generate a quiz for Grade ${grade} students.
      Topic: ${topic}.
      Teaching Week: ${week}.
      ${promptContext}
      
      General Constraints:
      1. Generate exactly 10 multiple-choice questions.
      2. Vary the difficulty: 3 Easy, 4 Medium, 3 Hard.
      3. Ensure options are plausible.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: quizResponseSchema,
        temperature: 0.7, 
      },
    });

    const rawJson = response.text;
    
    if (!rawJson) {
      throw new Error("Empty response from AI");
    }

    const parsedQuestions = JSON.parse(rawJson);
    
    // Add IDs to the questions
    return parsedQuestions.map((q: any, index: number) => ({
      ...q,
      id: `q-${Date.now()}-${index}`,
    }));

  } catch (error) {
    console.error("Failed to generate quiz:", error);
    // Fallback Mock Data
    return [
      {
        id: "mock-1",
        text: subject === 'Physics' ? "Why does a ball roll down a hill?" : "What is 5 + 7?",
        options: subject === 'Physics' ? ["Gravity", "Magnetism", "Friction", "Electricity"] : ["10", "11", "12", "13"],
        correctIndex: subject === 'Physics' ? 0 : 2,
        explanation: "Gravity pulls objects towards the center of the Earth.",
        difficulty: "Easy",
        imageQuery: subject === 'Physics' ? "Rolling Ball Hill" : undefined
      },
    ];
  }
};

export const generatePhysicsImage = async (query: string): Promise<string | null> => {
  try {
    const prompt = `A fun, simple 2D hand-drawn animation style illustration of: ${query}. Bright colors, thick lines, educational context, kid-friendly art style, white background.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
         return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image generation failed", error);
    return null;
  }
};