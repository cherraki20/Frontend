// api/opportunities/mine.js
import { connectDB } from "../_db.js";
import { requireAuth } from "../_auth.js";
import * as opp from "../controllers/opportunity.controller.js";

export default requireAuth(async (req, res) => {
  await connectDB();
  if (req.method !== "GET") return res.status(405).end();
  return opp.listMyOpportunities(req, res);
});
