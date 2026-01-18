import {getRequestConfig} from 'next-intl/server';

export default getRequestConfig(async ({requestLocale}) => {
  let locale = await requestLocale;
  
  if (!locale || !['en-US'].includes(locale)) {
    locale = 'en-US';
  }

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default
  };
});
