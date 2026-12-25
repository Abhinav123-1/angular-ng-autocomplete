import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Angular 22's declaration emitter writes component input maps using the newer
 * `{ "alias": "...", "required": ... }` shape. Angular 15's
 * `ɵɵComponentDeclaration` type expects a plain `string` input map, so the
 * generated declaration must be normalised to stay usable by Angular 15+.
 */
const typesDirectory = join(process.cwd(), 'dist/autocomplete-lib/types');

if (!existsSync(typesDirectory)) {
  console.error(`Could not find generated declarations at ${typesDirectory}`);
  process.exit(1);
}

const declarationFiles = readdirSync(typesDirectory).filter(
  (entry) => entry.endsWith('.d.ts') && !entry.endsWith('.d.ts.map')
);

if (declarationFiles.length === 0) {
  console.error(`Could not find any .d.ts declaration files in ${typesDirectory}`);
  process.exit(1);
}

for (const declarationFile of declarationFiles) {
  const declarationPath = join(typesDirectory, declarationFile);
  const original = readFileSync(declarationPath, 'utf8');
  const compatible = original.replace(
    /"([A-Za-z_][A-Za-z0-9_]*)": \{\s*"alias": "([^"]+)";?\s*"required": (?:true|false);?\s*\};?/g,
    (_match, key, alias) => `"${key}": "${alias}";`
  );

  if (/"required":/.test(compatible)) {
    console.warn(
      `Warning: ${declarationFile} still contains Angular 16+ input metadata. ` +
        'Check scripts/patch-angular15-types.mjs against the generated declarations.'
    );
  }

  writeFileSync(declarationPath, compatible);
}

console.log('Normalized generated declarations for Angular 15 compatibility.');
