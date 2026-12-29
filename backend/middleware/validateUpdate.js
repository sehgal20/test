export function validateUpdate(req, res, next) {

    const allowed = [0, 1, 2, 3, 4, 5, 6, "W"];


    if (!req.body ||
        typeof req.body !== "object" ||
        Array.isArray(req.body) ||
        !allowed.includes(req.body.update) 
    ) { 
        return res.status(400).json({
            message : "Invalid input"
        })
    }

    next();
}