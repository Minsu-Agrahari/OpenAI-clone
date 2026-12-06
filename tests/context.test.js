import { orchestrator } from '../src/orchestrator/orchestrator.js';
import { getMessages } from '../memory/index.js';

// First conversation
const result1 = await orchestrator(
    "My name is Minsu and I am learning Node.js."
);

console.log("Response 1:", result1.finalResponse.response);

// Follow-up conversation
const result2 = await orchestrator(
    "What is my name and what am I learning?"
);

console.log("Response 2:", result2.finalResponse.response);

// Inspect conversation history
console.dir(getMessages(), { depth: null });
