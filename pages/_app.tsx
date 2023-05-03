import { Inter } from 'next/font/google'
import 'tailwindcss/tailwind.css'
import { AppProps } from 'next/app'
import { SWRConfig } from 'swr'
import fetchJson from 'lib/fetchJson'

const inter = Inter({ subsets: ['latin'] })

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <main className={inter.className}>
      <SWRConfig
        value={{
          fetcher: fetchJson,
          onError: (err) => {
            console.error(err)
          },
        }}
      >
        <Component {...pageProps} />
      </SWRConfig>
    </main>
  )
}

export default MyApp
