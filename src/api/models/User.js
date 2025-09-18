import mongoose from "mongoose";
const { Schema } = mongoose;

const userSchema = new Schema(
  {
    role: { type: String, enum: ["student", "company", "admin"], default: "student" },
    firstName: { type: String, trim: true },
    lastName:  { type: String, trim: true },
    email:     { type: String, required: true, unique: true, lowercase: true, trim: true },
    password:  { type: String, required: true },

    headline:  { type: String, default: "" },
    location:  { type: String, default: "" },
    avatar:    { type: String, default: "" },
    linkedin:  { type: String, default: "" },
    github:    { type: String, default: "" },
    portfolio: { type: String, default: "" },
  },
  { timestamps: true }
);

export const User = mongoose.models.User || mongoose.model("User", userSchema);
