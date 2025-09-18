// api/profile/index.js
import { connectDB } from "../_db.js";
import { requireAuth } from "../_auth.js";
import * as profile from "../controllers/profile.controller.js";

export default requireAuth(async (req, res) => {
  await connectDB();
  if (req.method === "GET")  return profile.getProfile(req, res);
  if (req.method === "PUT")  return profile.updateProfile(req, res);
  return res.status(405).end();
});
