import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyCuFJeVTM8TvDOpb4ciTZ7MyirUwxBCwBE";

export async function POST(req) {
  try {
    const { prompt } = await req.json();

    if (!prompt?.trim()) {
      return NextResponse.json(
        { text: "Please enter a message." },
        { status: 400 }
      );
    }

    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ text });

  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { text: `Sorry, I couldn't process your request. Error: ${error.message}` },
      { status: 500 }
    );
  }
}