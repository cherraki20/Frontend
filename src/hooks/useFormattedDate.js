import { usePreferences } from '../providers/PreferencesProvider'
import { formatDate, formatDateTime, formatRelativeTime } from '../lib/dateUtils'

export const useFormattedDate = () => {
  const { preferences } = usePreferences()

  // Defaults in case preferences is missing
  const dateFormat = preferences?.dateFormat || 'YYYY-MM-DD'
  const timezone = preferences?.timezone || 'UTC'
  const language = preferences?.language || 'fr'

  const formatUserDate = (date) => {
    return formatDate(date, dateFormat, timezone, language)
  }

  const formatUserDateTime = (date) => {
    return formatDateTime(date, dateFormat, timezone, language)
  }

  const formatUserRelativeTime = (date) => {
    return formatRelativeTime(date, timezone, language)
  }

  return {
    formatDate: formatUserDate,
    formatDateTime: formatUserDateTime,
    formatRelativeTime: formatUserRelativeTime,
    dateFormat,
    timezone,
    language
  }
}
