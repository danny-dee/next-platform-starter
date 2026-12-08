import { Inter, Space_Grotesk } from 'next/font/google';
import '../styles/globals.css';
import { SiteHeader, SiteFooter } from '../components/site-chrome';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const grotesk = Space_Grotesk({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-grotesk' });

export const metadata = {
    metadataBase: new URL(process.env.URL || 'http://localhost:3000'),
    title: {
        template: '%s | Akada',
        default: 'Akada — Your study AI'
    },
    description:
        'Akada is the study AI for every student: notes, practice questions, timed CBT mocks, instant grading and a personal tutor. Join the waitlist and take a free JAMB mock.',
    openGraph: {
        title: 'Akada — Everybody fit be Akada',
        description: 'Take a free JAMB mock exam with instant marking and explanations. Join the Akada waitlist.',
        type: 'website'
    }
};

export const viewport = { themeColor: '#0b6b3f' };

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${inter.variable} ${grotesk.variable}`}>
            <head>
                <link rel="icon" href="/favicon.svg" sizes="any" />
            </head>
            <body className="flex min-h-screen flex-col font-sans">
                <SiteHeader />
                <main className="grow">{children}</main>
                <SiteFooter />
            </body>
        </html>
    );
}
