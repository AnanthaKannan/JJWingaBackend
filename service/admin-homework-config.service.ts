import { NotFoundError } from "@errors";
import { Admin, AdminConfiguration } from "@models";

interface AdminHomeworkConfiguration {
  autoAssignHomework: boolean;
}

interface UpdateAdminHomeworkConfigurationParams {
  adminId: string;
  orgId: string;
  configuration: AdminHomeworkConfiguration;
}

const getActiveAdminQuery = (adminId: string, orgId: string) => ({
  _id: adminId,
  orgId,
  isDeleted: { $ne: true },
});

export const getAdminHomeworkConfiguration = async (
  adminId: string,
  orgId: string,
) => {
  const admin = await Admin.exists(getActiveAdminQuery(adminId, orgId));

  if (!admin) {
    throw new NotFoundError("Admin");
  }

  const configuration = await AdminConfiguration.findOne({ adminId })
    .select("autoAssignHomework")
    .lean();

  return {
    autoAssignHomework: configuration?.autoAssignHomework ?? true,
  };
};

export const updateAdminHomeworkConfiguration = async (
  {
    adminId,
    orgId,
    configuration,
  }: UpdateAdminHomeworkConfigurationParams,
) => {
    const admin = await Admin.exists(getActiveAdminQuery(adminId, orgId));

    if (!admin) {
      throw new NotFoundError("Admin");
    }

    const adminConfiguration = await AdminConfiguration.findOneAndUpdate(
      { adminId },
      {
        $set: configuration,
        $setOnInsert: { adminId },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
  )
    .select("autoAssignHomework")
    .lean();

  return {
      autoAssignHomework: adminConfiguration.autoAssignHomework,
  };
};
