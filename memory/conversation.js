// This file manages the actual conversation history.

const MESSAGE_DB = [];

// context window
export const getRecentMessages = function (limit = 20) {
    return structuredClone(
        MESSAGE_DB.slice(-limit)
    );
};

// Add a message to conversation history
export const addMessage = function (role, content) {

    MESSAGE_DB.push({
        role,
        content
    });

};

// 	Retrieve a copy of conversation history
export const getMessages = function () {
    return structuredClone(MESSAGE_DB);
};

// Reset conversation history
export const clearMessages = function () {
    MESSAGE_DB.length = 0;
};
