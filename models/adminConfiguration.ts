import { Document, Model, Schema, Types, model } from "mongoose";

export interface IAdminConfiguration extends Document {
  adminId: Types.ObjectId;
  autoAssignHomework: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const adminConfigurationSchema = new Schema<IAdminConfiguration>(
  {
    adminId: {
      type: Schema.Types.ObjectId,
      ref: "Admin",
      required: true,
      unique: true,
    },
    autoAssignHomework: {
      type: Boolean,
      default: true,
      required: true,
    },
  },
  { versionKey: false, timestamps: true },
);

const AdminConfiguration: Model<IAdminConfiguration> =
  model<IAdminConfiguration>("AdminConfiguration", adminConfigurationSchema);

export default AdminConfiguration;
