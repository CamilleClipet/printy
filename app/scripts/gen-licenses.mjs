// Generates public/licenses.html from every production dependency in the app.
// Run with: node scripts/gen-licenses.mjs (from app/).
import { execSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const packagePaths = execSync('npm ls --omit=dev --all --parseable', { encoding: 'utf8' })
  .split('\n')
  .filter(Boolean)
  .slice(1); // npm's first path is the app itself

const escapeHtml = (value) => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

const seen = new Set();
const entries = [];
for (const directory of packagePaths) {
  const packageJson = JSON.parse(readFileSync(join(directory, 'package.json'), 'utf8'));
  const id = `${packageJson.name}@${packageJson.version}`;
  if (seen.has(id)) continue;
  seen.add(id);

  const licenseFile = existsSync(directory)
    ? readdirSync(directory).find((file) => /^(licen[cs]e|copying)(\.|$)/i.test(file))
    : undefined;
  const licenseText = licenseFile
    ? readFileSync(join(directory, licenseFile), 'utf8').trim()
    : `License: ${packageJson.license ?? 'see package'}`;
  entries.push({ id, license: packageJson.license ?? '', text: licenseText });
}

entries.sort((a, b) => a.id.localeCompare(b.id));

// Bundled data that isn't an npm package: the printer catalog derived from TiMini-Print.
const timiniCommit = readFileSync('src/printer/catalog/timini.generated.ts', 'utf8').match(/TIMINI_COMMIT = "([0-9a-f]+)"/)?.[1] ?? 'unknown';
entries.push({
  id: `TiMini-Print printer catalog (github.com/Dejniel/TiMini-Print @ ${timiniCommit.slice(0, 12)})`,
  license: 'Apache-2.0',
  text: `TiMini-Print\nCopyright 2026 Daniel Banecki\n\nLicensed under the Apache License, Version 2.0. See LICENSE for the full terms.\n\nPrinty's printer catalog was converted to TypeScript and filtered from this project's data.\n\n${readFileSync('src/printer/catalog/LICENSE.TiMini-Print', 'utf8').trim()}`,
});
const packageSections = entries.map(({ id, license, text }) =>
  `<h2>${escapeHtml(id)} <small>${escapeHtml(license)}</small></h2>\n<pre>${escapeHtml(text)}</pre>`
).join('\n');

writeFileSync('public/licenses.html', `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Printy — Open-source licences</title>
  <link rel="stylesheet" href="legal.css">
</head>
<body>
  <main>
    <p class="eyebrow">Printy: Thermal Printer</p>
    <h1>Open-source licences</h1>
    <p>Printy is built with the following production packages. Thank you to their authors.</p>
${packageSections}
  </main>
</body>
</html>
`);

console.log(`licenses.html: ${entries.length} entries`);
