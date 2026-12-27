#!/usr/bin/env node

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const defaultRoot = path.resolve(scriptDirectory, "..");

function parseArguments(args) {
  let root = defaultRoot;
  let requestedVersion;

  for (let index = 0; index < args.length; index += 1) {
    if (args[index] === "--root") {
      const rootArgument = args[index + 1];
      if (!rootArgument) {
        throw new Error("--root requires a directory path");
      }
      root = path.resolve(rootArgument);
      index += 1;
    } else if (args[index].startsWith("--")) {
      throw new Error(`Unknown option: ${args[index]}`);
    } else if (requestedVersion === undefined) {
      requestedVersion = args[index];
    } else {
      throw new Error("Usage: node scripts/bump-version.mjs [version] [--root <app-dir>]");
    }
  }

  if (requestedVersion !== undefined && !/^\d+\.\d+\.\d+$/.test(requestedVersion)) {
    throw new Error(`Invalid version "${requestedVersion}"; expected MAJOR.MINOR.PATCH (for example 1.1.0)`);
  }

  return { root, requestedVersion };
}

function replaceExactlyOnce(text, pattern, replacement, description) {
  let count = 0;
  const updated = text.replace(pattern, (...match) => {
    count += 1;
    return replacement(...match);
  });

  if (count !== 1) {
    throw new Error(`Expected exactly one ${description}, found ${count}`);
  }

  return updated;
}

function replaceAllRequired(text, pattern, replacement, description) {
  let count = 0;
  const updated = text.replace(pattern, (...match) => {
    count += 1;
    return replacement(...match);
  });

  if (count === 0) {
    throw new Error(`Could not find ${description}`);
  }

  return { updated, count };
}

async function main() {
  const { root, requestedVersion } = parseArguments(process.argv.slice(2));
  const packagePath = path.join(root, "package.json");
  const lockPath = path.join(root, "package-lock.json");
  const androidPath = path.join(root, "android/app/build.gradle");
  const iosPath = path.join(root, "ios/App/App.xcodeproj/project.pbxproj");

  let packageJson;
  let packageLock;
  let android;
  let ios;
  try {
    [packageJson, packageLock, android, ios] = await Promise.all([
      readFile(packagePath, "utf8"),
      readFile(lockPath, "utf8"),
      readFile(androidPath, "utf8"),
      readFile(iosPath, "utf8"),
    ]);
  } catch (error) {
    throw new Error(`Could not read version files under ${root}: ${error.message}`);
  }

  const packageData = JSON.parse(packageJson);
  const lockData = JSON.parse(packageLock);
  const oldVersion = packageData.version;
  const newVersion = requestedVersion ?? oldVersion;
  if (typeof oldVersion !== "string" || !/^\d+\.\d+\.\d+$/.test(oldVersion)) {
    throw new Error(`Invalid package.json version: ${JSON.stringify(oldVersion)}`);
  }
  if (!lockData.packages?.[""] || typeof lockData.packages[""] !== "object") {
    throw new Error('Could not find package-lock.json packages[""] entry');
  }

  const androidCodeMatches = [...android.matchAll(/\bversionCode\s+(\d+)\b/g)];
  if (androidCodeMatches.length !== 1) {
    throw new Error(`Expected exactly one Android versionCode, found ${androidCodeMatches.length}`);
  }
  const androidCode = Number(androidCodeMatches[0][1]);
  if (!Number.isSafeInteger(androidCode)) {
    throw new Error(`Invalid Android versionCode: ${androidCodeMatches[0][1]}`);
  }

  const iosBuildMatches = [...ios.matchAll(/\bCURRENT_PROJECT_VERSION\s*=\s*(\d+)\s*;/g)];
  if (iosBuildMatches.length === 0) {
    throw new Error("Could not find any iOS CURRENT_PROJECT_VERSION values");
  }
  const iosBuildNumbers = iosBuildMatches.map((match) => Number(match[1]));
  if (iosBuildNumbers.some((number) => !Number.isSafeInteger(number))) {
    throw new Error("Invalid iOS CURRENT_PROJECT_VERSION value");
  }

  const newBuildNumber = Math.max(androidCode, ...iosBuildNumbers) + 1;
  if (!Number.isSafeInteger(newBuildNumber)) {
    throw new Error("The next build number exceeds the safe integer range");
  }

  const nextAndroid = replaceExactlyOnce(
    android,
    /(\bversionCode\s+)\d+(\b)/g,
    (_match, prefix, suffix) => `${prefix}${newBuildNumber}${suffix}`,
    "Android versionCode",
  );
  const androidVersionResult = replaceExactlyOnce(
    nextAndroid,
    /(\bversionName\s+")[^"]*(")/g,
    (_match, prefix, suffix) => `${prefix}${newVersion}${suffix}`,
    "Android versionName",
  );

  const marketingResult = replaceAllRequired(
    ios,
    /(\bMARKETING_VERSION\s*=\s*)[^;]+(;)/g,
    (_match, prefix, suffix) => `${prefix}${newVersion}${suffix}`,
    "iOS MARKETING_VERSION",
  );
  const buildResult = replaceAllRequired(
    marketingResult.updated,
    /(\bCURRENT_PROJECT_VERSION\s*=\s*)\d+(\s*;)/g,
    (_match, prefix, suffix) => `${prefix}${newBuildNumber}${suffix}`,
    "iOS CURRENT_PROJECT_VERSION",
  );

  if (requestedVersion !== undefined) {
    packageData.version = newVersion;
    lockData.version = newVersion;
    lockData.packages[""].version = newVersion;
  }

  await Promise.all([
    writeFile(androidPath, androidVersionResult),
    writeFile(iosPath, buildResult.updated),
    ...(requestedVersion === undefined
      ? []
      : [
          writeFile(packagePath, `${JSON.stringify(packageData, null, 2)}\n`),
          writeFile(lockPath, `${JSON.stringify(lockData, null, 2)}\n`),
        ]),
  ]);

  console.log(`Version: ${oldVersion} → ${newVersion}`);
  console.log(`Build number: ${Math.max(androidCode, ...iosBuildNumbers)} → ${newBuildNumber}`);
  console.log(
    `Updated Android versionCode/versionName and ${buildResult.count} iOS build setting(s) / ${marketingResult.count} marketing version(s).`,
  );
}

main().catch((error) => {
  console.error(`Version bump failed: ${error.message}`);
  process.exitCode = 1;
});
