export const translations = {
  en: {
    // Common
    "common.login": "Login",
    "common.register": "Register",
    "common.logout": "Logout",
    "common.submit": "Submit",
    "common.cancel": "Cancel",
    "common.save": "Save",
    "common.edit": "Edit",
    "common.delete": "Delete",
    "common.search": "Search",
    "common.filter": "Filter",
    "common.loading": "Loading...",
    "common.error": "Error",
    "common.success": "Success",

    // Auth
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.name": "Name",
    "auth.role": "Role",
    "auth.department": "Department",
    "auth.login.title": "Login to Evaluation System",
    "auth.register.title": "Register New Account",
    "auth.student": "Student",
    "auth.teacher": "Teacher",
    "auth.department_head": "Department Head",
    "auth.dean": "Dean",
    "auth.admin": "Administrator",

    // Dashboard
    "dashboard.welcome": "Welcome",
    "dashboard.evaluations": "Evaluations",
    "dashboard.pending": "Pending",
    "dashboard.completed": "Completed",
    "dashboard.reports": "Reports",

    // Evaluation
    "eval.student.title": "Student Evaluation",
    "eval.peer.title": "Peer Evaluation",
    "eval.department.title": "Department Head Evaluation",
    "eval.submit": "Submit Evaluation",
    "eval.rating": "Rating",

    // System
    "system.title": "Teacher Performance Evaluation System",
    "system.university": "Woldia University",
  },
  am: {
    // Common
    "common.login": "ግባ",
    "common.register": "ይመዝገቡ",
    "common.logout": "ውጣ",
    "common.submit": "አስረክብ",
    "common.cancel": "ሰርዝ",
    "common.save": "አስቀምጥ",
    "common.edit": "አርትዕ",
    "common.delete": "አጥፋ",
    "common.search": "ፈልግ",
    "common.filter": "አጣራ",
    "common.loading": "በመጫን ላይ...",
    "common.error": "ስህተት",
    "common.success": "ተሳክቷል",

    // Auth
    "auth.email": "ኢሜይል",
    "auth.password": "የይለፍ ቃል",
    "auth.name": "ስም",
    "auth.role": "ሚና",
    "auth.department": "ክፍል",
    "auth.login.title": "ወደ ግምገማ ስርዓት ይግቡ",
    "auth.register.title": "አዲስ መለያ ይመዝገቡ",
    "auth.student": "ተማሪ",
    "auth.teacher": "መምህር",
    "auth.department_head": "የክፍል ኃላፊ",
    "auth.dean": "ዲን",
    "auth.admin": "አስተዳዳሪ",

    // Dashboard
    "dashboard.welcome": "እንኳን ደህና መጡ",
    "dashboard.evaluations": "ግምገማዎች",
    "dashboard.pending": "በመጠባበቅ ላይ",
    "dashboard.completed": "የተጠናቀቀ",
    "dashboard.reports": "ሪፖርቶች",

    // Evaluation
    "eval.student.title": "የተማሪ ግምገማ",
    "eval.peer.title": "የእኩዮች ግምገማ",
    "eval.department.title": "የክፍል ኃላፊ ግምገማ",
    "eval.submit": "ግምገማ አስረክብ",
    "eval.rating": "ደረጃ",

    // System
    "system.title": "የመምህራን አፈጻጸም ግምገማ ስርዓት",
    "system.university": "ወልድያ ዩኒቨርሲቲ",
  },
}

export type Language = "en" | "am"

export function t(key: string, lang: Language = "en"): string {
  const keys = key.split(".")
  let value: any = translations[lang]

  for (const k of keys) {
    value = value?.[k]
  }

  return value || key
}
