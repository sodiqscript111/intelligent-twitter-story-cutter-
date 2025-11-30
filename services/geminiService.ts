import { GoogleGenAI, Type } from "@google/genai";
import { Segment } from "../types";

// We use the 2.5 Flash model for speed and large context handling
const MODEL_NAME = "gemini-2.5-flash";

export const splitStory = async (text: string): Promise<Segment[]> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Input validation
  if (!text || text.trim().length === 0) {
    throw new Error("Please provide some text to process.");
  }

  // If text is extremely long, we might hit output token limits. 
  // For this app, we assume 'large story book' means a chapter or reasonable chunk (e.g. < 15k words).
  // However, to be safe, we instruct the model to be concise in JSON structure.

  const prompt = `
    You are an expert editor specializing in serializing fiction for platforms with word limits.
    
    Task: specific text segmentation.
    Input Text: "${text}"
    
    Instructions:
    1. Break the input text into a chronological sequence of segments.
    2. STRICT CONSTRAINT: Each segment MUST be fewer than 280 words.
    3. COHERENCE IS KEY: Do not just cut mid-sentence. Find the logical narrative breaks (end of paragraphs, scene shifts, or strong punctuation) to make the cut.
    4. Each segment should feel like a small "episode" or valid passage that makes sense on its own while leading to the next.
    5. Do not rewrite the text unless absolutely necessary to fix a broken sentence at a cut point. Prefer the original text.
    6. Return a JSON array.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: "You are a helpful literary assistant.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              content: {
                type: Type.STRING,
                description: "The text content of this segment, roughly 280 words or less.",
              },
              reasoning: {
                type: Type.STRING,
                description: "Short explanation of why the cut was made here (e.g., 'End of dialogue', 'Scene change').",
              }
            },
            required: ["content"]
          }
        }
      }
    });

    const rawJson = response.text;
    
    if (!rawJson) {
      throw new Error("No data received from the model.");
    }

    const parsedData = JSON.parse(rawJson) as Array<{ content: string; reasoning?: string }>;

    // Transform into our Segment type with IDs and word counts
    return parsedData.map((item, index) => ({
      id: `seg-${Date.now()}-${index}`,
      content: item.content,
      wordCount: item.content.split(/\s+/).filter(w => w.length > 0).length,
      reasoning: item.reasoning
    }));

  } catch (error: any) {
    console.error("Gemini Service Error:", error);
    throw new Error(error.message || "Failed to process story.");
  }
};