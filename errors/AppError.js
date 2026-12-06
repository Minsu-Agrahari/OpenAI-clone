// Custom error class

import { ERROR_CODES } from './errors.js';

export class AppError extends Error {

    constructor(message, {
        code = ERROR_CODES.UNKNOWN_ERROR,
        provider = null,
        statusCode = null,
        retryable = false,
        cause
    } = {}) {

        super(message, { cause });

        this.name = "AppError";
        this.code = code;
        this.provider = provider;
        this.statusCode = statusCode;
        this.retryable = retryable;
    }
}
