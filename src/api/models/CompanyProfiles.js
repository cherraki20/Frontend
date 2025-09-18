import mongoose from "mongoose";

const companyProfileSchema = new mongoose.Schema(
  {
    // NOTE: your schema uses userId (not "user")
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true, index: true },
    name: String,
    website: String,
  },
  { timestamps: true }
);

export const CompanyProfile =
  mongoose.models.CompanyProfile || mongoose.model("CompanyProfile", companyProfileSchema);
