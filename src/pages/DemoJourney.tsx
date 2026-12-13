import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import HeartCompassLogo from "../components/HeartCompassLogo";
import ParticipantDialog from "../components/ParticipantDialog";
import {
  demoCatalog,
  demoResources,
  demoCharacter,
  searchDemoCatalog,
  type DemoLanguage,
  type DemoAudience,
} from "../data/demoCatalog";

const text = {
  he: {
    brand: "מצפן הלב",
    home: "חזרה למצפן הלב",
    pause: "רגע לעצמי",
    badge: "היכרות דרך סיפור",
    welcome: "מסע אל מצפן הלב",
    intro:
      "לפעמים התגובה מגיעה לפני שהספקנו לבחור. דרך סיפור דמיוני על אורי נפגוש מחסום אפשרי, נבדוק את המשמעות של רגע אחד ונפתח מקום לבחירה. זו היכרות קצרה עם המשחק המונחה.",
    audience: "למי להתאים את הסיפור?",
    adult: "מבוגרים",
    youth: "נוער",
    adultDetail: "מצבים בעבודה, בקשרים ובחיי היום־יום",
    youthDetail: "מצבים בלימודים, עם חברים ובבית",
    change: "בחירת קהל מחדש",
    steps: [
      "כוח להתחלה",
      "מחסום בסיפור",
      "אירוע",
      "משמעות",
      "אפשרות",
      "מה לקחתי",
    ],
    titles: [
      "מה יכול לתמוך בדרך?",
      "איזה מחסום נבדוק בסיפור של אורי?",
      "מה קרה לאורי, לפני הפרשנות?",
      "איזו משמעות יכולה להיות לרגע הזה?",
      "מה עוד אפשרי כאן?",
      "מה לקחתי מההיכרות?",
    ],
    intros: [
      "נתחיל בכוח שיוכל לתמוך באורי. הדמות שנבחר בהמשך תייצג מחסום בדרך שלו ותישאר נפרדת ממנו. מסע העומק מתקיים בליווי אישי.",
      "הדמות מייצגת דרך אפשרית להגן או להימנע. היא אינה האדם שבסיפור, וההצעה אינה אבחון. נבדוק מה היא עשויה לעשות באירוע.",
      "נבחר אירוע אחד בסיפור של אורי. אותה סיטואציה יכולה לעורר משמעויות ודפוסים שונים.",
      "נכנסים לרגע לנקודת המבט של אורי: מה הוא עשוי להבין מהאירוע? הדפוס הוא כיוון לבדיקה. אפשר לתת לאותו אירוע משמעות אחרת.",
      "מה היית מציע לאורי לנסות? אפשר גם לבחור להתבונן בלבד. השומר יכול להישאר נוכח בלי להחליט לבדו.",
      "זה מה שבחרת לבדוק בסיפור. ההיכרות אינה קובעת מה נכון עבורך ואינה מוכיחה שדפוס השתנה.",
    ],
    next: "נמשיך",
    skip: "נמשיך בלי לקבוע משמעות",
    back: "חזרה לתחנה הקודמת",
    search: "חיפוש לפי דפוס או ביטוי יומיומי",
    searchHint: "למשל: לא מצליח להגיד לא",
    results: "כיוונים אפשריים",
    empty:
      "לא נמצא כיוון. אפשר לנסות ביטוי אחר או למחוק את החיפוש ולבחור מהמאגר.",
    thoughts: "מחשבות אפשריות של אורי, בגוף ראשון · אפשר גם לנסח אחרת",
    unclear: "עדיין לא ברור מה אורי מבין מזה",
    meaning: "מחשבה אפשרית של אורי במילים שלך",
    meaningHint: "אפשר לכתוב משפט, או להמשיך בלי תשובה.",
    action: "אפשרות אחרת לאורי במילים שלך",
    actionHint: "אפשר להציע צעד שמתאים לאירוע, או לבחור מהרשימה.",
    motive: "מה עשוי להניע את הבחירה הזאת של אורי?",
    motives: [
      "משהו שחשוב לאורי",
      "ניסיון למנוע משהו מפחיד",
      "גם רצון וגם פחד",
      "עדיין לא ברור",
    ],
    labels: [
      "האירוע",
      "משמעות אפשרית",
      "אפשרות לאורי",
      "מקור הבחירה האפשרי",
      "כוח לתמיכה",
    ],
    noMeaning: "לא נקבעה משמעות",
    again: "סיפור נוסף",
    finish: "לסגירת ההיכרות",
    open: "הבחירה נשארת פתוחה",
    openText: "אפשר לשנות כיוון או לעצור. אין ציון ואין תשובה שצריך לנחש.",
    resource: "הכוח שבחרת",
    character: "דמות למחסום אפשרי בדרך של אורי",
    privacy:
      "התשובות נשארות בזיכרון הדפדפן עד יציאה או רענון. הן אינן נשלחות למנחה ואינן נשמרות במערכת.",
    grounding:
      "נחזור לרגע הזה. אפשר להסתכל סביב ולשים לב לתמיכה של הכיסא או הרצפה, אם זה נעים. אין משימה שצריך להשלים עכשיו.",
    pauseTitle: "אפשר לעצור כאן.",
    pauseText:
      "אין צורך להגיע לתשובה. אפשר לקחת רגע, להמשיך בסיפור או לחזור לאתר מצפן הלב.",
    resume: "להמשיך בקצב שלי",
    end: "לסיים כאן",
    contact: "לבדוק ליווי אישי עם יוסי",
    download: "להורדת הסיכום עם התרשים (PDF)",
    downloading: "מכינים את הסיכום...",
    downloadError: "ההורדה לא הצליחה. אפשר לנסות שוב.",
    diagram: "מפת הסיפור שבדקנו",
    pattern: "הדפוס שנבדק",
    contactText:
      "ההיכרות פתחה שאלה על דפוס שחוזר אצלך? אפשר לפנות ליוסי ולבדוק יחד אם ליווי אישי מתאים.",
  },
  en: {
    brand: "HeartCompass",
    home: "Back to HeartCompass",
    pause: "A moment for myself",
    badge: "Explore through a story",
    welcome: "A Journey to HeartCompass",
    intro:
      "Sometimes a reaction arrives before you have had a chance to choose. Through a fictional story about Ori, explore a possible barrier, consider what one moment might mean and make room for choice. This is a short introduction to the guided game.",
    audience: "Which stories fit your life?",
    adult: "Adults",
    youth: "Teens",
    adultDetail: "Situations at work, in relationships and in everyday life",
    youthDetail: "Situations at school, with friends and at home",
    change: "Choose a different audience",
    steps: [
      "A source of support",
      "A barrier in the story",
      "An event",
      "A possible meaning",
      "Another possibility",
      "What I take away",
    ],
    titles: [
      "What could support the journey?",
      "Which barrier shall we explore in Ori's story?",
      "What happened to Ori, before interpreting it?",
      "What might this moment mean?",
      "What else is possible here?",
      "What do I take away?",
    ],
    intros: [
      "Start with a source of support for Ori. The character you choose later will represent a possible barrier, separate from the person. The full journey takes place with a coach.",
      "The character represents a possible way of protecting or avoiding. It is separate from the person in the story. This is an exploration, not an assessment of you.",
      "Choose one event in Ori's story. The same situation can bring up different meanings and patterns.",
      "Step into Ori's point of view for a moment. What might Ori make of this event? The pattern is a possibility to explore. The same event can have another meaning.",
      "What would you suggest Ori try? Observing is an option too. A protective part can be present without making every decision.",
      "Here is what you chose to explore in the story. This introduction does not determine what is right for you or show that a pattern has changed.",
    ],
    next: "Continue",
    skip: "Continue without deciding on a meaning",
    back: "Back to the previous step",
    search: "Search for a pattern or an everyday phrase",
    searchHint: "For example: saying no, putting things off",
    results: "possible directions",
    empty:
      "No matching direction. Try another phrase or clear the search to browse the catalog.",
    thoughts:
      "Possible thoughts in Ori's own voice · you can write something different",
    unclear: "It is not clear yet what Ori makes of this",
    meaning: "A possible thought for Ori, in your words",
    meaningHint: "Write a sentence, or continue without an answer.",
    action: "Another option for Ori, in your words",
    actionHint: "Suggest a step that fits the event, or choose from the list.",
    motive: "What might be behind Ori's choice?",
    motives: [
      "Something that matters to Ori",
      "Trying to prevent something frightening",
      "Both a wish and a fear",
      "It is not clear yet",
    ],
    labels: [
      "The event",
      "A possible meaning",
      "An option for Ori",
      "A possible motive",
      "A source of support",
    ],
    noMeaning: "No meaning was chosen",
    again: "Explore another story",
    finish: "See the takeaway",
    open: "Your choices stay open",
    openText:
      "You can change direction or pause. There is no score and no answer you need to guess.",
    resource: "The support you chose",
    character: "A character for a possible barrier in Ori's story",
    privacy:
      "Your answers stay in browser memory until you leave or refresh. They are not sent to a coach or saved in the system.",
    grounding:
      "Come back to this moment. You can look around and notice the support of the chair or floor, if comfortable. There is no task you need to complete now.",
    pauseTitle: "You can stop here.",
    pauseText:
      "You do not need to find an answer. Take a moment, continue the story or return to the HeartCompass website.",
    resume: "Continue at my pace",
    end: "Finish here",
    contact: "Explore coaching with Yossi",
    download: "Download the summary and diagram (PDF)",
    downloading: "Preparing your summary...",
    downloadError: "The download did not complete. Please try again.",
    diagram: "The story map we explored",
    pattern: "Pattern explored",
    contactText:
      "Did this introduction raise a question about a pattern in your life? Contact Yossi to explore whether personal coaching fits.",
  },
};

