import { NextIntlClientProvider } from 'next-intl';
import { useLocale } from 'next-intl';

export function Providers({ children }: { children: React.ReactNode }) {
    const locale = useLocale();

    return (
        <NextIntlClientProvider locale={locale}>
            {children}
        </NextIntlClientProvider>
    );
}