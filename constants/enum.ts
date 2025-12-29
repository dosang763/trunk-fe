export enum ThemeMode {
  LIGHT = "light",
  DARK = "dark",
  SYSTEM = "system",
}
export enum TRICK_ACCORDION {
  SINGLE = "single",
  MULTI = "multi",
}
export enum LOCAL_STORAGE_KEY {
  TOKEN = "TOKEN",
  REFRESH_TOKEN = "REFRESH_TOKEN",
  AUTH = "auth",
  THEME = "theme",
}

export enum SettingGroup {
  UI_MENU = "ui_menu",
  ACCESS_PAGE = "access_page",
  IMAGE_ACCESS_PAGE = "image_access_page",
  LINK_TREE = "link_tree",
  LINK_TREE_WHITEPAPER = "link_tree_whitepaper",
  CONTENT_CLASSIFICATION = "content_classification",
  CONTENT_DATE = "content_date",
  LANGUAGE = "language",
}

export enum STATUS {
  ACTIVE = "active",
  INACTIVE = "inactive",
}

export enum ROLE_ADMIN {
  ADMIN = "admin",
  SUPPER_ADMIN = "super_admin",
}

export enum STATE_ON_OFF {
  ON = "on",
  OFF = "off",
}

export enum DISPLAY_TYPE {
  MAIN_BANNER = "main_banner",
  GENRE_DISPLAY = "genre_display",
  POPULAR_DISPLAY = "popular_display",
  MAIN_BANNER_ADULT = "main_banner_adult",
  MAIN_BANNER_NONE_ADULT = "main_banner_none_adult",
}

export enum ContentSettingType {
  DATE = "date",
  CLASSIFICATION = "classification",
  LANGUAGE = "language",
  RECENTLY_READ = "recently_read",
}

export enum SETTING_KEY {
  ALL = "",
  NEW = "new",
  POPULAR = "popular",
  COMPLETED = "completed",
}

export enum EDAYS {
  date_mon = "date_mon",
  date_tue = "date_tue",
  date_wed = "date_wed",
  date_thu = "date_thu",
  date_fri = "date_fri",
  date_sat = "date_sat",
  date_sun = "date_sun",
}

export enum PAYMENT_TYPE {
  FREE = "free",
  PAID = "paid",
}

export enum BACKGROUND_COLOR {
  WHITE = "#ffffff",
  BLACK = "#000000",
}

export enum SORT_BY {
  LATEST = "latest",
  UPDATED = "updated",
  TITLE_AZ = "title-asc",
  TITLE_ZA = "title-desc",
}

export enum SORT_DIRECTION {
  ASC = "asc",
  DESC = "desc",
}

export enum GENRE {
  MALE = "male",
  FEMALE = "female",
  OTHER = "other",
}

export enum DELETE_STEP {
  ENTER_PASSWORD,
  CONFIRM,
}
export enum QAA_STATUS {
  COMPLETE = "complete",
  WAITING = "waiting",
}
export enum LEGAL_TYPE {
  TERM_OF_USE = "terms_of_use",
  PRIVACY_POLICY = "privacy_policy",
  COOKIE_POLICY = "cookie_policy",
}
export enum Locale {
  EN = "en", // English
  ZH_CN = "zh-CN", // 中文(简体)
  ZH_TW = "zh-TW", // 中文(繁體)
  ES_LA = "es-419", // Español(LA) - Latin America
  ES_ES = "es-ES", // Español(ES) - Spain
  IT = "it", // Italiano
  PT = "pt", // Português
  DE = "de", // Deutsch
  FR = "fr", // Français
  JA = "ja", // 日本語
  TH = "th", // ภาษาไทย
  KO = "ko", // 한국어
}

export enum Currency {
  EN = "USD", // English → US
  ZH_CN = "CNY", // 中文(简体) → China
  ZH_TW = "TWD", // 中文(繁體) → Taiwan (use HKD if targeting Hong Kong)
  ES_LA = "MXN", // Español (LA) → default to Mexican Peso (can use ARS/CLP/COP depending on country)
  ES_ES = "EUR", // Español (ES) → Spain
  IT = "EUR", // Italiano → Italy
  PT = "BRL", // Português → Brazil (use EUR for pt-PT)
  DE = "EUR", // Deutsch → Germany
  FR = "EUR", // Français → France
  JA = "JPY", // 日本語 → Japan
  TH = "THB", // ภาษาไทย → Thailand
  KO = "KRW", // 한국어 → Korea
}

export enum PaymentStatus {
  SUCCESS = "success",
  CANCELLED = "cancelled",
  REFUNDED = "refunded",
}
