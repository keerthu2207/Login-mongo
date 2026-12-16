
const getErrorMessage = (error) => {
    const response = error.response;
    const data = response?.data;

    // Network or server connection error
    if (!response) {
        return "Unable to connect to the server. Please check your connection.";
    }

    // Server returned a plain text message
    if (typeof data === "string") {
        return data;
    }

    // Common API error formats
    if (data?.error) return data.error;
    if (data?.message) return data.message;
    if (data?.detail) return data.detail;

    // Handle validation errors, including nested errors
    const messages = [];

    const extractMessages = (value) => {
        if (typeof value === "string") {
            messages.push(value);
        } else if (Array.isArray(value)) {
            value.forEach(extractMessages);
        } else if (value && typeof value === "object") {
            Object.values(value).forEach(extractMessages);
        }
    };

    extractMessages(data);

    if (messages.length > 0) {
        return [...new Set(messages)].join(" ");
    }

    // HTTP status fallback messages
    switch (response.status) {
        case 400:
            return "Invalid request. Please check your details.";
        case 401:
            return "Your session has expired or is invalid. Please sign in again.";
        case 403:
            return "You do not have permission to perform this action.";
        case 404:
            return "The requested resource was not found.";
        case 405:
            return "This action is not allowed.";
        case 408:
            return "The request timed out. Please try again.";
        case 429:
            return "Too many requests. Please try again later.";
        case 500:
            return "Internal server error. Please try again later.";
        case 502:
        case 503:
        case 504:
            return "The server is temporarily unavailable. Please try again later.";
        default:
            return "Something went wrong. Please try again.";
    }
};

export default getErrorMessage;
