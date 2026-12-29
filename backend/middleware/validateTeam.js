export function validateTeam(req, res, next) {
    if (!req.body ||
        typeof req.body !== "object" ||
        Array.isArray(req.body) ||
        typeof req.body.team !== "string" ||
        !req.body.team.trim()
    ) {
        res.status(400).json({ error: "team must be a non-empty string" })
    }

    const trimmedTeam = req.body.team.trim();

    if (!trimmedTeam) {
        return res.status(400).json({ error: "team must be a non-empty string" });
    }

    req.body.team = trimmedTeam;
    next();
}