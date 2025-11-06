import { useTranslations } from 'next-intl'
import Link from 'next/link'

export default function Home() {
    const t = useTranslations()

    return (
        <main className="min-h-screen p-8">
            <nav className="flex justify-between items-center mb-8">
                <div className="space-x-4">
                    <Link href="/uz" className="hover:text-blue-600">O'zbekcha</Link>
                    <Link href="/ru" className="hover:text-blue-600">Русский</Link>
                </div>
            </nav>

            <h1 className="text-4xl font-bold mb-8">
                {t('navigation.home')}
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="p-6 border rounded-lg">
                    <h2 className="text-xl font-semibold mb-4">{t('services.construction')}</h2>
                    <button className="bg-blue-500 text-white px-4 py-2 rounded">
                        {t('common.book')}
                    </button>
                </div>
                <div className="p-6 border rounded-lg">
                    <h2 className="text-xl font-semibold mb-4">{t('services.transportation')}</h2>
                    <button className="bg-blue-500 text-white px-4 py-2 rounded">
                        {t('common.book')}
                    </button>
                </div>
                <div className="p-6 border rounded-lg">
                    <h2 className="text-xl font-semibold mb-4">{t('services.farming')}</h2>
                    <button className="bg-blue-500 text-white px-4 py-2 rounded">
                        {t('common.book')}
                    </button>
                </div>
                <div className="p-6 border rounded-lg">
                    <h2 className="text-xl font-semibold mb-4">{t('services.daily')}</h2>
                    <button className="bg-blue-500 text-white px-4 py-2 rounded">
                        {t('common.book')}
                    </button>
                </div>
            </div>
        </main>
    )
}