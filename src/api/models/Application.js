import mongoose from "mongoose";
const { Schema } = mongoose;

const applicationSchema = new Schema(
  {
    opportunity: { type: Schema.Types.ObjectId, ref: "Opportunity", required: true },
    applicant:   { type: Schema.Types.ObjectId, ref: "User",        required: true },
    cvUrl:       { type: String, trim: true },
    coverLetter: { type: String, trim: true },
    status:      { type: String, enum: ["pending","accepted","rejected","interview"], default: "pending" },
  },
  { timestamps: true }
);

applicationSchema.index({ opportunity: 1, applicant: 1 }, { unique: true });
applicationSchema.index({ status: 1, createdAt: -1 });

export const Application =
  mongoose.models.Application || mongoose.model("Application", applicationSchema);
