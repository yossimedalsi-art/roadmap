export type DemoSummary = {
  language: "he" | "en";
  audience: string;
  pattern: string;
  event: string;
  meaning: string;
  action: string;
  motive: string;
  resource: string;
};

const copy = {
  he: {
    title: "מצפן הלב | סיכום הסיפור שלי",
    intro:
      "הבחירות שבדקתי בסיפור הדמיוני של אורי. זו מפת התנסות, לא אבחון אישי.",
    pattern: "הדפוס שנבדק",
    diagram: "מפת האירוע, המשמעות והאפשרות לתגובה",
    steps: ["האירוע", "משמעות אפשרית", "אפשרות לתגובה"],
    motive: "מקור הבחירה האפשרי",
    resource: "כוח לתמיכה",
    empty: "לא נבחר",
    closing: "אפשר לחזור לסיפור ולשאול: מה חשוב לי כאן, ומה עוד אפשרי?",
    footer: "מצפן הלב | יוסי מדלסי | www.heartcompass.co.il",
  },
  en: {
    title: "HeartCompass | My story takeaway",
    intro:
      "The choices I explored in Ori's fictional story. This is an exploration map, not a personal assessment.",
    pattern: "Pattern explored",
    diagram: "Event, possible meaning and response",
    steps: ["The event", "A possible meaning", "An option for a response"],
    motive: "A possible motive",
    resource: "A source of support",
    empty: "Not chosen",
    closing:
      "Return to the story and ask: what matters to me here, and what else is possible?",
    footer: "HeartCompass | Yossi Medalsi | www.heartcompass.co.il/en",
  },
};

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character]!,
  );
}

// A separate document avoids the app theme and keeps Hebrew in its native browser layout.
export function buildDemoSummaryDocument(summary: DemoSummary) {
  const c = copy[summary.language];
  const value = (text: string) => escapeHtml(text.trim() || c.empty);
  const steps = [summary.event, summary.meaning, summary.action]
    .map(
      (text, index) =>
        `<li><div class="number">${index + 1}</div><div><h3>${c.steps[index]}</h3><p dir="auto">${value(text)}</p></div></li>`,
    )
    .join("");
  return `<!doctype html><html lang="${summary.language}" dir="${summary.language === "he" ? "rtl" : "ltr"}"><head><meta charset="utf-8"><meta name="viewport" content="width=760"><title>${c.title}</title>
  <style>
    *{box-sizing:border-box}html,body{margin:0;background:#fff;color:#142b34;font-family:Arial,sans-serif;font-size:17px;line-height:1.5}
    main{width:760px;padding:38px 42px;background:#fff}header{border-bottom:3px solid #c9a45f;padding-bottom:20px;margin-bottom:22px}
    h1{font-size:28px;line-height:1.25;margin:0 0 12px}h2{font-size:20px;margin:22px 0 14px}h3{font-size:16px;margin:0 0 5px;color:#35645d}p{margin:0;overflow-wrap:anywhere;white-space:pre-wrap}
    .intro{font-size:16px;color:#43545b}.audience{font-size:14px;margin-bottom:9px;color:#35645d}.pattern{padding:14px 18px;border-radius:10px;background:#f4efdf}
    ol{list-style:none;margin:0;padding:0}li{position:relative;display:flex;align-items:flex-start;gap:14px;padding:15px 18px;border:1px solid #d0dbd6;border-radius:10px;background:#f6f9f7}li:not(:last-child){margin-bottom:32px}li:not(:last-child)::after{content:"↓";position:absolute;bottom:-30px;left:48%;font-size:24px;color:#987738}
    .number{flex-shrink:0;color:#24574d;padding:0 3px;font-weight:bold;text-align:center;font-size:18px;line-height:1.5}.arrow{text-align:center;font-size:24px;line-height:30px;color:#987738}
    dl{display:flex;gap:20px;margin:22px 0}dl>div{flex:1;background:#f5f5f1;border-radius:8px;padding:14px}dt{font-size:14px;font-weight:bold;color:#35645d;margin-bottom:5px}dd{margin:0}
    .closing{font-size:16px;border-top:1px solid #ddd6c1;padding-top:18px}footer{font-size:13px;margin-top:22px;color:#58656b}
  </style></head><body><main><header><p class="audience">${value(summary.audience)}</p><h1>${c.title}</h1><p class="intro">${c.intro}</p></header>
  <div class="pattern"><strong>${c.pattern}:</strong> <span dir="auto">${value(summary.pattern)}</span></div>
  <h2>${c.diagram}</h2><ol>${steps}</ol>
  <dl><div><dt>${c.motive}</dt><dd dir="auto">${value(summary.motive)}</dd></div><div><dt>${c.resource}</dt><dd dir="auto">${value(summary.resource)}</dd></div></dl>
  <p class="closing">${c.closing}</p><footer>${c.footer}</footer></main></body></html>`;
}

export async function downloadDemoSummary(summary: DemoSummary) {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import("html2canvas"),
    import("jspdf"),
  ]);
  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.title = "PDF export";
  frame.style.cssText =
    "position:fixed;left:-10000px;top:0;width:800px;height:1200px;border:0;pointer-events:none";
  try {
    const loaded = new Promise<void>((resolve) => {
      frame.onload = () => resolve();
    });
    frame.srcdoc = buildDemoSummaryDocument(summary);
    document.body.appendChild(frame);
    await loaded;
    const exportDocument = frame.contentDocument;
    const main = exportDocument?.querySelector("main");
    if (!exportDocument || !main)
      throw new Error("Export document unavailable");
    await exportDocument.fonts.ready;
    const canvas = await html2canvas(main, {
      scale: 2,
      backgroundColor: "#ffffff",
      logging: false,
    });
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });
    const scale = Math.min(186 / canvas.width, 273 / canvas.height);
    const width = canvas.width * scale;
    const height = canvas.height * scale;
    pdf.setProperties({
      title: copy[summary.language].title,
      author: "HeartCompass",
    });
    pdf.addImage(
      canvas.toDataURL("image/png"),
      "PNG",
      (210 - width) / 2,
      12,
      width,
      height,
    );
    pdf.save(`heartcompass-story-summary-${summary.language}.pdf`);
  } finally {
    frame.remove();
  }
}
