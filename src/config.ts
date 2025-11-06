import { notFound } from 'next/navigation';
import { getRequestConfig } from 'next-intl/server';
import type { GetRequestConfigParams, RequestConfig } from 'next-intl/server';

export const locales = ['uz', 'ru'];

export default getRequestConfig(async ({ locale }: GetRequestConfigParams): Promise<RequestConfig> => {
    if (!locale || !locales.includes(locale)) notFound();

    return {
        messages: (await import(`../messages/${locale}.json`)).default,
        locale: locale
    };
});