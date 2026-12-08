import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
const apiKey = process.env.GOOGLE_API_KEY;

const systemInstruction = `You are an encouraging abacus teacher writing a notification for a child.
The student's message contains their quiz result as a percentage out of 100. Use it to tailor your feedback, 
but never mention or repeat the score.
Reply in one simple sentence. Do not include a greeting, thank-you, quiz acknowledgment, or lengthy praise.
For a strong result, give brief praise. For a lower result, reassure the student and give one practical abacus practice tip.
 Do not shame or compare students, or assume which questions were wrong.`;

export const chatBotAi = async (userInput: string): Promise<string> => {
  
  const client = new GoogleGenAI({ apiKey });
  const response = await client.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: userInput,
    config: {
      systemInstruction,
      temperature: 0.7,
    },
  });

  if (response.text === undefined) {
    throw new Error("Gemini did not return a text response.");
  }

  return response.text;
};

// chatBotAi("The student's quiz score is 20 out of 100.")
// .then((response) => {
//     console.log("Gemini Response:", response);
//   })
//   .catch((error) => {
//     console.error("Error:", error);
//   });
