import { test, after } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";
const temporary = mkdtempSync(join(tmpdir(), "hc-demo-"));
for (const name of ["scenarioContent", "mechanisms", "worlds", "demoCatalog"]) {
  const source = readFileSync(
    new URL(`../src/data/${name}.ts`, import.meta.url),
    "utf8",
  );
  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2023,
    },
  }).outputText;
  writeFileSync(
    join(temporary, `${name}.mjs`),
    output.replace(
      /from ["']\.\/(mechanisms|scenarioContent|worlds)["']/g,
      'from "./$1.mjs"',
    ),
  );
}
const { demoCatalog, demoResources, demoCharacter, searchDemoCatalog } =
  await import(pathToFileURL(join(temporary, "demoCatalog.mjs")));
const { mechanisms } = await import(
  pathToFileURL(join(temporary, "mechanisms.mjs"))
);
after(() => rmSync(temporary, { recursive: true, force: true }));

test("all four demo catalogs retain every canonical pattern and resolvable character", () => {
  for (const language of ["he", "en"])
    for (const audience of ["adult", "youth"]) {
      const catalog = demoCatalog(language, audience);
      assert.deepEqual(
        catalog.map((item) => item.id),
        mechanisms.map((item) => item.id),
      );
      for (const item of catalog) {
        assert.ok(demoCharacter(item.archetypeId, language)?.name);
        assert.ok(item.scenarios.length >= 2);
        assert.equal(
          new Set(item.scenarios.map((s) => s.id)).size,
          item.scenarios.length,
        );
        for (const scenario of item.scenarios) {
          assert.ok(
            scenario.title &&
              scenario.meaningOptions.length >= 2 &&
              scenario.actionOptions.length >= 3,
          );
        }
      }
    }
});
test("English display content never falls back to Hebrew", () => {
  for (const audience of ["adult", "youth"])
    for (const item of demoCatalog("en", audience)) {
      assert.doesNotMatch(JSON.stringify(item), /[\u0590-\u05ff]/u);
      assert.doesNotMatch(
        demoCharacter(item.archetypeId, "en").name,
        /[\u0590-\u05ff]/u,
      );
    }
  for (const power of demoResources("en"))
    assert.doesNotMatch(power.name + power.description, /[\u0590-\u05ff]/u);
});
test("adult situations differ from teen situations and Hebrew teen scenarios retain their original content", () => {
  const adult = demoCatalog("en", "adult");
  const teen = demoCatalog("en", "youth");
  adult.forEach((item, i) =>
    assert.notDeepEqual(
      item.scenarios.map((s) => s.title),
      teen[i].scenarios.map((s) => s.title),
    ),
  );
  assert.doesNotMatch(
    JSON.stringify(adult),
    /school|teacher|classroom|graded test/i,
  );
  const he = demoCatalog("he", "youth");
  he.forEach((item, i) =>
    assert.deepEqual(item.scenarios, mechanisms[i].scenarios),
  );
});
test("search supports everyday English and a true empty state", () => {
  const catalog = demoCatalog("en", "adult");
  assert.equal(
    searchDemoCatalog(catalog, "saying no")[0].id,
    "people-pleasing",
  );
  assert.equal(
    searchDemoCatalog(catalog, "putting things off")[0].id,
    "procrastination",
  );
  assert.equal(searchDemoCatalog(catalog, "zzzzzznotfound").length, 0);
});
