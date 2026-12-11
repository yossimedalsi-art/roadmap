import { test } from "node:test";
import assert from "node:assert/strict";
import { buildDemoSummaryDocument } from "../src/lib/demoSummary.ts";

const summary = {
  language: "en",
  audience: "Adults",
  pattern: "People-pleasing",
  event: "A colleague asked me to stay late",
  meaning: "If I say no, they may reject me",
  action: "Offer a time that works for me",
  motive: "Something that matters to Ori",
  resource: "Supportive connection",
};
test("the summary diagram preserves the event, meaning and response without inventing missing feelings", () => {
  const html = buildDemoSummaryDocument(summary);
  for (const field of [
    "pattern",
    "event",
    "meaning",
    "action",
    "motive",
    "resource",
  ])
    assert.ok(html.includes(summary[field]));
  assert.match(html, /An option for a response/);
  assert.match(html, /not a personal assessment/);
  assert.equal((html.match(/<li>/g) || []).length, 3);
  assert.doesNotMatch(html, /[—–]/);
});
test("custom answers are printed as text, never executable HTML or external requests", () => {
  const html = buildDemoSummaryDocument({
    ...summary,
    meaning: '<img src="https://example.test/leak" onerror="alert(1)">',
  });
  assert.doesNotMatch(html, /<img|<script|onerror="/);
  assert.match(html, /&lt;img/);
});
test("Hebrew summary keeps right-to-left layout and leaves unanswered meaning open", () => {
  const html = buildDemoSummaryDocument({
    ...summary,
    language: "he",
    meaning: "",
    event: "עמית ביקש שאשאר בעבודה",
  });
  assert.match(html, /lang="he" dir="rtl"/);
  assert.match(html, /עמית ביקש שאשאר בעבודה/);
  assert.match(html, /לא נבחר/);
  assert.doesNotMatch(html, /[—–]/);
});
