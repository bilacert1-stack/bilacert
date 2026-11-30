import { z } from "zod";

export const adsServiceIdSchema = z.enum([
  "nrcs-loa",
  "icasa-type-approval",
  "local-representation",
  "laboratory-partnership",
  "class-licences",
  "license-exemptions",
  "radio-dealer",
  "vhf-licensing",
  "other",
]);

export const adsSubmissionSchema = z.object({
  fullName: z.string().trim().min(1, "Enter your full name.").max(255),
  companyName: z.string().trim().min(1, "Enter your company name.").max(255),
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address.")),
  phone: z.string().trim().max(50, "Use 50 characters or fewer."),
  country: z.string().trim().min(1, "Enter your country.").max(100),
  serviceId: adsServiceIdSchema,
  product: z.string().trim().max(2000, "Use 2,000 characters or fewer."),
  reports: z.enum(["Not sure", "Yes", "No"]),
  launchDate: z.union([z.literal(""), z.iso.date()]),
  message: z.string().trim().min(1, "Tell us how we can help.").max(6000),
  consent: z.boolean().refine((value) => value, {
    message: "Please agree to the use of your details to respond to this enquiry.",
  }),
});

export type AdsSubmissionFormType = z.infer<typeof adsSubmissionSchema>;
