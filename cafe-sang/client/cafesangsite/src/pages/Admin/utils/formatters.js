export const toPersianDigits = (value) => String(value).replace(/\d/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[digit]);

export const formatNumber = (value) => toPersianDigits(new Intl.NumberFormat('en-US').format(value));

export const dateTimestamp = (dateInput) => {
  if (dateInput instanceof Date) return dateInput.getTime();
  const value = String(dateInput);
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return new Date(`${value}T00:00:00+03:30`).getTime();
  const hasTimezone = /(?:[zZ]|[+-]\d{2}:?\d{2})$/.test(value);
  return new Date(hasTimezone ? value : `${value}+03:30`).getTime();
};

const parseDemoDate = (dateInput) => new Date(dateTimestamp(dateInput));

export const formatJalali = (dateInput, withTime = false) => {
  const date = parseDemoDate(dateInput);
  if (Number.isNaN(date.getTime())) return '—';
  const options = withTime
    ? { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Tehran' }
    : { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Asia/Tehran' };
  return new Intl.DateTimeFormat('fa-IR-u-ca-persian-nu-latn', options).format(date).replace(/\u200e/g, '').split('،').map((part) => toPersianDigits(part.trim())).join('، ');
};

export const formatDateLong = (dateInput) => {
  const date = parseDemoDate(dateInput);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Tehran' }).format(date);
};

export const statusTone = (status) => {
  if (['منتشر شده', 'فعال', 'تکمیل شده', 'پاسخ داده شده'].includes(status)) return 'success';
  if (['جدید', 'پیش‌نویس'].includes(status)) return 'warning';
  if (['در حال بررسی', 'در انتظار تماس', 'تماس گرفته شده'].includes(status)) return 'info';
  if (['غیرفعال', 'بسته شده'].includes(status)) return 'neutral';
  return 'neutral';
};

