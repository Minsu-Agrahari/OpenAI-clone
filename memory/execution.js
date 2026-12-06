// This file stores the complete orchestration execution history.

import { randomUUID } from 'node:crypto';

const EXECUTION_DB = [];

export const addExecution = function (result) {

    EXECUTION_DB.push({
        id: randomUUID(),
        prompt: result.prompt,
        responses: structuredClone(result.responses),
        finalResponse: structuredClone(result.finalResponse),
        timestamp: new Date().toISOString()
    });

};

export const getExecutions = function () {
    return structuredClone(EXECUTION_DB);
};

export const clearExecutions = function () {
    EXECUTION_DB.length = 0;
};
