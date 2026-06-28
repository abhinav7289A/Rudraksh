import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const courses = [
  {
    name: "IELTS Band 8+ Intensive",
    track: "IELTS",
    description:
      "Listening, reading, writing & speaking with weekly mock bands and one-to-one speaking labs.",
    duration: "8 weeks",
    mode: "Hybrid",
    seats: 24,
    rating: 4.9,
    price: 24000,
    badge: "Most popular",
  },
  {
    name: "IELTS Weekend Booster",
    track: "IELTS",
    description:
      "Fast-track band improvement for working professionals. Saturday & Sunday only.",
    duration: "4 weeks",
    mode: "Online",
    seats: 40,
    rating: 4.7,
    price: 14000,
    badge: null,
  },
  {
    name: "JEE Advanced Crash Course",
    track: "JEE / NEET",
    description:
      "Physics, Chemistry & Maths problem-solving with daily DPPs and full-syllabus tests.",
    duration: "6 months",
    mode: "Offline",
    seats: 60,
    rating: 4.8,
    price: 78000,
    badge: null,
  },
  {
    name: "NEET Biology Mastery",
    track: "JEE / NEET",
    description:
      "NCERT-line botany & zoology with AIIMS-pattern question banks and revision sprints.",
    duration: "1 year",
    mode: "Hybrid",
    seats: 80,
    rating: 4.9,
    price: 96000,
    badge: "Top rated",
  },
  {
    name: "UPSC GS Foundation",
    track: "UPSC",
    description:
      "Prelims + Mains general studies with answer-writing practice and current-affairs decks.",
    duration: "12 months",
    mode: "Offline",
    seats: 45,
    rating: 4.8,
    price: 120000,
    badge: null,
  },
  {
    name: "UPSC Optional: Sociology",
    track: "UPSC",
    description:
      "Paper I & II coverage, thinker-wise notes and weekly test-series with model answers.",
    duration: "5 months",
    mode: "Online",
    seats: 35,
    rating: 4.6,
    price: 42000,
    badge: null,
  },
];

const teachers = [
  {
    name: "Dr. Ananya Rao",
    title: "Lead IELTS Trainer",
    track: "IELTS",
    subjects: ["Writing", "Speaking"],
    experience: "12 yrs",
    credential: "Ex-British Council examiner",
  },
  {
    name: "Rohan Mehta",
    title: "Senior Physics Faculty",
    track: "JEE / NEET",
    subjects: ["Physics", "JEE Adv."],
    experience: "15 yrs",
    credential: "IIT Bombay alumnus",
  },
  {
    name: "Dr. Kavita Nair",
    title: "NEET Biology Head",
    track: "JEE / NEET",
    subjects: ["Botany", "Zoology"],
    experience: "18 yrs",
    credential: "AIIMS faculty mentor",
  },
  {
    name: "Vikram Singh",
    title: "UPSC GS Mentor",
    track: "UPSC",
    subjects: ["Polity", "History"],
    experience: "10 yrs",
    credential: "AIR 42, CSE",
  },
  {
    name: "Priya Sharma",
    title: "IELTS Speaking Coach",
    track: "IELTS",
    subjects: ["Speaking", "Fluency"],
    experience: "8 yrs",
    credential: "CELTA certified",
  },
  {
    name: "Arjun Desai",
    title: "Chemistry Faculty",
    track: "JEE / NEET",
    subjects: ["Organic", "Physical"],
    experience: "11 yrs",
    credential: "IIT Delhi alumnus",
  },
];

const locations = [
  {
    city: "Delhi — Connaught Place",
    address: "3rd Floor, Regal Building, Connaught Place, New Delhi 110001",
    phone: "+91 98100 11223",
    hours: "Mon–Sat, 8am–9pm",
    flagship: true,
  },
  {
    city: "Mumbai — Andheri",
    address: "B-Wing, Lotus Corporate Park, Andheri East, Mumbai 400093",
    phone: "+91 98200 44556",
    hours: "Mon–Sat, 8am–9pm",
    flagship: false,
  },
  {
    city: "Bengaluru — Indiranagar",
    address: "100 Ft Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038",
    phone: "+91 98450 77889",
    hours: "Mon–Sat, 9am–8pm",
    flagship: false,
  },
];

async function main() {
  console.log("🌱 Seeding database...");

  // Wipe data that is fully reseeded each run
  await prisma.enquiry.deleteMany();
  await prisma.course.deleteMany();
  await prisma.teacher.deleteMany();
  await prisma.location.deleteMany();
  await prisma.adminUser.deleteMany();

  // SiteSettings: upsert only — never wipe admin customizations on reseed
  await prisma.siteSettings.upsert({
    where: { id: "singleton" },
    update: {},
    create: { id: "singleton" },
  });
  console.log("  ✓ site settings (singleton)");

  // Courses
  for (const c of courses) {
    await prisma.course.create({ data: c });
  }
  console.log(`  ✓ ${courses.length} courses`);

  // Teachers (JSON-encode subjects for SQLite)
  for (const t of teachers) {
    await prisma.teacher.create({
      data: { ...t, subjects: JSON.stringify(t.subjects) },
    });
  }
  console.log(`  ✓ ${teachers.length} teachers`);

  // Locations
  for (const l of locations) {
    await prisma.location.create({ data: l });
  }
  console.log(`  ✓ ${locations.length} locations`);

  // Admin user
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    throw new Error(
      "ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env to seed the admin user"
    );
  }
  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.adminUser.create({
    data: { email, passwordHash },
  });
  console.log(`  ✓ admin user (${email})`);

  console.log("✅ Seed complete.");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });