// api/profile/upload-cv.js
import { connectDB } from "../_db.js";
import { requireAuth } from "../_auth.js";
import formidable from "formidable";
import * as profile from "../controllers/profile.controller.js";

export const config = { api: { bodyParser: false } }; // important for multipart

export default requireAuth(async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();
  await connectDB();

  const form = formidable({ multiples: false });
  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(400).json({ message: "Upload error" });
    // Expect controller to read from e.g. req.file; we can map it:
    req.file = files?.cv;       // name="cv"
    req.body = fields;
    return profile.uploadCv(req, res);
  });
});
