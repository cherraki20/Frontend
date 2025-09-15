import * as React from "react";
import { useFormattedDate } from "../hooks/useFormattedDate";

export const DateDisplay = ({ date, type = "date", className }) => {
  const { formatDate, formatDateTime, formatRelativeTime } = useFormattedDate();

  const value = React.useMemo(() => {
    if (!date) return "";
    switch (type) {
      case "datetime":
        return formatDateTime(date);
      case "relative":
        return formatRelativeTime(date);
      default:
        return formatDate(date);
    }
  }, [date, type, formatDate, formatDateTime, formatRelativeTime]);

  return <span className={className}>{value}</span>;
};
