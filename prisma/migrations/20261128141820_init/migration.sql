-- CreateEnum
CREATE TYPE "Tone" AS ENUM ('paper', 'ink', 'accent');

-- CreateEnum
CREATE TYPE "Icon" AS ENUM ('model', 'trend', 'institution', 'chart', 'exchange', 'search');

-- CreateEnum
CREATE TYPE "EmployerTone" AS ENUM ('ink', 'mist');

-- CreateEnum
CREATE TYPE "TimelineColor" AS ENUM ('sage', 'sageLight', 'paper', 'white');

-- CreateEnum
CREATE TYPE "ArticleKind" AS ENUM ('research', 'blog');

-- CreateTable
CREATE TABLE "Site" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "fullName" TEXT NOT NULL,
    "shortName" TEXT NOT NULL,
    "initials" TEXT NOT NULL,
    "wordmark" TEXT NOT NULL,
    "roleLine" TEXT NOT NULL,
    "locationLine" TEXT NOT NULL,
    "email" TEXT,
    "linkedinUrl" TEXT NOT NULL,
    "portraitUrl" TEXT,
    "seoTitle" TEXT NOT NULL,
    "seoDescription" TEXT NOT NULL,
    "footerTagline" TEXT NOT NULL,
    "heroEyebrow" TEXT NOT NULL,
    "heroLine1" TEXT NOT NULL,
    "heroLine2" TEXT NOT NULL,
    "heroHighlight" TEXT NOT NULL,
    "heroIntro" TEXT NOT NULL,
    "heroButton" TEXT NOT NULL,
    "experienceYears" INTEGER NOT NULL,
    "experienceRange" TEXT NOT NULL,
    "experienceCaption" TEXT NOT NULL,
    "aboutBody" TEXT NOT NULL,
    "careerStart" TEXT NOT NULL,
    "careerEnd" TEXT NOT NULL,
    "careerSummary" TEXT NOT NULL,
    "quoteText" TEXT NOT NULL,
    "quoteAuthor" TEXT NOT NULL,
    "contactLead" TEXT NOT NULL,
    "contactHighlight" TEXT NOT NULL,

    CONSTRAINT "Site_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SectionHeading" (
    "key" TEXT NOT NULL,
    "index" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "caption" TEXT,

    CONSTRAINT "SectionHeading_pkey" PRIMARY KEY ("key")
);

-- CreateTable
CREATE TABLE "HeroStat" (
    "id" SERIAL NOT NULL,
    "order" INTEGER NOT NULL,
    "label" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "caption" TEXT NOT NULL,

    CONSTRAINT "HeroStat_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Skill" (
    "id" SERIAL NOT NULL,
    "order" INTEGER NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Skill_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AboutFact" (
    "id" SERIAL NOT NULL,
    "order" INTEGER NOT NULL,
    "label" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "tone" "Tone" NOT NULL,

    CONSTRAINT "AboutFact_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Expertise" (
    "id" SERIAL NOT NULL,
    "order" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "icon" "Icon" NOT NULL,
    "tone" "Tone" NOT NULL,

    CONSTRAINT "Expertise_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TimelineSegment" (
    "id" SERIAL NOT NULL,
    "order" INTEGER NOT NULL,
    "label" TEXT NOT NULL,
    "months" INTEGER NOT NULL,
    "color" "TimelineColor" NOT NULL,

    CONSTRAINT "TimelineSegment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Employer" (
    "id" SERIAL NOT NULL,
    "order" INTEGER NOT NULL,
    "short" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "meta" TEXT NOT NULL,
    "duration" TEXT NOT NULL,
    "months" INTEGER NOT NULL,
    "tone" "EmployerTone" NOT NULL,
    "skills" TEXT NOT NULL,

    CONSTRAINT "Employer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Role" (
    "id" SERIAL NOT NULL,
    "employerId" INTEGER NOT NULL,
    "order" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "period" TEXT NOT NULL,
    "current" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Role_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Degree" (
    "id" SERIAL NOT NULL,
    "order" INTEGER NOT NULL,
    "period" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "school" TEXT NOT NULL,
    "focus" TEXT,
    "inProgress" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Degree_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ContactFact" (
    "id" SERIAL NOT NULL,
    "order" INTEGER NOT NULL,
    "label" TEXT NOT NULL,
    "value" TEXT NOT NULL,

    CONSTRAINT "ContactFact_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Article" (
    "id" TEXT NOT NULL,
    "kind" "ArticleKind" NOT NULL,
    "slug" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "meta" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "excerpt" TEXT NOT NULL,
    "details" JSONB NOT NULL,
    "tags" TEXT[],
    "body" JSONB NOT NULL,

    CONSTRAINT "Article_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Article_kind_slug_key" ON "Article"("kind", "slug");

-- AddForeignKey
ALTER TABLE "Role" ADD CONSTRAINT "Role_employerId_fkey" FOREIGN KEY ("employerId") REFERENCES "Employer"("id") ON DELETE CASCADE ON UPDATE CASCADE;
