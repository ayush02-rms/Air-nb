class ExpressError extends Error {
    constructor(statusCode,message) {
        super();
        this.message = message;
        this.statusCode = statusCode;
    }
}
module.exports = ExpressError;
// ExpressError class is a custom error class that extends the built-in Error class. It takes in a message and a status code as parameters and sets them as properties of the error object. This allows for more specific error handling in the application, as different types of errors can be thrown with different messages and status codes. The class is then exported for use in other parts of the application.
 // export to app,.js 