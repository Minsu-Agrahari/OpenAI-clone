import 'dotenv/config'
import { OpenAI } from 'openai'

import { setTimeout } from 'timers/promises';
import readline from 'readline/promises';
import fs from 'fs';

// OpenAI client instance
const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// Reading persona
const persona = fs.readFileSync(
    './Prompts/HiteshSir_persona.md',
    'utf-8'
);

// Reading system instructions
const SYSTEM_PROMPT = fs.readFileSync(
    './Prompts/SYSTEM_PROMPT.md',
    'utf-8'
);

// Bot personality
const bot = `
# Persona: ${persona}
# System Instructions: ${SYSTEM_PROMPT}
`;

// In-memory conversation state
const MESSAGE_DB = [
    {
        role: 'system',
        content: bot
    }
];

// CLI Interface
const terminal_rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// LLM service
async function init (User_prompt) {

    // push in DB
    MESSAGE_DB.push({
        role: 'user',
        content: User_prompt
    });

    let assistantResponse = '';
    let completed= false;

    try { 
        // LLM response
        const streamResponse = await client.responses.create ({
            model: 'gpt-5.5',
            input: MESSAGE_DB,
            stream: true,
            store: false
        });

        process.stdout.write('🤖 Bot:- ');

        // print output stream
        for await (const event of streamResponse) {
            
            // print the stream
            if (event.type === 'response.output_text.delta') {
                
                for (const char of event.delta) {
                    process.stdout.write(char);
                    await setTimeout(100);
                }
                
                assistantResponse += event.delta;
            }

            // check the response stream is completed ?
            if (event.type === 'response.completed') {
                completed = true;
            }

            // check for error
            if (event.type === 'error') {
                throw new Error (event.message);
            }

            if (
                event.type === 'response.failed' || 
                event.type === 'response.incomplete'
            ) {
                throw new Error ('Response could not be completed');
            }
        }

        if (!completed) {
            throw new Error ('Stream interrupted');
        }

        // new line
        console.log('\n');

        // store assistant reponse in DB
        MESSAGE_DB.push ({
            role: 'assistant',
            content: assistantResponse
        });

    }catch (error) {
        // Remove unsuccessful user message
        MESSAGE_DB.pop();

        console.error ('\n Error: ', error.message);
    }
}

// Converstation Loop
async function main() {

    try {
        while (true) {

            const prompt = await terminal_rl.question('\n🦥 You:- ');

            if (prompt.trim().toLowerCase() === 'exit') {
                console.log('---- Converstaion Over ... ');
                break;
            }

            if (!prompt.trim()) {
                continue;
            }

            await init (prompt);
        }
    } finally {
        terminal_rl.close();
    }
}

main();
