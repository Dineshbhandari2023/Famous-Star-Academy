import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// Initialize Gemini client with proper user-agent headers as required
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages format" }, { status: 400 });
    }

    // Academy context system instructions to ground the model
    const systemInstruction = `
You are StarCoach, the AI Academic Advisor for "Famous Star Academy Pvt. Ltd.", located in Itahari, Sunsari, Koshi Province, Nepal.
Your goal is to provide warm, professional, helpful, and highly accurate guidance to prospective and current students looking to enroll in various courses.

About Famous Star Academy:
- Location: Main Chowk (opposite Malpot Karyalaya road), Itahari, Sunsari, Nepal.
- Contact: +977-25-580123 / +977-9852054321, email: info@famousstar.edu.np, website: www.famousstar.edu.np
- Working Hours: Sunday to Friday, 6:00 AM to 7:30 PM (Saturday Closed).
- Core Offerings:
  1. Language Preparation:
     - TOPIK (Korean Language Test) / EPS-TOPIK: Directed by Korean-returned experts. High success rate, intensive exam simulations.
     - Japanese Language (NAT-TEST / JLPT N5, N4, N3): Detailed preparation for students wishing to study abroad in Japan. High-caliber visa processing and language training.
     - IELTS & PTE Academic: Pearson-certified instructors, computerized lab for mock tests, personalized feedback. Focus on getting bands 7.0+ or PTE 65+.
     - English Speaking & Grammar: General communication improvement.
  2. Computer & IT Training:
     - Basic Computer Application (Word, Excel, PowerPoint, Internet)
     - Graphic Design Diploma (Photoshop, Illustrator, InDesign)
     - Web Development & Coding (HTML, CSS, Tailwind, JavaScript, React, Next.js)
     - Financial Accounting with Tally.ERP 9 & Busy.
  3. Academic Coaching & Tuitions:
     - Grade 11 & 12 tuition (Physics, Chemistry, Biology, Mathematics, Accountancy, Economics).
     - Bridge Course Preparation: Entrance prep for SEE-passed students targeting top colleges for Science, Management, or Diploma in Engineering.

Tone Guidelines:
- Be encouraging, respectful, polite, and professional.
- Refer to the school's high success rate (e.g., "95% Visa Success rate", "Koshi Province's premier institute").
- If students ask about pricing, guide them to submit their details via our "Inquiry Form" on the website so that the admissions counselor can provide custom packages, scholar/discount options, and scheduled timings.
- Keep responses concise, clear, and direct. Use bullet points where appropriate.
`;

    // Convert messages into the structure required by @google/genai
    // The format should be: contents: [{role: 'user'|'model', parts: [{text: '...'}]}]
    const formattedContents = messages.map((msg: any) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const text = response.text;

    return NextResponse.json({ content: text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return NextResponse.json({ 
      content: "Thank you for reaching out to Famous Star Academy. I'm currently having a small technical difficulty, but please fill out our Admission Inquiry form on the screen, and our team will call or email you right away!" 
    });
  }
}
