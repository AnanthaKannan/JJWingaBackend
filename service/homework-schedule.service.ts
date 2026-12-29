import { NotFoundError } from "@errors";
import { Student } from "@models";
import { IHomeworkSchedule } from "@models/student";

export const DEFAULT_HOMEWORK_SCHEDULE: IHomeworkSchedule = {
  sunday: false,
  monday: false,
  tuesday: false,
  wednesday: false,
  thursday: false,
  friday: false,
  saturday: false,
};

const getActiveStudentQuery = (studentId: string, orgId: string) => ({
  _id: studentId,
  orgId,
  isDeleted: { $ne: true },
});

export const getHomeworkSchedule = async (
  studentId: string,
  orgId: string,
) => {
  const student = await Student.findOne(
    getActiveStudentQuery(studentId, orgId),
  )
    .select("_id homeworkSchedule")
    .lean();

  if (!student) {
    throw new NotFoundError("Student");
  }

  return {
    studentId: student._id,
    schedule: student.homeworkSchedule ?? DEFAULT_HOMEWORK_SCHEDULE,
  };
};

export const updateHomeworkSchedule = async (
  studentId: string,
  orgId: string,
  scheduleUpdates: Partial<IHomeworkSchedule>,
) => {
  const activeStudentQuery = getActiveStudentQuery(studentId, orgId);
  const completeSchedule = { ...DEFAULT_HOMEWORK_SCHEDULE, ...scheduleUpdates };
  const newlyConfiguredStudent = await Student.findOneAndUpdate(
    {
      ...activeStudentQuery,
      homeworkSchedule: { $exists: false },
    },
    { $set: { homeworkSchedule: completeSchedule } },
    { new: true, runValidators: true },
  )
    .select("_id homeworkSchedule")
    .lean();

  if (newlyConfiguredStudent) {
    return {
      studentId: newlyConfiguredStudent._id,
      schedule: newlyConfiguredStudent.homeworkSchedule,
    };
  }

  const updateFields = Object.fromEntries(
    Object.entries(scheduleUpdates).map(([day, enabled]) => [
      `homeworkSchedule.${day}`,
      enabled,
    ]),
  );

  const student = await Student.findOneAndUpdate(
    {
      ...activeStudentQuery,
      homeworkSchedule: { $exists: true },
    },
    { $set: updateFields },
    { new: true, runValidators: true },
  )
    .select("_id homeworkSchedule")
    .lean();

  if (!student) {
    const studentExists = await Student.exists(activeStudentQuery);
    if (!studentExists) {
      throw new NotFoundError("Student");
    }

    throw new NotFoundError("Student");
  }

  return {
    studentId: student._id,
    schedule: student.homeworkSchedule,
  };
};
