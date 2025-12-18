import { EXPIRESIN, SECRET } from "../config/jwt.js";
import jwt from "jsonwebtoken";

export function generateToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: EXPIRESIN });
}

export function verifyToken(token) {
  return jwt.verify(token, SECRET);
}
