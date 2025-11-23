import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSampleAnswer = async (
  taskType: 'writing_task_2' | 'speaking_part_2', 
  topic: string
): Promise<string> => {
  
  const modelId = 'gemini-2.5-flash';
  
  let prompt = "";
  
  if (taskType === 'writing_task_2') {
    prompt = `You are an expert IELTS examiner. Please write a Band 9 sample essay (approx 250 words) for the following IELTS Writing Task 2 topic: "${topic}". Include 3 bullet points at the end explaining why this answers gets a high score.`;
  } else {
    prompt = `You are an expert IELTS examiner. Please provide a Band 9 sample answer for the following IELTS Speaking Part 2 Cue Card topic: "${topic}". The answer should take about 2 minutes to speak. Include 3 idioms or advanced vocabulary words used in the answer at the end.`;
  }

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
    });

    return response.text || "I'm sorry, I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Error generating content:", error);
    return "An error occurred while contacting the AI service. Please check your API key.";
  }
};