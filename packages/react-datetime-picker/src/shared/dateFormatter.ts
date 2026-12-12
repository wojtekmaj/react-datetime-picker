import getUserLocale from 'get-user-locale';

const formatterCache = new Map();

function getDateTimeFormatter(
  options: Intl.DateTimeFormatOptions,
): (locale: string | undefined) => Intl.DateTimeFormat {
  return (locale: string | undefined) => {
    const localeWithDefault = locale || getUserLocale();

    if (!formatterCache.has(localeWithDefault)) {
      formatterCache.set(localeWithDefault, new Map());
    }

    const formatterCacheLocale = formatterCache.get(localeWithDefault);

    if (!formatterCacheLocale.has(options)) {
      const formatter = new Intl.DateTimeFormat(localeWithDefault || undefined, options);

      formatterCacheLocale.set(options, formatter);
    }

    return formatterCacheLocale.get(options);
  };
}

export function getFormatter(
  options: Intl.DateTimeFormatOptions,
): (locale: string | undefined, date: Date) => string {
  const get = getDateTimeFormatter(options);
  return (locale, date) => get(locale).format(date);
}

export function getFormatToParts(
  options: Intl.DateTimeFormatOptions,
): (locale: string | undefined, date: Date) => Intl.DateTimeFormatPart[] {
  const get = getDateTimeFormatter(options);
  return (locale, date) => get(locale).formatToParts(date);
}

const numberFormatterCache = new Map();

export function getNumberFormatter(
  options: Intl.NumberFormatOptions,
): (locale: string | undefined, number: number) => string {
  return (locale: string | undefined, number: number): string => {
    const localeWithDefault = locale || getUserLocale();

    if (!numberFormatterCache.has(localeWithDefault)) {
      numberFormatterCache.set(localeWithDefault, new Map());
    }

    const numberFormatterCacheLocale = numberFormatterCache.get(localeWithDefault);

    if (!numberFormatterCacheLocale.has(options)) {
      const formatter = new Intl.NumberFormat(localeWithDefault || undefined, options);

      numberFormatterCacheLocale.set(options, formatter.format.bind(formatter));
    }

    return numberFormatterCacheLocale.get(options)(number);
  };
}

const formatDateOptions = {
  day: 'numeric',
  month: 'numeric',
  year: 'numeric',
} satisfies Intl.DateTimeFormatOptions;

export const formatDate: (locale: string | undefined, date: Date) => string =
  getFormatter(formatDateOptions);

export const formatDateToParts = getFormatToParts(formatDateOptions);
