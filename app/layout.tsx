import type { Metadata } from 'next'
import { JetBrains_Mono } from 'next/font/google'
import './globals.css'

const jetbrainsMono = JetBrains_Mono({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-jetbrains',
    display: 'swap',
})

export const metadata: Metadata = {
    title: 'Nayan Jain | IT Student & Web Developer',
    description: 'Information Technology Student at MITS Gwalior. Passionate about Web Development, Cloud Computing, Networking, and Cybersecurity.',
    keywords: ['Nayan Jain', 'Web Developer', 'IT Student', 'Cybersecurity', 'Cloud Computing', 'MITS Gwalior', 'Portfolio'],
    authors: [{ name: 'Nayan Jain' }],
    creator: 'Nayan Jain',
    publisher: 'Nayan Jain',
    metadataBase: new URL('https://nayanjain.in'),
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://nayanjain.in',
        title: 'Nayan Jain | IT Student & Web Developer',
        description: 'Information Technology Student at MITS Gwalior. Passionate about Web Development, Cloud Computing, Networking, and Cybersecurity.',
        siteName: 'Nayan Jain Portfolio',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Nayan Jain | IT Student & Web Developer',
        description: 'Information Technology Student at MITS Gwalior. Passionate about Web Development, Cloud Computing, Networking, and Cybersecurity.',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    verification: {
        google: 'your-google-verification-code',
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className={jetbrainsMono.variable}>
            <body className="font-mono antialiased">
                {children}
            </body>
        </html>
    )
}
