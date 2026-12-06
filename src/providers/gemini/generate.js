import 'dotenv/config';
import { geminiClient } from './client.js'

export const generateGeminiResponse = async function (prompt) {

    // 1. Make API request
    const response = await geminiClient.interactions.create ({
        model: process.env.GEMINI_MODEL,
        input: prompt
    })

    // 2. Extract the generated output
    const generatedText_Gemini = response.output_text;

    // 3. Return the standardized response 
    return {
        provider: "Gemini",
        model: response.model,
        response: generatedText_Gemini
    };
};
