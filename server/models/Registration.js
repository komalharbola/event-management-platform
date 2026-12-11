
import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema(
  {
    registrationId: {
      type: String,
      required: true,
      unique: true,
    },

    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },

    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },

    ticketCategoryId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    ticketCategoryName: {
      type: String,
      required: true,
    },

    participantName: {
      type: String,
      default: "",
    },

    participantEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    answers: [
      {
        fieldLabel: {
          type: String,
          required: true,
        },
        value: {
          type: mongoose.Schema.Types.Mixed,
        },
      },
    ],
  },
  { timestamps: true }
);

registrationSchema.index({ event: 1, createdAt: -1 });

const Registration = mongoose.model("Registration", registrationSchema);

export default Registration;
