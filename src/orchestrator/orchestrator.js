import { generateOpenAIResponse } from '../providers/openAI/generate.js';
import { generateClaudeResponse } from '../providers/claude/generate.js';
import { generateGeminiResponse } from '../providers/gemini/generate.js';
import { judgeResponses } from '../judge/judge.js';

export const orchestrator = async function (prompt) {

    // 1. Generate responses concurrently
    const responses = await Promise.all([
        generateOpenAIResponse(prompt),
        generateClaudeResponse(prompt),
        generateGeminiResponse(prompt)
    ]);

    // 2. Send responses to the judge
    const finalResponse = await judgeResponses(
        prompt,
        responses
    );

    // 3. Return all execution data
    return {
        prompt,
        responses,
        finalResponse
    };
};