// api/applications/mine.js
import { connectDB } from "../_db.js";
import { requireAuth } from "../_auth.js";
import * as appCtrl from "../controllers/application.controller.js";

export default requireAuth(async (req, res) => {
  await connectDB();
  if (req.method !== "GET") return res.status(405).end();
  return appCtrl.listMine(req, res);
});
