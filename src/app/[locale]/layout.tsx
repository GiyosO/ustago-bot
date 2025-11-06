import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '../globals.css'
import { Providers } from '../components/Providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: 'UstaGo - Service Marketplace',
    description: 'Find construction, transportation, farming and daily workers in Uzbekistan',
}

export default function RootLayout({
    children,
    params: { locale }
}: {
    children: React.ReactNode
    params: { locale: string }
}) {
    return (
        <html lang={locale}>
            <body className={inter.className}>
                <Providers locale={locale}>
                    {children}
                </Providers>
            </body>
        </html>
    )
}