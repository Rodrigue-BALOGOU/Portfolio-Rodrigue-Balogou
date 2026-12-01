import type { Metadata } from 'next';
import { Space_Mono, Poppins } from 'next/font/google';
import './globals.css';
import Providers from '@/components/layout/Providers';

const poppins = Poppins({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const spaceMono = Space_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Rodrigue Balogou | Systems & Cybersecurity Administrator Portfolio',
  description:
    'Portfolio of Rodrigue Balogou — Systems & Security Administrator in training. Hardened Active Directory, pfSense multi-zone segmentation, WEF telemetry, Suricata IDS/IPS, Zabbix monitoring. Ready for SOC / SecOps roles.',
  keywords: [
    'Rodrigue Balogou',
    'Cybersecurity',
    'Systems Administrator',
    'SOC Analyst',
    'SecOps',
    'Active Directory',
    'pfSense',
    'GPO Hardening',
    'Windows Server 2022',
    'Suricata IDS IPS',
    'Zabbix',
    'WEF Event Forwarding',
    'Benin IT',
    'CyberRodrigue',
  ],
  authors: [{ name: 'Rodrigue Balogou', url: 'https://github.com/Rodrigue-BALOGOU' }],
  creator: 'Rodrigue Balogou',
  metadataBase: new URL('https://portfolio-rodrigue-balogou.vercel.app'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['fr_FR'],
    url: 'https://portfolio-rodrigue-balogou.vercel.app',
    title: 'Rodrigue Balogou | Systems & Cybersecurity Administrator Portfolio',
    description:
      'Enterprise Home Lab, hospital IT support experience, hardened Active Directory & pfSense architecture. Ready to join a SecOps or SOC team.',
    siteName: 'Rodrigue Balogou Portfolio',
    images: [
      {
        url: '/images/profil.png',
        width: 800,
        height: 800,
        alt: 'Rodrigue Balogou — Systems & Cybersecurity Administrator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rodrigue Balogou | Systems & Cybersecurity Administrator',
    description:
      'Enterprise Home Lab, hardened Active Directory & pfSense architecture. Ready for SOC / SecOps roles.',
    images: ['/images/profil.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${poppins.variable} ${spaceMono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Rodrigue Balogou',
              jobTitle: 'Systems & Cybersecurity Administrator',
              url: 'https://portfolio-rodrigue-balogou.vercel.app',
              sameAs: [
                'https://linkedin.com/in/rodrigue-balogou-73329a349',
                'https://github.com/Rodrigue-BALOGOU',
                'https://www.youtube.com/@CyberRodrigue',
              ],
              knowsAbout: [
                'Active Directory',
                'pfSense',
                'Cybersecurity',
                'IAM',
                'Windows Server',
                'Suricata',
                'Zabbix',
                'MikroTik',
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased overflow-x-hidden transition-colors duration-300">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
