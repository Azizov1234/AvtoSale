import { Schema, model } from "mongoose";

const permissionsSchema = new Schema({
  admin_id: {
    type: Schema.Types.ObjectId,
    required: true,
    refPath: "Admins"
  },

  permissions: [
    {
      model: {
        type: String,
        enum: ["BRANCH", "TRANSPORT", "STAFF", "ADMIN"],
        required: true
      },
      actions: {
        type: [String],
        enum: ["create", "read", "update", "delete"],
        required: true
      }
    }
  ]

}, { timestamps: true });


export const permissionsModel = model("Permissions", permissionsSchema);
