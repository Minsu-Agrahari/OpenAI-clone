import { generateOpenAIResponse } from '../providers/openAI/generate.js';
import { generateClaudeResponse } from '../providers/claude/generate.js';
import { generateGeminiResponse } from '../providers/gemini/generate.js';
import { judgeResponses } from '../judge/judge.js';

import {
    addMessage,
    addExecution,
    // getMessages
    getRecentMessages
} from '../../memory/index.js';

export const orchestrator = async function (prompt , onChunk = () => {}) {

    // 0. Past converstation context
    const history = getRecentMessages(10);
    const messages = [
        ...history,
        {
            role: "user",
            content: prompt
        }
    ];

    // 1. Generate responses concurrently
    const responses = await Promise.all([
        generateOpenAIResponse(messages),
        generateClaudeResponse(messages),
        generateGeminiResponse(messages)
    ]);

    // 2. Send responses to the judge
    const finalResponse = await judgeResponses(
        prompt,
        responses,
        history,
        onChunk
    );

    // 3. Return all execution data
    const result = {
        prompt,
        responses,
        finalResponse
    };

    // 4. Store conversation history
    addMessage("user", prompt);
    addMessage("assistant", finalResponse.response);

    // Store execution history
    addExecution(result);

    return result;
};
