import './globals.css'

export const metadata = {
  title: 'DCT Abu Dhabi — Sponsorship Impact Score',
  description: 'Portfolio Impact Score Dashboard — Sponsorship Intelligence System',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  )
}
