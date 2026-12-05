import { openAIClient } from './client.js';

export const generateOpenAIResponse = async function (prompt) {

    // 1. Make an API request
    const response = await openAIClient.responses.create({
        model: 'gpt-4o',
        input: prompt,
    });

    // 2. Extract the generated text
    const generatedText_OpenAI = response.output_text;

    // 3. Return the standardized response
    return {
        provider: "openAI",
        model: response.model,
        response: generatedText_OpenAI
    };
};
