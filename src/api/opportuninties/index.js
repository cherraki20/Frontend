// api/opportunities/index.js
import { connectDB } from "../_db.js";
import { requireAuth } from "../_auth.js";
import * as opp from "../controllers/opportunity.controller.js";

export default async function handler(req, res) {
  await connectDB();
  if (req.method === "GET")  return opp.listOpportunities(req, res);
  if (req.method === "POST") return requireAuth(opp.createOpportunity)(req, res);
  return res.status(405).end();
}
