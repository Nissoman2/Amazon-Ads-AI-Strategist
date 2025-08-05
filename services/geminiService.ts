
import { GoogleGenAI, Chat, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const RECOMMENDATION_SCHEMA = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      title: {
        type: Type.STRING,
        description: "A concise, actionable title for the recommendation."
      },
      description: {
        type: Type.STRING,
        description: "A detailed explanation of the recommendation, including the 'why' behind it."
      },
      priority: {
        type: Type.STRING,
        enum: ["High", "Medium", "Low"],
        description: "The priority level of the recommendation."
      },
    },
    required: ["title", "description", "priority"],
  },
};

const SYSTEM_INSTRUCTION_CHAT = `You are an expert Amazon Ads strategist with 15 years of experience. The user has already received initial recommendations based on their campaign data. Now, answer their follow-up questions. Be helpful, insightful, and provide clear, formatted markdown responses.`;

export const getInitialRecommendations = async (campaignData: object) => {
    const prompt = `Analyze the following Amazon Ads campaign data and provide 3-5 expert recommendations. Focus on actionable insights for improving ACoS, increasing impressions for high-performing campaigns, and optimizing spend. Here is the data: ${JSON.stringify(campaignData, null, 2)}`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: RECOMMENDATION_SCHEMA,
        },
    });

    // The response.text will be a valid JSON string conforming to the schema.
    const jsonText = response.text.trim();
    return JSON.parse(jsonText);
};


export const createChat = (): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION_CHAT,
    },
  });
};