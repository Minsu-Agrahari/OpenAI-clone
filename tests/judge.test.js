import { orchestrator } from '../src/orchestrator/orchestrator.js';

const result = await orchestrator(
    "What is the difference between Node.js and Express.js?"
);

console.log(result.finalResponse.response);
