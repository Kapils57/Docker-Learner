class ApiError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
    }
    toJSON() {
        return {
            statusCode: this.statusCode,
            message: this.message
        }
    }
}

export default ApiError;