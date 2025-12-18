function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "Token not found" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = verifyToken(token);
    req.users = decoded;
    next();
  } catch (error) {
    console.log("some invalid token error occured", error.message);
    res.status(401).json({ error: "invalid token" });
  }
}

module.exports = authMiddleware;
