import { z } from "zod";

const modeValues = ["Online", "Offline", "Hybrid"] as [string, ...string[]];

// Tracks are no longer a closed enum — admins can add their own.
const trackField = z.string().trim().min(1).max(60);

export const CourseInputSchema = z.object({
  name: z.string().trim().min(2).max(120),
  track: trackField,
  description: z.string().trim().min(5).max(500),
  duration: z.string().trim().min(1).max(40),
  mode: z.enum(modeValues),
  price: z.number().int().min(0),
  rating: z.number().min(0).max(5).optional(),
  seats: z.number().int().min(1).optional(),
  badge: z.string().trim().max(40).nullable().optional(),
});

export const TeacherInputSchema = z.object({
  name: z.string().trim().min(2).max(120),
  title: z.string().trim().min(2).max(120),
  track: trackField,
  subjects: z.array(z.string().trim().min(1)).min(1).max(10),
  experience: z.string().trim().min(1).max(40),
  credential: z.string().trim().min(1).max(200),
  photoUrl: z.string().url().nullable().optional(),
});

export const LocationInputSchema = z.object({
  city: z.string().trim().min(2).max(120),
  address: z.string().trim().min(5).max(300),
  phone: z.string().trim().min(5).max(40),
  hours: z.string().trim().min(2).max(80),
  flagship: z.boolean().optional(),
});

export const CoursePatchSchema = CourseInputSchema.partial();
export const TeacherPatchSchema = TeacherInputSchema.partial();
export const LocationPatchSchema = LocationInputSchema.partial();

export type CourseInput = z.infer<typeof CourseInputSchema>;
export type TeacherInput = z.infer<typeof TeacherInputSchema>;
export type LocationInput = z.infer<typeof LocationInputSchema>;

export const SiteSettingsPatchSchema = z.object({
  brandPrimary: z.string().trim().min(1).max(60),
  brandAccent: z.string().trim().min(1).max(60),
  logoLetter: z.string().trim().min(1).max(3),
  heroPill: z.string().trim().min(1).max(120),
  heroHeadline1: z.string().trim().min(1).max(120),
  heroHeadline2: z.string().trim().min(1).max(120),
  heroDescription: z.string().trim().min(1).max(500),
  stat1Value: z.string().trim().min(1).max(20),
  stat1Label: z.string().trim().min(1).max(40),
  stat2Value: z.string().trim().min(1).max(20),
  stat2Label: z.string().trim().min(1).max(40),
  stat3Value: z.string().trim().min(1).max(20),
  stat3Label: z.string().trim().min(1).max(40),
  stat4Value: z.string().trim().min(1).max(20),
  stat4Label: z.string().trim().min(1).max(40),
  coursesEyebrow: z.string().trim().min(1).max(40),
  coursesTitle: z.string().trim().min(1).max(120),
  coursesDescription: z.string().trim().min(1).max(500),
  facultyEyebrow: z.string().trim().min(1).max(40),
  facultyTitle: z.string().trim().min(1).max(120),
  facultyDescription: z.string().trim().min(1).max(500),
  locationsEyebrow: z.string().trim().min(1).max(40),
  locationsTitle: z.string().trim().min(1).max(120),
  locationsDescription: z.string().trim().min(1).max(500),
  footerDescription: z.string().trim().min(1).max(500),
  contactEmail: z.string().trim().email().max(200),
  contactPhone: z.string().trim().min(5).max(40),
  contactAddress: z.string().trim().min(5).max(200),
});

export type SiteSettingsInput = z.infer<typeof SiteSettingsPatchSchema>;