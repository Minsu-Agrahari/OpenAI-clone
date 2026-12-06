import readline from 'node:readline/promises';
// import { setTimeout } from 'node:timers/promises';
import { orchestrator } from './orchestrator/orchestrator.js';

const terminal_rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

while (true) {

    const prompt = await terminal_rl.question('🦥 You:- ');

    if (prompt.toLowerCase().trim() === 'exit') {
        break;
    }

    if (!prompt.trim()) continue;

    const result = await orchestrator(prompt);

    process.stdout.write('🤖 Bot:- ');

    // for (const char of result.finalResponse.response) {
    //     process.stdout.write(char);
    //     await setTimeout(100);
    // }

    process.stdout.write("Bot:- ");

    await orchestrator(prompt, (chunk) => {
        process.stdout.write(chunk);
    });

    process.stdout.write("\n\n");
}

terminal_rl.close();
