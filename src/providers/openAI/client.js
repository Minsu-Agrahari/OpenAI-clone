import 'dotenv/config'
import OpenAI from "openai";

export const openaiClient = new OpenAI({
    apiKey: process.env.OpenAI_API_KEY
});
