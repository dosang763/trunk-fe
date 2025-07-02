import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

export function formatDate(date: string, is12HourFormat = false) {
  const localTimezone = dayjs.tz.guess();
  const format = is12HourFormat ? "YYYY/MM/DD  hh:mm A" : "YYYY/MM/DD  hh:mm";
  return dayjs(date).tz(localTimezone).format(format);
}
