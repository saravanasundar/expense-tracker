import { cloneDeep } from "lodash";
import m from "moment";
import * as mt from "moment-timezone";

const tz = mt.tz.guess();

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const getCurrentMonthYear = (): string => {
  const now = m.tz(tz);
  return now.format("MMMM YYYY");
};

export const getCurrentMonth = (): string => {
  const now = m.tz(tz);
  return now.format("MMMM");
};

export const getCurrentYear = (): string => {
  const now = m.tz(tz);
  return now.format("YYYY");
};

export const getMonthsForDropdown = (): { label: string; value: string }[] => {
  //   const month = m().month();
  //   return cloneDeep(months)
  //     .splice(0, month + 1)
  //     .map((m) => ({ label: m, value: m }));
  return cloneDeep(months).map((m) => ({ label: m, value: m }));
};

export const getYearsForDropdown = (): { label: string; value: string }[] => {
  const currentYear = m.tz(tz).year();
  const years = [];
  for (let i = currentYear - 3; i <= currentYear; i++) {
    years.push({ label: i.toString(), value: i.toString() });
  }
  return years;
};
