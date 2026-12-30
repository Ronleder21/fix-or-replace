# פירוק לרכיבים

סוגים: **Shared** מופיע בכמה עמודים, **Reusable** חוזר באותו עמוד, **Section** מקטע עצמאי.
הרכיבים של דף הבית, של שלושת שלבי האשף, של עמוד התוצאה, של המדריך, של עמוד הטכנאי, של ההתחברות וההרשמה, של האזור האישי ושל השיתוף כבר נבנו.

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
| SavedAppliancePicker | Section | אשף שלב 1 | בחירה מתוך המכשירים השמורים |
| Chip | Shared | אשף שלבים 2 ו-3, טכנאי, ניהול | כפתור בחירה עם אייקון |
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
| EmptyMessage | Shared | תוצאה, אזור אישי, העמוד לא נמצא | הודעה וכפתור כשעוד אין נתונים |

## האזור האישי (DashboardPage)

| רכיב | סוג | עמודים | תיאור |
|---|---|---|---|
| ReadoutStat | Shared | אשף שלב 2, אזור אישי, ניהול | מספר צהוב על רקע שחור |
| DiagnosisCard | Reusable | אזור אישי | כרטיס אבחון עם פתיחה ושיתוף |
| VerdictBadge | Reusable | תוצאה, אזור אישי | תגית לתקן, טכנאי או להחליף |
| DataTable | Shared | אזור אישי, ניהול | טבלה שהופכת לרשימה בנייד |
| StatusBadge | Reusable | אזור אישי, ניהול | תגית חדש, נשלח או טופל |
| RequestsTable | Shared | אזור אישי, ניהול | טבלת הפניות לטכנאי |

## עמודים נוספים

| רכיב | סוג | עמודים | תיאור |
|---|---|---|---|
| AuthLayout | Shared | התחברות, הרשמה | טופס בצד אחד ותמונה בצד השני |
| SocialButtons | Shared | התחברות, הרשמה | המשך עם Google או Apple |
| AuthLinks | Shared | התחברות, הרשמה | מעבר לטופס השני והמשך כאורח |
| LoginForm | Section | התחברות | טופס הכניסה והודעת הפרטים השגויים |
| RegisterForm | Section | הרשמה | טופס פתיחת החשבון |
| PasswordStrength | Section | הרשמה | סרגל חוזק הסיסמה |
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
| Checkbox | Shared | טכנאי, התחברות, הרשמה | תיבת סימון עם הודעת שגיאה |
| ShareSheet | Section | שיתוף | מסמך סיכום האבחון |
| ShareToolbar | Section | שיתוף | העתקת קישור, וואטסאפ ו-PDF |
| PersonalDetails | Section | פרופיל | עריכת שם, טלפון ועיר |
| ProfileSection | Reusable | פרופיל | כותרת בצד אחד ותוכן בצד השני |
| MyAppliances | Section | פרופיל | רשימת המכשירים השמורים |
| ApplianceForm | Section | פרופיל | הוספה ועריכה של מכשיר |
| DeleteAccount | Section | פרופיל | מחיקת החשבון אחרי אישור |
| ToggleRow | Reusable | פרופיל | שורת התראה עם מתג |
| AdminLogin | Section | ניהול | בחירת סיסמת מנהל בפעם הראשונה, וכניסה עם הסיסמה |
| AdminSidebar | Section | ניהול | תפריט צד של הניהול ויציאה |
| UsersSection | Section | ניהול | טבלת המשתמשים הרשומים וחיפוש |
| LeadsSection | Section | ניהול | מדדים, סינון וטיפול בפניות |
| LeadForm | Section | ניהול | הוספת פנייה ידנית |
