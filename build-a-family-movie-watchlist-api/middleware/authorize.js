export function authorizeModification(req, res, next) {
    const user = req.user;
    const requestedId = Number(req.params?.userId ?? req.body?.id);

    if (!user) {
        return res.status(401).json({ error: "Access denied" });
    }

    if (user.role === "parent") {
        return next();
    }

    if (user.role === "child" && String(user.id) === String(requestedId)) {
        return next();
    }
    
    return res.status(403).json({ error: "Access denied" });
}