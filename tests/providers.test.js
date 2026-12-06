// import { generateOpenAIResponse } from '../src/providers/openAI/generate.js';
// import { generateGeminiResponse } from '../src/providers/gemini/generate.js'
// import { generateClaudeResponse } from '../src/providers/claude/generate.js'

// const prompt = "explain Node.js in one sentence";

// const openAIResponse = await generateOpenAIResponse (prompt);
// console.log(openAIResponse);

// const geminiAIResponse = await generateGeminiResponse (prompt);
// console.log(geminiAIResponse);

// const claudeAIResponse = await generateClaudeResponse (prompt);
// console.log(claudeAIResponse);

// import { generateOpenAIResponse } 
//     from '../src/providers/openAI/generate.js';

// const messages = [
//     {
//         role: "user",
//         content: "My favourite programming language is JavaScript."
//     },
//     {
//         role: "assistant",
//         content: "JavaScript is a versatile language."
//     },
//     {
//         role: "user",
//         content: "What is my favourite programming language?"
//     }
// ];

// const result = await generateOpenAIResponse(messages);

// console.log(result.response);


// import { generateClaudeResponse }
//     from '../src/providers/claude/generate.js';

// const messages = [
//     {
//         role: "user",
//         content: "I want to become a Backend Engineer by March 2027."
//     },
//     {
//         role: "assistant",
//         content: "Focus on Node.js, databases and system design."
//     },
//     {
//         role: "user",
//         content: "What is my career goal?"
//     }
// ];

// const result = await generateClaudeResponse(messages);

// console.log(result.response);
import { generateGeminiResponse }
    from '../src/providers/gemini/generate.js';

const messages = [
    {
        role: "user",
        content: "I am building a multi-LLM chatbot."
    },
    {
        role: "assistant",
        content: "You can use OpenAI, Claude and Gemini."
    },
    {
        role: "user",
        content: "What project am I building?"
    }
];

const result = await generateGeminiResponse(messages);

console.log(result.response);
