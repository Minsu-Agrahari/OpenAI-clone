import 'dotenv/config'
import OpenAI from "openai";

export const openAIClient = new OpenAI({
    apiKey: process.env.OpenAI_API_KEY
});
