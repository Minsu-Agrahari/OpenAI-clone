import 'dotenv/config';
import { geminiClient } from './client.js';

export const generateGeminiResponse = async function (messages) {

    
    // 1. Convert messages into Interactions API format
    const input = messages.map((message) => ({
        type: message.role === "assistant"
            ? "model_output"
            : "user_input",

        content: [
            {
                type: "text",
                text: message.content
            }
        ]
    }));

    // 2. Make API request
    const response = await geminiClient.interactions.create({
        model: process.env.GEMINI_MODEL,
        input,
        store: false
    });

    // 3. Extract the generated output
    const generatedText_Gemini = response.output_text;

    // 4. Return standardized response
    return {
        provider: "gemini",
        model: response.model,
        response: generatedText_Gemini
    };
};
