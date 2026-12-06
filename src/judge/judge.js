import 'dotenv/config';
import fs from 'fs';
import { claudeClient } from '../providers/claude/client.js';

const JUDGE_PROMPT = fs.readFileSync(
    '../../Prompts/JUDGE_PROMPT.md',
    'utf-8'
);

export const judgeResponses = async function (prompt, responses) {

    // 1. Prepare the judge input
    const judgeInput = JSON.stringify({
        userPrompt: prompt,
        candidates: responses.map((item, index) => ({
            id: `Response ${index + 1}`,
            response: item.response
        }))
    });

    // 2. Make the Claude API request
    const result = await claudeClient.messages.create({
        model: process.env.CLAUDE_MODEL,
        max_tokens: 4096,
        system: JUDGE_PROMPT,
        messages: [
            {
                role: 'user',
                content: judgeInput
            }
        ]
    });

    // 3. Extract the final response
    const finalResponse = result.content
        .filter(block => block.type === 'text')
        .map(block => block.text)
        .join('');

    // 4. Return the standardized response
    return {
        provider: "claude",
        model: result.model,
        response: finalResponse
    };
};