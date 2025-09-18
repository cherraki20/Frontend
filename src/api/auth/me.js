// api/auth/me.js   (supports GET and PUT in one function)
import { connectDB } from "../_db.js";
import { requireAuth } from "../_auth.js";
import * as auth from "../controllers/auth.controller.js";

async function handler(req, res) {
  await connectDB();
  if (req.method === "GET")  return auth.me(req, res);
  if (req.method === "PUT")  return auth.updateMe(req, res);
  return res.status(405).end();
}
export default requireAuth(handler);
