// api/opportunities/[id].js
import { connectDB } from "../_db.js";
import { requireAuth } from "../_auth.js";
import * as opp from "../controllers/opportunity.controller.js";

export default requireAuth(async (req, res) => {
  await connectDB();
  if (req.method === "PATCH") return opp.updateOpportunity(req, res);
  if (req.method === "DELETE") return opp.deleteOpportunity(req, res);
  return res.status(405).end();
});
