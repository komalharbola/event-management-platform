
import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    // Basic event information
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    // Event schedule
    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      required: true,
    },

    // Event location
    location: {
      type: String,
      required: true,
      trim: true,
    },

    // Event image URL
    coverImage: {
      type: String,
      default: "",
    },

    // Public URL identifier
    slug: {
      type: String,
      unique: true,
      sparse: true,
    },

    // Event status
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },

    // Maximum number of participants
    capacity: {
      type: Number,
      required: true,
      min: 1,
    },

    // Organization that created this event
    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },
    registrationFields: [
  {
    label: {
      type: String,
      required: true,
      trim: true,
    },
    fieldType: {
      type: String,
      enum: [
        "text",
        "email",
        "number",
        "select",
        "checkbox",
        "textarea",
      ],
      required: true,
    },
    required: {
      type: Boolean,
      default: false,
    },
    options: {
      type: [String],
      default: [],
    },
  },
],
  ticketCategories: [
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    capacity: {
      type: Number,
      required: true,
      min: 1,
    },
  },
]
  },
  {
    timestamps: true,
  }
);

// Helps retrieve events belonging to an organization efficiently
eventSchema.index({ organization: 1, createdAt: -1 });

const Event = mongoose.model("Event", eventSchema);

export default Event;
