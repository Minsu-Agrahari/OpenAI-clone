import { orchestrator } from '../src/orchestrator/orchestrator.js';

import {
    getMessages,
    getExecutions
} from '../memory/index.js';

await orchestrator("What is Node.js?");

console.log("Conversation History:");
console.log(getMessages());

console.log("Execution History:");
console.dir(getExecutions(), { depth: null });
