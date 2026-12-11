/*
  Warnings:

  - You are about to drop the `PopupInteraction` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the column `image` on the `Popup` table. All the data in the column will be lost.
  - You are about to drop the column `ipAddress` on the `PopupLead` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "PopupInteraction_popupId_action_idx";

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "PopupInteraction";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "PopupEvent" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "popupId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "visitorId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "PopupEvent_popupId_fkey" FOREIGN KEY ("popupId") REFERENCES "Popup" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Popup" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "imageUrl" TEXT,
    "redirectUrl" TEXT,
    "size" TEXT NOT NULL DEFAULT 'SMALL',
    "hasForm" BOOLEAN NOT NULL DEFAULT false,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "startsAt" DATETIME,
    "endsAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Popup" ("createdAt", "description", "hasForm", "id", "isActive", "redirectUrl", "size", "title", "updatedAt") SELECT "createdAt", "description", "hasForm", "id", "isActive", "redirectUrl", "size", "title", "updatedAt" FROM "Popup";
DROP TABLE "Popup";
ALTER TABLE "new_Popup" RENAME TO "Popup";
CREATE INDEX "Popup_isActive_startsAt_endsAt_idx" ON "Popup"("isActive", "startsAt", "endsAt");
CREATE TABLE "new_PopupLead" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "popupId" TEXT NOT NULL,
    "workEmail" TEXT NOT NULL,
    "jobTitle" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "PopupLead_popupId_fkey" FOREIGN KEY ("popupId") REFERENCES "Popup" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_PopupLead" ("createdAt", "id", "jobTitle", "popupId", "workEmail") SELECT "createdAt", "id", "jobTitle", "popupId", "workEmail" FROM "PopupLead";
DROP TABLE "PopupLead";
ALTER TABLE "new_PopupLead" RENAME TO "PopupLead";
CREATE INDEX "PopupLead_createdAt_idx" ON "PopupLead"("createdAt");
CREATE UNIQUE INDEX "PopupLead_popupId_workEmail_key" ON "PopupLead"("popupId", "workEmail");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "PopupEvent_popupId_type_createdAt_idx" ON "PopupEvent"("popupId", "type", "createdAt");
