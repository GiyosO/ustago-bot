'use client';

import { NextIntlClientProvider } from 'next-intl';

interface ProvidersProps {
    children: React.ReactNode;
    locale: string;
}

export function Providers({ children, locale }: ProvidersProps) {
    return (
        <NextIntlClientProvider locale={locale}>
            {children}
        </NextIntlClientProvider>
    );
}