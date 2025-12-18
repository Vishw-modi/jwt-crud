import { verifyToken } from "../services/token.service.js";

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "Token not found" });
  }

  const token = authHeader.split(" ")[1].trim();
  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    console.log("your token: ", token);

    console.log("some invalid token error occured", error.message);
    res.status(401).json({ error: "invalid token" });
  }
}

export default authMiddleware;
