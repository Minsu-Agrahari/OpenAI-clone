// Convert provider-specific errors into AppError

import { AppError } from './AppError.js';
import { ERROR_CODES, HTTP_STATUS } from './errors.js';

export const normalizeError = function (error, provider) {

    // Prevent normalizing an already standardized error
    if (error instanceof AppError) {
        return error;
    }

    const statusCode = error?.status ?? error?.statusCode ?? null;

    let code = ERROR_CODES.UNKNOWN_ERROR;
    let retryable = false;

    switch (statusCode) {

        case HTTP_STATUS.BAD_REQUEST:
            code = ERROR_CODES.INVALID_INPUT;
            break;

        case HTTP_STATUS.UNAUTHORIZED:
            code = ERROR_CODES.AUTHENTICATION_FAILED;
            break;

        case HTTP_STATUS.FORBIDDEN:
            code = ERROR_CODES.PERMISSION_DENIED;
            break;

        case HTTP_STATUS.NOT_FOUND:
            code = ERROR_CODES.MODEL_NOT_FOUND;
            break;

        case HTTP_STATUS.TOO_MANY_REQUESTS:
            code = ERROR_CODES.RATE_LIMIT_EXCEEDED;
            retryable = true;
            break;

        case HTTP_STATUS.REQUEST_TIMEOUT:
        case HTTP_STATUS.GATEWAY_TIMEOUT:
            code = ERROR_CODES.REQUEST_TIMEOUT;
            retryable = true;
            break;

        case HTTP_STATUS.INTERNAL_SERVER_ERROR:
        case HTTP_STATUS.BAD_GATEWAY:
        case HTTP_STATUS.SERVICE_UNAVAILABLE:
            code = ERROR_CODES.PROVIDER_ERROR;
            retryable = true;
            break;

        default:
            code = ERROR_CODES.UNKNOWN_ERROR;
    }

    return new AppError(
        error?.message ?? "An unexpected error occurred",
        {
            code,
            provider,
            statusCode,
            retryable,
            cause: error
        }
    );
};
