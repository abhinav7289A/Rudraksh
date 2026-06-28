-- CreateTable
CREATE TABLE "Course" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "track" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "duration" TEXT NOT NULL,
    "mode" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "rating" DOUBLE PRECISION NOT NULL DEFAULT 5.0,
    "seats" INTEGER NOT NULL DEFAULT 30,
    "badge" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Course_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Teacher" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "track" TEXT NOT NULL,
    "subjects" TEXT[],
    "experience" TEXT NOT NULL,
    "credential" TEXT NOT NULL,
    "photoUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Teacher_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Location" (
    "id" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "hours" TEXT NOT NULL,
    "flagship" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Location_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Enquiry" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "track" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "handled" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Enquiry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AdminUser" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,

    CONSTRAINT "AdminUser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SiteSettings" (
    "id" TEXT NOT NULL,
    "brandPrimary" TEXT NOT NULL DEFAULT 'Apex',
    "brandAccent" TEXT NOT NULL DEFAULT 'Academy',
    "logoLetter" TEXT NOT NULL DEFAULT 'A',
    "heroPill" TEXT NOT NULL DEFAULT 'Admissions open · 2026 batches',
    "heroHeadline1" TEXT NOT NULL DEFAULT 'Toppers aren''t born.',
    "heroHeadline2" TEXT NOT NULL DEFAULT 'They''re coached.',
    "heroDescription" TEXT NOT NULL DEFAULT 'From band scores to AIRs — Apex Academy pairs rigorous IELTS, JEE-NEET and UPSC programs with mentors who''ve cleared them.',
    "stat1Value" TEXT NOT NULL DEFAULT '27,000+',
    "stat1Label" TEXT NOT NULL DEFAULT 'Students mentored',
    "stat2Value" TEXT NOT NULL DEFAULT '94%',
    "stat2Label" TEXT NOT NULL DEFAULT 'Selection rate',
    "stat3Value" TEXT NOT NULL DEFAULT '180+',
    "stat3Label" TEXT NOT NULL DEFAULT 'Expert faculty',
    "stat4Value" TEXT NOT NULL DEFAULT '12 yrs',
    "stat4Label" TEXT NOT NULL DEFAULT 'Of results',
    "coursesEyebrow" TEXT NOT NULL DEFAULT 'Programs',
    "coursesTitle" TEXT NOT NULL DEFAULT 'Courses built around exams, not chapters',
    "coursesDescription" TEXT NOT NULL DEFAULT 'Every program is reverse-engineered from the latest exam pattern — with mock tests, doubt-clearing and mentor reviews baked in.',
    "facultyEyebrow" TEXT NOT NULL DEFAULT 'Faculty',
    "facultyTitle" TEXT NOT NULL DEFAULT 'Learn from people who''ve cleared the exam',
    "facultyDescription" TEXT NOT NULL DEFAULT 'Ex-examiners, IIT & AIIMS alumni, and rank-holders who teach the way the exam actually tests you.',
    "locationsEyebrow" TEXT NOT NULL DEFAULT 'Locations',
    "locationsTitle" TEXT NOT NULL DEFAULT 'Three campuses. One standard of excellence.',
    "locationsDescription" TEXT NOT NULL DEFAULT 'Walk into any branch for a counselling session, or join the same classes live online.',
    "footerDescription" TEXT NOT NULL DEFAULT 'From band scores to AIRs — coaching that''s reverse-engineered from how exams actually test.',
    "contactEmail" TEXT NOT NULL DEFAULT 'hello@apexacademy.in',
    "contactPhone" TEXT NOT NULL DEFAULT '+91 98100 11223',
    "contactAddress" TEXT NOT NULL DEFAULT 'Connaught Place, New Delhi',
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SiteSettings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AdminUser_email_key" ON "AdminUser"("email");
