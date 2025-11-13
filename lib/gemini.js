import { GoogleGenerativeAI } from "@google/generative-ai";
const GEMINI_API_KEY = "AIzaSyAURsVJecWJTi7iNW2rmfzHQ28x1udztOk";

async function runChat(prompt) {
  try {
    if (!prompt) throw new Error("Prompt is required");

    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

    const modelsToTry = [
      "gemini-2.5-flash",      
      "gemini-2.0-flash-001",  
      "gemini-flash-latest",   
      "gemini-2.5-pro"         
    ];

    for (const modelName of modelsToTry) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1024,
          },
        });

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        console.log(`Successfully used model: ${modelName}`);
        return text;
      } catch (modelError) {
        console.log(`Model ${modelName} failed, trying next...`);
        continue;
      }
    }

    throw new Error("All models failed");

  } catch (error) {
    console.error("Error in runChat:", error);
    return `I apologize, but I'm having trouble connecting right now. Error: ${error.message}`;
  }
}

export default runChat;