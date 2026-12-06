import { orchestrator } from '../src/orchestrator/orchestrator.js';

const prompt = "Explain how Node.js event loop works.";

console.log("User:", prompt);
process.stdout.write("\nBot: ");

await orchestrator(prompt, (chunk) => {
    process.stdout.write(chunk);
});

process.stdout.write("\n");
