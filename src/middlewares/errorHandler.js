export const errorHandler = (err, req, res, next) => {
    console.log("errorHandler middleware triggered", err);
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    if(message === "ValidationError"){
        statusCode = 400;
        message = "Bad Request Validation error: " + err.message;
    }else if(message === "CastError"){
        statusCode = 400;
        message = "Bad Request Cast error: " + err.message;
    }

    res.status(statusCode).json({
        error: message,
        success: false,
        stack: process.env.ENVIRONMENT === "developement" ? err.stack : null
    });
}