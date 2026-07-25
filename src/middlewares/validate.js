export const validate = (schema) => (req, res, next) => {
    const result = schema.safeParse(req.body);

    if(!result.sucess){
        console.log("Zod validation failed:", result);
        
        const error = result.error.issues.map((issue) => ({
            field : issue.path.join("."),
            message: issue.message,
        }));
      
        return res.status(400).json({ error : "Validation failed", details: error });
    }
    req.body = result.data;
    console.log("Zod validation success:", result);
    next();
}