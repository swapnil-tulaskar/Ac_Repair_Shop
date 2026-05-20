  import mongoose from "mongoose";

  const userSchema = new mongoose.Schema(
    {
      name: {
        type: String,
        required: true,
        trim: true
      },
      email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
      },
      password: {
        type: String,
        required: true,
        select: false
      },
      role: {
        type: String,
        enum: ["user", "admin", "technician"],
        default: "user"
      },
      phone: {
        type: String,
        trim: true
      },
      isActive: {
        type: Boolean,
        default: true
      },
      specialization: {
        type: String,
        default: "General"
      },
      assignedJobs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Repair"
      }]
    },
    { timestamps: true }
  );

  export default mongoose.model("User", userSchema);