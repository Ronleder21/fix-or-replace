# מפת אתר

## עמודים לפי רמת גישה

| URL | רכיב העמוד | תיאור | גישה |
|---|---|---|---|
| `/` | LandingPage | דף הבית | ציבורי |
| `/login` | LoginPage | התחברות | ציבורי |
| `/register` | RegisterPage | הרשמה | ציבורי |
| `/diagnosis/appliance` | AppliancePage | אשף, שלב 1: המכשיר שלך | ציבורי |
| `/diagnosis/details` | AgePricePage | אשף, שלב 2: גיל ומחיר | ציבורי |
| `/diagnosis/symptoms` | SymptomsPage | אשף, שלב 3: סימפטומים | ציבורי |
| `/diagnosis/result` | ResultPage | המלצה, ציון כדאיות ועלויות | ציבורי |
| `/guide` | GuidePage | מדריך תיקון עצמי | ציבורי |
| `/technician` | TechnicianPage | פנייה לטכנאי | ציבורי |
| `/share/:token` | SharePage | סיכום אבחון לשיתוף | ציבורי, למי שיש קישור |
| `/dashboard` | DashboardPage | האבחונים והפניות שלי | מחובר |
| `/profile` | ProfilePage | פרטים, מכשירים והתראות | מחובר |
| `/admin/:sectionId` | AdminPage | ניהול פניות וצפייה בתוכן האתר (בונוס). `/admin` עובר ל-`/admin/requests` | מנהל, עם סיסמה |
| כל כתובת אחרת | NotFoundPage | העמוד לא נמצא | ציבורי |

ההתחברות מקומית, והחשבון נשמר בדפדפן. מי שלא מחובר עובר מהאזור האישי ומהפרופיל לעמוד ההתחברות. לעמוד הניהול יש סיסמת מנהל נפרדת, שנבחרת בכניסה הראשונה בכל דפדפן.

## קשרים בין העמודים

```mermaid
flowchart TD
  landing[דף הבית] -->|התחל אבחון חינם| appliance[המכשיר שלך]
  landing -->|פנייה ישירה לטכנאי| technician
  landing -->|התחברות| login[התחברות]
  login -->|פרטים נכונים| dashboard[האזור האישי]
  login -->|סיסמה שגויה| loginError[התחברות + הודעת שגיאה]
  login -->|הרשמה| register[הרשמה]
  login -->|המשך כאורח| appliance
  register -->|יצירת חשבון| dashboard
  appliance -->|המשך לגיל ומחיר| details[גיל ומחיר]
  details -->|המשך לסימפטומים| symptoms[סימפטומים]
  symptoms -->|קבל המלצה| result[תוצאת אבחון]
  result -->|למדריך התיקון| guide[מדריך תיקון עצמי]
  result -->|הזמנת טכנאי| technician[פנייה לטכנאי]
  result -->|שיתוף| share[סיכום לשיתוף]
  guide -->|לא הצלחתם? מצאו טכנאי| technician
  guide -->|סיימתי, התקלה נפתרה| dashboard
  dashboard -->|פתיחת אבחון| appliance
  dashboard -->|פתיחה של אבחון קיים| result
  dashboard -->|מסמך לשיתוף| share
  dashboard -->|הגדרות| profile[פרופיל והגדרות]
  appliance -->|הוספת מכשיר| profile
```
