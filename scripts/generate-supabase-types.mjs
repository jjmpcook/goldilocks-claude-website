import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

const projectId = "hpbsnobtutllumdibfek";
const result = spawnSync(
  "supabase",
  ["gen", "types", "typescript", "--project-id", projectId, "--schema", "public"],
  { encoding: "utf8" },
);

if (result.status !== 0) {
  process.stderr.write(result.stderr || "Supabase type generation failed.\n");
  process.exit(result.status ?? 1);
}

writeFileSync(resolve("src/integrations/supabase/types.ts"), result.stdout);
process.stdout.write("Regenerated src/integrations/supabase/types.ts\n");
