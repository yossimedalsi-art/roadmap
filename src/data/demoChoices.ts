// Additional demo choices keep practical uncertainty alongside the pattern hypothesis.
// Each pair is Hebrew / English. These are possibilities, never conclusions about Ori.
type Pair = readonly [string, string];
type Choices = {
  meaning: Pair;
  actions: readonly [Pair, Pair];
  adultEvents: readonly [Pair, Pair];
};
export const demoChoices: Record<string, Choices> = {
  procrastination: {
    meaning: ["עדיין לא ברור לי מה מבקשים או מה קודם למה", "I am not clear about what is needed or what comes first."],
    actions: [["לברר מה צריך להיות בתוצאה הראשונה", "Ask what the first result needs to include"], ["לקבוע זמן התחלה שמתאים לעומס הקיים", "Set a starting time that fits my current workload"]],
    adultEvents: [["הגיע טופס שצריך למלא עד סוף השבוע", "A form arrived that needs completing by the end of the week"], ["התפנה זמן לטיפול בסידור שדחיתי", "Time became available for an errand I had put off"]],
  },
  avoidance: {
    meaning: ["אולי ההשתתפות הזאת לא מתאימה לי כרגע", "Taking part may not suit me right now."],
    actions: [["לבקש אפשרות להצטרף בהיקף מצומצם", "Ask whether limited participation is possible"], ["לבדוק אם זה רצון שלי ולהחליט אם לוותר הפעם", "Check whether I want this and decide whether to decline this time"]],
    adultEvents: [["הציעו לי להשתתף בפעילות קהילתית חדשה", "I was offered a place in a new community activity"], ["נקבע מפגש ראשון בקבוצה שאליה נרשמתי", "The first meeting of a group I joined was scheduled"]],
  },
  perfectionism: {
    meaning: ["חסר לי מידע על הרמה שבאמת נדרשת כאן", "I need more information about the standard actually required here."],
    actions: [["לברר מה נחשב מספיק לשלב הזה", "Ask what would be sufficient at this stage"], ["לקבוע גבול זמן לתיקונים ולבחור מה יישאר לגרסה הבאה", "Set a time limit for revisions and leave some changes for the next version"]],
    adultEvents: [["הגיע הזמן לשלוח מסמך שכבר עבר כמה תיקונים", "It was time to send a document that had already been revised several times"], ["ביקשו ממני לשתף עבודה שעדיין אינה גמורה", "I was asked to share work that was still in progress"]],
  },
  "stress-alertness": {
    meaning: ["יש כאן שינוי ממשי שדורש ממני היערכות מוגבלת", "There is a real change here that calls for some preparation."],
    actions: [["לרשום מה ידוע ומה עדיין צריך לברר", "Write down what is known and what still needs checking"], ["לבקש עזרה בהכנה של חלק מסוים", "Ask for help preparing one specific part"]],
    adultEvents: [["התבקשתי לשנות את סדר היום בהתראה קצרה", "I was asked to change my schedule at short notice"], ["מועד ההגשה של משימה הוקדם", "The deadline for a task was brought forward"]],
  },
  "black-white": {
    meaning: ["עדיין אין לי מספיק מידע כדי להעריך את התוצאה כולה", "I do not have enough information yet to judge the whole result."],
    actions: [["לברר מה בתוצאה עונה על מה שהיה חשוב לי", "Check which parts of the result meet what mattered to me"], ["לבקש דוגמה ממוקדת למה שכדאי לשפר", "Ask for a specific example of what could be improved"]],
    adultEvents: [["חלק מהיעדים שהצבתי לחודש הושגו", "Some of the goals I set for the month were met"], ["אדם קרוב הסכים לחלק מהבקשה שלי", "Someone close to me agreed to part of my request"]],
  },
  "decision-hesitation": {
    meaning: ["חסר לי פרט מסוים שעשוי לשנות את הבחירה", "One missing detail could affect my choice."],
    actions: [["לברר את הפרט שעשוי לשנות את ההחלטה", "Find out the detail that could change the decision"], ["לבדוק אם אפשר להתנסות לפני התחייבות", "Check whether a trial is possible before committing"]],
    adultEvents: [["צריך לבחור בין שתי תוכניות לסוף השבוע", "I needed to choose between two plans for the weekend"], ["הגיע המועד לחדש שירות או לבחור חלופה", "It was time to renew a service or choose an alternative"]],
  },
  "skepticism-negativity": {
    meaning: ["יש לי חשש מסוים שכדאי לבדוק לפני שאתחייב", "I have a specific concern worth checking before I commit."],
    actions: [["לנסח חשש אחד ולשאול עליו שאלה ממוקדת", "Name one concern and ask a focused question about it"], ["לברר מה ייחשב סימן שהניסיון מועיל לי", "Decide what would show whether trying this is useful to me"]],
    adultEvents: [["עמית הציע דרך חדשה לבצע משימה משותפת", "A colleague suggested a new way to approach a shared task"], ["הוזמנתי להתנסות בשירות שלא הכרתי", "I was invited to try a service I had not used before"]],
  },
  "diminishing-difference": {
    meaning: ["אולי אנחנו מנסים לענות על צרכים שונים", "We may be trying to meet different needs."],
    actions: [["להסביר מה חשוב לי בדרך שאני מציע", "Explain what matters to me about my suggested approach"], ["לחפש חלק שאפשר להסכים עליו בלי לוותר על כל ההבדלים", "Look for something we can agree on while keeping room for differences"]],
    adultEvents: [["במפגש משפחתי הוצעה דרך שונה לחגוג", "A different way to celebrate was suggested at a family gathering"], ["שותף למשימה בחר לעבוד בדרך שונה משלי", "Someone sharing a task with me chose a different approach"]],
  },
  "financial-existential-anxiety": {
    meaning: ["ייתכן שיש פער אמיתי בתקציב שצריך לברר", "There may be a real gap in my budget that needs checking."],
    actions: [["לרשום את ההוצאה מול הסכום הזמין בפועל", "Compare the expense with the money actually available"], ["לברר אפשרות לדחייה, חלופה או סיוע מתאים", "Ask about postponing, an alternative or suitable support"]],
    adultEvents: [["הגיעה הודעה על שינוי בתשלום קבוע", "A notice arrived about a change to a regular payment"], ["נדרשה הוצאה ביתית שלא נכללה בתכנון", "A household expense came up that was not in the plan"]],
  },
  "self-criticism": {
    meaning: ["אולי טעיתי כי משהו במשימה או בתנאים לא היה ברור", "I may have made a mistake because part of the task or its conditions was unclear."],
    actions: [["לבדוק איזה מידע או סיוע היה חסר לי", "Check what information or help I was missing"], ["לנסח לעצמי משוב ענייני כמו שהייתי נותן לחבר", "Give myself the kind of specific feedback I would offer a friend"]],
    adultEvents: [["גיליתי טעות בהודעה שכבר שלחתי", "I found an error in a message I had already sent"], ["מישהו העיר על פרט ששכחתי בסידור משותף", "Someone pointed out a detail I had forgotten in a shared arrangement"]],
  },
  victimhood: {
    meaning: ["ייתכן שנעשה כאן משהו לא הוגן ואני זקוק לתמיכה", "Something unfair may have happened, and I may need support."],
    actions: [["לברר למי אפשר לפנות כדי לקבל עזרה", "Find out whom I could ask for help"], ["לנסח בקשה לשינוי חלק מסוים במצב", "Make a request to change one specific part of the situation"]],
    adultEvents: [["החלטה שמשפיעה עליי התקבלה בלי להתייעץ איתי", "A decision affecting me was made without consulting me"], ["בקשה שלי לשינוי סידור משותף לא התקבלה", "My request to change a shared arrangement was declined"]],
  },
  "self-sabotage": {
    meaning: ["ייתכן שההתקדמות המוצעת אינה מתאימה למה שאני רוצה עכשיו", "The proposed next step may not fit what I want now."],
    actions: [["לברר מה יידרש ממני אם אתקדם", "Ask what moving forward would require of me"], ["לבקש לשנות את הקצב או את היקף ההתחייבות", "Ask to adjust the pace or scope of the commitment"]],
    adultEvents: [["הציעו לי להרחיב פרויקט שהתחלתי", "I was offered a chance to expand a project I had started"], ["נפתחה אפשרות לקבל אחריות נוספת בתחום שרציתי", "An opportunity opened to take on more responsibility in an area I wanted"]],
  },
  "appearance-preoccupation": {
    meaning: ["חשוב לי להרגיש בנוח ולבחור איך יראו אותי", "It matters to me to feel comfortable and choose how I am seen."],
    actions: [["לבחור תנאים שנוחים לי בלי לבדוק שוב את המראה", "Choose comfortable conditions without checking my appearance again"], ["לבקש שלא יצלמו או ישתפו תמונה בלי הסכמה שלי", "Ask that no photo be taken or shared without my agreement"]],
    adultEvents: [["ביקשו תמונה שלי לפרופיל של צוות", "A photo of me was requested for a team profile"], ["הוזמנתי למפגש שבו מתוכנן צילום קבוצתי", "I was invited to a gathering with a planned group photo"]],
  },
  "impostor-syndrome": {
    meaning: ["יש כאן חלק חדש שבאמת אצטרך ללמוד", "There is a new part here that I really do need to learn."],
    actions: [["לשאול מה מצופה ממני בשלב הראשון", "Ask what is expected of me at the first stage"], ["לבקש תמיכה בתחום החדש בלי לבטל את מה שאני כבר יודע", "Ask for support with the new part while recognizing what I already know"]],
    adultEvents: [["התבקשתי להסביר לאחרים תחום שאני עובד בו", "I was asked to explain an area I work in to other people"], ["קיבלתי משוב חיובי על תרומתי למשימה", "I received positive feedback on my contribution to a task"]],
  },
  "glass-half-empty": {
    meaning: ["מה שחסר קשור לצורך שעדיין חשוב לי", "What is missing relates to a need that still matters to me."],
    actions: [["לברר איזה צורך נשאר ללא מענה", "Identify which need is still unmet"], ["לבחור אם ליהנות ממה שיש עכשיו או לבקש שינוי מסוים", "Choose whether to enjoy what is here now or ask for a specific change"]],
    adultEvents: [["מפגש הסתיים וחלק מהתוכניות לא התממשו", "A gathering ended with some plans still unfulfilled"], ["קיבלתי מוצר שביקשתי, אך אחד הפרטים בו היה שונה", "I received an item I had requested, but one detail was different"]],
  },
  concealment: {
    meaning: ["זה מידע פרטי, ועדיין איני יודע אם מתאים לי לשתף", "This is private information, and I am not sure I want to share it."],
    actions: [["לומר שהנושא אישי ושאחליט בהמשך אם לשתף", "Say that this is personal and I will decide later whether to share"], ["לשתף פרט מוגבל עם אדם שאני בוחר", "Share one limited detail with a person I choose"]],
    adultEvents: [["בטופס הצטרפות הופיעה שאלה אישית שאפשר לדלג עליה", "An application form included an optional personal question"], ["במפגש הוזמנתי לספר משהו אישי על עצמי", "I was invited to share something personal at a gathering"]],
  },
  "low-mood": {
    meaning: ["אולי אני זקוק למנוחה או לקשר לפני החלטה נוספת", "I may need rest or connection before making another decision."],
    actions: [["לפנות לאדם שאפשר להיות איתו בלי צורך להעמיד פנים", "Reach out to someone I can be with without pretending"], ["להקטין את הדרישה מעצמי ולבחור צורך בסיסי אחד לטפל בו", "Reduce what I ask of myself and attend to one basic need"]],
    adultEvents: [["הגיע ערב שפיניתי לפעילות אישית", "An evening I had set aside for a personal activity arrived"], ["מישהו הזמין אותי לשיחה קצרה אחרי יום עמוס", "Someone invited me to a short conversation after a busy day"]],
  },
  overthinking: {
    meaning: ["יש שאלה פתוחה שאי אפשר לפתור רק בתוך הראש", "There is an open question that thinking alone cannot answer."],
    actions: [["לרשום שאלה אחת שאפשר לברר מול מי שקשור לאירוע", "Write down one question to ask someone involved in the event"], ["לקבוע מתי אחזור לנושא ולהפנות כרגע תשומת לב לפעילות אחרת", "Set a time to return to this and turn my attention to another activity for now"]],
    adultEvents: [["קיבלתי תשובה קצרה לבקשה ששלחתי", "I received a brief reply to a request I had sent"], ["הסתיימה שיחה בלי שנקבע מה הצעד הבא", "A conversation ended without agreeing on the next step"]],
  },
  "fobo-fomo": {
    meaning: ["שתי האפשרויות חשובות לי, ולא ניתן לשלב הכול הפעם", "Both options matter to me, and I cannot fit everything in this time."],
    actions: [["לבדוק מה אפסיד ומה ארוויח בכל אפשרות", "Check what I would gain and give up with each option"], ["לקבוע מועד לבחירה ולהפסיק לחפש חלופות אחריו", "Set a decision time and stop searching for alternatives after it"]],
    adultEvents: [["שתי הזמנות הגיעו לאותו ערב", "Two invitations arrived for the same evening"], ["לאחר שבחרתי תוכנית הוצעה אפשרות נוספת", "Another option was offered after I had chosen a plan"]],
  },
  "unfinished-starts": {
    meaning: ["אולי חסר שלב ברור לסיום, או שהעדיפות שלי השתנתה", "A clear final step may be missing, or my priorities may have changed."],
    actions: [["להגדיר מה ייחשב סיום מספק", "Define what would count as a sufficient finish"], ["להחליט מה להשלים ומה להפסיק ולהודיע למי שצריך", "Decide what to finish and what to stop, and tell anyone who needs to know"]],
    adultEvents: [["מצאתי מסמך שהתחלתי ולא השלמתי", "I found a document I had started but not completed"], ["שאלו אותי מתי יסתיים סידור שלקחתי על עצמי", "I was asked when an arrangement I had taken on would be finished"]],
  },
  "low-energy": {
    meaning: ["ייתכן שהעומס גדול מהכוחות הזמינים לי כרגע", "The demands may be greater than the energy I have available right now."],
    actions: [["לבקש להוריד או לדחות התחייבות מסוימת", "Ask to reduce or postpone a specific commitment"], ["לבחור רק חלק קטן ולהשאיר מקום להתאוששות", "Choose just a small part and leave room to recover"]],
    adultEvents: [["הציעו לי להוסיף פעילות בסוף שבוע מלא", "I was invited to add an activity to an already full weekend"], ["בסוף יום עבודה נשארו כמה משימות בית", "Several household tasks remained at the end of a working day"]],
  },
  "people-pleasing": {
    meaning: ["אני רוצה לעזור, אבל עדיין לא בדקתי אם יש לי מקום לזה", "I want to help, but I have not checked whether I have room for this."],
    actions: [["לבקש זמן לבדוק לפני שאתן תשובה", "Ask for time to check before answering"], ["לסרב לבקשה המסוימת ולנסח מה כן מתאים לי, אם בכלל", "Decline this request and say what, if anything, I can offer"]],
    adultEvents: [["ביקשו ממני להחליף מישהו בזמן שתכננתי לעצמי", "I was asked to cover for someone during time I had planned for myself"], ["הגיעה בקשת עזרה נוספת אחרי שכבר התחייבתי לכמה דברים", "Another request for help arrived after I had already made several commitments"]],
  },
  "self-cancellation": {
    meaning: ["יש לי העדפה, אבל איני יודע אם האחרים שמעו אותה", "I have a preference, but I am not sure the others have heard it."],
    actions: [["לבקש לעצור לרגע כדי שאוכל לומר מה אני רוצה", "Ask for a pause so I can say what I want"], ["להציע חלופה שנותנת מקום גם לצורך שלי", "Suggest an alternative that also makes room for my need"]],
    adultEvents: [["בני הבית התחילו לתכנן פעילות משותפת", "People at home began planning a shared activity"], ["בקבוצה נבחרה תוכנית לפני שאמרתי מה מתאים לי", "A group chose a plan before I had said what suited me"]],
  },
  "others-opinion": {
    meaning: ["אולי יש בדעה שלהם מידע שימושי, גם אם אבחר אחרת", "Their opinion may contain useful information, even if I choose differently."],
    actions: [["לשאול על הנימוק שלהם ולבדוק אם הוא רלוונטי לי", "Ask about their reasoning and check whether it applies to me"], ["לבחור למי לבקש משוב ועל איזו שאלה בדיוק", "Choose whom to ask for feedback and on which specific question"]],
    adultEvents: [["אדם קרוב שאל למה בחרתי בדרך מסוימת", "Someone close to me asked why I had chosen a particular path"], ["שמעתי דעה שונה על החלטה שקיבלתי", "I heard a different opinion about a decision I had made"]],
  },
  "exposure-fear": {
    meaning: ["יש כאן חשיפה ממשית ואני רוצה לבחור את הגבולות שלה", "This involves real visibility, and I want to choose its limits."],
    actions: [["לברר מי יראה את מה שאשתף ומה ייעשה בו", "Ask who will see what I share and how it will be used"], ["לבחור קהל קטן או לבקש שלא לשתף מעבר למפגש", "Choose a small audience or ask that nothing be shared beyond the meeting"]],
    adultEvents: [["הוזמנתי להקליט סרטון קצר על פרויקט שאני שותף בו", "I was invited to record a short video about a project I am part of"], ["הציעו לפרסם עבודה שלי עם שמי", "Someone offered to publish my work with my name attached"]],
  },
  significance: {
    meaning: ["ייתכן שהתרומה שלי לא הייתה גלויה לאחרים", "My contribution may not have been visible to others."],
    actions: [["לברר איך התרומה שלי נתפסה לפני שאסיק מסקנה", "Ask how my contribution was seen before drawing a conclusion"], ["לנסח איזו הכרה או השתתפות חשובה לי בהמשך", "Describe what recognition or involvement would matter to me next time"]],
    adultEvents: [["בחלוקת תפקידים הוצע לי תפקיד מאחורי הקלעים", "I was offered a behind-the-scenes role when tasks were assigned"], ["במפגש עברו לנושא הבא אחרי שהצעתי רעיון", "A meeting moved to the next topic after I suggested an idea"]],
  },
  "conflict-avoidance": {
    meaning: ["חשוב לי לבחור זמן ותנאים שבהם אוכל לדבר בבטחה", "I want to choose a time and setting where I can speak safely."],
    actions: [["לבקש זמן לשיחה במקום להגיב מיד", "Ask for a time to talk rather than respond immediately"], ["לבדוק אם נחוצה תמיכה לפני שאעלה את המחלוקת", "Check whether I need support before raising the disagreement"]],
    adultEvents: [["אדם קרוב הציע סידור שלא התאים לי", "Someone close to me suggested an arrangement that did not suit me"], ["שותף למשימה קיבל החלטה שונה ממה שסיכמנו", "Someone sharing a task made a decision that differed from our agreement"]],
  },
  "judgment-criticism": {
    meaning: ["אולי חסר לי ההסבר לבחירה של האדם האחר", "I may be missing the reason for the other person's choice."],
    actions: [["לשאול מה הוביל להחלטה לפני שאגיב עליה", "Ask what led to the decision before responding to it"], ["לבקש שינוי בהתנהגות מסוימת במקום לקבוע איך האדם צריך להיות", "Request a change in a specific behavior rather than judge the person"]],
    adultEvents: [["אדם נוסף סידר מרחב משותף באופן שונה מזה שהצעתי", "Someone arranged a shared space differently from what I had suggested"], ["אדם קרוב קיבל החלטה שונה מהעצה שנתתי", "Someone close to me made a different decision from the advice I had offered"]],
  },
  overcomparison: {
    meaning: ["אני רואה רק חלק מהדרך שלהם ולא את כל התנאים", "I can see only part of their journey, not all the conditions behind it."],
    actions: [["לבדוק מה בהישג שלהם מעורר רצון שלי", "Check what about their achievement connects with something I want"], ["לבחור יעד שמתאים לנקודת הפתיחה ולמשאבים שלי", "Choose a goal that fits my starting point and resources"]],
    adultEvents: [["מכר סיפר שהשלים יעד שאני עדיין עובד עליו", "Someone I know completed a goal I am still working toward"], ["ראיתי עדכון על התקדמות מקצועית של עמית", "I saw an update about a colleague's professional progress"]],
  },
  "inauthentic-voice": {
    meaning: ["אולי אני עדיין מברר מה הרצון שלי מול הציפיות מסביב", "I may still be working out what I want alongside other people's expectations."],
    actions: [["לכתוב לעצמי מה הייתי בוחר לפני שאבקש עצות", "Write down what I would choose before asking for advice"], ["לומר שאיני בטוח עדיין ולבקש זמן לבדיקה", "Say I am not sure yet and ask for time to explore"]],
    adultEvents: [["שאלו אותי איזה כיוון ארצה לקחת בהמשך", "I was asked which direction I wanted to take next"], ["בקבוצה הציעו פעילות שכולם הביעו בה עניין", "A group suggested an activity that everyone expressed interest in"]],
  },
  drama: {
    meaning: ["יש משהו מסוים שנפגע או לא הובן וחשוב לי לברר אותו", "Something specific was hurtful or misunderstood, and I want to clarify it."],
    actions: [["לכתוב תגובה ולהמתין לפני שאחליט אם לשלוח", "Draft a response and wait before deciding whether to send it"], ["לבקש שיחה על הדבר המסוים במקום להגיב לכל מה שעלה", "Ask to discuss the specific issue rather than respond to everything at once"]],
    adultEvents: [["נשלחה בקבוצה הודעה שהתייחסה לבקשה שלי", "A group message referred to a request I had made"], ["תוכנית שסיכמתי עם אדם קרוב שונתה ללא תיאום", "A plan I had agreed on with someone close to me changed without checking with me"]],
  },
};
