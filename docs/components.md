# פירוק לרכיבים (הצעה)

סוגים: **Shared** מופיע בכמה עמודים, **Reusable** חוזר באותו עמוד, **Section** מקטע עצמאי.
Navbar, Footer ו-Button כבר נבנו. כל השאר הוא הצעה שמחכה לאישור.

## דף הבית (LandingPage)

| רכיב | סוג | עמודים | תיאור |
|---|---|---|---|
| Navbar | Shared | כל העמודים הרגילים | לוגו, קישורים, התחברות וכפתור אבחון |
| Footer | Shared | כל העמודים הרגילים | לוגו וקישורים |
| Button | Shared | כל העמודים | כפתור צהוב, שחור או קו מתאר |
| SectionLabel | Shared | כל העמודים | תווית מספור עם קו דק |
| Ticker | Shared | בית, תוצאה | פס שחור עם שלוש ההמלצות |
| PhotoBanner | Shared | בית, תוצאה | חצי שחור עם טקסט וחצי תמונה |
| Hero | Section | בית | כותרת ענקית, טכנאי ועיגול צהוב |
| HowItWorks | Section | בית | שלושת השלבים |
| ApplianceCard | Reusable | בית, אשף שלב 1 | אייקון ושם של מכשיר |
| StatsRow | Section | בית | שלושה מספרים גדולים |

## אשף אבחון (AppliancePage, AgePricePage, SymptomsPage)

| רכיב | סוג | עמודים | תיאור |
|---|---|---|---|
| WizardLayout | Shared | שלושת שלבי האשף | שני טורים, סיכום וכפתורי המשך וחזרה |
| WizardProgress | Shared | שלושת שלבי האשף | סרגל שלבים 01 עד 03 |
| WizardSummary | Shared | שלושת שלבי האשף | האבחון שלך עד עכשיו |
| ApplianceDetails | Shared | אשף, תוצאה, מדריך, טכנאי, אזור אישי, שיתוף, פרופיל | שורות סוג, דגם ושנה |
| FormField | Shared | אשף, התחברות, הרשמה, טכנאי, פרופיל | תווית, שדה והודעת שגיאה |
| PhotoUpload | Shared | אשף שלבים 1 ו-3 | אזור העלאת תמונה |
| SymptomChip | Reusable | אשף שלב 3 | סימפטום לבחירה |

## תוצאת אבחון (ResultPage)

| רכיב | סוג | עמודים | תיאור |
|---|---|---|---|
| VerdictHero | Section | תוצאה | ההמלצה והפעולה הראשית |
| ScorePanel | Shared | תוצאה, שיתוף | לוח שחור עם ציון הכדאיות |
| CostComparison | Shared | תוצאה, שיתוף | השוואת שלוש העלויות |
| CauseList | Shared | תוצאה, שיתוף | הגורמים הסבירים באחוזים |
| QuoteCheck | Section | תוצאה | סליידר לבדיקת הצעת מחיר |

## האזור האישי (DashboardPage)

| רכיב | סוג | עמודים | תיאור |
|---|---|---|---|
| ReadoutStat | Shared | אזור אישי, ניהול | מספר צהוב על רקע שחור |
| DiagnosisCard | Reusable | אזור אישי | כרטיס אבחון עם פתיחה ושיתוף |
| VerdictBadge | Reusable | אזור אישי | תגית לתקן, טכנאי או להחליף |
| RequestsTable | Shared | אזור אישי, ניהול | טבלת פניות עם סטטוס |
| EmptyState | Section | אזור אישי | הודעה למשתמש בלי אבחונים |
