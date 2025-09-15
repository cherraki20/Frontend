import { format, parseISO } from 'date-fns'
import { formatInTimeZone, toZonedTime } from 'date-fns-tz'
import { fr, enUS } from 'date-fns/locale'

// خرائط الصيغ واللغات
const formatMap = {
  'DD/MM/YYYY': 'dd/MM/yyyy',
  'MM/DD/YYYY': 'MM/dd/yyyy',
  'YYYY-MM-DD': 'yyyy-MM-dd',
}

const localeMap = {
  fr: fr,
  en: enUS,
  ar: enUS, // مؤقتًا كنستعملو الانجليزية حتى نضيفو locale ديال العربية
}

// تنسيق تاريخ فقط
export function formatDate(
  date,
  dateFormat = 'DD/MM/YYYY',
  timezone = 'Europe/Paris',
  language = 'fr'
) {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date
    const formatString = formatMap[dateFormat] || formatMap['DD/MM/YYYY']
    const locale = localeMap[language] || localeMap.fr

    return formatInTimeZone(dateObj, timezone, formatString, { locale })
  } catch (error) {
    console.error('Error formatting date:', error)
    return 'Invalid date'
  }
}

// تنسيق تاريخ مع الوقت
export function formatDateTime(
  date,
  dateFormat = 'DD/MM/YYYY',
  timezone = 'Europe/Paris',
  language = 'fr'
) {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date
    const base = formatMap[dateFormat] || formatMap['DD/MM/YYYY']
    const formatString = `${base} HH:mm`
    const locale = localeMap[language] || localeMap.fr

    return formatInTimeZone(dateObj, timezone, formatString, { locale })
  } catch (error) {
    console.error('Error formatting datetime:', error)
    return 'Invalid date'
  }
}

// تنسيق نسبي (قبل شحال)
export function formatRelativeTime(
  date,
  timezone = 'Europe/Paris',
  language = 'fr'
) {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date
    const zonedDate = toZonedTime(dateObj, timezone)
    const now = toZonedTime(new Date(), timezone)
    const diffInHours = (now.getTime() - zonedDate.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 1) {
      return language === 'fr' ? "À l'instant" : 'Just now'
    } else if (diffInHours < 24) {
      const hours = Math.floor(diffInHours)
      return language === 'fr' ? `Il y a ${hours}h` : `${hours}h ago`
    } else {
      const days = Math.floor(diffInHours / 24)
      return language === 'fr' ? `Il y a ${days}j` : `${days}d ago`
    }
  } catch (error) {
    console.error('Error formatting relative time:', error)
    return 'Invalid date'
  }
}
