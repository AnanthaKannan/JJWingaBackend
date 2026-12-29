import { Request, Response } from "express";

import {
  getHomeworkSchedule,
  updateHomeworkSchedule,
} from "@service/homework-schedule.service";
import type { IHomeworkSchedule } from "@models/student";
import { ValidationError } from "@errors";
import { Types } from "mongoose";

type StudentParams = { studentId: string };

const getStudentId = (req: Request<StudentParams>) => {
  const { studentId } = req.params;
  if (!Types.ObjectId.isValid(studentId)) {
    throw new ValidationError("Invalid student ID");
  }
  return studentId;
};

export const getHomeworkScheduleController = async (
  req: Request<StudentParams>,
  res: Response,
) => {
  const result = await getHomeworkSchedule(getStudentId(req), req.user.orgId);

  return res.status(200).json({
    success: true,
    result,
  });
};

export const updateHomeworkScheduleController = async (
  req: Request<StudentParams, unknown, Partial<IHomeworkSchedule>>,
  res: Response,
) => {
  const result = await updateHomeworkSchedule(
    getStudentId(req),
    req.user.orgId,
    req.body,
  );

  return res.status(200).json({
    success: true,
    message: "Homework schedule updated successfully",
    result,
  });
};
