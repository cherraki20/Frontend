import mongoose from "mongoose";
const { Schema } = mongoose;

const opportunitySchema = new Schema(
  {
    company: { type: Schema.Types.ObjectId, ref: "User", required: true },

    title: { type: String, required: true, trim: true, minlength: 6 },
    companyName: { type: String, trim: true },
    location: { type: String, trim: true },

    type: {
      type: String,
      enum: ["internship","job","apprenticeship","fixed_term","part_time","volunteering","scholarship"],
      required: true,
      default: "internship",
    },

    salaryMin: { type: Number, default: 0 },
    salaryMax: { type: Number, default: 0 },
    salaryText: { type: String, trim: true },

    description: { type: String, required: true, trim: true, minlength: 20 },
    requirements: { type: String, trim: true },

    workMode: { type: String, enum: ["onsite","hybrid","remote"], default: "onsite" },
    deadline: { type: Date },
    openings: { type: Number, default: 1 },
    seniority: { type: String, enum: ["intern","junior","mid","senior"], default: "intern" },

    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

opportunitySchema.index({ title: "text", description: "text", companyName: "text", location: "text" });
opportunitySchema.index({ type: 1, location: 1, isActive: 1, createdAt: -1 });

export const Opportunity = mongoose.models.Opportunity || mongoose.model("Opportunity", opportunitySchema);
