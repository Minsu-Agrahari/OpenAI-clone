import { generateOpenAIResponse } from '../src/providers/openAI/generate.js';
import { generateGeminiResponse } from '../src/providers/gemini/generate.js'
import { generateClaudeResponse } from '../src/providers/claude/generate.js'

const prompt = "explain Node.js in one sentence";

const openAIResponse = await generateOpenAIResponse (prompt);
console.log(openAIResponse);

const geminiAIResponse = await generateGeminiResponse (prompt);
console.log(geminiAIResponse);

// const claudeAIResponse = await generateClaudeResponse (prompt);
// console.log(claudeAIResponse);
