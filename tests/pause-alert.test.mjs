import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const compiled = ts.transpileModule(
  readFileSync(
    new URL("../src/components/CoachPauseAlert.tsx", import.meta.url),
    "utf8",
  ),
  {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React },
  },
).outputText;
const exported = {};
new Function("exports", "React", compiled)(exported, { createElement });
const render = (sessions) =>
  renderToStaticMarkup(
    createElement(exported.default, {
      sessions,
      trainees: [],
      onOpen() {},
    }),
  );

test("an active paused meeting alerts the coach; completed legacy pauses and resumed meetings do not", () => {
  const session = { id: "fictional", status: "active", participantPause: true };
  assert.match(render([session]), /role="alert"/);
  assert.equal(render([{ ...session, status: "completed" }]), "");
  assert.equal(render([{ ...session, participantPause: false }]), "");
  assert.equal(render([]), "");
  assert.equal(
    (
      render([session, { ...session, id: "old", status: "completed" }]).match(
        /כרגע בעצירה/g,
      ) || []
    ).length,
    1,
  );
});
