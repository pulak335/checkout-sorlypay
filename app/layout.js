import { ReduxProvider } from '@/components/providers/redux-provider'
import './globals.css'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>
          <div className="app-layout">
            <main className="main-content">
              {children}
            </main>
          </div>
        </ReduxProvider>
      </body>
    </html>
  )
}
