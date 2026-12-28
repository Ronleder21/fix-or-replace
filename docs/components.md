# פירוק לרכיבים

סוגים: **Shared** מופיע בכמה עמודים, **Reusable** חוזר באותו עמוד, **Section** מקטע עצמאי.
הרכיבים של דף הבית, של שלושת שלבי האשף, של עמוד התוצאה, של המדריך ושל עמוד הטכנאי כבר נבנו.

## דף הבית (LandingPage)

| רכיב | סוג | עמודים | תיאור |
|---|---|---|---|
| Navbar | Shared | כל העמודים | לוגו, קישורים, התחברות וכפתור אבחון |
| Footer | Shared | כל העמודים | לוגו וקישורים |
| Button | Shared | כל העמודים | כפתור צהוב, שחור או קו מתאר |
| SectionLabel | Shared | כל העמודים | תווית מספור עם קו דק |
| Icon | Shared | בית, אשף | אייקוני קו של מכשירים ושלבים |
| Ticker | Shared | בית, תוצאה | פס שחור עם שלוש ההמלצות |
| PhotoBanner | Shared | בית, תוצאה | חצי שחור עם טקסט וחצי תמונה |
| HeroSection | Section | בית | כותרת ענקית, טכנאי ועיגול צהוב |
| HowItWorksSection | Section | בית | שלושת השלבים |
| ApplianceCard | Reusable | בית, אשף שלב 1 | אייקון ושם של מכשיר |
| AppliancesSection | Section | בית | גריד של ApplianceCard |
| StatsSection | Section | בית | שלושה מספרים גדולים |

## אשף אבחון (AppliancePage, AgePricePage, SymptomsPage)

| רכיב | סוג | עמודים | תיאור |
|---|---|---|---|
| WizardLayout | Shared | שלושת שלבי האשף | שני טורים, סיכום וכפתורי המשך וחזרה |
| WizardProgress | Shared | שלושת שלבי האשף | סרגל שלבים 01 עד 03 |
| WizardSummary | Shared | שלושת שלבי האשף | האבחון שלך עד עכשיו |
| ApplianceDetails | Shared | אשף, תוצאה, מדריך, טכנאי, אזור אישי, שיתוף, פרופיל | שורות סוג, דגם ושנה |
| FormField | Shared | אשף, התחברות, הרשמה, טכנאי, פרופיל | תווית, שדה והודעת שגיאה |
| PhotoUpload | Shared | אשף שלבים 1 ו-3 | אזור העלאת תמונה |
| ApplianceTypeSection | Section | אשף שלב 1 | בחירת סוג המכשיר מתוך ApplianceCard |
| BrandModelSection | Section | אשף שלב 1 | יצרן, דגם והצעת דגם |
| IdentifiersSection | Section | אשף שלב 1 | מזהים טכניים ואיור המדבקה, נפתח בלחיצה |
| WizardSection | Shared | שלושת שלבי האשף | תווית, כותרת ותוכן של שאלה |
| StickerPhotoSection | Section | אשף שלב 1 | צילום מדבקת הדגם |
| AgeSection | Section | אשף שלב 2 | שנת קנייה וגיל המכשיר |
| PriceSection | Section | אשף שלב 2 | מחיר קנייה וערך נוכחי |
| WarrantySection | Section | אשף שלב 2 | האם יש אחריות |
| Chip | Shared | אשף שלבים 2 ו-3 | כפתור בחירה עם אייקון |
| SymptomsSection | Section | אשף שלב 3 | סימפטומים לפי סוג המכשיר וקוד שגיאה |
| DescriptionSection | Section | אשף שלב 3 | תיאור חופשי עד 500 תווים |
| PhotosSection | Section | אשף שלב 3 | עד 3 תמונות |

## תוצאת אבחון (ResultPage)

| רכיב | סוג | עמודים | תיאור |
|---|---|---|---|
| VerdictSection | Section | תוצאה | ההמלצה והפעולה הראשית |
| ScorePanel | Shared | תוצאה, שיתוף | לוח שחור עם ציון הכדאיות |
| CostComparison | Shared | תוצאה, שיתוף | השוואת שלוש העלויות |
| CauseList | Shared | תוצאה, שיתוף | הגורמים הסבירים באחוזים |
| QuoteCheckSection | Section | תוצאה | סליידר לבדיקת הצעת מחיר |
| EmptyMessage | Shared | תוצאה, אזור אישי | הודעה וכפתור כשעוד אין נתונים |

## האזור האישי (DashboardPage)

| רכיב | סוג | עמודים | תיאור |
|---|---|---|---|
| ReadoutStat | Shared | אשף שלב 2, אזור אישי, ניהול | מספר צהוב על רקע שחור |
| DiagnosisCard | Reusable | אזור אישי | כרטיס אבחון עם פתיחה ושיתוף |
| VerdictBadge | Reusable | תוצאה, אזור אישי | תגית לתקן, טכנאי או להחליף |
| RequestsTable | Shared | אזור אישי, ניהול | טבלת פניות עם סטטוס |

## עמודים נוספים

| רכיב | סוג | עמודים | תיאור |
|---|---|---|---|
| AuthLayout | Shared | התחברות, הרשמה | טופס בצד אחד ותמונה בצד השני |
| SocialButtons | Shared | התחברות, הרשמה | המשך עם Google או Apple |
| GuideStep | Reusable | מדריך | מספר, הוראה ואיור |
| StepDrawing | Reusable | מדריך | איור קו של שלב, מתוך מאגר האיורים |
| PartCard | Section | מדריך | החלק והמחיר |
| ManualsList | Section | מדריך | חיפוש חוברות היצרן לפי הדגם |
| GuideHeader | Section | מדריך | שם המדריך, קושי, זמן, עלות וכלים |
| SafetyStrip | Section | מדריך | פס אזהרה לפני שמתחילים |
| TechnicianCard | Section | מדריך | מעבר לטכנאי למי שלא הצליח |
| TechnicianForm | Section | טכנאי | טופס הפנייה |
| FairPricePanel | Section | טכנאי | טווח מחיר הוגן לתיקון |
| FaultSummary | Section | טכנאי | פרטי התקלה מהאבחון, או הזמנה לעשות אבחון |
| RequestSent | Section | טכנאי | סיכום הפנייה אחרי השליחה |
| Checkbox | Shared | טכנאי, הרשמה | תיבת סימון עם הודעת שגיאה |
| ShareToolbar | Section | שיתוף | העתקת קישור, וואטסאפ ו-PDF |
| ToggleRow | Reusable | פרופיל | שורת התראה עם מתג |
| AdminSidebar | Section | ניהול | תפריט צד של הניהול |
