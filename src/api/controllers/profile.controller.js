import { User } from "../models/User.js";
import { StudentProfile } from "../models/StudentProfile.js";
import { CompanyProfile } from "../models/CompanyProfile.js";

export async function getProfile(req, res) {
  const base = await User.findById(req.user.id).select("email role").lean();
  let profile = null;

  if (req.user.role === "student") {
    profile = await StudentProfile.findOne({ user: req.user.id }).lean();
  } else {
    profile = await CompanyProfile.findOne({ userId: req.user.id }).lean(); // ⬅ here
  }

  res.json({ id: req.user.id, ...base, profile });
}

export async function updateProfile(req, res) {
  if (req.user.role === "student") {
    const { firstName, lastName, university, fieldOfStudy, cvUrl } = req.body || {};
    const doc = await StudentProfile.findOneAndUpdate(
      { user: req.user.id },                                     // ⬅ user
      { $set: { firstName, lastName, university, fieldOfStudy, ...(cvUrl ? { cvUrl } : {}) } },
      { upsert: true, new: true }
    ).lean();
    return res.json(doc);
  } else {
    const { name, website } = req.body || {};
    const doc = await CompanyProfile.findOneAndUpdate(
      { userId: req.user.id },                                    // ⬅ userId
      { $set: { name, website } },
      { upsert: true, new: true }
    ).lean();
    return res.json(doc);
  }
}

// If you keep the uploadCv endpoint, also point student profile to user:
export async function uploadCv(req, res) {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  const cvUrl = `/uploads/cv/${req.file.filename}`;
  if (req.user.role === "student") {
    await StudentProfile.findOneAndUpdate(
      { user: req.user.id },
      { $set: { cvUrl } },
      { upsert: true }
    );
  }
  return res.json({ cvUrl });
}
