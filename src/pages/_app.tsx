import '../styles/globals.css'
import type { AppProps } from 'next/app'
import { EmotionProvider } from '../context/EmotionContext'

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <EmotionProvider>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="container py-4">
            <h1 className="text-2xl font-bold text-gray-900">Відстеження емоцій</h1>
          </div>
        </header>
        <main className="container py-8">
          <Component {...pageProps} />
        </main>
      </div>
    </EmotionProvider>
  )
}

export default MyApp
