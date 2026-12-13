import { test, after } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";
const temporary = mkdtempSync(join(tmpdir(), "hc-demo-"));
for (const name of ["scenarioContent", "mechanisms", "worlds", "demoChoices", "demoCatalog"]) {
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
      /from ["']\.\/(mechanisms|scenarioContent|worlds|demoChoices)["']/g,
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
        assert.equal(item.scenarios.length, 4, `${language}/${audience}/${item.id}: events`);
        assert.equal(
          new Set(item.scenarios.map((s) => s.id)).size,
          item.scenarios.length,
        );
        for (const scenario of item.scenarios) {
          const context = `${language}/${audience}/${scenario.id}`;
          assert.ok(scenario.title && scenario.meaningQuestion && scenario.actionQuestion, context);
          // The UI adds the fourth, unresolved meaning; actions include observation and postponement.
          assert.equal(scenario.meaningOptions.length, 3, `${context}: meanings`);
          assert.equal(new Set(scenario.meaningOptions).size, 3, `${context}: distinct meanings`);
          assert.equal(scenario.actionOptions.length, 5, `${context}: actions`);
          assert.equal(new Set(scenario.actionOptions).size, 5, `${context}: distinct actions`);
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
  he.forEach((item, i) => {
    item.scenarios.forEach((scenario, j) => {
      const original = mechanisms[i].scenarios[j];
      assert.equal(scenario.id, original.id);
      assert.equal(scenario.title, original.title);
      assert.equal(scenario.meaningQuestion, original.meaningQuestion);
      assert.equal(scenario.actionQuestion, original.actionQuestion);
      assert.deepEqual(scenario.meaningOptions.slice(0, 2), original.meaningOptions);
      assert.deepEqual(scenario.actionOptions, original.actionOptions);
    });
  });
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
