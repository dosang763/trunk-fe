import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

export function formatDate(
  date: string,
  dateFormat: string = "YYYY/MM/DD  hh:mm A"
) {
  const localTimezone = dayjs.tz.guess();
  return dayjs(date).tz(localTimezone).format(dateFormat);
}
export function formatDateByTimestamp(time: number, dateFormat: string = "YYYY/MM/DD  hh:mm A") {
  const localTimezone = dayjs.tz.guess();
  return dayjs.unix(time).tz(localTimezone).format(dateFormat);
}

