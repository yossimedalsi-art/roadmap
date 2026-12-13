import { mechanisms } from "./mechanisms";
import { goodPowersData, worldsData } from "./worlds";
import { demoChoices } from "./demoChoices";

export type DemoLanguage = "he" | "en";
export type DemoAudience = "adult" | "youth";
// Demo adaptations retain canonical pattern IDs. They never change the guided session catalog.
type Adaptation = [
  title: string,
  description: string,
  thought: string,
  alternative: string,
  action: string,
  youthEvents: string[],
  adultHe: string[],
  adultEn: string[],
];
const adaptations: Record<string, Adaptation> = {
  procrastination: [
    "Procrastination",
    "Putting off a task even when you want to do it.",
    "If I cannot do this well, I would rather not start.",
    "I can find out what the first small part involves.",
    "Spend five minutes on the first part only",
    [
      "I received an assignment with a deadline",
      "I set aside time to start a personal project",
      "A request arrived that needs a reply by tomorrow",
      "I was told registration for an activity closes tonight",
    ],
    ["נקבע מועד להגשת הצעה בעבודה", "פיניתי ערב להתחיל פרויקט שחשוב לי"],
    [
      "A deadline was set for a proposal at work",
      "I set aside an evening to start a project that matters to me",
    ],
  ],
  avoidance: [
    "Avoidance",
    "Stepping away from a situation; exploring what it brings up may help.",
    "If I try and struggle, everyone will see.",
    "I can learn more before deciding how to take part.",
    "Ask what taking part for the first time would involve",
    [
      "An opportunity to join a new activity was announced",
      "I was invited to meet new people",
      "The teacher asked for a volunteer to present",
      "A practice group opened to first-time participants",
    ],
    [
      "הוזמנתי למפגש עם עמיתים שאיני מכיר",
      "נפתחה אפשרות להגיש מועמדות לתפקיד שרציתי",
    ],
    [
      "I was invited to meet colleagues I do not know",
      "Applications opened for a role I wanted",
    ],
  ],
  perfectionism: [
    "Perfectionism",
    "Making perfection a condition for starting, sharing or finishing.",
    "If it is not perfect, it will show that I am not good enough.",
    "A first version can help me learn what needs work.",
    "Share a draft and ask for feedback on one specific part",
    [
      "I was asked to show a draft",
      "I finished a first version of something I created",
      "I had the option to share a photo I took",
      "I was asked to send part of a project before finishing it",
    ],
    [
      "ביקשו ממני להציג טיוטה בישיבת צוות",
      "סיימתי גרסה ראשונה של פרויקט עצמאי",
    ],
    [
      "I was asked to show a draft at a team meeting",
      "I finished the first version of an independent project",
    ],
  ],
  "stress-alertness": [
    "Stress and alertness",
    "Feeling under pressure or constantly prepared for what might happen.",
    "I need to be ready for everything that could go wrong.",
    "I can separate what I know from what I am imagining.",
    "Clarify one practical detail and decide what needs preparation",
    [
      "A test was scheduled for next week",
      "A conversation was scheduled without saying what it was about",
      "Plans for a meetup changed at the last minute",
      "A group message said tomorrow's schedule would change",
    ],
    [
      "נקבעה שיחה עם המנהל בלי שנאמר על מה",
      "התוכנית המשפחתית השתנתה ברגע האחרון",
    ],
    [
      "My manager scheduled a conversation without saying what it was about",
      "Family plans changed at the last minute",
    ],
  ],
  "black-white": [
    "All-or-nothing thinking",
    "Seeing two extremes with little room for possibilities in between.",
    "If one part did not work, the whole thing was a failure.",
    "Some parts worked and others still need attention.",
    "Name one part that worked and one part to adjust",
    [
      "Feedback included a strength and something to improve",
      "Part of an attempt at a project worked",
      "A friend agreed to one thing and declined another",
      "Most of practice went well, but I struggled with the last exercise",
    ],
    ["קיבלתי משוב שכלל הצלחה ונקודה לשיפור", "תוכנית שקידמתי הצליחה בחלקה"],
    [
      "Feedback included a success and something to improve",
      "A plan I worked on was partly successful",
    ],
  ],
  "decision-hesitation": [
    "Difficulty deciding",
    "Struggling to choose even after gathering information.",
    "I must know which option is best before I choose.",
    "A choice can fit what matters now without guaranteeing the outcome.",
    "Choose one useful criterion and check the options against it",
    [
      "I needed to choose between two activities at the same time",
      "The registration deadline for a class arrived",
      "The group asked me to choose a role",
      "I was asked to choose an assignment topic by the end of the day",
    ],
    ["קיבלתי שתי הצעות שדורשות החלטה", "הגיע המועד לבחור מסלול לימודים מקצועי"],
    [
      "I received two offers that require a decision",
      "The deadline to choose a professional course arrived",
    ],
  ],
  "skepticism-negativity": [
    "Skepticism and negativity",
    "Expecting a negative outcome before checking or trying.",
    "There is no point; this probably will not work.",
    "I do not know yet whether this could help.",
    "Try one small part before deciding what you think",
    [
      "Someone suggested a new way to study",
      "A friend suggested trying a new activity",
      "An opportunity to join a project came up",
      "The instructor suggested an exercise I had not tried",
    ],
    ["עמית הציע דרך חדשה לבצע משימה", "הוצעה לי סדנה בתחום שמעניין אותי"],
    [
      "A colleague suggested a new way to do a task",
      "I was offered a workshop in an area that interests me",
    ],
  ],
  "diminishing-difference": [
    "Dismissing what is different",
    "Exploring the meaning you give to a different way or preference.",
    "If their way is valid, perhaps mine is less valuable.",
    "Two different preferences can both have a place.",
    "Ask what matters to the other person before responding",
    [
      "Someone suggested a different approach from the one I knew",
      "A friend suggested a choice different from mine",
      "A new plan was proposed at home",
      "Someone with a different interest joined the group",
    ],
    ["שותף לצוות הציע גישה שונה משלי", "אדם קרוב בחר דרך חיים אחרת"],
    [
      "A teammate proposed an approach different from mine",
      "Someone close to me chose a different way of life",
    ],
  ],
  "financial-existential-anxiety": [
    "Worries about money and security",
    "Concern about money, basic needs and the future; actual needs matter too.",
    "If this costs more, perhaps I will not be able to manage.",
    "I can check the actual costs, resources and support available.",
    "Check one concrete cost and what support or alternatives exist",
    [
      "There was a conversation at home about changing expenses",
      "An activity I wanted to join required payment",
      "I read a post about money and the future",
      "Equipment for an activity cost more than expected",
    ],
    ["קיבלתי הודעה על הוצאה שלא תכננתי", "עלה נושא של שינוי בהכנסה החודשית"],
    [
      "I was told about an expense I had not planned for",
      "A possible change in monthly income came up",
    ],
  ],
  "self-criticism": [
    "Self-criticism",
    "Blaming or criticizing yourself after a mistake or difficulty.",
    "This mistake means there is something wrong with me.",
    "A mistake tells me what needs attention, not what I am worth.",
    "Describe what happened and choose one practical repair",
    [
      "A graded test was returned to me",
      "I forgot a commitment to a friend",
      "Feedback asked for changes to a project",
      "I missed a pass during a team game",
    ],
    ["גיליתי טעות בדוח ששלחתי", "שכחתי התחייבות לאדם קרוב"],
    [
      "I found a mistake in a report I sent",
      "I forgot a commitment to someone close to me",
    ],
  ],
  victimhood: [
    "Feeling powerless",
    "Feeling unable to choose or influence things, alongside real constraints.",
    "Nothing I do can make any difference.",
    "There may be a limit here and still something I can influence.",
    "Separate what is outside your control from one available choice",
    [
      "A group decision changed without anyone asking me",
      "A request I made was declined",
      "Plans at home changed",
      "The time of an activity I wanted to attend was changed",
    ],
    ["שינו החלטה בצוות בלי להתייעץ איתי", "בקשה שהגשתי לא התקבלה"],
    [
      "A team decision changed without consulting me",
      "A request I submitted was declined",
    ],
  ],
  "self-sabotage": [
    "Getting in your own way",
    "A gap between wanting to move forward and actions that move you away.",
    "If I move forward, expectations of me may become too much.",
    "I can check what I want and what pace I can manage.",
    "Name what feels risky and choose whether to take one small step",
    [
      "The deadline for a personal project was approaching",
      "I received an invitation to an opportunity I wanted",
      "A friend suggested moving ahead with a plan we had made",
      "I was asked to confirm the next stage of an application I wanted",
    ],
    ["הוזמנתי לראיון לתפקיד שרציתי", "התקרב המועד להשיק פרויקט עצמאי"],
    [
      "I was invited to interview for a role I wanted",
      "The launch date for an independent project was approaching",
    ],
  ],
  "appearance-preoccupation": [
    "Preoccupation with appearance",
    "Repeatedly focusing on appearance and how others might see you.",
    "How I look will decide whether I am accepted.",
    "I can choose how to take part without making appearance a measure of worth.",
    "Check what would make taking part comfortable enough for you",
    [
      "A photo day was scheduled",
      "I was asked to choose a profile picture",
      "I received an invitation to a meetup",
      "A group photo that included me was posted",
    ],
    ["התבקשתי לבחור תמונה לאתר מקצועי", "קיבלתי הזמנה לאירוע חברתי"],
    [
      "I was asked to choose a photo for a professional website",
      "I received an invitation to a social event",
    ],
  ],
  "impostor-syndrome": [
    "Impostor feelings",
    "Finding it hard to credit your abilities when something goes well.",
    "They will eventually find out I am not as capable as they think.",
    "I can notice my contribution while still having things to learn.",
    "Name one specific contribution you made to the result",
    [
      "I received a compliment on my work",
      "I was chosen for a group role",
      "A project I submitted was accepted",
      "I was asked to show a friend how I did something that worked",
    ],
    ["קיבלתי אחריות חדשה בעבודה", "לקוח החמיא על עבודה שהשלמתי"],
    [
      "I was given a new responsibility at work",
      "A client praised work I completed",
    ],
  ],
  "glass-half-empty": [
    "Focusing on what is missing",
    "Noticing what is missing while what already exists gets less attention.",
    "What is missing makes everything I did less meaningful.",
    "I can notice what is missing and what is already here.",
    "Name one thing that happened and one thing you still want",
    [
      "I received feedback with several points",
      "I completed part of a personal plan",
      "A meetup with friends ended",
      "I completed one of the two workouts I planned this week",
    ],
    [
      "השלמתי חלק מהמטרות החודשיות",
      "הסתיימה פגישה שכללה כמה רגעים טובים וקושי אחד",
    ],
    [
      "I completed some of my monthly goals",
      "A meeting ended with several good moments and one difficulty",
    ],
  ],
  concealment: [
    "Keeping things hidden",
    "Holding back information or experiences; chosen privacy matters too.",
    "If I share this, I might lose my place with them.",
    "I can choose what to share, with whom and when.",
    "Decide what is private and whether there is someone you want to tell",
    [
      "Someone asked a personal question in a group",
      "I was asked to explain an absence",
      "A family member asked about something that happened",
      "A registration form asked about a personal interest",
    ],
    ["עמית שאל מדוע נעדרתי", "אדם קרוב שאל על קושי שלא שיתפתי"],
    [
      "A colleague asked why I was absent",
      "Someone close asked about a difficulty I had not shared",
    ],
  ],
  "low-mood": [
    "Low mood",
    "A dip in mood to understand in context, without deciding its cause.",
    "Because I feel low now, nothing will feel worthwhile.",
    "This is how I feel now; I can check what I need without forcing a change.",
    "Check whether rest, company or another kind of support would help",
    [
      "An activity I had looked forward to ended",
      "Several days passed without seeing friends",
      "A busy period at school ended",
      "Weekend plans I had looked forward to were canceled",
    ],
    ["הסתיימה תקופה עמוסה בעבודה", "בוטל מפגש שחיכיתי לו"],
    [
      "A busy period at work ended",
      "A meetup I had looked forward to was canceled",
    ],
  ],
  overthinking: [
    "Overthinking",
    "Going over thoughts repeatedly to understand, solve or feel certain.",
    "If I keep going over this, I can make sure nothing goes wrong.",
    "More thinking may not provide information I do not have yet.",
    "Separate the facts from guesses and decide whether to ask one question",
    [
      "A conversation with a friend ended",
      "I sent a message and have not received a reply",
      "An opportunity to choose a new direction came up",
      "I received a short message: let's talk later",
    ],
    ["הסתיימה שיחה עם אדם קרוב", "שלחתי הצעה ללקוח ועדיין לא התקבלה תשובה"],
    [
      "A conversation with someone close ended",
      "I sent a proposal to a client and have not received a reply",
    ],
  ],
  "fobo-fomo": [
    "Fear of missing out or choosing wrong",
    "Focusing on what you might miss or whether another option is better.",
    "If I choose this, I might miss the better option.",
    "Every choice leaves something out; I can check what matters to me now.",
    "Choose one criterion that reflects what you actually want",
    [
      "I saw an event advertised while I already had other plans",
      "Friends posted photos from a meetup",
      "Several registration options opened at once",
      "An invitation to another activity arrived during the one I had chosen",
    ],
    [
      "קיבלתי הזמנה אחרי שכבר התחייבתי לתוכנית אחרת",
      "פורסמו כמה אפשרויות לפיתוח מקצועי",
    ],
    [
      "An invitation arrived after I had committed to another plan",
      "Several professional development options were announced",
    ],
  ],
  "unfinished-starts": [
    "Starting without finishing",
    "Starting something and stopping along the way; exploring what changed.",
    "Finishing means finding out whether this is really good enough.",
    "I can decide whether this still matters and what finishing would involve.",
    "Choose one finishing step, or consciously decide to stop",
    [
      "I reached the middle of a personal project",
      "Feedback meant there was more work to do",
      "A new activity opened while I was doing another",
      "Only a final edit remained before sending the assignment",
    ],
    ["נשאר שלב אחרון לפני מסירת פרויקט", "התחלתי קורס והגעתי לאמצע"],
    [
      "One final stage remained before handing over a project",
      "I reached the middle of a course I started",
    ],
  ],
  "low-energy": [
    "Low energy",
    "Having little energy; tiredness alone does not establish a protective pattern.",
    "If I cannot do everything, perhaps I am letting people down.",
    "My energy and practical needs deserve attention before another commitment.",
    "Check what rest or support you need and what can wait",
    [
      "Several commitments fell on the same day",
      "A long school day ended",
      "Another request came up at home after a busy day",
      "I was asked to join another activity after a week with several tests",
    ],
    [
      "הסתיים יום עבודה ארוך והגיעה בקשה נוספת",
      "נקבעו כמה התחייבויות לאותו יום",
    ],
    [
      "Another request arrived after a long workday",
      "Several commitments were scheduled for the same day",
    ],
  ],
  "people-pleasing": [
    "People-pleasing",
    "Agreeing with others when you have a different wish that is hard to express.",
    "If I say no, they may not want me around.",
    "I can care about someone and still check what I can offer.",
    "Pause before answering and say what you can realistically offer",
    [
      "A friend asked me to do their part of an assignment",
      "A family member asked for help during time I set aside for myself",
      "The group chose an activity I had not chosen",
      "A friend asked me to change my plans to help them prepare",
    ],
    [
      "עמית ביקש שאקח משימה נוספת בסוף היום",
      "בן משפחה ביקש עזרה בזמן שקבעתי לעצמי",
    ],
    [
      "A colleague asked me to take another task at the end of the day",
      "A family member asked for help during time I set aside for myself",
    ],
  ],
  "self-cancellation": [
    "Putting yourself aside",
    "Leaving little room for your own wishes, needs or views in a relationship.",
    "What I want should come after what everyone else wants.",
    "My preference can have a place alongside other people's preferences.",
    "Name one preference before agreeing on a shared plan",
    [
      "There was a conversation about dividing up roles",
      "I was asked to choose an activity with a friend",
      "A family plan was made",
      "Everyone said what they wanted to order and then asked me",
    ],
    ["דיברנו על חלוקת אחריות בבית", "שאלו אותי מה מתאים לי בתכנון חופשה"],
    [
      "We discussed how to divide responsibilities at home",
      "I was asked what would suit me when planning a vacation",
    ],
  ],
  "others-opinion": [
    "Worrying what others will think",
    "Giving others' expected reactions a large say in your choices.",
    "If they disapprove, it means I made the wrong choice.",
    "Their reaction and what matters to me are two different things.",
    "Write down your own reason for this choice before seeking opinions",
    [
      "I was asked to express an opinion in a group",
      "I considered posting something I created",
      "An opportunity to choose a study path opened up",
      "I was invited to a meetup wearing clothes I had chosen myself",
    ],
    ["חשבתי לפרסם עמדה מקצועית", "שיתפתי אדם קרוב בשינוי קריירה שאני שוקל"],
    [
      "I considered sharing a professional opinion publicly",
      "I told someone close about a career change I was considering",
    ],
  ],
  "exposure-fear": [
    "Fear of being seen",
    "Hesitating to be visible or share something, alongside your wishes and boundaries.",
    "If I am seen, people may judge me and I will not know how to cope.",
    "I can choose a manageable amount of visibility and ask for support.",
    "Choose whether to share one small part with an appropriate audience",
    [
      "The teacher asked me to present to the class",
      "A friend asked about something personal",
      "I was offered a chance to present work to an audience",
      "Everyone in the group was asked to share an original idea",
    ],
    ["הוזמנתי להציג רעיון בישיבת צוות", "אדם קרוב שאל מה אני מרגיש בקשר"],
    [
      "I was invited to present an idea at a team meeting",
      "Someone close asked how I feel about our relationship",
    ],
  ],
  significance: [
    "Seeking recognition",
    "Exploring the wish to be recognized and to have a place in a relationship.",
    "If they do not recognize my contribution, perhaps I do not matter.",
    "Recognition matters to me without deciding my worth.",
    "Describe your contribution and ask clearly for the recognition you need",
    [
      "Group roles were announced",
      "Someone else received a compliment in front of me",
      "A response was posted to something I created",
      "My idea was included in the group plan without naming who suggested it",
    ],
    [
      "הוצגו תוצאות הצוות בלי להזכיר את תרומתי",
      "אדם אחר קיבל קרדיט על רעיון שהצעתי",
    ],
    [
      "Team results were presented without mentioning my contribution",
      "Someone else was credited for an idea I suggested",
    ],
  ],
  "conflict-avoidance": [
    "Avoiding conflict",
    "Holding back a difference, request or boundary when disagreement seems possible.",
    "If I disagree, the relationship could be at risk.",
    "A difference can be expressed with respect and an appropriate boundary.",
    "State one specific request and make room for a reply",
    [
      "A friend asked for something that did not suit me",
      "Tasks at home were divided up",
      "A teammate disagreed with my suggestion",
      "A friend changed a shared decision without checking with me",
    ],
    [
      "עמית שינה החלטה משותפת בלי לבדוק איתי",
      "אדם קרוב ביקש משהו שלא מתאים לי",
    ],
    [
      "A colleague changed a shared decision without checking with me",
      "Someone close asked for something that did not suit me",
    ],
  ],
  "judgment-criticism": [
    "Judging and criticizing",
    "Focusing on what another person does wrong; exploring what matters behind it.",
    "If they do it differently, I need to show them why it is wrong.",
    "I can ask about their approach and explain the practical need I have.",
    "Describe the effect of what happened without labeling the person",
    [
      "A friend completed part of an assignment differently from me",
      "Someone in the group suggested another plan",
      "A family member did a task differently from what I expected",
      "A friend arrived late without letting me know",
    ],
    ["עמית ביצע משימה בדרך שונה משציפיתי", "בן משפחה איחר לפגישה שקבענו"],
    [
      "A colleague did a task differently from what I expected",
      "A family member arrived late for a meeting we arranged",
    ],
  ],
  overcomparison: [
    "Comparing yourself to others",
    "Repeatedly measuring yourself against others rather than your own direction.",
    "Their progress proves that I am behind.",
    "Their starting point and wishes may be different from mine.",
    "Notice one change compared with your own starting point",
    [
      "A friend told me about an achievement",
      "Results from an activity were published",
      "I saw someone else's project online",
      "A friend progressed to a stage in training I had not reached",
    ],
    ["עמית סיפר על קידום שקיבל", "ראיתי ברשת פרויקט של בעל מקצוע אחר"],
    [
      "A colleague told me about a promotion",
      "I saw another professional's project online",
    ],
  ],
  "inauthentic-voice": [
    "Losing touch with your own voice",
    "Finding it hard to hear or express your wishes among others' expectations.",
    "I should want what they expect me to want.",
    "I can be unsure and still begin by noticing my own preference.",
    "Say what interests you before deciding together",
    [
      "Everyone in the group was asked what they preferred",
      "My family suggested a field of study",
      "I was asked to choose a project topic",
      "A friend suggested I choose exactly the same activity as them",
    ],
    [
      "שאלו אותי לאיזה כיוון מקצועי אני רוצה להתפתח",
      "אדם קרוב הציע תוכנית בלי לשאול מה אני רוצה",
    ],
    [
      "I was asked which professional direction I want to develop",
      "Someone close suggested a plan without asking what I want",
    ],
  ],
  drama: [
    "Intense reactions in relationships",
    "Exploring anger, distance, withdrawal or emotional intensity in a relationship.",
    "If I do not react strongly, they will not understand that I was hurt.",
    "I can name what hurt and decide how I want to respond.",
    "Take a pause and describe one specific thing you want to address",
    [
      "Someone commented about me in front of others",
      "A friend did not include me in a plan",
      "A family member interrupted me mid-sentence",
      "People wrote about me in a shared chat without asking me",
    ],
    ["אדם קרוב קטע אותי באמצע משפט", "עמית העיר עליי בנוכחות אנשים נוספים"],
    [
      "Someone close interrupted me mid-sentence",
      "A colleague commented about me in front of other people",
    ],
  ],
};

