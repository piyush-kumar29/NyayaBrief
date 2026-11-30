import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid judicial chamber email."),
  password: z
    .string()
    .min(4, "Password must be at least 4 characters.")
    .max(100, "Password is too long."),
});

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(80, "Name cannot exceed 80 characters."),
  email: z.string().trim().email("Enter a valid email address."),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters.")
    .max(100, "Password cannot exceed 100 characters."),
  role: z.enum(["Lawyer", "Court Official", "Admin"], {
    message: "Select a valid chamber role.",
  }),
  courtBench: z.string().trim().max(120).optional().or(z.literal("")),
});

export const uploadJudgmentSchema = z
  .object({
    mode: z.enum(["file", "paste"]),
    hasFile: z.boolean().optional(),
    pastedText: z.string().optional(),
    caseNumber: z.string().trim().max(80).optional().or(z.literal("")),
    title: z.string().trim().max(160).optional().or(z.literal("")),
    courtName: z.string().trim().max(140).optional().or(z.literal("")),
    division: z.enum(["Commercial", "Criminal", "Civil", "Family", "MACT"]),
  })
  .superRefine((data, ctx) => {
    if (data.mode === "file" && !data.hasFile) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["file"],
        message: "Select a certified PDF or TXT judgment file to upload.",
      });
    }
    if (data.mode === "paste") {
      const len = (data.pastedText || "").trim().length;
      if (len < 40) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["pastedText"],
          message: "Paste at least 40 characters of judgment text to summarize.",
        });
      }
    }
  });

export const scheduleHearingSchema = z.object({
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Select a valid hearing date (YYYY-MM-DD)."),
  time: z
    .string()
    .regex(/^\d{2}:\d{2}$/, "Enter a valid IST hearing time (HH:MM)."),
  stage: z.enum([
    "Arguments",
    "Evidence",
    "Orders",
    "Framing of Issues",
    "Compliance",
  ]),
  courtRoom: z
    .string()
    .trim()
    .min(2, "Court room / hall is required.")
    .max(80, "Court room description is too long."),
  purpose: z
    .string()
    .trim()
    .min(5, "Cause-list purpose note must be at least 5 characters.")
    .max(240, "Purpose note cannot exceed 240 characters."),
});

/**
 * @param {import("zod").ZodError} zodError
 * @returns {Record<string, string | undefined>}
 */
export function extractFieldErrors(zodError) {
  /** @type {Record<string, string | undefined>} */
  const fieldErrors = {};
  for (const issue of zodError.issues) {
    const key = String(issue.path[0] || "form");
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}
