// models/WorkOrder.js

import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  id: { type: Boolean, required: false },
  name: { type: String, required: true },
  status: { 
    type: String, 
    enum: ["Not Started", "In Progress", "Completed"],
    default: "Completed"
  },
  asset: { type: String, default: "" },
  user: { type: String, default: "" },
});

const checklistSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  name: { type: String, required: true },
  isExpanded: { type: Boolean, default: true },
  tasks: [taskSchema],
});

const workOrderSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      minlength: [3, "Title must be at least 3 characters"],
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Low",
    },
    status: {
      type: String,
      enum: ["Open", "In Progress", "Completed", "On Hold"],
      default: "Open",
    },
    photos: [
      {
        url: { type: String, required: true },
        publicId: { type: String }, // Cloudinary public ID for deletion
      },
    ],
    asset: {
      type: String,
      default: "",
      trim: true,
    },
    location: {
      type: String,
      default: "",
      trim: true,
    },
    startDate: {
      type: Date,
      default: Date.now,
    },
    dueDate: {
      type: Date,
      default: Date.now,
    },
    duration: {
      type: Number,
      min: 0,
      default: 0,
    },
    primaryAssignee: {
      type: String,
      default: "",
    },
    team: {
      type: String,
      default: "",
    },
    additionalAssignees: {
      type: Boolean,
      default: "",
    },
    signatureRequired: {
      type: Boolean,
      default: false,
    },
    checklists: [checklistSchema],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      // Uncomment when you have user authentication
      // required: true,
    },
    completedAt: {
      type: Number,
    },
  },
 
);


export default mongoose.model("WorkOrder", workOrderSchema);