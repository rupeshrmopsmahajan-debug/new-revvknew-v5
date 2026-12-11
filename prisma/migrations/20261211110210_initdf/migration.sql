/*
  Warnings:

  - You are about to drop the `ToolCategory` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the column `categoryId` on the `Tool` table. All the data in the column will be lost.
  - Added the required column `category` to the `Tool` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `Tool` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "ToolCategory_slug_key";

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "ToolCategory";
PRAGMA foreign_keys=on;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Tool" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "data" JSONB NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Tool" ("createdAt", "data", "id", "slug", "updatedAt") SELECT "createdAt", "data", "id", "slug", "updatedAt" FROM "Tool";
DROP TABLE "Tool";
ALTER TABLE "new_Tool" RENAME TO "Tool";
CREATE UNIQUE INDEX "Tool_slug_key" ON "Tool"("slug");
CREATE INDEX "Tool_category_idx" ON "Tool"("category");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
