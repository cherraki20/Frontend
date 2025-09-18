import jwt from "jsonwebtoken";
const SECRET = process.env.JWT_SECRET || "change-me";

export function signToken(payload, expiresIn = "7d") {
  return jwt.sign(payload, SECRET, { expiresIn });
}
export function verifyToken(token) {
  return jwt.verify(token, SECRET);
}
export function requireAuth(handler) {
  return async (req, res) => {
    try {
      const h = req.headers.authorization || "";
      const token = h.startsWith("Bearer ") ? h.slice(7) : null;
      if (!token) return res.status(401).json({ message: "Unauthorized" });
      req.user = verifyToken(token);
      return handler(req, res);
    } catch {
      return res.status(401).json({ message: "Unauthorized" });
    }
  };
}
