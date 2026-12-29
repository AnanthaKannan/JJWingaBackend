// schemas/student.schema.ts
import { z } from "zod";
import { Types } from "mongoose";

const objectIdSchema = z.string().refine((val) => Types.ObjectId.isValid(val), {
  message: "Invalid ObjectId",
});

export const verifyPrefix = z.object({
  prefix: z.string().min(1),
  type: z.enum(["admin", "student"]),
});

export const sendOtp = z.object({
  email: z.email(),
});

const emptyToUndefined = (val: unknown) =>
  val === "" || val === null ? undefined : val;

export const createFeed = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("file"),
    filePath: z.string().trim().min(1, "File path is required"),
    content: z.string().trim().optional(),
  }),
  z.object({
    type: z.literal("content"),
    content: z.string().trim().min(1, "Content is required"),
    filePath: z.preprocess(emptyToUndefined, z.undefined()),
  }),
]);

export const addComment = z.object({
  feedId: objectIdSchema,
  content: z.string().trim().min(1, "Content is required"),
  parentId: objectIdSchema.optional(),
});

export const toggleLike = z.object({
  feedId: objectIdSchema,
});

export const verifyOtp = z.object({
  email: z.email(),
  otp: z.string().min(6).max(6),
});

export const addOrg = z.object({
  name: z.string(),
  studentPrefix: z.string().min(1).max(3),
  teacherPrefix: z.string().min(1).max(3),
  email: z.email(),
  adminName: z.string(),
});

export const addPoints = z.object({
  level: z.number(),
  points: z.number(),
});

export const recalculateStudentScore = z.object({
  studentId: objectIdSchema,
});

export const updateHomeworkSchedule = z
  .object(
    {
      sunday: z.boolean().optional(),
      monday: z.boolean().optional(),
      tuesday: z.boolean().optional(),
      wednesday: z.boolean().optional(),
      thursday: z.boolean().optional(),
      friday: z.boolean().optional(),
      saturday: z.boolean().optional(),
    },
  )
  .strict()
  .refine((schedule) => Object.keys(schedule).length > 0, {
    message: "At least one weekday setting is required",
  });

export const updateAdminHomeworkConfiguration = z
  .object({
    autoAssignHomework: z.boolean(),
  })
  .strict();

export const createGroup = z.object({
  groupName: z.string().trim().min(1, "Group name is required"),
  studentIds: z.array(objectIdSchema).min(1, "At least one user is required"),
});

export const sendGroupMessage = z.object({
  message: z.string().trim().min(1, "Message name is required"),
});

export const updateGroup = z.object({
  groupName: z.string().trim().min(1, "Group name is required").optional(),
  studentIds: z
    .array(objectIdSchema)
    .min(1, "At least one user is required")
    .optional(),
});

export const logoutSchema = z
  .object({
    deviceId: z.string().trim().optional(),
    fcmToken: z.string().trim().optional(),
  })
  .refine((data) => data.deviceId || data.fcmToken, {
    message: "Either deviceId or fcmToken is required",
    path: ["deviceId", "fcmToken"],
  });
