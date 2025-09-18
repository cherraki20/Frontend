// api/auth/change-password.js
import { connectDB } from "../_db.js";
import { requireAuth } from "../_auth.js";
import * as auth from "../controllers/auth.controller.js";

export default requireAuth(async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();
  await connectDB();
  return auth.changePassword(req, res);
});
