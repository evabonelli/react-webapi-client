import '@/styles/globals.css'
import { FilterProvider } from '@/contexts/FilterContext'
import { FavoriteProvider } from '@/contexts/FavoriteContext'
import Layout from '@/components/Layout'

export default function App({ Component, pageProps }) {
  return (
    <FilterProvider>
      <FavoriteProvider>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </FavoriteProvider>
    </FilterProvider>
  )
}