import { Request, Response } from "express";

import {
  getAdminHomeworkConfiguration,
  updateAdminHomeworkConfiguration,
} from "@service/admin-homework-config.service";

export const getAdminHomeworkConfigurationController = async (
  req: Request,
  res: Response,
) => {
  const result = await getAdminHomeworkConfiguration(
    req.user.id,
    req.user.orgId,
  );

  return res.status(200).json({
    success: true,
    result,
  });
};

export const updateAdminHomeworkConfigurationController = async (
  req: Request<unknown, unknown, { autoAssignHomework: boolean }>,
  res: Response,
) => {
  const result = await updateAdminHomeworkConfiguration(
    {
      adminId: req.user.id,
      orgId: req.user.orgId,
      configuration: req.body,
    },
  );

  return res.status(200).json({
    success: true,
    message: "Homework configuration updated successfully",
    result,
  });
};
