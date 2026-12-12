import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/public-sans'
import '@fontsource-variable/source-serif-4'
import './globals.css'
import { Header } from '@/components/Header'

export const metadata: Metadata = {
  title: { default: 'CreditBridge: will your Erasmus courses count?', template: '%s · CreditBridge' },
  description:
    'Compare the courses you plan to take abroad with the ones you need at home, outcome by outcome, before you sign the Learning Agreement.',
  icons: { icon: '/icon.svg' },
}

export const viewport: Viewport = { themeColor: '#eef1ec', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <footer className="footer">
          <div className="frame footer-inner">
            <p>
              CreditBridge drafts and checks. Your home university decides recognition, through the official Learning Agreement.
            </p>
            <p>
              Built on AWS Amplify. <a href="https://github.com/Ninjutzu24/Creditbridge">Source code</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
