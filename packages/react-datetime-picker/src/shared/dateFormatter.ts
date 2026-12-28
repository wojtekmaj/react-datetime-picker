import getUserLocale from 'get-user-locale';

const formatterCache = new Map();

export function getFormatToParts(
  options: Intl.DateTimeFormatOptions,
): (locale: string | undefined, date: Date) => Intl.DateTimeFormatPart[] {
  return (locale, date) => {
    const localeWithDefault = locale || getUserLocale();

    if (!formatterCache.has(localeWithDefault)) {
      formatterCache.set(localeWithDefault, new Map());
    }

    const formatterCacheLocale = formatterCache.get(localeWithDefault);

    if (!formatterCacheLocale.has(options)) {
      const formatter = new Intl.DateTimeFormat(localeWithDefault || undefined, options);

      formatterCacheLocale.set(options, formatter);
    }

    return formatterCacheLocale.get(options).formatToParts(date);
  };
}

const formatDateOptions = {
  day: 'numeric',
  month: 'numeric',
  year: 'numeric',
} satisfies Intl.DateTimeFormatOptions;

export const formatDateToParts: (
  locale: string | undefined,
  date: Date,
) => Intl.DateTimeFormatPart[] = getFormatToParts(formatDateOptions);
