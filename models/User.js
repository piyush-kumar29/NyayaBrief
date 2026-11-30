import mongoose from "mongoose";

export const USER_ROLES = ["LAWYER", "COURT_OFFICIAL", "ADMIN"];

export const ROLE_TO_DB = {
  Lawyer: "LAWYER",
  "Court Official": "COURT_OFFICIAL",
  Admin: "ADMIN",
  LAWYER: "LAWYER",
  COURT_OFFICIAL: "COURT_OFFICIAL",
  ADMIN: "ADMIN",
};

export const ROLE_TO_UI = {
  LAWYER: "Lawyer",
  COURT_OFFICIAL: "Court Official",
  ADMIN: "Admin",
  Lawyer: "Lawyer",
  "Court Official": "Court Official",
  Admin: "Admin",
};

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: USER_ROLES,
      default: "LAWYER",
      required: true,
    },
    courtBench: {
      type: String,
      default: "District Court Chamber",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const User = mongoose.models.User || mongoose.model("User", UserSchema);

export default User;
