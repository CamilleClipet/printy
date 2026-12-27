import { afterEach, describe, expect, it } from "vitest";
import { mkdtemp, readFile, rm, writeFile, mkdir } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const scriptPath = fileURLToPath(new URL("./bump-version.mjs", import.meta.url));
const temporaryRoots = [];

async function createAppCopy() {
  const root = await mkdtemp(path.join(os.tmpdir(), "printy-bump-version-"));
  temporaryRoots.push(root);
  await mkdir(path.join(root, "android/app"), { recursive: true });
  await mkdir(path.join(root, "ios/App/App.xcodeproj"), { recursive: true });
  await writeFile(
    path.join(root, "package.json"),
    JSON.stringify({ name: "printy", version: "1.0.0" }, null, 2) + "\n",
  );
  await writeFile(
    path.join(root, "package-lock.json"),
    JSON.stringify({
      name: "printy",
      version: "1.0.0",
      lockfileVersion: 3,
      packages: { "": { name: "printy", version: "1.0.0" } },
    }, null, 2) + "\n",
  );
  await writeFile(
    path.join(root, "android/app/build.gradle"),
    'defaultConfig {\n        versionCode 4\n        versionName "1.0.0"\n    }\n',
  );
  await writeFile(
    path.join(root, "ios/App/App.xcodeproj/project.pbxproj"),
    "CURRENT_PROJECT_VERSION = 7;\nMARKETING_VERSION = 1.0.0;\nCURRENT_PROJECT_VERSION = 6;\nMARKETING_VERSION = 1.0.0;\n",
  );
  return root;
}

async function read(root, file) {
  return readFile(path.join(root, file), "utf8");
}

afterEach(async () => {
  await Promise.all(temporaryRoots.splice(0).map((root) => rm(root, { recursive: true, force: true })));
});

describe("bump-version script", () => {
  it("syncs platform versions and increments both build numbers above the current maximum", async () => {
    const root = await createAppCopy();
    const result = spawnSync(process.execPath, [scriptPath, "--root", root], { encoding: "utf8" });

    expect(result.status).toBe(0);
    expect(result.stdout).toContain("Version: 1.0.0 → 1.0.0");
    expect(result.stdout).toContain("Build number: 7 → 8");
    expect(await read(root, "android/app/build.gradle")).toContain('versionName "1.0.0"');
    expect(await read(root, "android/app/build.gradle")).toContain("versionCode 8");
    const ios = await read(root, "ios/App/App.xcodeproj/project.pbxproj");
    expect(ios.match(/CURRENT_PROJECT_VERSION = 8;/g)).toHaveLength(2);
    expect(ios.match(/MARKETING_VERSION = 1\.0\.0;/g)).toHaveLength(2);
  });

  it("writes an explicit version to package and lock files", async () => {
    const root = await createAppCopy();
    const result = spawnSync(process.execPath, [scriptPath, "1.1.0", "--root", root], { encoding: "utf8" });

    expect(result.status).toBe(0);
    expect(JSON.parse(await read(root, "package.json")).version).toBe("1.1.0");
    const lock = JSON.parse(await read(root, "package-lock.json"));
    expect(lock.version).toBe("1.1.0");
    expect(lock.packages[""].version).toBe("1.1.0");
    expect(await read(root, "android/app/build.gradle")).toContain('versionName "1.1.0"');
    const ios = await read(root, "ios/App/App.xcodeproj/project.pbxproj");
    expect(ios.match(/MARKETING_VERSION = 1\.1\.0;/g)).toHaveLength(2);
  });

  it("fails clearly when an expected native version setting is missing", async () => {
    const root = await createAppCopy();
    await writeFile(path.join(root, "android/app/build.gradle"), "android {}\n");
    const result = spawnSync(process.execPath, [scriptPath, "--root", root], { encoding: "utf8" });

    expect(result.status).toBe(1);
    expect(result.stderr).toContain("Expected exactly one Android versionCode, found 0");
  });
});