// Adult scenarios use the same pattern lens, with language and settings relevant to adult life.
const adultPossibilities: Record<string, [string, string, string]> = {
  procrastination: [
    "אם לא אצליח לעשות את זה טוב, עדיף לא להתחיל",
    "אפשר לבדוק מהו החלק הראשון בלי לסיים הכול",
    "להקדיש חמש דקות לחלק הראשון בלבד",
  ],
  avoidance: [
    "אם אנסה ולא אסתדר, כולם יראו",
    "אפשר לברר איך מתחילים לפני שמחליטים",
    "לברר מה נדרש להשתתפות ראשונה",
  ],
  perfectionism: [
    "אם זה לא מושלם, זה אומר שאני לא מספיק טוב",
    "טיוטה יכולה לעזור להבין מה עוד צריך עבודה",
    "לשתף טיוטה ולבקש משוב על חלק אחד",
  ],
  "stress-alertness": [
    "אני חייב להיות מוכן לכל מה שעלול להשתבש",
    "אפשר להפריד בין מה שידוע לבין מה שאני מדמיין",
    "לברר פרט מעשי אחד ולבחור מה דורש הכנה",
  ],
  "black-white": [
    "אם חלק אחד לא הצליח, הכול נכשל",
    "אפשר לראות מה הצליח ומה עדיין דורש תשומת לב",
    "לציין חלק שהצליח וחלק שאפשר לשנות",
  ],
  "decision-hesitation": [
    "אני חייב לדעת איזו אפשרות הכי טובה לפני שאבחר",
    "אפשר לבחור לפי מה שחשוב לי כרגע גם בלי ודאות",
    "לבחור קריטריון חשוב ולבדוק לפיו את האפשרויות",
  ],
  "skepticism-negativity": [
    "אין טעם, כנראה שזה לא יעבוד",
    "עדיין איני יודע אם זה עשוי לעזור",
    "לבדוק חלק קטן לפני שמחליטים מה חושבים",
  ],
  "diminishing-difference": [
    "אם הדרך שלהם נכונה, אולי שלי שווה פחות",
    "שתי העדפות שונות יכולות לקבל מקום",
    "לשאול מה חשוב לאדם האחר לפני שמגיבים",
  ],
  "financial-existential-anxiety": [
    "אם ההוצאה גדלה, אולי לא אצליח להתמודד",
    "אפשר לבדוק את העלויות, המשאבים והתמיכה בפועל",
    "לברר עלות ממשית אחת ואת האפשרויות הקיימות",
  ],
  "self-criticism": [
    "הטעות הזאת אומרת שמשהו בי לא בסדר",
    "טעות מסמנת מה דורש תשומת לב ולא מה אני שווה",
    "לתאר מה קרה ולבחור תיקון מעשי אחד",
  ],
  victimhood: [
    "שום דבר שאעשה לא ישנה",
    "גם לצד מגבלה אמיתית אפשר לבדוק היכן יש השפעה",
    "להפריד בין מה שאינו בשליטתי לבין בחירה אפשרית אחת",
  ],
  "self-sabotage": [
    "אם אתקדם, הציפיות ממני יהיו גדולות מדי",
    "אפשר לבדוק מה אני רוצה ובאיזה קצב אוכל להתקדם",
    "לזהות מה מפחיד ולבדוק אם מתאים צעד קטן",
  ],
  "appearance-preoccupation": [
    "המראה שלי יקבע אם יקבלו אותי",
    "אפשר לבחור איך להשתתף בלי להפוך מראה למדד לערך",
    "לבדוק מה יאפשר השתתפות בנוחות מספקת",
  ],
  "impostor-syndrome": [
    "בסוף יגלו שאני לא מסוגל כמו שחושבים",
    "אפשר לראות את התרומה שלי לצד מה שעוד יש ללמוד",
    "לציין תרומה ממשית אחת שלי לתוצאה",
  ],
  "glass-half-empty": [
    "מה שחסר מבטל את מה שעשיתי",
    "אפשר לראות גם את החסר וגם את מה שכבר קיים",
    "לציין דבר שקרה ודבר שעדיין ארצה",
  ],
  concealment: [
    "אם אשתף, אולי אאבד את המקום שלי בקשר",
    "אני יכול לבחור מה לשתף, עם מי ומתי",
    "לברר מה פרטי והאם יש אדם שארצה לשתף",
  ],
  "low-mood": [
    "אם אני מרגיש כך עכשיו, שום דבר לא יהיה בעל ערך",
    "זה מה שאני מרגיש עכשיו ואפשר לבדוק מה נחוץ",
    "לבדוק אם מתאימים מנוחה, קשר או תמיכה אחרת",
  ],
  overthinking: [
    "אם אמשיך לחשוב על זה, אוכל למנוע כל תקלה",
    "עוד מחשבה לא בהכרח תספק מידע שעדיין אין לי",
    "להפריד עובדות מהשערות ולבחור אם לשאול שאלה",
  ],
  "fobo-fomo": [
    "אם אבחר בזה, אולי אפספס משהו טוב יותר",
    "בכל בחירה יש ויתור ואפשר לבדוק מה חשוב לי עכשיו",
    "לבחור קריטריון שמבטא את הרצון שלי",
  ],
  "unfinished-starts": [
    "אם אסיים, אגלה אם זה באמת מספיק טוב",
    "אפשר לבדוק אם זה עדיין חשוב לי ומה נדרש לסיום",
    "לבחור צעד לסיום או להחליט במודע לעצור",
  ],
  "low-energy": [
    "אם לא אעשה הכול, אאכזב אנשים",
    "הכוחות והצרכים שלי ראויים לתשומת לב לפני התחייבות נוספת",
    "לבדוק מה נחוץ למנוחה ומה יכול להמתין",
  ],
  "people-pleasing": [
    "אם אגיד לא, אולי לא ירצו אותי",
    "אפשר לדאוג לאחר ולבדוק מה אני יכול להציע",
    "לעצור לפני תשובה ולהציע את מה שמתאפשר לי",
  ],
  "self-cancellation": [
    "מה שאני רוצה צריך לבוא אחרי הרצונות של כולם",
    "גם להעדפה שלי יכול להיות מקום",
    "להביע העדפה אחת לפני שקובעים תוכנית משותפת",
  ],
  "others-opinion": [
    "אם לא יסכימו איתי, כנראה בחרתי לא נכון",
    "התגובה שלהם ומה שחשוב לי הם שני דברים שונים",
    "לנסח את הסיבה האישית לבחירה לפני בקשת דעות",
  ],
  "exposure-fear": [
    "אם יראו אותי, ישפטו אותי ולא אדע להתמודד",
    "אפשר לבחור מידה מתאימה של חשיפה ותמיכה",
    "לבחור אם לשתף חלק קטן עם קהל מתאים",
  ],
  significance: [
    "אם לא רואים את התרומה שלי, אולי איני חשוב",
    "הכרה חשובה לי בלי לקבוע את הערך שלי",
    "לתאר את התרומה שלי ולבקש הכרה באופן ברור",
  ],
  "conflict-avoidance": [
    "אם לא אסכים, הקשר יהיה בסכנה",
    "אפשר להביע הבדל בכבוד ולשמור על גבול מתאים",
    "לנסח בקשה מסוימת ולאפשר לצד השני להשיב",
  ],
  "judgment-criticism": [
    "אם עושים אחרת, אני חייב להראות שזה לא נכון",
    "אפשר לשאול על הדרך שלהם ולהסביר את הצורך שלי",
    "לתאר את ההשפעה של מה שקרה בלי לתייג את האדם",
  ],
  overcomparison: [
    "ההתקדמות שלהם מוכיחה שאני מאחור",
    "ייתכן שנקודת הפתיחה והרצון שלהם שונים משלי",
    "לזהות שינוי אחד מול נקודת הפתיחה שלי",
  ],
  "inauthentic-voice": [
    "אני אמור לרצות את מה שמצפים ממני",
    "גם כשאיני בטוח אפשר להתחיל בזיהוי העדפה שלי",
    "לומר מה מעניין אותי לפני החלטה משותפת",
  ],
  drama: [
    "אם לא אגיב בעוצמה, לא יבינו שנפגעתי",
    "אפשר לתת שם לפגיעה ולבחור איך להגיב",
    "לעצור ולתאר דבר אחד שארצה לברר",
  ],
};
const powerEnglish: Record<string, [string, string]> = {
  power_hug: [
    "Supportive connection",
    "Think of someone you could ask for company, a conversation or a hug you both want.",
  ],
  power_word: [
    "A phrase I choose",
    "Choose a believable phrase that reminds you what matters without promising an outcome.",
  ],
  power_breath: [
    "A moment to breathe",
    "Notice your breathing at a comfortable pace, if that suits you. You can choose another anchor.",
  ],
  power_listen: [
    "Being heard",
    "Make room for your experience and choose someone who can listen without rushing to explain.",
  ],
  power_grounding: [
    "Here and now",
    "Look around and notice the support of the chair or floor, if comfortable.",
  ],
  power_pause: [
    "A pause I choose",
    "Pause, check what you need and choose whether and when to continue.",
  ],
  power_compassion: [
    "Respect for myself",
    "Notice your effort and the wish to protect yourself without making a mistake a measure of worth.",
  ],
  power_action: [
    "Movement or creativity",
    "Choose movement, drawing, music or writing that suits you right now.",
  ],
};
const characterEnglish: Record<string, string> = {
  turtle: "Crystal Turtle",
  bunny: "Star Rabbit",
  cloud: "Worry Cloud",
  panda: "Red Panda",
  ghost: "Blanket Ghost",
  whale: "Sky Whale",
  golem: "Stone Giant",
  wolf: "Prairie Wolf",
  dragon: "Thorn Dragon",
  wasps: "Wasp Cloud",
  lake: "Frozen Lake",
  guardian: "Ancient Forest Guardian",
  firewall: "Firewall",
  battery: "Battery at 1%",
  hacker: "Hacker",
  glitch: "Glitch",
  airplane: "Airplane Mode",
  ai: "AI Core",
  perfection_fairy: "Perfection Fairy",
  doubt_troll: "Doubt Troll",
  illusion_elf: "Expectations Elf",
  procrastination_fairy: "Tomorrow Fairy",
  frustration_dwarf: "Frustration Dwarf",
  magic_guardian: "Magic Forest Guardian",
};
export function demoCatalog(language: DemoLanguage, audience: DemoAudience) {
  return mechanisms.map((source) => {
    const copy = adaptations[source.id];
    if (!copy) throw new Error(`Missing demo adaptation: ${source.id}`);
    const [
      title,
      description,
      thought,
      alternative,
      action,
      youthEvents,
      adultHe,
      adultEn,
    ] = copy;
    const [heThought, heAlternative, heAction] = adultPossibilities[source.id];
      const choices = demoChoices[source.id];
      if (!choices) throw new Error(`Missing demo choices: ${source.id}`);
      const locale = language === "he" ? 0 : 1;
    const events =
      audience === "adult"
          ? [
              ...(language === "en" ? adultEn : adultHe),
              ...choices.adultEvents.map((pair) => pair[locale]),
            ]
        : youthEvents;
    return {
      id: source.id,
      archetypeId: source.archetypeId,
      title: language === "en" ? title : source.title,
      description: language === "en" ? description : source.description,
      aliases:
        language === "en"
          ? [
              source.id.replaceAll("-", " "),
              title,
              ...(englishAliases[source.id] || []),
            ]
          : source.aliases,
      scenarios:
        language === "he" && audience === "youth"
            ? source.scenarios.map((scenario) => ({
                ...scenario,
                meaningOptions: [...scenario.meaningOptions, choices.meaning[0]],
              }))
          : events.map((event, index) => ({
              id: `${source.id}_${audience}_${index}`,
              title: event,
              meaningQuestion:
                language === "en"
                  ? "What might Ori be telling himself about what happened?"
                  : "מה אורי עשוי לומר לעצמו על מה שקרה?",
              meaningOptions:
                language === "en"
                  ? [thought, alternative, choices.meaning[1]]
                  : [heThought, heAlternative, choices.meaning[0]],
              actionQuestion:
                language === "en"
                  ? "Given this event and the meaning you chose, what could Ori try?"
                  : "בהתחשב באירוע ובמשמעות שבחרת, מה אורי יכול לנסות?",
              actionOptions:
                language === "en"
                  ? [
                      action,
                      ...choices.actions.map((pair) => pair[1]),
                      "Observe before choosing an action",
                      "Do not choose an action yet",
                    ]
                  : [
                      heAction,
                      ...choices.actions.map((pair) => pair[0]),
                      "להתבונן לפני בחירת פעולה",
                      "עדיין לא לבחור פעולה",
                    ],
            })),
    };
  });
}
const englishAliases: Record<string, string[]> = {
  procrastination: ["putting things off", "not starting", "later"],
  "people-pleasing": [
    "saying no",
    "cannot say no",
    "can't say no",
    "agreeing to everything",
  ],
  overthinking: ["thinking too much", "replaying conversations", "worry"],
  perfectionism: ["perfect", "fear of mistakes", "never good enough"],
  avoidance: ["hiding", "staying away", "avoiding"],
  "others-opinion": ["what will people think", "approval"],
  "self-criticism": ["blaming myself", "being hard on myself"],
  "decision-hesitation": ["cannot decide", "can't decide", "indecision"],
};
export function demoResources(language: DemoLanguage) {
  return goodPowersData.map((power) => ({
    ...power,
    ...(language === "en"
      ? {
          name: powerEnglish[power.id][0],
          description: powerEnglish[power.id][1],
        }
      : {}),
  }));
}
export function demoCharacter(id: string | undefined, language: DemoLanguage) {
  const character = worldsData
    .flatMap((world) => world.archetypes)
    .find((item) => item.id === id);
  return character
    ? {
        ...character,
        name:
          language === "en" ? characterEnglish[character.id] : character.name,
      }
    : undefined;
}
export function searchDemoCatalog(
  catalog: ReturnType<typeof demoCatalog>,
  query: string,
) {
  const normalize = (text: string) =>
    text
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[\u0591-\u05c7]/g, "")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  const phrase = normalize(query);
  const terms = phrase.split(" ").filter(Boolean);
  return catalog.filter((item) => {
    const text = normalize(
      [
        item.title,
        item.description,
        ...item.aliases,
        ...item.scenarios.map((scenario) => scenario.title),
      ].join(" "),
    );
    return terms.every((term) => text.includes(term));
  }).sort((a, b) => {
    // Prefer an explicit pattern name or everyday alias over incidental event words.
    const matchesName = (item: (typeof catalog)[number]) =>
      phrase.length > 0 && [item.title, ...item.aliases].some((name) => normalize(name).includes(phrase));
    return Number(matchesName(b)) - Number(matchesName(a));
  });
}
