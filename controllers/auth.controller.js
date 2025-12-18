import users from "../data/users.js";
import { generateToken } from "../services/token.service.js";

function login(req, res) {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  const token = generateToken({
    userId: user.id,
    role: user.role,
  });
  res.status(200).json({ token });
}

export { login };