export default function DemoExperience() {
  const [params, setParams] = useSearchParams();
  const language: DemoLanguage = params.get("lang") === "en" ? "en" : "he";
  const mode = params.get("audience");
  const audience: DemoAudience | null =
    mode === "adult" || mode === "youth" ? mode : null;
  const c = text[language];
  const english = language === "en";
  const Forward = english ? ArrowRight : ArrowLeft;
  const Back = english ? ArrowLeft : ArrowRight;
  const [step, setStep] = useState(0);
  const [resourceId, setResourceId] = useState("");
  const [mechanismId, setMechanismId] = useState("");
  const [query, setQuery] = useState("");
  const [eventId, setEventId] = useState("");
  const [meaning, setMeaning] = useState("");
  const [action, setAction] = useState("");
  const [motive, setMotive] = useState("");
  const [paused, setPaused] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const catalog = useMemo(
    () => demoCatalog(language, audience || "youth"),
    [language, audience],
  );
  const resources = demoResources(language);
  const mechanism = catalog.find((item) => item.id === mechanismId);
  const scenario = mechanism?.scenarios.find((item) => item.id === eventId);
  const character = demoCharacter(mechanism?.archetypeId, language);
  const resource = resources.find((item) => item.id === resourceId);
  const results = searchDemoCatalog(catalog, query);
  const site = `https://www.heartcompass.co.il${english ? "/en" : ""}`;
  useEffect(() => {
    const previous = {
      lang: document.documentElement.lang,
      dir: document.documentElement.dir,
      title: document.title,
    };
    const meta = document.querySelector('meta[name="description"]');
    const oldDescription = meta?.getAttribute("content");
    document.documentElement.lang = language;
    document.documentElement.dir = english ? "ltr" : "rtl";
    document.title = `${c.welcome} | ${c.brand}`;
    meta?.setAttribute("content", c.intro);
    return () => {
      document.documentElement.lang = previous.lang;
      document.documentElement.dir = previous.dir;
      document.title = previous.title;
      if (oldDescription !== null && oldDescription !== undefined)
        meta?.setAttribute("content", oldDescription);
    };
  }, [language, english, c]);
  useEffect(() => {
    heading.current?.focus();
    window.scrollTo(0, 0);
  }, [step, audience, language]);
  function reset() {
    setStep(0);
    setResourceId("");
    setMechanismId("");
    setQuery("");
    setEventId("");
    setMeaning("");
    setAction("");
    setMotive("");
    setPaused(false);
    setDownloadError(false);
  }
  function context(
    nextLanguage: DemoLanguage,
    nextAudience: DemoAudience | null,
  ) {
    reset();
    const next = new URLSearchParams(params);
    next.set("lang", nextLanguage);
    if (nextAudience) next.set("audience", nextAudience);
    else next.delete("audience");
    setParams(next, { replace: true });
  }
  const card = (yes: boolean) =>
    `rounded-2xl border p-4 text-start transition ${yes ? "border-amber-200 bg-amber-200/10" : "border-white/10 bg-white/[0.03] hover:border-white/30"}`;
  async function downloadSummary() {
    if (downloading) return;
    setDownloading(true);
    setDownloadError(false);
    try {
      const { downloadDemoSummary } = await import("../lib/demoSummary");
      await downloadDemoSummary({
        language,
        audience: audience ? c[audience] : "",
        pattern: mechanism?.title || "",
        event: scenario?.title || "",
        meaning: meaning.trim() || c.noMeaning,
        action,
        motive,
        resource: resource?.name || "",
      });
    } catch {
      setDownloadError(true);
    } finally {
      setDownloading(false);
    }
  }
  return (
    <div className="hc-shell" dir={english ? "ltr" : "rtl"} lang={language}>
      <header className="hc-site-header border-b border-white/10 flex-wrap gap-4">
        <a
          href={site}
          className="flex items-center gap-3 text-amber-200"
          aria-label={c.home}
        >
          <HeartCompassLogo size={32} />
          <span className="text-white font-bold">{c.brand}</span>
        </a>
        <div className="flex items-center gap-3 flex-wrap">
          <span className="hc-badge">{audience ? c[audience] : c.badge}</span>
          <button
            className="hc-link"
            lang={english ? "he" : "en"}
            onClick={() => context(english ? "he" : "en", audience)}
          >
            {english ? "עברית" : "English"}
          </button>
          {audience && (
            <button className="hc-link" onClick={() => setPaused(true)}>
              {c.pause}
            </button>
          )}
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
        {!audience ? (
          <section className="max-w-3xl mx-auto py-8">
            <p className="hc-kicker mb-3">{c.badge}</p>
            <h1
              ref={heading}
              tabIndex={-1}
              className="text-3xl sm:text-4xl font-black mb-5"
            >
              {c.welcome}
            </h1>
            <p className="text-slate-300 leading-relaxed mb-8">{c.intro}</p>
            <h2 className="text-xl font-bold mb-4">{c.audience}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {(["adult", "youth"] as const).map((value) => (
                <button
                  key={value}
                  className={card(false)}
                  onClick={() => context(language, value)}
                >
                  <strong className="block text-xl mb-2">{c[value]}</strong>
                  <span className="text-slate-300">
                    {value === "adult" ? c.adultDetail : c.youthDetail}
                  </span>
                  <Forward className="mt-4 text-amber-200" size={20} />
                </button>
              ))}
            </div>
            <p className="text-sm text-slate-400 mt-7">{c.privacy}</p>
          </section>
        ) : (
          <>
            <div
              className="flex flex-wrap gap-2 mb-8 text-xs text-slate-400"
              aria-label={c.badge}
            >
              {c.steps.map((name, i) => (
                <span
                  key={name}
                  aria-current={i === step ? "step" : undefined}
                  className={
                    i === step
                      ? "hc-badge text-amber-200 border-amber-200/40"
                      : "px-3 py-1"
                  }
                >
                  {i + 1} · {name}
                </span>
              ))}
            </div>
            <div className="grid lg:grid-cols-[1fr_270px] gap-8 items-start">
              <section>
                <h1
                  ref={heading}
                  tabIndex={-1}
                  className="text-3xl sm:text-4xl font-black leading-tight mb-4"
                >
                  {c.titles[step]}
                </h1>
                <p className="text-slate-300 mb-7 leading-relaxed">
                  {c.intros[step]}
                </p>
                {step === 0 && (
                  <>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {resources.map((power) => (
                        <button
                          key={power.id}
                          aria-pressed={resourceId === power.id}
                          onClick={() => setResourceId(power.id)}
                          className={card(resourceId === power.id)}
                        >
                          <span className="text-xl">{power.icon || "✦"}</span>
                          <strong className="block text-lg mt-1">
                            {power.name}
                          </strong>
                          <span className="text-sm text-slate-300">
                            {power.description}
                          </span>
                        </button>
                      ))}
                    </div>
                    <button
                      className="hc-button mt-7"
                      disabled={!resourceId}
                      onClick={() => setStep(1)}
                    >
                      {c.next}
                      <Forward size={18} />
                    </button>
                  </>
                )}
                {step === 1 && (
                  <>
                    <label htmlFor="demo-search" className="block text-sm mb-2">
                      {c.search}
                    </label>
                    <input
                      id="demo-search"
                      type="search"
                      className="hc-input mb-5"
                      placeholder={c.searchHint}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                    <p role="status" className="text-xs text-slate-400 mb-4">
                      {results.length} {c.results}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {results.map((item) => {
                        const image = demoCharacter(item.archetypeId, language);
                        return (
                          <button
                            key={item.id}
                            onClick={() => {
                              setMechanismId(item.id);
                              setEventId("");
                              setMeaning("");
                              setAction("");
                              setMotive("");
                              setStep(2);
                            }}
                            className={card(false) + " flex gap-4 items-center"}
                          >
                            {image?.imageUrl && (
                              <img
                                src={image.imageUrl}
                                loading="lazy"
                                alt=""
                                className="w-16 h-20 rounded-xl object-cover shrink-0"
                              />
                            )}
                            <span>
                              <strong className="block text-lg">
                                {item.title}
                              </strong>
                              <span className="text-sm text-slate-300">
                                {item.description}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {results.length === 0 && (
                      <p className="hc-panel p-6">{c.empty}</p>
                    )}
                  </>
                )}
                {step === 2 && (
                  <>
                    <div className="space-y-3">
                      {mechanism?.scenarios.map((item) => (
                        <button
                          key={item.id}
                          className={
                            card(eventId === item.id) + " block w-full"
                          }
                          aria-pressed={eventId === item.id}
                          onClick={() => {
                            if (eventId !== item.id) {
                              setMeaning("");
                              setAction("");
                              setMotive("");
                            }
                            setEventId(item.id);
                          }}
                        >
                          {item.title}
                        </button>
                      ))}
                    </div>
                    <button
                      className="hc-button mt-7"
                      disabled={!eventId}
                      onClick={() => setStep(3)}
                    >
                      {c.next}
                      <Forward size={18} />
                    </button>
                  </>
                )}
                {(step === 3 || step === 4) && (
                  <blockquote className="hc-panel p-5 mb-6">
                    {scenario?.title}
                  </blockquote>
                )}
                {step === 3 && (
                  <>
                    <p className="text-lg mb-4">{scenario?.meaningQuestion}</p>
                    <fieldset className="space-y-3 mb-6">
                      <legend className="text-sm text-amber-200 mb-3">
                        {c.thoughts}
                      </legend>
                      {[...(scenario?.meaningOptions || []), c.unclear].map(
                        (option) => (
                          <button
                            key={option}
                            aria-pressed={meaning === option}
                            className={card(meaning === option) + " w-full"}
                            onClick={() => {
                              setMeaning(option);
                              setAction("");
                              setMotive("");
                            }}
                          >
                            {option}
                          </button>
                        ),
                      )}
                    </fieldset>
                    <label
                      htmlFor="demo-meaning"
                      className="block text-sm mb-2"
                    >
                      {c.meaning}
                    </label>
                    <textarea
                      id="demo-meaning"
                      dir="auto"
                      className="hc-input min-h-32"
                      value={meaning}
                      maxLength={500}
                      placeholder={c.meaningHint}
                      onChange={(e) => {
                        setMeaning(e.target.value);
                        setAction("");
                        setMotive("");
                      }}
                    />
                    <button
                      className="hc-button mt-6"
                      onClick={() => setStep(4)}
                    >
                      {meaning.trim() ? c.next : c.skip}
                      <Forward size={18} />
                    </button>
                  </>
                )}
                {step === 4 && (
                  <>
                    {meaning.trim() && (
                      <p className="text-amber-200 mb-4">
                        {c.labels[1]}: <bdi>{meaning}</bdi>
                      </p>
                    )}
                    <p className="text-lg mb-4">{scenario?.actionQuestion}</p>
                    <div className="space-y-2">
                      {scenario?.actionOptions.map((option) => (
                        <button
                          key={option}
                          aria-pressed={action === option}
                          className={card(action === option) + " w-full"}
                          onClick={() => {
                            if (action !== option) setMotive("");
                            setAction(option);
                          }}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    <label
                      htmlFor="demo-action"
                      className="block text-sm mt-6 mb-2"
                    >
                      {c.action}
                    </label>
                    <textarea
                      id="demo-action"
                      dir="auto"
                      className="hc-input min-h-24"
                      value={action}
                      maxLength={500}
                      placeholder={c.actionHint}
                      onChange={(event) => {
                        setAction(event.target.value);
                        setMotive("");
                      }}
                    />
                    <fieldset className="mt-7">
                      <legend className="text-sm mb-3 text-slate-200">
                        {c.motive}
                      </legend>
                      <div className="flex flex-wrap gap-2">
                        {c.motives.map((option) => (
                          <button
                            key={option}
                            aria-pressed={motive === option}
                            className={card(motive === option) + " text-sm"}
                            onClick={() => setMotive(option)}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                    <button
                      className="hc-button mt-7"
                      disabled={!action.trim() || !motive}
                      onClick={() => setStep(5)}
                    >
                      {c.finish}
                      <Forward size={18} />
                    </button>
                  </>
                )}
                {step === 5 && (
                  <>
                    <figure className="hc-panel p-6 mb-5">
                      <figcaption className="text-xl font-bold mb-3">
                        {c.diagram}
                      </figcaption>
                      <p className="text-amber-200 mb-5">
                        {c.pattern}: {mechanism?.title}
                      </p>
                      <ol className="space-y-3">
                        {[
                          scenario?.title,
                          meaning.trim() || c.noMeaning,
                          action,
                        ].map((value, i) => (
                          <li key={c.labels[i]}>
                            <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                              <p className="hc-kicker mb-1">
                                {i + 1}. {c.labels[i]}
                              </p>
                              <p className="text-slate-100">
                                <bdi>{value}</bdi>
                              </p>
                            </div>
                            {i < 2 && (
                              <p
                                className="text-center text-amber-200 text-2xl mt-2"
                                aria-hidden="true"
                              >
                                ↓
                              </p>
                            )}
                          </li>
                        ))}
                      </ol>
                    </figure>
                    <dl className="hc-panel p-6 space-y-5">
                      {[motive, resource?.name].map((value, i) => (
                        <div key={c.labels[i + 3]}>
                          <dt className="hc-kicker mb-1">{c.labels[i + 3]}</dt>
                          <dd className="text-lg text-slate-200">
                            <bdi>{value}</bdi>
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <button
                      className="hc-button hc-button-secondary mt-5"
                      disabled={downloading}
                      onClick={downloadSummary}
                    >
                      {downloading ? c.downloading : c.download}
                    </button>
                    {downloadError && (
                      <p role="alert" className="text-amber-200 mt-3">
                        {c.downloadError}
                      </p>
                    )}
                    <p className="mt-7 rounded-2xl border border-emerald-200/20 bg-emerald-200/5 p-5">
                      {c.grounding}
                    </p>
                    <p className="text-slate-300 mt-7 mb-3">{c.contactText}</p>
                    <a href={`${site}/contact`} className="hc-button">
                      {c.contact}
                      <Forward size={18} />
                    </a>
                    <div className="flex flex-wrap gap-3 mt-7">
                      <button
                        className="hc-button hc-button-secondary"
                        onClick={reset}
                      >
                        {c.again}
                      </button>
                      <a className="hc-button hc-button-secondary" href={site}>
                        {c.home}
                      </a>
                    </div>
                  </>
                )}
                {step > 0 && step < 5 && (
                  <button
                    className="hc-link mt-6"
                    onClick={() => setStep(step - 1)}
                  >
                    <Back size={17} />
                    {c.back}
                  </button>
                )}
              </section>
              <aside className="hc-panel p-6 lg:sticky lg:top-6 space-y-6">
                <div>
                  <Compass className="text-amber-200 mb-3" size={26} />
                  <h2 className="font-bold text-lg">{c.open}</h2>
                  <p className="text-sm text-slate-300 mt-2">{c.openText}</p>
                </div>
                {resource && (
                  <div className="border-t border-white/10 pt-5">
                    <p className="hc-kicker mb-2">{c.resource}</p>
                    <p className="font-bold">{resource.name}</p>
                    <p className="text-sm text-slate-300 mt-1">
                      {resource.description}
                    </p>
                  </div>
                )}
                {character && (
                  <div className="border-t border-white/10 pt-5">
                    {character.imageUrl && (
                      <img
                        src={character.imageUrl}
                        alt=""
                        className="w-24 h-28 object-cover rounded-xl mb-3"
                      />
                    )}
                    <p className="hc-kicker mb-1">{c.character}</p>
                    <p className="font-bold">{character.name}</p>
                  </div>
                )}
                <p className="text-xs text-slate-400 border-t border-white/10 pt-5">
                  {c.privacy}
                </p>
                <button
                  className="hc-link text-sm"
                  onClick={() => context(language, null)}
                >
                  {c.change}
                </button>
              </aside>
            </div>
          </>
        )}
      </main>
      {paused && (
        <ParticipantDialog
          labelledBy="pause-title"
          onClose={() => setPaused(false)}
          dir={english ? "ltr" : "rtl"}
        >
          <h2 id="pause-title" className="text-2xl font-bold mb-4">
            {c.pauseTitle}
          </h2>
          <p className="text-slate-300 mb-7">{c.pauseText}</p>
          <div className="flex flex-wrap gap-3">
            <button className="hc-button" onClick={() => setPaused(false)}>
              {c.resume}
            </button>
            <a className="hc-button hc-button-secondary" href={site}>
              {c.end}
            </a>
          </div>
        </ParticipantDialog>
      )}
    </div>
  );
}
