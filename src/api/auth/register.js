// api/auth/register.js
import { connectDB } from "../_db.js";
import * as auth from "../controllers/auth.controller.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  await connectDB();
  return auth.register(req, res);
}
