// Copies the resume PDF into public/ before each build (portable replacement for `cp`).
import { copyFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
mkdirSync(join(root, "public"), { recursive: true });
copyFileSync(
  join(root, "resume", "Surya-Shreevathsa-Resume.pdf"),
  join(root, "public", "Surya-Shreevathsa-Resume.pdf"),
);
