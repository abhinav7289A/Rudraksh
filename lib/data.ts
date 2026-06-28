import { prisma } from "./prisma";
import { decodeSubjects } from "./subjects";

export async function getCourses(track?: string) {
  const where = track && track !== "All" ? { track } : undefined;
  return prisma.course.findMany({
    where,
    orderBy: { createdAt: "asc" },
  });
}

export async function getTeachers() {
  const teachers = await prisma.teacher.findMany({
    orderBy: { createdAt: "asc" },
  });
  return teachers.map((t) => ({
    ...t,
    subjects: decodeSubjects(t.subjects),
  }));
}

export async function getLocations() {
  return prisma.location.findMany({
    orderBy: { flagship: "desc" },
  });
}

export async function getCounts() {
  const [courses, teachers, locations, enquiries] = await Promise.all([
    prisma.course.count(),
    prisma.teacher.count(),
    prisma.location.count(),
    prisma.enquiry.count(),
  ]);
  return { courses, teachers, locations, enquiries };
}