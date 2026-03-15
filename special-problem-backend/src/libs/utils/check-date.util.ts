import dayjs from './dayjs.util';

export const isSameDay = (date: string | Date, targetDate: string | Date) => {
  return dayjs(date).isSame(dayjs(targetDate), 'day');
};

export const isToday = (targetDate: string | Date) => {
  const today = dayjs().toDate();
  return isSameDay(today, targetDate);
};
