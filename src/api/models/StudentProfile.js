import mongoose from "mongoose";
const { Schema } = mongoose;

const studentProfileSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", unique: true, index: true },
    firstName: String,
    lastName: String,
    university: String,
    fieldOfStudy: String,
    cvUrl: String,
  },
  { timestamps: true }
);

export const StudentProfile =
  mongoose.models.StudentProfile || mongoose.model("StudentProfile", studentProfileSchema);
