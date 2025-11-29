import type { Metadata } from 'next'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import './globals.css'

export const metadata: Metadata = {
  title: 'Exocloud Technologies - Cloud Consulting & Oracle APEX Development',
  description: 'Beyond Boundaries. Beyond Cloud Horizon. Expert Oracle APEX development, cloud consulting, and migration services.',
  keywords: 'Oracle APEX, Cloud Consulting, Migration Services, Shopify Development, Mobile Apps',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main className="pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
